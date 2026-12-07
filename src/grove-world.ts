import { animateGla, isAnimatedGla, animateClassicRoc, animateRoc, cheerRoc, isAnimatedRoc } from './imported-characters'
import * as T from 'three'
import { Bruna, findEyes, loadModel } from './actors'
import { eyelid } from './art-motion'
import { CompanionTrail, companionScale, type Companion } from './companions'
import { buildGrove } from './grove-art'
import { groveZones, type GroveId } from './grove-def'
import { groundAt, grovePath, groveSurface, highDeck, treeWalk } from './grove-terrain'
import { contactShadow, sunbeams } from './lighting'
import { Movement } from './movement'
import { TransformationSequence } from './transformations'
import { createLanternSprite } from './path-lantern-3d'
import { NightOverlay, lightFrame } from './path-lighting'
import { HandLantern } from './hand-lantern'

const groveLampPositions={
  roures:[[-1.08,5.45],[-1.55,.55],[2.45,-.85]],
  branques:[[-.56,5.36],[-.46,.24],[-.60,-4.64]],
} as const

type Hooks={
  objective:(index:number)=>void;
  exit:()=>void;
  frame:(moving:boolean,dt:number,near:number)=>void;
  error:()=>void;
}
const ease=(x:number)=>x*x*(3-2*x)
const angle=.36
const viewOffset=new T.Vector3(9,15.5,24)
const reunionOffset=new T.Vector3(-4.2,13.6,-24)
const flat=new T.Plane(new T.Vector3(0,1,0),0)
const raised=new T.Plane(new T.Vector3(0,1,0),-highDeck)

function petClip(group:T.Group,id:Companion){
  const model=group.children[0]
  const mixer=new T.AnimationMixer(model)
  const head=model.getObjectByName('head')
  const tail=model.getObjectByName('tail')
  const tracks=(mode:'idle'|'walk'|'joy',time:number)=>{
    const nodes:[[T.Object3D|undefined,number,number],[T.Object3D|undefined,number,number]]=[
      [head,mode==='joy'?-.25:mode==='walk'?.08:(id==='gla'?.19:.29),0],
      [tail,mode==='joy'?.61:mode==='walk'?.31:.28,1],
    ]
    return nodes.flatMap(([node,angle,axis])=>{
      if(!node)return []
      const values=[0,angle,0,-angle*.4,0]
      return [new T.NumberKeyframeTrack(node.name+'.rotation['+(axis?'y':'x')+']',[0,time*.25,time*.48,time*.71,time],values)]
    })
  }
  const limbs:T.Object3D[]=[]
  model.traverse(o=>{if(/^(Potes|Pota|Braç)/i.test(o.name))limbs.push(o)})
  const stride=limbs.flatMap((limb,i)=>{
    const base=limb.position.clone(),side=(i+Number(base.x>0))%2?1:-1
    return [new T.VectorKeyframeTrack(limb.name+'.position',[0,.157,.315,.473,.63],
      [base.x,base.y,base.z,base.x,base.y+(side>0?.055:0),base.z+.09*side,
        base.x,base.y,base.z,base.x,base.y+(side<0?.055:0),base.z-.09*side,base.x,base.y,base.z])]
  })
  const actions={
    idle:mixer.clipAction(new T.AnimationClip('Observa',3.8,tracks('idle',3.8))),
    walk:mixer.clipAction(new T.AnimationClip('Segueix',.63,[...tracks('walk',.63),...stride])),
    joy:mixer.clipAction(new T.AnimationClip('Alegria',.80,tracks('joy',.80))),
  }
  let phase:keyof typeof actions='idle'
  let clock=id==='roc'?.4:1.2
  const eyes=findEyes(model)
  actions.idle.play()
  return {
    update(dt:number,moving:boolean,happy:boolean,reduced:boolean){
      const next=happy?'joy':moving?'walk':'idle'
      if(next!==phase){actions[phase].fadeOut(.14);actions[next].reset().fadeIn(.14).play();phase=next}
      clock+=dt
      mixer.update(reduced?0:dt)
      for(const eye of eyes)eye.scale.y=reduced?1:eyelid(clock,id==='roc'?4.1:3.2)
    },
    dispose(){mixer.stopAllAction();mixer.uncacheRoot(model)},
  }
}
function disposeScene(scene:T.Scene){
  const shapes=new Set<T.BufferGeometry>(),materials=new Set<T.Material>(),textures=new Set<T.Texture>()
  scene.traverse(o=>{
    if(o instanceof T.Mesh){
      shapes.add(o.geometry)
      for(const material of Array.isArray(o.material)?o.material:[o.material])materials.add(material)
    }
  })
  for(const m of materials){
    if(m.userData.groveShared)continue
    for(const value of Object.values(m))if(value instanceof T.Texture)textures.add(value)
    m.dispose()
  }
  for(const shape of shapes)if(!shape.userData.groveShared)shape.dispose()
  textures.forEach(t=>t.dispose())
}

