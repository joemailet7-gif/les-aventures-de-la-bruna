import { RocIdleClock, rocSniffSeconds } from './roc-idle'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { asset, embeddedModel } from './assets'
import { glaClipKey, glaHopSeconds, glaIdle } from './gla-motion'
import { isNewCharacter } from './character-variants'

const loader=new GLTFLoader()
export async function loadCharacterModel(name:string){
  const path='models/'+name+'.glb',bytes=embeddedModel(path)
  const {scene,animations}=await (bytes?loader.parseAsync(bytes,''):loader.loadAsync(asset(path)))
  scene.traverse(o=>{
    if(o instanceof T.Mesh){o.castShadow=!o.name.endsWith('_outline');o.receiveShadow=o.castShadow}
  })
  return {scene,animations}
}

export function fitCharacter(model:T.Object3D,height:number){
  const bounds=new T.Box3().setFromObject(model)
  const factor=height/(bounds.max.y-bounds.min.y)
  model.scale.multiplyScalar(factor)
  model.position.y-=bounds.min.y*factor
}

type Rig={scene:T.Group;animations:T.AnimationClip[]}
let brunaAsset:Promise<Rig>|undefined
let preparedBruna:Rig|undefined
export async function prepareNewBruna(){
  brunaAsset??=loadCharacterModel('bruna-exploradora-nova').catch(error=>{brunaAsset=undefined;throw error})
  preparedBruna=await brunaAsset
}
export function newBrunaRig(force=false){
  if(!preparedBruna||!force&&!isNewCharacter('bruna'))return
  // Give each scene its own geometry and material handles so scene disposal cannot invalidate another rig.
  const scene=preparedBruna.scene.clone(true)
  const geometries=new Map<T.BufferGeometry,T.BufferGeometry>(),materials=new Map<T.Material,T.Material>()
  const copy=(m:T.Material)=>{
    if(!materials.has(m))materials.set(m,m.clone())
    return materials.get(m)!
  }
  scene.traverse(node=>{
    if(!(node instanceof T.Mesh))return
    if(!geometries.has(node.geometry))geometries.set(node.geometry,node.geometry.clone())
    node.geometry=geometries.get(node.geometry)!
    node.material=Array.isArray(node.material)?node.material.map(copy):copy(node.material)
  })
  fitCharacter(scene,1.79)
  return {scene,animations:preparedBruna.animations}
}

export function inPlace(clip:T.AnimationClip,root:string){
  const animation=clip.clone()
  for(const track of animation.tracks){
    if(track.name!==root+'.position')continue
    for(let i=0;i<track.values.length;i+=3){
      track.values[i]=track.values[0]
      track.values[i+2]=track.values[2]
    }
  }
  return animation
}

type RocMotion={mixer:T.AnimationMixer;actions:Map<string,T.AnimationAction>;active?:T.AnimationAction;idle:RocIdleClock;cheer:number;head?:T.Object3D;tail?:T.Object3D;dip:number;wag:number}
const rocMotions=new WeakMap<T.Object3D,RocMotion>()
export function bindNewRoc(model:T.Object3D,clips:T.AnimationClip[]){
  fitCharacter(model,.98)
  const mixer=new T.AnimationMixer(model)
  const actions=new Map(clips.map(clip=>[clip.name,mixer.clipAction(inPlace(clip,'Roc'))]))
  rocMotions.set(model,{mixer,actions,idle:new RocIdleClock(),cheer:0,dip:0,wag:0,head:model.getObjectByName('head'),tail:model.getObjectByName('tail')})
}
function rocMotion(model:T.Object3D):RocMotion|undefined{
  return rocMotions.get(model)??(model.children.length===1?rocMotion(model.children[0]):undefined)
}
export const isAnimatedRoc=(model:T.Object3D)=>!!rocMotion(model)
export function animateRoc(model:T.Object3D,dt:number,moving:boolean,reduced=false,attention=false){
  const motion=rocMotion(model)
  if(!motion)return false
  motion.head?.rotateX(-motion.dip)
  motion.tail?.rotateY(-motion.wag)
  const idle=motion.idle.update(dt,moving,reduced)
  motion.cheer=Math.max(0,motion.cheer-dt)
  const next=motion.actions.get(reduced?'repos':motion.cheer>0?'salt_alegre':moving?'caminar':idle.sniff!==undefined?'ensumar':attention?'atent':'repos')
  if(next&&motion.active!==next){
    if(reduced)motion.active?.stop()
    else motion.active?.fadeOut(.22)
    next.reset().setEffectiveWeight(1).setEffectiveTimeScale(next.getClip().name==='ensumar'?next.getClip().duration/rocSniffSeconds:1)
    if(motion.active&&!reduced)next.fadeIn(.22)
    next.play()
    motion.active=next
  }
  motion.mixer.update(reduced?0:dt)
  const waiting=!moving&&!reduced&&!motion.cheer
  motion.dip=waiting?idle.bow*.26:0
  motion.wag=waiting?idle.tail:0
  motion.head?.rotateX(motion.dip)
  motion.tail?.rotateY(motion.wag)
  return true
}
export function cheerRoc(model:T.Object3D){
  const motion=rocMotion(model)
  if(motion)motion.cheer=1.65
}

