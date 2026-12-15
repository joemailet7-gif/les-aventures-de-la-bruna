/* Versió HTML autocontinguda a partir del resultat compilat de Vite. */
import { createWriteStream } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import { join, resolve, dirname } from 'node:path'
import { pipeline } from 'node:stream/promises'

const output=resolve(process.argv[2]??'Les-aventures-de-la-Bruna.html')
const dist=resolve('dist'),publicDir=resolve('public')
const dataUri=(content,type)=>`data:${type};base64,${content.toString('base64')}`
const media=[['models','model/gltf-binary'],['illustrat','image/webp'],['media','video/mp4']]
const archived=new Set(['models/decor-barca-shirt.glb','models/decor-girona-shirt.glb','models/decor-projector.glb','models/shop-mobil-planetes.glb','media/bruna-trailer.mp4','media/bruna-promo.mp3'])
const retiredBruna=/^(?:illustrat\/bruna-(?:nova-.*|(?:mapa|llibre)-nova)\.webp|models\/bruna-exploradora-nova\.glb)$/
const mime={'.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg'}
const scriptTag=/<script[^>]+src="([^"]+)"[^>]*><\/script>/
const html=await readFile(join(dist,'index.html'),'utf8')
const [,scriptFile]=html.match(scriptTag)
const [,cssFile]=html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/)
const cssPath=resolve(dist,cssFile)
let css=await readFile(cssPath,'utf8')
for(const match of css.matchAll(/url\(["']?([^)'"\s]+\.woff2?)["']?\)/g)){
  const file=resolve(dirname(cssPath),match[1])
  css=css.replace(match[0],`url(${dataUri(await readFile(file),file.endsWith('woff2')?'font/woff2':'font/woff')})`)
}

const js=(await readFile(resolve(dist,scriptFile),'utf8')).replaceAll(/<\/script/gi,'<\\/script')
const [head,tail]=html.replace(/<link[^>]+href="[^"]+\.css"[^>]*>/,()=>`<style>${css}</style>`).split(scriptTag[Symbol.match](html)[0])
async function* standalone(){
  yield head
  yield '<script>window.brunaAssets={'
  let separator=''
  for(const [folder,type] of media){
    for(const name of await readdir(join(publicDir,folder))){
      const file=folder+'/'+name
      if(archived.has(file)||retiredBruna.test(file)||[
        'models/gla-nova-1.glb','illustrat/gla-new.webp','illustrat/turo-molins-bosc-nitid.jpg','illustrat/pantalla-workshop-renovada.png','illustrat/clariana-gla.jpg',
      ].includes(file))continue
      yield separator+JSON.stringify(file)+':'+JSON.stringify(dataUri(await readFile(join(publicDir,file)),mime[name.slice(name.lastIndexOf('.'))]??type))
      separator=','
    }
  }
  yield '};</script><script type="module">'+js+'</script>'
  yield tail
}
await pipeline(standalone(),createWriteStream(output))
console.log(output)
