import { RocIdleClock } from './roc-idle'
import { animateGla, animateRoc, cheerRoc } from './imported-characters'
import { NightOverlay } from './path-lighting'
import { blocksForestGate, cipherFace, gateCloseup, gateCloseupSeconds, gateLantern, latchSwing, makeForestGate, rocAt } from './forest-gate'
import { beyondForestBridge, forestPickup, ForestDusk, forestDuskShouldStart, forestSkyLook, nearForestPickup } from './forest-dusk'
import { forestSigns, trailFace, signAngle, signCenter, signHeight, signWidth } from './trail-signs'
import { CompanionTrail, companionHop, companionScale, type Companion } from './companions'
import { chestGlow, eyelid } from './art-motion'
import { contactShadow, riverFoam, sunbeams } from './lighting'
import * as T from 'three'
import { forestFireflies, forestStoneScale } from './forest-stones'
import { fireflyArt } from './stone-fireflies'
import { bridgeCartModel } from './bridge-cart'
import { repairX, repairPlankCount } from './bridge-repair'
import { HandLantern } from './hand-lantern'
import { loadModel, batchModel, Bruna, findEyes } from './actors'
import { Bridge } from './bridge'
import { Particles } from './particles'
import { height, walkingHeight, river, bridgeHeight, bridgeZ, onBridge, forestCipher, forestGateSpot, forestGateApproach, forestGateExit, forestExitSign, bridgeCartSite, bridgeCartApproach, chestApproach, chestSpot, bridgeNotice, spawn, places, walkable, type Place } from './land'
import { makeTerrain, makeWater } from './terrain'
import { makeScenery, makeChest } from './scenery'
import { Movement } from './movement'

export interface GameWorld {
  bridge:{readonly ready:boolean}
  setOverview(overview:boolean):void
  setPaused(paused:boolean):void
  setJoystick(x:number,y:number):void
  isNear(place:Place,radius?:number):boolean
  readMap():void
  readAdventureBook():void
  endMapReading():void
  actorScreen(place:Place): {x:number;y:number}
  setCompanions(active:readonly Companion[]):void
  walkTo(place:Place):void
  walkToRoc():void
  readonly forestNightReady:boolean
  celebrate():void
  walkToLantern():void
  nearLantern(radius:number):boolean
  walkThroughGate():void
  walkToGate():void
  returnToGate():void
  tryGate():void
  scriptMovement(active:boolean):void
  takeLantern():void
  repairBridge(solved:number,finish:()=>void):void
  restoreBridge(solved:number):void
  openChest():void
  setVisible(visible:boolean):void
  dispose():void
}
export interface WorldEvents {
  plank: ()=>void
  frame: (dt:number,moving:boolean)=>void
  error: ()=>void
  hasLantern:()=>boolean
  collectLantern:()=>void
  forestStory:()=>boolean
  forestGuideStep:()=>number
  gateOpen:()=>boolean
  cipherSolved:()=>boolean
  rocWaiting:()=>boolean
  meetRoc:()=>void
}

export class World {
  readonly position: T.Vector2
  readonly canvas:HTMLCanvasElement
  readonly bridge:Bridge
  private renderer:T.WebGLRenderer
  private night:NightOverlay
  private dusk=new ForestDusk()
  private scene = new T.Scene()
  private camera = new T.OrthographicCamera()
  private look = new T.Vector3()
  private target = new T.Vector3()
  private offset = new T.Vector3(13.5,15.5,19)
  private ray = new T.Raycaster()
  private terrain:T.Mesh
  private waterTime:{value:number}
  private handLantern=new HandLantern()
  private gateRattle=0
  private gateFocus=0
  private scriptActive=false
  private gate?:ReturnType<typeof makeForestGate>
  private hero:Bruna
  private squirrel:T.Object3D
  private visible=true
  private fox:T.Object3D
  private chest:ReturnType<typeof makeChest>
  private particles=new Particles()
  private landing:T.Mesh
  private movement: Movement
  private time=0
  private previous=0
  private running=true
  private resizeObserver?:ResizeObserver
  private input=new AbortController()
  private paused=false
  private reward=false
  private marked=0
  private width=1
  private screenHeight=1
  private reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  private mobile=matchMedia('(pointer: coarse)').matches
  private wind={value:0}
  private initialOverview=true
  private bridgeCart:ReturnType<typeof bridgeCartModel>
  private waystoneFlies:ReturnType<typeof forestFireflies>
  private flyArt=fireflyArt()
  private shadows=Array.from({length:4},()=>contactShadow())
  private companions:CompanionTrail
  private glow=new T.PointLight('#ffbf69',0,4.8,2)
  private opening=-1
  private foxEyes:T.Object3D[]
  private foxHead:T.Object3D|undefined
  private foxTail:T.Object3D|undefined
  private foxAttention=0
  private foxIdle=new RocIdleClock()
  private beams:T.Group|undefined
  private beamProbe=0
  private beamFrames=0
  private foam:T.MeshStandardMaterial

