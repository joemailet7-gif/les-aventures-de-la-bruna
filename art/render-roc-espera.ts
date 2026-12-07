import * as T from 'three'
import { fitCharacter, loadCharacterModel } from '../src/imported-characters'
import { rocAtlasColumns, rocIdleFrames, rocIdleSample, rocSniffFrames } from '../src/roc-idle'
import type { CharacterVariant } from '../src/character-variants'

const side=112
const frameCount=rocIdleFrames+rocSniffFrames
const scene=new T.Scene()
scene.add(new T.HemisphereLight('#fff1d4','#b5a0a2',2.15))
const key=new T.DirectionalLight('#ffe3bb',2.7)
key.position.set(-4,8,5);scene.add(key)
const rim=new T.DirectionalLight('#ffda9f',2)
rim.position.set(4,3,-5);scene.add(rim)
const fill=new T.DirectionalLight('#d4ecff',.75)
fill.position.set(5,2,5);scene.add(fill)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(side,side)
renderer.setClearColor(0,0)
renderer.toneMapping=T.ACESFilmicToneMapping
const camera=new T.OrthographicCamera(-.775,.775,.775,-.775,.1,40)
camera.position.set(5.4,6.84,7.6)
camera.lookAt(0,.64,0)

async function renderRocIdle(variant:Exclude<CharacterVariant,'new-2'>){
  const {scene:model}=await loadCharacterModel(variant==='new'?'roc-nou':'roc')
  fitCharacter(model,.98)
  scene.add(model)
  const head=model.getObjectByName('head'),tail=model.getObjectByName('tail')
  const headBase=head?.quaternion.clone(),tailBase=tail?.quaternion.clone()
  const atlas=document.createElement('canvas')
  atlas.width=rocAtlasColumns*side
  atlas.height=Math.ceil(frameCount*8/rocAtlasColumns)*side
  const c=atlas.getContext('2d')!
  for(let direction=0;direction<8;direction++){
    model.rotation.y=-direction*Math.PI/4
    for(let i=0;i<frameCount;i++){
      const sniff=i<rocIdleFrames?undefined:(i-rocIdleFrames)/(rocSniffFrames-1)
      const pose=rocIdleSample(i/rocIdleFrames,sniff)
      if(head&&headBase){
        head.quaternion.copy(headBase)
        head.rotateY(pose.glance)
        head.rotateX(pose.bow*(.62+.04*Math.sin((sniff??0)*18)))
      }
      if(tail&&tailBase){
        tail.quaternion.copy(tailBase)
        tail.rotateY(pose.tail)
        tail.rotateZ(pose.tail*.26)
      }
      renderer.render(scene,camera)
      const index=direction*frameCount+i
      c.drawImage(renderer.domElement,index%rocAtlasColumns*side,Math.floor(index/rocAtlasColumns)*side)
    }
  }
  scene.remove(model)
  return atlas.toDataURL('image/webp',.9).split(',')[1]
}
Object.assign(window,{renderRocIdle})
