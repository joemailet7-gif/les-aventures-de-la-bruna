import { characterVariant, isNewCharacter } from './character-variants'
import { bindNewGla, bindClassicRoc, bindNewRoc, inPlace, loadCharacterModel, newBrunaRig } from './imported-characters'
import { eyelid } from './art-motion'
import { explorerStride } from './bruna-appearance'
import { mapGestureSeconds } from './map-gesture'
import { explorerModel } from './explorer-bruna'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export async function loadModel(name:string){
  if(name==='roc'&&isNewCharacter('roc')){
    try{
      const {scene,animations}=await loadCharacterModel('roc-nou')
      bindNewRoc(scene,animations)
      return new T.Group().add(scene)
    }catch(error){
      console.warn('No s’ha pogut carregar el Roc nou.',error)
    }
  }
  if(name==='gla'&&characterVariant('gla')!=='current'){
    try{
      const {scene,animations}=await loadCharacterModel(characterVariant('gla')==='new'?'gla-nova-1':'gla-nova-2')
      bindNewGla(scene,animations)
      return new T.Group().add(scene)
    }catch(error){
      console.warn('No s’ha pogut carregar el model triat de la Gla.',error)
    }
  }
  const {scene}=await loadCharacterModel(name)
  if(name==='roc')bindClassicRoc(scene)
  return scene
}

export function batchModel(root: T.Object3D) {
  root.updateMatrixWorld(true)
  const batches = new Map<T.Material, Map<string,T.BufferGeometry[]>>()
  root.traverse(o => {
    if (!(o instanceof T.Mesh) || Array.isArray(o.material)) return
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
    g.applyMatrix4(o.matrixWorld)
    // Blender may add UVs to only some meshes that share a material.
    const layout = Object.keys(g.attributes).sort().join(',')
    const byLayout = batches.get(o.material) ?? new Map<string,T.BufferGeometry[]>()
    const batch = byLayout.get(layout) ?? []
    batch.push(g)
    byLayout.set(layout,batch)
    batches.set(o.material,byLayout)
  })
  const result = new T.Group()
  for (const [material, byLayout] of batches) {
    for (const geometries of byLayout.values()) {
      const merged = geometries.length>1 ? mergeGeometries(geometries) : null
      for(const geometry of merged?[merged]:geometries){
        const mesh = new T.Mesh(geometry,material)
        mesh.castShadow = true
        mesh.receiveShadow = true
        result.add(mesh)
      }
      if(merged)geometries.forEach(g=>g.dispose())
    }
  }
  return result
}

function rotation(node: string, axis: T.Vector3, times: number[], angles: number[]) {
  const q = new T.Quaternion()
  const values = angles.flatMap(a=>q.setFromAxisAngle(axis,a).toArray())
  return new T.QuaternionKeyframeTrack(node+'.quaternion',times,values)
}

export function findEyes(model:T.Object3D) {
  return ['blinkL','blinkR'].map(name=>model.getObjectByName(name)).filter(eye=>eye!==undefined)
}

export function explorerWalk(){
  const x=new T.Vector3(1,0,0),z=new T.Vector3(0,0,1)
  const times=Array.from({length:9},(_,i)=>i*explorerStride/8)
  const opposite=(values:number[])=>[...values.slice(4,8),...values.slice(0,5)]
  const thigh=[-.57,-.35,-.04,.25,.47,.42,.05,-.43,-.57]
  const knee=[.11,.2,.14,.06,.16,.73,.92,.5,.11]
  const ankle=[-.06,-.23,-.1,.11,.19,.12,-.29,-.18,-.06]
  const arm=[.36,.29,.08,-.25,-.39,-.26,-.07,.19,.36]
  const elbow=[-.12,-.17,-.18,-.22,-.25,-.29,-.22,-.16,-.12]
  return new T.AnimationClip('Pas exploradora',explorerStride,[
    rotation('legL',x,times,thigh),rotation('legR',x,times,opposite(thigh)),
    rotation('kneeL',x,times,knee),rotation('kneeR',x,times,opposite(knee)),
    rotation('ankleL',x,times,ankle),rotation('ankleR',x,times,opposite(ankle)),
    rotation('armL',x,times,arm),rotation('armR',x,times,opposite(arm)),
    rotation('elbowL',x,times,elbow),rotation('elbowR',x,times,opposite(elbow)),
    rotation('head',z,times,[.025,.033,.015,-.017,-.027,-.03,-.008,.018,.025]),
    rotation('hairTips',x,times,[.012,.008,-.008,-.013,-.009,.008,.013,.012,.012]),
  ])
}