type ClassicRoc={head?:T.Object3D;tail?:T.Object3D;pitch:number;roll:number;idle:RocIdleClock}
const classicRocMotions=new WeakMap<T.Object3D,ClassicRoc>()

export function bindClassicRoc(model:T.Object3D){
  const head=model.getObjectByName('head'),tail=model.getObjectByName('tail')
  classicRocMotions.set(model,{head,tail,pitch:head?.rotation.x??0,roll:tail?.rotation.z??0,idle:new RocIdleClock()})
}

export function animateClassicRoc(model:T.Object3D,dt:number,moving:boolean,reduced:boolean){
  const motion=classicRocMotions.get(model)??classicRocMotions.get(model.children[0])
  if(!motion)return
  const idle=motion.idle.update(dt,moving,reduced)
  if(motion.head)motion.head.rotation.x=motion.pitch+idle.bow*.58
  if(motion.tail)motion.tail.rotation.z=motion.roll+(moving||reduced?0:idle.tail*.67)
}

type GlaMotion={
  mixer:T.AnimationMixer
  actions:Map<string,T.AnimationAction>
  acorn?:T.Object3D
  active?:T.AnimationAction
  idle:number
}
const glaMotions=new WeakMap<T.Object3D,GlaMotion>()

export function bindNewGla(model:T.Object3D,clips:T.AnimationClip[]){
  const acorn=model.getObjectByName('acorn')
  if(acorn)acorn.visible=false
  fitCharacter(model,.90)
  const mixer=new T.AnimationMixer(model)
  const actions=new Map(clips.map(clip=>[glaClipKey(clip.name),mixer.clipAction(inPlace(clip,'Gla'))]))
  glaMotions.set(model,{mixer,actions,acorn,idle:0})
}

function glaMotion(model:T.Object3D):GlaMotion|undefined{
  return glaMotions.get(model)??(model.children.length===1?glaMotion(model.children[0]):undefined)
}
export const isAnimatedGla=(model:T.Object3D)=>!!glaMotion(model)

export function animateGla(model:T.Object3D,dt:number,moving:boolean,reduced=false,greeting=false){
  const motion=glaMotion(model)
  if(!motion)return false
  motion.idle=moving||greeting?0:motion.idle+dt
  const clip=reduced?'repos':greeting?'gest':moving?'saltiro':glaIdle(motion.idle).clip
  const next=motion.actions.get(clip)
  if(next&&next!==motion.active){
    if(reduced)motion.active?.stop()
    else motion.active?.fadeOut(.18)
    next.reset().setEffectiveWeight(1).setEffectiveTimeScale(clip==='saltiro'?next.getClip().duration/glaHopSeconds:1)
    if(clip==='gest'){
      next.setLoop(T.LoopOnce,1)
      next.clampWhenFinished=true
    }
    if(motion.active&&!reduced)next.fadeIn(.18)
    next.play()
    motion.active=next
  }
  if(motion.acorn)motion.acorn.visible=clip==='rosegar'
  motion.mixer.update(reduced?0:dt)
  return true
}
