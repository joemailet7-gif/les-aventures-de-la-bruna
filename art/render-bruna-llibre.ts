import * as T from 'three'
import { Bruna } from '../src/actors'
import { newBrunaRig, prepareNewBruna } from '../src/imported-characters'
import { mapGestureSeconds } from '../src/map-gesture'

const side=212
const scene=new T.Scene()
scene.add(new T.HemisphereLight('#fff1d4','#b5a0a2',2.15))
for(const [color,power,x,y,z] of [['#ffe3bb',2.7,-4,8,5],['#ffda9c',2,4,3,-5],['#d4ecff',.75,5,2,5]] as const){
  const light=new T.DirectionalLight(color,power)
  light.position.set(x,y,z)
  scene.add(light)
}
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(side,side)
renderer.setClearColor(0,0)
renderer.toneMapping=T.ACESFilmicToneMapping

async function renderBookGesture(){
  const oldHero=new Bruna()
  await prepareNewBruna()
  const newHero=new Bruna(newBrunaRig(true))
  const atlases:Record<string,string>={}
  for(const [name,hero,height] of [['explorer',oldHero,.825],['nova',newHero,.97]] as const){
    const camera=new T.OrthographicCamera(-1.13,1.13,1.13,-1.13,.1,40)
    camera.position.set(5.4,height+6.2,7.6)
    camera.lookAt(0,height,0)
    hero.root.scale.setScalar(1)
    hero.root.rotation.y=.24
    scene.add(hero.root)
    hero.readMap(undefined,'book')
    const atlas=document.createElement('canvas')
    atlas.width=side*6;atlas.height=side*2
    const ctx=atlas.getContext('2d')!
    for(let i=0;i<12;i++){
      hero.update(i===0?0:mapGestureSeconds/12,false,0,0)
      renderer.render(scene,camera)
      ctx.drawImage(renderer.domElement,i%6*side,Math.floor(i/6)*side)
    }
    scene.remove(hero.root)
    atlases[name]=atlas.toDataURL('image/webp',.91).split(',')[1]
  }
  return atlases
}
Object.assign(window,{renderBookGesture})
