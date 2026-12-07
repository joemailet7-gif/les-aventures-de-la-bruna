import * as T from 'three'
import { fitCharacter, loadCharacterModel } from '../src/imported-characters'
import { glaAtlasColumns, glaClipKey, glaClips, glaFrames } from '../src/gla-motion'

const side=112
const framesPerDirection=glaClips.length*glaFrames
const scene=new T.Scene()
scene.add(new T.HemisphereLight('#fff0dc','#9c8998',2.15))
const light=new T.DirectionalLight('#ffe9c8',2.8)
light.position.set(-4,8,5)
scene.add(light)
const rim=new T.DirectionalLight('#ffe1a9',1.65)
rim.position.set(4,3,-5)
scene.add(rim)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(side,side)
renderer.setClearColor(0,0)
renderer.toneMapping=T.ACESFilmicToneMapping
const camera=new T.OrthographicCamera(-.74,.74,.74,-.74,.1,20)
camera.position.set(0,4.62,7)
camera.lookAt(0,.59,0)

async function renderGla(version:1|2){
  const {scene:model,animations}=await loadCharacterModel('gla-nova-'+version)
  const acorn=model.getObjectByName('acorn')
  if(acorn)acorn.visible=false
  fitCharacter(model,.90)
  scene.add(model)
  const mixer=new T.AnimationMixer(model)
  const atlas=document.createElement('canvas')
  atlas.width=glaAtlasColumns*side
  atlas.height=Math.ceil(framesPerDirection*8/glaAtlasColumns)*side
  const c=atlas.getContext('2d')!
  const portrait=document.createElement('canvas')
  portrait.width=portrait.height=side
  for(let direction=0;direction<8;direction++){
    model.rotation.y=-direction*Math.PI/4
    for(const [i,name] of glaClips.entries()){
      const clip=animations.find(a=>glaClipKey(a.name)===name)
      if(!clip)throw new Error('Falta el clip '+name)
      const action=mixer.clipAction(clip).reset().play()
      if(acorn)acorn.visible=name==='rosegar'
      for(let frame=0;frame<glaFrames;frame++){
        mixer.setTime(clip.duration*frame/glaFrames)
        renderer.render(scene,camera)
        const index=direction*framesPerDirection+i*glaFrames+frame
        c.drawImage(renderer.domElement,index%glaAtlasColumns*side,Math.floor(index/glaAtlasColumns)*side)
        if(direction===1&&i===0&&frame===0)portrait.getContext('2d')!.drawImage(renderer.domElement,0,0)
      }
      action.stop()
    }
  }
  scene.remove(model)
  return [atlas,portrait].map(image=>image.toDataURL('image/webp',.89).split(',')[1])
}
Object.assign(window,{renderGla})
