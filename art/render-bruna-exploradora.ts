import * as T from 'three'
import { explorerWalk } from '../src/actors'
import { explorerModel } from '../src/explorer-bruna'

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
const bounce=new T.DirectionalLight('#d4ecff',.75)
bounce.position.set(5,2,5);scene.add(bounce)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(212,212)
renderer.setClearColor(0,0)
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.02
renderer.outputColorSpace=T.SRGBColorSpace
document.body.appendChild(renderer.domElement)

const model=explorerModel()
scene.add(model)
const mixer=new T.AnimationMixer(model)
const cycle=explorerWalk()
const walk=mixer.clipAction(cycle)
const soles=[model.getObjectByName('soleL')!,model.getObjectByName('soleR')!]
const eyes=[model.getObjectByName('blinkL')!,model.getObjectByName('blinkR')!]
const foot=new T.Vector3()

/** A frame of the same eight-direction walk used in the game. */
function frame(direction:number,index:number){
  walk.stop()
  model.position.y=0
  model.rotation.y=-direction*Math.PI/4
  for(const eye of eyes)eye.scale.y=index===-2?.075:1
  if(index>=0){
    walk.reset().play()
    mixer.setTime(index*cycle.duration/8)
    model.updateMatrixWorld(true)
    model.position.y=.049-Math.min(...soles.map(sole=>sole.getWorldPosition(foot).y))
  }
  renderer.render(scene,camera)
  return renderer.domElement.toDataURL('image/webp',.91).split(',')[1]
}

Object.assign(window,{renderBrunaFrame:frame})
frame(0,-1)