  static async create(host:HTMLElement,solved:number,reward:boolean,events:WorldEvents,canvas:HTMLCanvasElement,context:WebGL2RenderingContext) {
    const models=await Promise.all(['roc','gla'].map(loadModel))
    return new World(host,models,solved,reward,events,canvas,context)
  }
  private constructor(host:HTMLElement,models:T.Group[],solved:number,reward:boolean,private events:WorldEvents,canvas:HTMLCanvasElement,context:WebGL2RenderingContext) {
    const completed=solved===repairPlankCount
    this.position=(completed?bridgeNotice.clone().add(new T.Vector2(.7,.34)):spawn.clone())
    this.reward=reward
    this.renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true,powerPreference:'high-performance'})
    this.canvas=this.renderer.domElement
    this.night=new NightOverlay(host,0)
    const pickup=events.forestStory()?gateLantern:forestPickup
    this.handLantern.place(this.scene,pickup.x,height(pickup.x,pickup.y),pickup.y)
    if(events.forestStory()){
      this.gate=makeForestGate()
      this.scene.add(this.gate.root,this.gate.lampBase)
    }
    this.handLantern.setVisible(completed)
    this.canvas.setAttribute('aria-label','Bosc en 3D. Toca el camí o mou-te amb les fletxes.')
    this.canvas.setAttribute('role','img')
    this.renderer.setClearColor(0,0)
    this.renderer.outputColorSpace=T.SRGBColorSpace
    this.renderer.toneMapping=T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure=1.22
    this.renderer.shadowMap.enabled=true
    this.renderer.shadowMap.type=T.PCFShadowMap

    const fill=new T.HemisphereLight('#fff1cc','#56666b',2.15)
    this.scene.add(fill)
    const sun=new T.DirectionalLight('#ffe0aa',2.1)
    sun.position.set(-8,13,6)
    sun.castShadow=true
    sun.shadow.mapSize.setScalar(this.mobile?1024:2048)
    sun.shadow.camera.left=-12
    sun.shadow.camera.right=12
    sun.shadow.camera.top=11
    sun.shadow.camera.bottom=-11
    sun.shadow.camera.far=38
    sun.shadow.normalBias=.031
    sun.shadow.bias=-.00028
    sun.shadow.intensity=.71
    this.scene.add(sun)
    const bounce=new T.DirectionalLight('#87c6d7',.65)
    bounce.position.set(8,6,-10)
    this.scene.add(bounce)

    const { top,cliff }=makeTerrain()
    this.terrain=top
    const {water,uniforms}=makeWater()
    this.waterTime=uniforms.uTime
    const [trees,plants]=makeScenery()
    const plantMaterial=plants.material as T.MeshStandardMaterial
    plantMaterial.onBeforeCompile=shader=>{
      shader.uniforms.uWind=this.wind
      shader.vertexShader='uniform float uWind;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\ntransformed.x += sin(position.z*2.4+uWind*1.6+position.x*.8)*.045*max(0.,position.y-.12);')
    }
    this.scene.add(top,cliff,water,trees,plants,this.particles.group,...this.shadows)
    const foam=riverFoam()
    this.scene.add(foam)
    this.foam=foam.material
    if(!this.reduced) {
      this.beams=sunbeams(this.mobile)
      this.beams.visible=false
      this.scene.add(this.beams)
    }

    // La casa és un lloc personal, diferent de les botigues del camí.
    models[1].traverse(object=>{
      if(object instanceof T.Mesh && !Array.isArray(object.material) && object.material.name==='Porta verda'){
        const material=object.material.clone()
        if(material instanceof T.MeshStandardMaterial)material.color.set('#d78ea7')
        object.material=material
      }
    })
    const signs=Object.values(forestSigns).map(sign=>({ ...sign, at:sign.symbol==='arrow'&&events.forestStory()?forestExitSign:sign.at, art:trailFace(sign.title,sign.symbol) }))
    if(events.forestStory())signs.push({at:forestCipher,title:'Final del camí',symbol:'arrow',art:cipherFace()})
    this.waystoneFlies=forestFireflies(completed?events.forestGuideStep():0)
    this.bridgeCart=bridgeCartModel()
    this.scene.add(this.bridgeCart.group)
    for(const sign of signs){
      const group=new T.Group()
      const texture=new T.CanvasTexture(sign.art)
      texture.colorSpace=T.SRGBColorSpace
      const wood=new T.MeshStandardMaterial({color:'#8e5a30',roughness:.94})
      const post=new T.Mesh(new T.CylinderGeometry(.057,.076,1.24,6),wood)
      post.position.y=.58
      const width=signWidth
      const board=new T.Mesh(new T.BoxGeometry(width,signHeight,.105),wood)
      board.position.y=signCenter
      const face=new T.Mesh(new T.PlaneGeometry(width*.986,signHeight*.976),
        new T.MeshStandardMaterial({map:texture,roughness:.88,side:T.FrontSide}))
      face.position.set(0,signCenter,.054)
      post.castShadow=board.castShadow=true
      post.receiveShadow=board.receiveShadow=face.receiveShadow=true
      group.add(post,face,board)
      group.scale.setScalar(sign.at===forestCipher?1:sign.symbol==='arrow'?.74:1)
      const x=sign.at.x
      group.position.set(x,height(x,sign.at.y),sign.at.y)
      group.rotation.y=signAngle
      this.scene.add(group)
    }


    this.hero=new Bruna()
    this.hero.root.rotation.y=.56
    this.fox=models[0]
    this.fox.scale.multiplyScalar(companionScale.roc)
    this.foxEyes=findEyes(this.fox)
    this.foxHead=this.fox.getObjectByName('head')
    this.foxTail=this.fox.getObjectByName('tail')
    this.fox.position.set(bridgeNotice.x,height(bridgeNotice.x,bridgeNotice.y),bridgeNotice.y)
    this.fox.rotation.y=.72
    this.squirrel=models[1]
    this.squirrel.scale.multiplyScalar(companionScale.gla)

    this.squirrel.rotation.y=.75
    this.fox.visible=false
    this.squirrel.visible=false
    this.scene.add(this.hero.root,this.fox,this.squirrel)
    this.bridge=new Bridge(solved)
    this.scene.add(this.bridge.group)
    this.chest=makeChest()
    this.chest.group.position.set(chestSpot.x,height(chestSpot.x,chestSpot.y),chestSpot.y)
    this.chest.group.rotation.y=.33
    this.chest.pivot.rotation.x=reward?-1.22:0
    this.glow.position.copy(this.chest.group.position).add(new T.Vector3(0,.82,0))
    this.chest.group.visible=false
    this.glow.visible=false
    this.scene.add(this.chest.group,this.glow)
    this.landing=new T.Mesh(new T.RingGeometry(.23,.285,32),
      new T.MeshBasicMaterial({color:'#ffe5a4',side:T.DoubleSide,transparent:true,depthWrite:false}))
    this.landing.rotation.x=-Math.PI*.5
    this.landing.visible=false
    this.scene.add(this.landing)
    this.camera.position.copy(this.offset)
    this.camera.lookAt(0,0,0)
    this.hero.root.position.set(this.position.x,walkingHeight(this.position.x,this.position.y,completed),this.position.y)

    this.resize(host)
    this.renderer.render(this.scene,this.camera)
    if(context.isContextLost()) throw new Error('S’ha perdut el context WebGL 2 durant la càrrega.')
    this.movement=new Movement(this.position,()=>this.bridge.ready,undefined,(x,z)=>!!this.gate&&!events.gateOpen()&&blocksForestGate(x,z))
    this.companions=new CompanionTrail(this.position,(x,y)=>walkable(x,y,this.bridge.ready),Math.PI,Math.atan2(this.offset.x,this.offset.z))
    host.prepend(this.canvas)
    this.dusk.mount(host)
    this.resizeObserver=new ResizeObserver(()=>this.resize(host))
    this.resizeObserver.observe(host)
    const signal=this.input.signal
    this.canvas.addEventListener('webglcontextlost',()=>{
      this.dispose()
      this.events.error()
    },{once:true,signal})
    this.canvas.addEventListener('pointerdown',e=>this.clickTerrain(e),{signal})
    requestAnimationFrame(this.loop)
  }

  private resize(host:HTMLElement) {
    this.width=host.clientWidth
    this.screenHeight=host.clientHeight
    const dpr=this.mobile?1.25:1.6
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,dpr,Math.sqrt(1900000/(this.width*this.screenHeight))))
    this.renderer.setSize(this.width,this.screenHeight)
    const aspect=this.width/this.screenHeight
    const view=aspect<.8 ? 13.7 : Math.max(15.15,24.2/aspect)
    this.camera.left=-view*aspect/2
    this.camera.right=view*aspect/2
    this.camera.top=view/2
    this.camera.bottom=-view/2
    this.camera.near=.2
    this.camera.far=90
    this.camera.updateProjectionMatrix()
  }

  screen(at:T.Vector3) {
    const p=at.clone().project(this.camera)
    return {x:(p.x*.5+.5)*this.width,y:(-.5*p.y+.5)*this.screenHeight}
  }
  readMap(){this.hero?.readMap(this.camera.position)}
  readAdventureBook(){this.hero?.readMap(this.camera.position,'book')}
  endMapReading(){this.hero?.endMapReading()}
  actorScreen(place:Place) {
    const p=place==='bridge'?bridgeCartSite:place==='garden'&&this.gate?this.events.cipherSolved()?forestGateSpot:forestCipher:places[place]
    const markerHeight=p===bridgeCartSite?1.14:p===forestGateSpot?1.56:place==='garden'?signCenter:1.24
    return this.screen(new T.Vector3(p.x,height(p.x,p.y)+markerHeight,p.y))
  }

  setOverview(overview:boolean) {this.initialOverview=overview}
  setPaused(paused:boolean) {
    this.paused=paused
    this.movement.setPaused(paused)
  }
  setJoystick(x:number,y:number) {
    if(!this.paused) this.movement.joystick.set(x,y)
  }
  get forestNightReady(){return this.dusk.frame.shade===1&&!this.dusk.frame.staging}
  walkToRoc(){this.movement.setTarget(new T.Vector2(rocAt.x,rocAt.y))}
  walkTo(place:Place){this.movement.setTarget(place==='bridge'?bridgeCartApproach:place==='garden'&&this.gate?this.events.cipherSolved()?forestGateApproach:forestCipher:place==='chest'?chestApproach:places[place])}
  isNear(place:Place,radius?:number){
    if(place==='garden'&&this.gate)return this.position.distanceTo(this.events.cipherSolved()?forestGateApproach:forestCipher)<(radius??1.32)
    if(place==='bridge'&&this.position.distanceTo(bridgeCartSite)<(radius??1.47))return true
    return this.movement.isNear(place,radius)
  }
  private clickTerrain(e:PointerEvent) {
    if(this.paused || this.scriptActive || this.dusk.frame.staging || e.button!==0 || !e.isPrimary) return
    const rect=this.canvas.getBoundingClientRect()
    this.ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),this.camera)
    const deck=new T.Vector3()
    if(this.bridge.ready){
      const ray=this.ray.ray
      let y=bridgeHeight(river(bridgeZ))
      for(let i=0;i<4;i++){
        ray.at((y-ray.origin.y)/ray.direction.y,deck)
        y=bridgeHeight(deck.x)
      }
    }
    const hit=this.ray.intersectObject(this.terrain)[0]
    const at=this.bridge.ready&&onBridge(deck.x,deck.z)?deck:hit?.point
    if(!at)return
    const target=new T.Vector2(at.x,at.z)
    const end=this.movement.setTarget(target)
    if(!end || end.distanceTo(this.position)<.09) return
    this.marked=1.05
    this.landing.position.set(end.x,walkingHeight(end.x,end.y,this.bridge.ready)+.04,end.y)
  }
  setCompanions(active:readonly Companion[]){
    this.companions.setCompanions(active)
  }
  celebrate() {
    this.hero.celebrate()
    cheerRoc(this.fox)
    this.particles.burst(this.hero.root.position.clone().add(new T.Vector3(0,.77,0)))
  }
  repairBridge(solved:number,finish:()=>void){
    if(this.reduced){this.restoreBridge(solved);this.events.plank();finish();return}
    this.bridge.repair.animate(solved,finish)
  }
  restoreBridge(solved:number){
    this.bridge.repair.restore(solved)
    this.bridge.drawRepair()
  }
  openChest() {
    this.reward=true
    this.opening=0
    this.hero.lookAt(this.chest.group.position)
    this.particles.burst(this.chest.group.position.clone().add(new T.Vector3(0,.72,0)),42)
    this.celebrate()
  }
  nearLantern(radius:number){return this.position.distanceTo(gateLantern)<radius}
  walkToLantern(){this.movement.setTarget(this.gate?gateLantern:new T.Vector2(forestPickup.x,forestPickup.y))}
  walkThroughGate(){this.gateFocus=gateCloseupSeconds;this.movement.setTarget(forestGateExit)}
  returnToGate(){
    this.position.copy(forestGateApproach)
    this.dusk.restoreNight()
    this.gate?.update(true,0,true,0)
    this.companions=new CompanionTrail(this.position,(x,z)=>walkable(x,z,true),-2.2,Math.atan2(this.offset.x,this.offset.z))
    this.target.set(forestGateSpot.x,.4,forestGateSpot.y)
    this.hero.lookAt(new T.Vector3(forestGateSpot.x,0,forestGateSpot.y))
  }
  walkToGate(){this.movement.setTarget(forestGateApproach)}
  tryGate(){
    this.gateRattle=1
    this.gateFocus=gateCloseupSeconds
    this.hero.reachFor(new T.Vector3(forestGateSpot.x,height(forestGateSpot.x,forestGateSpot.y)+1,forestGateSpot.y))
  }
  scriptMovement(active:boolean){this.scriptActive=active;this.movement.setScripted(active)}
  takeLantern(){
    this.dusk.grab(this.reduced)
    if(!this.reduced)this.hero.reachFor(new T.Vector3(gateLantern.x,height(gateLantern.x,gateLantern.y)+.58,gateLantern.y))
  }
  setVisible(visible:boolean){this.visible=visible;this.dusk.setVisible(visible);this.previous=0}
  dispose(){
    if(!this.running)return
    this.running=false
    this.input.abort()
    this.movement.dispose()
    this.resizeObserver?.disconnect()
    this.scene.traverse(object=>{
      if(!(object instanceof T.Mesh))return
      object.geometry.dispose()
      const materials=Array.isArray(object.material)?object.material:[object.material]
      for(const material of materials){
        if(material instanceof T.MeshStandardMaterial)material.map?.dispose()
        material.dispose()
      }
    })
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.night.dispose();this.dusk.dispose()
    this.canvas.remove()
  }
  private loop=(now:number)=>{
    if(!this.running) return
    if(!this.visible){requestAnimationFrame(this.loop);return}
    const realDt=(now-(this.previous || now))*.001
    const dt=Math.min(realDt,.065)
    if(this.beams && realDt>0 && realDt<1 && !document.hidden) {
      this.beamProbe+=realDt
      this.beamFrames++
      if(this.beamProbe>=2) {
        const fps=this.beamFrames/this.beamProbe
        this.beams.visible=this.beams.visible?fps>=43:fps>=54
        this.beamProbe=0
        this.beamFrames=0
      }
    }
    this.previous=now
    this.time+=dt
    const moving=this.movement.move(this.dusk.frame.staging?0:dt)
    const p=this.position
    this.waystoneFlies.update(this.bridge.ready?this.events.forestGuideStep():0,this.paused?0:dt,this.reduced)
    this.hero.root.position.set(p.x,walkingHeight(p.x,p.y,this.bridge.ready),p.y)
    this.hero.update(dt,moving,this.movement.direction.x,this.movement.direction.y,this.reduced)
    this.dusk.update(this.bridge.ready&&forestDuskShouldStart(p,!!this.gate,this.events.rocWaiting()),
      this.paused?0:dt,this.reduced,this.events.hasLantern())
    if(!this.paused&&!this.dusk.frame.staging&&this.bridge.ready&&beyondForestBridge(p.x)&&this.events.rocWaiting()&&Math.hypot(p.x-rocAt.x,p.y-rocAt.y)<1.18)this.events.meetRoc()
    if(!this.gate&&!this.paused&&!this.dusk.frame.staging&&this.bridge.ready&&!this.events.hasLantern()&&nearForestPickup(p)){
      this.dusk.grab(this.reduced)
      this.events.collectLantern()
    }
    const carried=this.events.hasLantern()
    const showLamp=this.bridge.ready&&!carried
    this.gateRattle=Math.max(0,this.gateRattle-dt/.62)
    this.gateFocus=Math.max(0,this.gateFocus-dt)
    this.gate?.update(this.events.gateOpen(),dt,this.reduced,this.reduced?0:latchSwing(this.gateRattle))
    this.handLantern.setVisible(carried||showLamp)
    if(carried)this.handLantern.update(this.hero.root,this.reduced||!moving?0:Math.sin(this.time*9)*.075,this.dusk.pickup)
    this.bridge.repair.update(dt,()=>{
      this.events.plank()
      const x=repairX(this.bridge.repair.settled-1)
      this.particles.burst(new T.Vector3(x,bridgeHeight(x),bridgeZ),this.bridge.ready?26:6)
    })
    this.bridge.drawRepair()
    this.bridgeCart.cargo.forEach((plank,i)=>{plank.visible=i<this.bridge.repair.cargo})

    this.chest.pivot.rotation.x=T.MathUtils.damp(this.chest.pivot.rotation.x,this.reward?-1.22:0,6.3,dt)
    const anim=this.reduced?0:this.time
    this.wind.value=anim
    this.waterTime.value=anim
    this.companions.update(p,this.movement.paused?0:dt,this.reduced)
    const poses=this.companions.entries()
    const waiting=this.bridge.ready&&this.events.rocWaiting()
    this.fox.visible=waiting||poses.some(([id])=>id==='roc')
    if(waiting)this.fox.position.set(rocAt.x,height(rocAt.x,rocAt.y),rocAt.y)
    this.squirrel.visible=poses.some(([id])=>id==='gla')
    for(const [id,pose] of poses){
      const actor=id==='roc'?this.fox:this.squirrel
      const at=pose.point
      actor.position.set(at.x,walkingHeight(at.x,at.y,this.bridge.ready),at.y)
      const turn=T.MathUtils.euclideanModulo(pose.heading-actor.rotation.y+Math.PI,2*Math.PI)-Math.PI
      actor.rotation.y+=turn*(1-Math.exp(-dt*13))
    }
    const foxPose=poses.find(([id])=>id==='roc')?.[1]
    const glaPose=poses.find(([id])=>id==='gla')?.[1]
    const attention=Math.hypot(p.x-this.fox.position.x,p.y-this.fox.position.z)<2.45
    this.foxAttention=T.MathUtils.damp(this.foxAttention,attention?1:0,4,dt)
    const rocDt=this.movement.paused?0:dt
    const idle=this.foxIdle.update(rocDt,!!foxPose?.moving,this.reduced)
    const newRoc=animateRoc(this.fox,rocDt,!!foxPose?.moving,this.reduced,attention)
    if(!newRoc&&this.foxTail) this.foxTail.rotation.y=foxPose?.moving?Math.sin(anim*2.1)*.20:idle.tail*(1+this.foxAttention*.2)
    if(!newRoc&&this.foxHead) {
      const relative=Math.atan2(p.x-this.fox.position.x,p.y-this.fox.position.z)-this.fox.rotation.y
      const turn=Math.atan2(Math.sin(relative),Math.cos(relative))
      this.foxHead.rotation.y=T.MathUtils.clamp(turn,-.62,.62)*this.foxAttention
      this.foxHead.rotation.x=foxPose?.moving||this.reduced?0:idle.bow*.58
      this.foxHead.rotation.z=Math.sin(anim*1.6)*.085*(1-idle.bow)
    }
    if(!newRoc)for(const eye of this.foxEyes) eye.scale.y=eyelid(this.time+1.72,4.3)
    const newGla=animateGla(this.squirrel,rocDt,!!glaPose?.moving,this.reduced)
    if(!newGla)this.squirrel.rotation.z=Math.sin(anim*2.2)*.035
    this.foam.opacity=.46+.15*Math.sin(anim*2.4)
    const actors=[this.hero.root,this.fox,this.chest.group,this.squirrel]
    actors.forEach((actor,i)=>{
      const shadow=this.shadows[i]
      const s=[.93,.77*companionScale.roc,1.16,.69*companionScale.gla][i]
      shadow.visible=actor.visible
      shadow.scale.set(s,s*.87,1)
      shadow.position.copy(actor.position)
      shadow.position.y+=.026
    })
    if(!this.reduced){
      if(!newRoc&&foxPose?.moving)this.fox.position.y+=companionHop(foxPose.distance,'roc')
      if(!newGla&&glaPose?.moving)this.squirrel.position.y+=companionHop(glaPose.distance,'gla')
    }
    if(this.opening>=0) {
      this.opening+=dt
      this.glow.intensity=22*chestGlow(this.opening)
      if(this.opening>2.5) this.opening=-1
    }
    this.particles.update(this.time,dt,this.renderer.getPixelRatio(),this.reduced)
    this.marked=Math.max(0,this.marked-dt)
    this.landing.visible=this.marked>0
    this.landing.scale.setScalar(1+(1.05-this.marked)*.7)
    ;(this.landing.material as T.MeshBasicMaterial).opacity=this.marked*.73
    const aspect=this.width/this.screenHeight
    const follow=this.initialOverview ? (aspect<.8?.66:.12) : (aspect<.8?.82:.32)
    const focus=this.events.cipherSolved()?forestGateSpot:forestCipher
    const framing=this.gate&&this.bridge.ready?1-T.MathUtils.smoothstep(p.distanceTo(focus),1.4,3.75):0
    const tx=T.MathUtils.lerp(p.x*follow,focus.x,framing)
    const tz=T.MathUtils.lerp(p.y*follow,focus.y,framing)
    this.target.x=T.MathUtils.damp(this.target.x,tx,3.1,dt)
    this.target.z=T.MathUtils.damp(this.target.z,tz,3.1,dt)
    const closeup=this.reduced?0:gateCloseup(this.gateFocus)
    this.target.y=(aspect<.8?.4:.03)+.63*closeup
    const zoom=1+.43*closeup
    if(this.camera.zoom!==zoom){this.camera.zoom=zoom;this.camera.updateProjectionMatrix()}
    this.camera.position.copy(this.target).add(this.offset)
    this.look.copy(this.target)
    const view=(this.camera.top-this.camera.bottom)/zoom,lift=this.dusk.frame.lift*forestSkyLook
    this.camera.position.y+=view*.36*lift
    this.look.y+=view*.77*lift
    this.camera.lookAt(this.look)
    this.camera.updateMatrixWorld()
    this.renderer.render(this.scene,this.camera)
    const flies=(this.gate||!this.bridge.ready?this.waystoneFlies.swarm(this.reduced?0:this.time):[]).map(fly=>({...fly,
      ...this.screen(new T.Vector3(fly.x,height(fly.x,fly.y)+fly.height*forestStoneScale,fly.y))}))
    this.night.renderForest(this.width,this.screenHeight,this.dusk,this.gate?this.screen(new T.Vector3(forestExitSign.x,height(forestExitSign.x,forestExitSign.y)+.75,forestExitSign.y)):this.actorScreen('garden'),this.screen(this.handLantern.flame()),carried,
      this.screenHeight/view,showLamp,this.screenHeight*.47*lift,
      this.gate&&(!this.events.cipherSolved()||this.events.gateOpen()||closeup>0)?this.actorScreen('garden'):undefined,{art:this.flyArt,flies})
    this.events.frame(dt,moving)
    requestAnimationFrame(this.loop)
  }
}