export class GroveWorld{
  private scene=new T.Scene()
  private camera=new T.OrthographicCamera()
  private renderer:T.WebGLRenderer
  private ray=new T.Raycaster()
  private pointer=new T.Vector2()
  private look=new T.Vector3()
  private viewAngle=angle
  private cutscenePath:T.Vector2[]=[]
  private cinematicAngle=0
  private position:T.Vector2
  private movement:Movement
  private hero:Bruna
  private hand=new HandLantern()
  private night:NightOverlay
  private companions:CompanionTrail
  private pets:Record<Companion,T.Group>
  private animations:Record<Companion,ReturnType<typeof petClip>>
  private shadows=Array.from({length:3},()=>contactShadow())
  private renderArt:ReturnType<typeof buildGrove>
  private resizeObserver:ResizeObserver
  private sequence:TransformationSequence<(typeof groveZones)[GroveId]['objectives'][number]>
  private lamps:ReturnType<typeof createLanternSprite>[]
  private buttons:HTMLButtonElement[]
  private overviewButton:HTMLButtonElement
  private exitButton:HTMLButtonElement
  private sun:T.DirectionalLight
  private overview=false
  private ready=false
  private party:readonly Companion[]
  private sceneFocus:'intro'|'ending'|null=null
  private stageTime=0
  private afterProgress?:()=>void
  private frame=0
  private elapsed=0
  private previous=0
  private width=1
  private height=1
  private input=new AbortController()
  private reduced=matchMedia('(prefers-reduced-motion: reduce)').matches

  static async create(host:HTMLElement,id:GroveId,progress:()=>number,party:readonly Companion[],events:Hooks){
    if(!window.WebGL2RenderingContext)throw Error('WebGL 2 no disponible')
    return new GroveWorld(host,id,progress,party,events,await Promise.all(['roc','gla'].map(loadModel)))
  }

