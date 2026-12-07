import { readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const out=resolve(process.argv[2]??join(root,'..'))
const art=join(root,'public','illustrat')
const names=await readdir(art)
const actors=names.filter(name=>/^(?:bruna-nova-[0-7](?:-ulls|-pas-[0-7])?|roc-nou-(?:[0-7](?:-pas-[0-3])?|atent)|roc-espera-new)\.webp$/.test(name))
const mime={'.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.glb':'model/gltf-binary'}
const shared=[...actors,'roc.webp','pedra-magica.webp'].map(name=>'illustrat/'+name)
const scenes=[
  {entry:'sender-sample',file:'Bruna-Prova-1-Sender-Cuques-i-Horitzo.html',title:'El Sender de Mitjanit',
    assets:['models/bruna-exploradora-nova.glb','models/roc-nou.glb','illustrat/pantalla-words.webp']},
  {entry:'mill-sample',file:'Bruna-Prova-Turo-dels-Molins-Cartell-Petit.html',title:'El turó dels molins',
    media:{'illustrat/botigueta-diorama.png':'illustrat/turo-interior-botiga.webp','illustrat/botigues-aparadors.png':'illustrat/turo-aparador-botiga.webp'},
    assets:['pantalla-workshop-recuperada.webp','turo-dels-molins-mitja-lluna.jpg','turo-molins-banc.png','turo-molins-aspa.png','turo-cartell-espiga.png','menu-bosc.webp','arcade-paisatge.webp','jocs-ornaments.png','reptes-ornaments.png','llibre-capitol-molins.jpg','vall-llibre-obert.webp','vall-llibre-llums.webp',
      'llibre-capitol-bosc.webp','promo-cuques.webp','bruna-mapa-nova.webp','bruna-llibre-nova.webp','catalog-botiga.webp','catalog-emblema.webp','catalog-aparador.webp','botigueta-diorama.png','botigues-aparadors.png',
      'shop-llit-moli.webp','shop-rellotge-engranatges.webp','shop-caixa-eines.webp','shop-penjador-fusta.webp','shop-tren-fusta.webp','decor-bed.webp'].map(name=>'illustrat/'+name)},
]

const selected=process.argv[3]?scenes.filter(scene=>scene.entry===process.argv[3]):scenes
if(!selected.length)throw Error('Escena de prova desconeguda.')
for(const scene of selected){
  const result=await build({
    root,configFile:false,publicDir:false,logLevel:'warn',base:'./',
    build:{
      write:false,cssCodeSplit:false,assetsInlineLimit:100_000,modulePreload:false,
      rollupOptions:{input:join(root,'src',scene.entry+'.ts'),output:{inlineDynamicImports:true}},
    },
  })
  const output=Array.isArray(result)?result.flatMap(item=>item.output):result.output
  const code=output.find(item=>item.type==='chunk'&&item.isEntry)
  const style=output.find(item=>item.type==='asset'&&item.fileName.endsWith('.css'))
  if(!code||!style||code.imports.length||code.dynamicImports.length||
    output.some(item=>item!==code&&item!==style))throw Error('La prova ha generat dependències externes.')
  const assets={}
  for(const name of [...shared,...scene.assets]){
    const source=scene.media?.[name]??name
    const bytes=await readFile(join(root,'public',source))
    assets[name]=`data:${mime[extname(source)]};base64,${bytes.toString('base64')}`
  }
  const html=`<!doctype html>
<html lang="ca"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Prova · ${scene.title}</title><style>${style.source}</style></head>
<body><main id="app"></main><script>window.brunaAssets=${JSON.stringify(assets)};</script>
<script type="module">${code.code.replaceAll(/<\/script/gi,'<\\/script')}</script></body></html>`
  const file=join(out,scene.file)
  await writeFile(file,html,{flag:'wx'})
  console.log(`${file} · ${(Buffer.byteLength(html)/1024/1024).toFixed(1)} MiB`)
}
