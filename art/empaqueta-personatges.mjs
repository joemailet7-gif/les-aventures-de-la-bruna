import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { rolldown } from 'rolldown'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { explorerModel } from '../src/explorer-bruna.ts'
import { personatges } from './personatges.mjs'

const output=resolve(process.argv[2]??'../Personatges-Les-aventures-de-la-Bruna.html')
const mime={webp:'image/webp',png:'image/png',glb:'model/gltf-binary',woff2:'font/woff2'}
async function uri(path){
  return 'data:'+mime[path.split('.').at(-1)]+';base64,'+(await readFile(path)).toString('base64')
}
const files=new Set(personatges.flatMap(character=>[
  ...character.art.map(name=>'illustrat/'+name),
  ...(character.model&&character.model!=='bruna-exploradora'?['models/'+character.model+'.glb']:[]),
]))
const assets=Object.fromEntries(await Promise.all([...files].map(async path=>[path,await uri('public/'+path)])))
// The explorer is procedural in the game. Embed a real GLB for offline handover.
globalThis.FileReader??=class {
  readAsArrayBuffer(blob){
    blob.arrayBuffer().then(result=>{this.result=result;this.onloadend()})
  }
}
const explorer=await new GLTFExporter().parseAsync(explorerModel(),{binary:true})
assets['models/bruna-exploradora.glb']='data:model/gltf-binary;base64,'+Buffer.from(explorer).toString('base64')
const bundle=await rolldown({input:'art/visor-personatges.ts'})
let code
try{
  const built=await bundle.generate({format:'iife'})
  code=built.output.find(chunk=>chunk.type==='chunk').code
}finally{await bundle.close()}
let html=await readFile('art/visor-personatges.html','utf8')
html=html.replace('__NUNITO__',await uri('node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2'))
html=html.replace('__FRAUNCES__',await uri('node_modules/@fontsource/fraunces/files/fraunces-latin-700-normal.woff2'))
const json=value=>JSON.stringify(value).replaceAll('<','\\u003c')
const manifest={
  project:'Les aventures de la Bruna',
  engine:'Three.js',
  characterArtVersion:'0.99.2',
  characters:personatges.map(({name,zone,model,art})=>({
    name,zone,representation:model?'3D':'2D',
    model:model==='bruna-exploradora'?{generatedFrom:'src/explorer-bruna.ts',embeddedAsset:'models/bruna-exploradora.glb'}:
      model?{embeddedAsset:'models/'+model+'.glb'}:null,
    illustrations:art.map(file=>'illustrat/'+file),
  })),
  integration:{
    format:'GLB per als models, WebP o PNG amb transparència per a les il·lustracions.',
    explorer:'El model del joc es construeix a src/explorer-bruna.ts i les animacions s’apliquen des de src/actors.ts. El GLB exportat conté la geometria, els materials i la jerarquia, sense les animacions del joc.',
    replacements:'Mantén els noms i pivots dels nodes animats, el punt de suport a terra i la direcció frontal del recurs original. Per als personatges que només tenen il·lustració, el visor inclou les referències 2D existents.',
  },
}
html=html.replace('</head>',()=>'<script id="character-manifest" type="application/json">'+json(manifest)+'</script>\n</head>')
html=html.replace('</body>',()=>'<script>window.brunaAssets='+json(assets)+'</script><script>'+code.replaceAll(/<\/script/gi,'<\\/script')+'</script></body>')
await writeFile(output,html)
console.log(output)
