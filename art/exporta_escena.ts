import { foamPoint, riverStones } from '../src/river-detail'
import * as T from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { writeFile, mkdir } from 'node:fs/promises'
import { bridgeZ, river } from '../src/land'
import { makeTerrain, makeWater } from '../src/terrain'
import { makeChest, makeScenery, Sculpture, orb } from '../src/scenery'
import { Bridge } from '../src/bridge'

const path=process.argv[2] || '/tmp/bruna-art'
await mkdir(path,{recursive:true})
class NodeFileReader {
  result:string|ArrayBuffer|null=null
  onloadend?:()=>void
  readAsArrayBuffer(blob:Blob) {
    void blob.arrayBuffer().then(result=>{this.result=result;this.onloadend?.()})
  }
  readAsDataURL(blob:Blob) {
    void blob.arrayBuffer().then(result=>{
      this.result='data:'+blob.type+';base64,'+Buffer.from(result).toString('base64')
      this.onloadend?.()
    })
  }
}
Object.assign(globalThis,{FileReader:NodeFileReader})

const scene=new T.Scene()
const terrain=makeTerrain()
const scenery=makeScenery()
scenery[1].material.side=T.DoubleSide
const broken=new Bridge(false)
const water=makeWater().water
water.material=new T.MeshStandardMaterial({color:'#398e83',roughness:.4,side:T.DoubleSide}) as never
const strips=new Sculpture()
for(let i=0;i<155;i++){
  const z=-7.5+((i*13.119)%15)
  const side=(i*7.374)%2-1
  const x=river(z)+side*.97
  const s=.025+(i%8)*.017
  strips.add(orb,['#60a398','#80b6a3','#459489'][i%3],x,-.145,z,s,.004,.016,0,-.06)
}
for(const stone of riverStones) for(let j=0;j<7;j++){
  const p=foamPoint(stone,j/6)
  strips.add(orb,j%3?'#a5cab3':'#d4dec1',p.x,-.148,p.z,.041,.004,.024,0,j*.3)
}
scene.add(terrain.top,terrain.cliff,...scenery,broken.group,water,strips.mesh(false))
const exporter=new GLTFExporter()
async function exportScene(name:string, object:T.Object3D){
  const binary=await exporter.parseAsync(object,{binary:true}) as ArrayBuffer
  await writeFile(path+'/'+name+'.glb',Buffer.from(binary))
}
await exportScene('bosc',scene)
const foreground=new T.Scene()
foreground.add(scenery[0].clone())
await exportScene('bosc-primer-pla',foreground)
scene.remove(broken.group)
scene.add(new Bridge(true).group)
await exportScene('bosc-pont',scene)
const chest=makeChest()
await exportScene('cofre',chest.group)
chest.pivot.rotation.x=-1.22
await exportScene('cofre-obert',chest.group)
console.log('Escenes exportades', bridgeZ)