  private constructor(private host:HTMLElement,readonly id:GroveId,private progress:()=>number,party:readonly Companion[],private hooks:Hooks,models:T.Group[]){
    this.party=party
    const zone=groveZones[id]
    this.position=new T.Vector2(...zone.start)
    this.sequence=new TransformationSequence<(typeof groveZones)[GroveId]['objectives'][number]>(zone.objectives,progress())
    this.renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
    this.renderer.setClearColor(id==='roures'?'#abbca7':'#819e9e',0)
    this.renderer.outputColorSpace=T.SRGBColorSpace
    this.renderer.toneMapping=T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure=1.09
    this.renderer.shadowMap.enabled=true
    this.renderer.shadowMap.type=T.PCFShadowMap
    this.scene.fog=new T.Fog(id==='roures'?'#abbca7':'#819e9e',31,56)
    this.scene.add(new T.HemisphereLight(id==='roures'?'#fff0cf':'#e2f4dd','#788c83',2.15))
    this.sun=new T.DirectionalLight(id==='roures'?'#ffe0ad':'#fff0cd',2.55)
    this.sun.position.set(-8,16,6);this.sun.castShadow=true
    Object.assign(this.sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40})
    this.sun.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches?1024:1536)
    this.sun.shadow.normalBias=.035;this.sun.shadow.bias=-.0003;this.sun.shadow.intensity=.62
    this.scene.add(this.sun)
    this.renderArt=buildGrove(this.scene,id)
    this.renderArt(this.sequence.amounts,0)
    if(id==='branques')this.scene.add(sunbeams(true))
    this.movement=new Movement(this.position,()=>false,{walkable:(x,z)=>this.walkable(x,z),path:(a,b)=>grovePath(id,a,b,this.walkPhase()),angle})
    this.companions=new CompanionTrail(this.position,(x,z)=>this.walkable(x,z),Math.PI,Math.atan2(viewOffset.x,viewOffset.z))
    this.companions.setCompanions(party)
    this.hero=new Bruna()
    this.hero.root.position.set(this.position.x,groundAt(this.position.x,this.position.y),this.position.y)
    this.scene.add(this.hero.root,...this.shadows)
    this.pets={roc:new T.Group(),gla:new T.Group()}
    for(const [i,name] of (['roc','gla'] as const).entries()){
      this.pets[name].add(models[i]);this.pets[name].scale.setScalar(companionScale[name])
      this.scene.add(this.pets[name])
    }
    this.animations={roc:petClip(this.pets.roc,'roc'),gla:petClip(this.pets.gla,'gla')}
    this.lamps=groveLampPositions[id].map(([x,z],i)=>{
      const h=groveSurface(id,x,z,3)??groundAt(x,z)
      const lamp=createLanternSprite(i+1,.77,x,h,z)
      this.scene.add(lamp.sprite)
      return lamp
    })
    this.look.set(id==='roures'?0:-1,0,5)
    const canvas=this.renderer.domElement
    canvas.setAttribute('aria-label',zone.title+' en 3D. Toca el camí o utilitza el joystick.')
    canvas.setAttribute('role','img')
    host.append(canvas)
    this.night=new NightOverlay(host,progress(),zone.objectives)
    const signal=this.input.signal
    canvas.addEventListener('pointerdown',e=>this.tap(e),{signal})
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hooks.error()},{signal})
    this.buttons=zone.objectives.map((objective,i)=>this.button('grove-point','Juga al repte '+(i+1),()=>this.hooks.objective(i),objective.title))
    this.exitButton=this.button('grove-point','Continua el viatge',()=>this.hooks.exit())
    this.exitButton.dataset.exit='true'
    this.overviewButton=this.button('grove-overview','Vista del bosc',()=>{
      this.overview=!this.overview
      this.overviewButton.textContent=this.overview?'Vista de la Bruna':'Vista del bosc'
      this.overviewButton.setAttribute('aria-pressed',String(this.overview))
    })
    this.resizeObserver=new ResizeObserver(()=>this.resize())
    this.resizeObserver.observe(host);this.resize()
    this.frame=requestAnimationFrame(this.loop)
  }

  private button(style:string,title:string,press:()=>void,label=title){
    const b=document.createElement('button')
    b.type='button';b.className=style;b.textContent=title;b.setAttribute('aria-label',label)
    b.addEventListener('click',press,{signal:this.input.signal});this.host.append(b);return b
  }
  private walkPhase(){
    const n=this.progress()
    return this.reduced||n===0||this.sequence.amounts[n-1]===1?n:n-1
  }
  private walkable(x:number,z:number){return groveSurface(this.id,x,z,this.walkPhase())!==null}
  near(index:number,radius=1.67){
    const target=groveZones[this.id].objectives[index]?.point??groveZones[this.id].exit
    return Math.hypot(this.position.x-target[0],this.position.y-target[1])<radius
  }
  setPaused(value:boolean){this.movement.setPaused(value)}
  setJoystick(x:number,y:number){this.movement.joystick.set(x,y)}
  setCompanions(party:readonly Companion[]){this.party=party;this.companions.setCompanions(party)}
  celebrate(){if(!this.reduced){this.hero.celebrate();cheerRoc(this.pets.roc)}}
  focus(scene:'intro'|'ending'|null){this.sceneFocus=scene}
  finish(after?:()=>void){
    this.afterProgress=after;this.stageTime=0;this.cutscenePath=[]
    if(this.id==='branques'&&this.progress()===3&&!this.reduced){
      this.cutscenePath=[this.position.clone(),...grovePath(this.id,this.position,new T.Vector2(3.15,-7.1),3)]
    }
  }
  private tap(event:PointerEvent){
    if(this.movement.paused||event.button!==0||!event.isPrimary)return
    const box=this.renderer.domElement.getBoundingClientRect()
    this.pointer.set((event.clientX-box.left)*2/box.width-1,1-(event.clientY-box.top)*2/box.height)
    this.ray.setFromCamera(this.pointer,this.camera)
    const samples=this.id==='branques'?[raised,flat]:[flat]
    for(const plane of samples){
      const point=this.ray.ray.intersectPlane(plane,new T.Vector3())
      if(!point)continue
      const surface=groveSurface(this.id,point.x,point.z,this.walkPhase())
      if(surface!==null&&Math.abs(point.y-surface)<.90){
        const step=this.progress(),anchor=groveZones[this.id].objectives[step]?.point
        if(anchor&&this.near(step)&&Math.hypot(point.x-anchor[0]-.38,point.z-anchor[1])<.78){this.hooks.objective(step);return}
        this.movement.setTarget(new T.Vector2(point.x,point.z));return
      }
    }
    const point=this.ray.ray.intersectPlane(flat,new T.Vector3())
    if(point)this.movement.setTarget(new T.Vector2(point.x,point.z))
  }
  private resize(){
    this.width=Math.max(1,this.host.clientWidth);this.height=Math.max(1,this.host.clientHeight)
    const dpr=Math.min(devicePixelRatio,1.5,Math.sqrt(1_400_000/(this.width*this.height)))
    this.renderer.setPixelRatio(dpr);this.renderer.setSize(this.width,this.height)
  }
  readMap(){this.hero?.readMap(this.camera.position)}
  endMapReading(){this.hero?.endMapReading()}
  private toScreen(point:T.Vector3){
    const p=point.project(this.camera)
    return [(p.x+1)*this.width*.5,(1-p.y)*this.height*.5] as const
  }
  private label(button:HTMLButtonElement,x:number,z:number,show:boolean){
    const height=groveSurface(this.id,x,z,3)??groundAt(x,z)
    const [px,py]=this.toScreen(new T.Vector3(x,height+1.46,z))
    button.hidden=!show||px<26||px>this.width-26||py<75||py>this.height-52
    if(button.hidden)return
    button.style.setProperty('--x',px+'px');button.style.setProperty('--y',py+'px')
  }
  private updatePets(dt:number,step:number){
    const hero=this.hero.root.position,localRoc=this.id==='roures'&&!this.party.includes('roc')
    const localGla=this.id==='branques'&&!this.party.includes('gla')
    this.companions.update(this.position,this.movement.paused&&!this.afterProgress?0:dt,this.reduced)
    const poses=new Map(this.companions.entries())
    for(const id of ['roc','gla'] as const){
      const actor=this.pets[id],pose=poses.get(id),isRoc=id==='roc'
      const moveRoc=isRoc&&this.id==='branques'&&step===3&&!!this.afterProgress
      const local=isRoc?localRoc:localGla
      actor.visible=local||!!pose||moveRoc
      if(!actor.visible)continue
      let x=pose?.point.x??(isRoc?1.99:4),z=pose?.point.y??(isRoc?6.03:-7.55)
      let heading=pose?.heading??Math.atan2(hero.x-x,hero.z-z)
      let moving=pose?.moving??false
      if(moveRoc){
        const t=this.reduced?3:Math.min(3,this.stageTime/.74),index=Math.min(2,Math.floor(t)),fraction=ease(t-index)
        const [ax,az]=treeWalk[index],[bx,bz]=treeWalk[index+1]
        x=T.MathUtils.lerp(ax,bx,fraction);z=T.MathUtils.lerp(az,bz,fraction)
        heading=Math.atan2(bx-ax,bz-az);moving=t<3
      }
      if(this.sceneFocus==='ending'){
        if(this.id==='branques'){x=isRoc?3.45:4.04;z=isRoc?-7.55:-7.74;heading=isRoc?1.81:-1.28}
        else if(isRoc){x=1.52;z=-6.29;heading=Math.atan2(hero.x-x,hero.z-z);moving=false}
      }
      const y=groveSurface(this.id,x,z,3)??groundAt(x,z)
      const greeting=this.sceneFocus==='ending'||moveRoc&&!moving
      const hop=(this.reduced||(isRoc?isAnimatedRoc(actor):isAnimatedGla(actor)))?0:moving?Math.abs(Math.sin(this.elapsed*(isRoc?12.7:14.2)))*(isRoc?.084:.12):greeting?Math.abs(Math.sin(this.elapsed*6))*Math.max(0,.23-this.stageTime*.018):0
      actor.position.set(x,y+hop,z)
      const turn=Math.atan2(Math.sin(heading-actor.rotation.y),Math.cos(heading-actor.rotation.y))
      actor.rotation.y+=turn*(1-Math.exp(-dt*13))
      const imported=isRoc?animateRoc(actor,dt,moving,this.reduced,greeting||local):animateGla(actor,dt,moving,this.reduced,greeting)
      if(!imported){
        this.animations[id].update(dt,moving,greeting,this.reduced)
        if(isRoc)animateClassicRoc(actor,dt,moving,this.reduced)
      }
    }
  }
  private loop=(now:number)=>{
    const dt=Math.min(.065,(now-(this.previous||now))*.001)
    this.previous=now;this.elapsed+=dt
    const step=this.progress()
    const last=this.position.clone()
    let moving=false
    if(this.cutscenePath.length>1){
      const t=Math.min(1,this.stageTime/2.88)*(this.cutscenePath.length-1)
      const segment=Math.min(this.cutscenePath.length-2,Math.floor(t))
      this.position.copy(this.cutscenePath[segment]).lerp(this.cutscenePath[segment+1],t-segment)
      moving=last.distanceToSquared(this.position)>.00001
      if(t>=this.cutscenePath.length-1)this.cutscenePath=[]
    }else moving=this.movement.move(dt)
    if(!this.movement.paused||this.afterProgress)this.stageTime+=dt
    if(!this.movement.paused||this.afterProgress)this.sequence.update(step,dt,this.reduced)
    this.renderArt(this.sequence.amounts,this.reduced?0:this.elapsed)
    const hero=this.hero.root.position
    const targetY=groveSurface(this.id,this.position.x,this.position.y,step)??groundAt(this.position.x,this.position.y)
    hero.set(this.position.x,T.MathUtils.damp(hero.y,targetY,16,dt),this.position.y)
    if(this.sceneFocus)this.hero.lookAt(this.pets[this.id==='roures'?'roc':'gla'].position)
    this.hero.update(dt,moving,this.position.x-last.x,this.position.y-last.y,this.reduced)
    this.hand.update(this.hero.root,this.reduced||!moving?0:Math.sin(this.elapsed*9)*.065)
    this.updatePets(dt,step)
    for(const [i,actor] of [this.hero.root,this.pets.roc,this.pets.gla].entries()){
      const sh=this.shadows[i];sh.visible=actor.visible
      const {x,z}=actor.position
      sh.position.set(x,(groveSurface(this.id,x,z,step)??groundAt(x,z))+.014,z)
      sh.scale.setScalar(i===0?1:.7)
    }
    let x=this.overview?0:hero.x*.90,z=this.overview?-.7:hero.z*.87,y=this.overview?(this.id==='branques'?2.5:0):hero.y+.60
    if(this.sceneFocus==='intro'){
      if(this.id==='roures'){x=(hero.x+this.pets.roc.position.x)*.52;z=(hero.z+this.pets.roc.position.z)*.51}
      else {x=1.6;z=-4.6;y=1.65}
    }else if(this.sceneFocus==='ending'){
      x=this.id==='roures'?1.2:3.5;z=this.id==='roures'?-5.94:-7.45;y=this.id==='roures'?-.35:highDeck-.46
    }else if(this.afterProgress&&step===3&&this.id==='branques'&&!this.overview){
      x=this.pets.roc.position.x*.82;z=this.pets.roc.position.z*.84;y=highDeck+.58
    }
    this.look.x=T.MathUtils.damp(this.look.x,x,this.reduced?14:4.2,dt)
    this.look.y=T.MathUtils.damp(this.look.y,y,this.reduced?14:4.2,dt)
    this.look.z=T.MathUtils.damp(this.look.z,z,this.reduced?14:4.2,dt)
    const aspect=this.width/this.height
    const v=this.overview&&!this.sceneFocus?Math.max(19.8,18/aspect):Math.max(this.sceneFocus?8.85:11.8,6.35/aspect)
    const view=this.camera.top>1?T.MathUtils.damp(this.camera.top*2,v,5,dt):v
    Object.assign(this.camera,{left:-view*aspect/2,right:view*aspect/2,top:view/2,bottom:-view/2,near:.1,far:78})
    this.camera.updateProjectionMatrix()
    this.cinematicAngle=T.MathUtils.damp(this.cinematicAngle,this.id==='branques'&&this.sceneFocus?1:0,this.reduced?20:5,dt)
    this.camera.position.copy(this.look).add(viewOffset.clone().lerp(reunionOffset,this.cinematicAngle*.68))
    this.camera.lookAt(this.look);this.camera.updateMatrixWorld()
    this.lamps.forEach((lamp,i)=>lamp.update(i<step,i===step,this.reduced?0:this.elapsed))
    const zone=groveZones[this.id],interactive=!this.movement.paused&&!this.afterProgress
    for(const [i,[x,z]] of groveLampPositions[this.id].entries()){
      this.label(this.buttons[i],x,z,interactive&&i===step&&this.near(i))
    }
    const [ex,ez]=zone.exit
    this.label(this.exitButton,ex,ez,interactive&&step===3&&this.near(3,2))
    this.overviewButton.hidden=!interactive
    this.renderer.render(this.scene,this.camera)
    this.night.update(step,this.movement.paused&&!this.afterProgress?0:dt,this.reduced)
    if(this.sceneFocus)this.night.hide()
    else if(this.night.reveal>0){
      const project=(x:number,z:number,y=0)=>{
        const [sx,sy]=this.toScreen(new T.Vector3(x,y,z))
        return {x:sx,y:sy}
      }
      const start=project(zone.start[0],zone.start[1]),end=project(zone.exit[0],zone.exit[1])
      const frame=lightFrame([project(-9.3,-9.3),project(-9.3,9.3),project(9.3,-9.3),project(9.3,9.3)])
      const [fx,fy]=this.toScreen(this.hand.flame())
      const scale=this.height/view
      this.night.render(this.width,this.height,frame,{x:end.x-start.x,y:end.y-start.y},{x:fx,y:fy},scale,
        groveLampPositions[this.id].map(([x,z],i)=>({at:project(x,z,groveSurface(this.id,x,z,3)??groundAt(x,z)),scale:scale*.77,lit:i<step,active:i===step})),start)
    }else this.night.hide()
    if(!this.ready){this.ready=true;this.host.dataset.groveReady='true'}
    this.frame=requestAnimationFrame(this.loop)
    const near=step<3&&this.near(step)?step:-1
    this.hooks.frame(moving,dt,near)
    if(this.afterProgress&&this.sequence.amounts[step-1]===1&&
       (this.id!=='branques'||step!==3||this.reduced||this.stageTime>2.96)){
      const after=this.afterProgress;this.afterProgress=undefined;after()
    }
  }
  dispose(){
    cancelAnimationFrame(this.frame)
    this.input.abort();this.resizeObserver.disconnect();this.movement.dispose()
    Object.values(this.animations).forEach(clip=>clip.dispose())
    this.lamps.forEach(lamp=>lamp.dispose())
    this.sun.shadow.dispose();disposeScene(this.scene)
    this.renderer.dispose()
    this.night.dispose();this.renderer.domElement.remove()
    this.buttons.forEach(button=>button.remove());this.exitButton.remove();this.overviewButton.remove()
    delete this.host.dataset.groveReady
  }
}
