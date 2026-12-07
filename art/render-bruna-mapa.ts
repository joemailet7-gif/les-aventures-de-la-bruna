import * as T from 'three'
import { Bruna } from '../src/actors'
import { mapGestureSeconds } from '../src/map-gesture'

const side=180
const scene=new T.Scene()
const camera=new T.OrthographicCamera(-1.105,1.105,1.105,-1.105,.1,40)
const focus=new T.Vector3(0,.825,0)
camera.position.copy(focus).add(new T.Vector3(5.4,6.2,7.6))
camera.lookAt(focus)
scene.add(new T.HemisphereLight('#fff1d4','#b5a0a2',2.15))
const key=new T.DirectionalLight('#ffe3bb',2.7)
key.position.set(-4,8,5);scene.add(key)
const rim=new T.DirectionalLight('#ffda9c',2)
rim.position.set(4,3,-5);scene.add(rim)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(side,side)
renderer.setClearColor(0,0)
renderer.toneMapping=T.ACESFilmicToneMapping

function renderMapGesture(){
  const hero=new Bruna()
  hero.root.scale.setScalar(1)
  hero.root.rotation.y=.24
  scene.add(hero.root)
  const atlas=document.createElement('canvas')
  atlas.width=side*6;atlas.height=side*2
  const ctx=atlas.getContext('2d')!
  hero.readMap()
  for(let i=0;i<12;i++){
    hero.update(i===0?0:mapGestureSeconds/12,false,0,0)
    renderer.render(scene,camera)
    ctx.drawImage(renderer.domElement,i%6*side,Math.floor(i/6)*side)
  }
  scene.remove(hero.root)
  return atlas.toDataURL('image/webp',.91).split(',')[1]
}
Object.assign(window,{renderMapGesture})