export class Bruna {
  readonly root = new T.Group()
  private mixer:T.AnimationMixer
  private model:T.Object3D
  private standingY:number
  private imported:boolean
  private actions:Record<'idle'|'walk'|'joy',T.AnimationAction>
  private active: 'idle'|'walk'|'joy' = 'idle'
  private cheer = 0
  private clock = .8
  private stride = 0
  private eyes:T.Object3D[]=[]
  private soles:T.Object3D[]=[]
  private foot=new T.Vector3()
  private gaze:T.Vector3|undefined
  private reaching=0
  private reading:number|undefined
  private mapArm=new T.Quaternion()
  private mapAngle=new T.Euler()
  private mapPaper?:T.Mesh
  private readingProp:'map'|'book'='map'
  private mapRight=new T.Vector3()
  private mapLeft=new T.Vector3()
  private reachingArm?:T.Object3D
  private armRest=new T.Quaternion()
  constructor(rig=newBrunaRig()){
    this.root.scale.setScalar(.91)
    this.imported=!!rig
    const model=this.model=rig?.scene??explorerModel()
    this.standingY=model.position.y
    if(rig)for(const side of ['L','R']){
      const grip=new T.Object3D()
      grip.name='hand'+side
      grip.position.set(0,-.184,.026)
      model.getObjectByName('forearm'+side)?.add(grip)
    }
    this.eyes=findEyes(model)
    this.soles=['soleL','soleR'].map(name=>model.getObjectByName(name)).filter(sole=>sole!==undefined)
    this.reachingArm=model.getObjectByName('armR')
    model.name = 'brunaModel'
    this.root.add(model)
    const x=new T.Vector3(1,0,0), z=new T.Vector3(0,0,1)
    const idle=new T.AnimationClip('Espera',2,[
      rotation('head',z,[0,1,2],[0,.08,0]),
      rotation('armL',z,[0,1,2],[0,-.065,0]),
      rotation('armR',z,[0,1,2],[0,.055,0]),
    ])
    const walk=explorerWalk()
    const joy=new T.AnimationClip('Celebració',.92,[
      rotation('armL',z,[0,.27,.53,.92],[0,-2.4,-2.08,0]),
      rotation('armR',z,[0,.27,.53,.92],[0,2.4,2.08,0]),
      rotation('head',x,[0,.28,.55,.92],[0,-.21,-.13,0]),
      new T.VectorKeyframeTrack('brunaModel.position',[0,.16,.38,.6,.92],[0,0,0,0,-.057,0,0,.46,0,0,.04,0,0,0,0]),
    ])
    this.mixer=new T.AnimationMixer(model)
    const clip=(name:string,fallback:T.AnimationClip)=>{
      const animation=rig?.animations.find(item=>item.name===name)
      return this.mixer.clipAction(animation?inPlace(animation,'root'):fallback)
    }
    this.actions={idle:clip('repos',idle),walk:clip('caminar',walk),joy:clip('salt',joy)}
    this.actions.joy.setLoop(T.LoopOnce,1)
    this.actions.joy.clampWhenFinished=true
    this.actions.idle.play()
  }
  celebrate() {
    this.cheer=this.actions.joy.getClip().duration
    if (this.active==='joy') this.actions.joy.reset().play()
  }
  lookAt(point:T.Vector3) { this.gaze=point.clone() }
  readMap(camera?:T.Vector3,prop:'map'|'book'='map'){
    if(camera)this.lookAt(camera)
    this.reading=0
    if(this.mapPaper&&this.readingProp===prop)return
    if(this.mapPaper){
      this.mapPaper.removeFromParent()
      this.mapPaper.geometry.dispose()
      const material=this.mapPaper.material as T.MeshBasicMaterial
      material.map?.dispose()
      material.dispose()
    }
    this.readingProp=prop
    const canvas=document.createElement('canvas')
    canvas.width=128;canvas.height=96
    const c=canvas.getContext('2d')!
    c.fillStyle='#e5bd77';c.fillRect(0,0,128,96)
    c.fillStyle='#ffebaf';c.fillRect(6,5,116,86)
    c.fillStyle='#c79553';c.fillRect(42,4,2,88);c.fillRect(85,4,2,88)
    c.strokeStyle='#588053';c.lineWidth=5;c.setLineDash([5,5])
    c.beginPath();c.moveTo(16,72);c.bezierCurveTo(45,82,41,29,65,39);c.bezierCurveTo(93,56,100,24,112,22);c.stroke()
    if(prop==='book'){
      c.setLineDash([])
      c.fillStyle='#594133';c.fillRect(0,0,128,96)
      c.fillStyle='#e3bd7b';c.fillRect(2,2,124,91)
      c.fillStyle='#476753';c.fillRect(0,4,126,87)
      c.strokeStyle='#edc878';c.lineWidth=3;c.strokeRect(7,11,45,73);c.strokeRect(73,11,45,73)
      c.fillStyle='#2e5042';c.fillRect(57,4,11,87)
      c.fillStyle='#f6d899';c.beginPath()
      c.moveTo(92,27);c.lineTo(98,43);c.lineTo(111,47);c.lineTo(98,53)
      c.lineTo(92,69);c.lineTo(86,53);c.lineTo(78,47);c.lineTo(86,43);c.closePath();c.fill()
    }
    const texture=new T.CanvasTexture(canvas)
    texture.colorSpace=T.SRGBColorSpace
    this.mapPaper=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}))
    this.mapPaper.visible=false
    this.root.add(this.mapPaper)
  }
  endMapReading(){
    if(this.reading===undefined)return
    this.reading=undefined
    if(this.mapPaper)this.mapPaper.visible=false
    this.model.getObjectByName(this.imported?'forearmR':'elbowR')?.quaternion.identity()
    this.model.getObjectByName(this.imported?'forearmL':'elbowL')?.quaternion.identity()
  }
  reachFor(point:T.Vector3){this.lookAt(point);this.reaching=.66}
  private poseMap(elapsed:number){
    const reach=T.MathUtils.smoothstep(elapsed,.03,.29)
    const lift=T.MathUtils.smoothstep(elapsed,.29,.68)
    const open=T.MathUtils.smoothstep(elapsed,.49,.96)
    const right=this.model.getObjectByName('armR')
    const left=this.model.getObjectByName('armL')
    const elbowR=this.model.getObjectByName(this.imported?'forearmR':'elbowR')
    const elbowL=this.model.getObjectByName(this.imported?'forearmL':'elbowL')
    const side=this.imported?-1:1
    right?.quaternion.copy(this.mapArm.setFromEuler(this.mapAngle.set(-(.27*reach+.54*lift),0,side*(-.54*reach+.47*open))))
    left?.quaternion.copy(this.mapArm.setFromEuler(this.mapAngle.set(-.78*open,0,side*.08*open)))
    elbowR?.quaternion.setFromEuler(this.mapAngle.set(-(.43*reach+.58*lift),0,0))
    elbowL?.quaternion.setFromEuler(this.mapAngle.set(-1.01*open,0,0))
    this.model.getObjectByName('head')?.quaternion.copy(this.mapArm.setFromEuler(this.mapAngle.set(.16*reach+.14*lift,0,-.07*(reach-lift))))
    if(!this.mapPaper||!right||!left||elapsed<.3)return
    const palm=(elbow:T.Object3D|undefined,arm:T.Object3D,target:T.Vector3)=>{
      const hand=(elbow??arm).children.find(child=>/^hand[LR]$/.test(child.name)||child.name.startsWith('Mà')&&!child.name.startsWith('Màniga'))
      ;(hand??arm).getWorldPosition(target)
      this.root.worldToLocal(target)
    }
    palm(elbowR,right,this.mapRight)
    palm(elbowL,left,this.mapLeft)
    this.mapPaper.position.copy(this.mapRight).lerp(this.mapLeft,.5*open)
    this.mapPaper.position.z+=.05
    this.mapPaper.position.y+=.055+.05*open
    this.mapPaper.rotation.x=-.48*lift
    this.mapPaper.rotation.z=.52*(1-open)
    this.mapPaper.scale.set(.09+this.mapLeft.distanceTo(this.mapRight)*.89*open,.12+.15*open,1)
    this.mapPaper.visible=true
  }
  update(dt:number,moving:boolean,dx:number,dz:number,reduced=false) {
    const animate=!reduced
    this.clock+=dt
    for(const eye of this.eyes) eye.scale.y=animate?eyelid(this.clock,3.7):1
    this.stride=T.MathUtils.damp(this.stride,moving&&animate?1:0,14,dt)
    this.cheer=Math.max(0,this.cheer-dt)
    const next = this.cheer>0&&animate?'joy':moving&&animate?'walk':'idle'
    if (next !== this.active) {
      this.actions[this.active].fadeOut(.13)
      this.actions[next].reset().fadeIn(.13).play()
      this.active=next
    }
    if(moving) this.gaze=undefined
    if (moving || this.gaze) {
      const desired=moving?Math.atan2(dx,dz):Math.atan2(this.gaze!.x-this.root.position.x,this.gaze!.z-this.root.position.z)
      const angle=Math.atan2(Math.sin(desired-this.root.rotation.y),Math.cos(desired-this.root.rotation.y))
      this.root.rotation.y+=angle*(1-Math.exp(-dt*15))
    }
    if(next!=='joy') this.model.position.y=this.standingY
    const speed=Math.min(1,Math.hypot(dx,dz))
    this.actions.walk.timeScale=this.imported?1.25:.77+.26*speed
    this.mixer.update(animate?dt:0)
    if(this.reachingArm&&this.reaching>0){
      this.reaching=Math.max(0,this.reaching-dt)
      const push=animate?Math.sin((1-this.reaching/.66)*Math.PI):0
      this.armRest.set(Math.sin(-.68*push),0,0,Math.cos(.68*push))
      this.reachingArm.quaternion.multiply(this.armRest)
    }
    if(this.reading!==undefined){
      this.reading=Math.min(mapGestureSeconds,this.reading+dt)
      if(!reduced)this.poseMap(this.reading)
    }
    if(next!=='joy' && this.stride>.001 && this.soles.length) {
      this.model.position.y=this.standingY
      this.root.updateMatrixWorld(true)
      const low=Math.min(...this.soles.map(sole=>{
        sole.getWorldPosition(this.foot)
        return this.foot.y-.049*this.root.scale.y
      }))
      this.model.position.y=(this.root.position.y-low)/this.root.scale.y*this.stride
    }
  }
}
