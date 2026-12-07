import { animateGla, animateClassicRoc, animateRoc, cheerRoc } from './imported-characters'
import * as T from 'three'
import { createLanternStar } from './path-lantern-3d'
import { lanternFlamePose } from './path-lantern'
import { batchModel, Bruna, loadModel } from './actors'
import { CompanionTrail, companionHop, type Companion } from './companions'
import { contactShadow } from './lighting'
import { FireflySprites } from './magic-stone-3d'
import { AutonomousPassageGuide, PassageGuide } from './passage-guide'
import { SenderPreviewHorizon } from './sender-preview-horizon'
import { trailFace } from './trail-signs'
import { HandLantern } from './hand-lantern'
import { nightPassageName } from './interstage'
import { Movement } from './movement'
import { makeNightScenery, nightSky } from './lightwood-scenery'
import { footHeight, ground, lightwoodLampPositions, lightwoodPath, lightwoodWalkable, passageExit, pathSamples, start } from './lightwood-terrain'
import { lightwood } from './lightwood-def'
import { TransformationSequence } from './transformations'

const angle=.34
const cameraOffset=new T.Vector3(8.7,16.6,24.6)
const passageEntrance=[.05,10.52] as const
const previewBackSignOffset=1.06
const finishedScale=[1.02,1.13,1.24]
type PassageOptions={arrival:'north'|'south';back:()=>void;follow:()=>boolean;preview?:boolean}
type PlayerActions={challenge:(step:number)=>void;exit:()=>void;frame:(moving:boolean,dt:number)=>void;error:()=>void}
const standard=(color:string,roughness=.57)=>new T.MeshStandardMaterial({color,roughness})

function lampShape(portable=false){
  const group=new T.Group()
  const bronze=standard('#695046',.48),trim=standard('#ae7950',.39)
  const glass=new T.MeshStandardMaterial({color:'#514b70',emissive:'#ffb345',emissiveIntensity:0,roughness:.36})
  function vessel(points:number[][],mat:T.Material){
    const mesh=new T.Mesh(new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),6),mat)
    mesh.rotation.y=Math.PI/6;group.add(mesh);return mesh
  }
  vessel([[0,-.46],[.22,-.46],[.27,-.38],[.27,-.34],[.22,-.30],[0,-.29]],bronze)
  vessel([[.21,-.365],[.26,-.36],[.26,-.325],[.23,-.32]],trim)
  vessel([[.176,-.33],[.247,-.215],[.267,-.05],[.229,.13],[.174,.225]],glass)
  vessel([[0,.15],[.254,.15],[.317,.191],[.302,.237],[.239,.255],[.151,.38],[.087,.394],[0,.445]],bronze)
  vessel([[.237,.201],[.315,.202],[.307,.23],[.238,.243]],trim)
  for(let i=0;i<6;i++){
    const a=Math.PI*i/3,r=.237
    const line=new T.CatmullRomCurve3([
      new T.Vector3(Math.cos(a)*r,-.33,Math.sin(a)*r),
      new T.Vector3(Math.cos(a)*.272,-.102,Math.sin(a)*.272),
      new T.Vector3(Math.cos(a)*.224,.21,Math.sin(a)*.224),
    ])
    group.add(new T.Mesh(new T.TubeGeometry(line,7,.021,5),bronze))
    const bead=new T.Mesh(new T.SphereGeometry(.034,6,5),trim)
    bead.position.set(Math.cos(a)*.258,.225,Math.sin(a)*.258);group.add(bead)
  }
  const loop=new T.Mesh(new T.TorusGeometry(.107,.021,7,16),trim)
  loop.position.y=.48;group.add(loop)
  const fused=batchModel(group)
  group.traverse(object=>{if(object instanceof T.Mesh)object.geometry.dispose()})
  group.clear()
  fused.traverse(object=>{if(object instanceof T.Mesh){object.castShadow=false;object.receiveShadow=false}})
  group.add(fused)
  if(portable){
    group.scale.setScalar(.36)
    glass.color.set('#f5b462');glass.emissiveIntensity=2.1
  }
  const flame=new T.Group()
  if(!portable){
    glass.transparent=true
    glass.opacity=.64
    glass.depthWrite=false
    const shape=new T.LatheGeometry([[0,0],[.095,.065],[.081,.16],[.037,.23],[0,.325]]
      .map(([r,y])=>new T.Vector2(r,y)),10)
    flame.add(new T.Mesh(shape,new T.MeshBasicMaterial({color:'#ffc05a',toneMapped:false})))
    const core=new T.Mesh(shape,new T.MeshBasicMaterial({color:'#fff1b6',toneMapped:false}))
    core.scale.set(.64,.68,.64);core.position.y=.04;flame.add(core)
    flame.position.y=-.265
    flame.visible=false
    group.add(flame)
  }
  return {group,glass,trim,flame}
}

function glowTexture(){
  const n=64,rgba=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const r=Math.hypot(x-31.5,y-31.5)/31.5,index=(y*n+x)*4
    rgba.set([255,255,255,Math.max(0,1-r)**2.45*255],index)
  }
  const texture=new T.DataTexture(rgba,n,n)
  texture.magFilter=T.LinearFilter;texture.needsUpdate=true
  return texture
}

export class LightwoodWorld{
  private scene=new T.Scene()
  private renderer:T.WebGLRenderer
  private camera=new T.OrthographicCamera()
  private focus=new T.Vector3(0,.35,start[1])
  private movement:Movement
  private position=new T.Vector2(...start)
  private party=new CompanionTrail({x:start[0],y:start[1]},lightwoodWalkable,Math.PI,Math.atan2(cameraOffset.x,cameraOffset.z))
  private pets=new Map<Companion,T.Group>()
  private shadows=Array.from({length:3},()=>contactShadow())
  private hero:Bruna
  private portable?:ReturnType<typeof lampShape>
  private passageLantern?:HandLantern
  private passageGuide?:PassageGuide
  private flySprites?:FireflySprites
  private backButton?:HTMLButtonElement
  private passageSigns:T.CanvasTexture[]=[]
  private handLight=new T.PointLight('#ffb85d',13,6.1,1.6)
  private scenery:ReturnType<typeof makeNightScenery>
  private starGlow=glowTexture()
  private lamps:ReturnType<typeof lampShape>[]
  private lampStars:ReturnType<typeof createLanternStar>[]=[]
  private details:T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>[]=[]
  private sky:ReturnType<typeof nightSky>
  private previewHorizon?:SenderPreviewHorizon
  private ray=new T.Raycaster()
  private plane=new T.Plane(new T.Vector3(0,1,0),-.07)
  private input=new AbortController()
  private resizeObserver:ResizeObserver
  private frame=0
  private previous=0
  private elapsed=0
  private sequence:TransformationSequence<(typeof lightwood.objectives)[number]>
  private markers:HTMLButtonElement[]=[]
  private overviewButton:HTMLButtonElement
  private exitButton:HTMLButtonElement
  private overview=false
  private overviewBlend=0
  private pending:number|'back'|'exit'|null=null
  private animate=!matchMedia('(prefers-reduced-motion: reduce)').matches
  private burstTime=-1
  private sparks:T.Points
  private seed=Array.from({length:106},(_,i)=>[Math.sin(i*1.7)*.8,Math.sin(i*.79)*.8,(i*73%101)/101] as const)
  private disposed=false
  private stopped=false
  private bench=0
  private benchFrames=0
  private width=1
  private height=1
  private pixelLimit=1.45
  private focusObject=new T.Vector3()
  private readProgress:()=>number
  private hooks:PlayerActions

  static async create(host:HTMLElement,completed:()=>number,party:readonly Companion[],hooks:PlayerActions,passage?:PassageOptions){
    const pets=await Promise.all(party.map(loadModel))
    return new LightwoodWorld(host,party.map((id,i)=>[id,pets[i]] as const),completed,hooks,passage)
  }
  private constructor(private host:HTMLElement,pets:readonly (readonly [Companion,T.Group])[],completed:()=>number,hooks:PlayerActions,private passage?:PassageOptions){
    this.readProgress=completed;this.hooks=hooks
    this.sky=nightSky(!!passage)
    if(passage?.preview)this.previewHorizon=new SenderPreviewHorizon()
    if(passage?.arrival==='north'){
      this.position.set(...passageExit)
      this.party=new CompanionTrail(this.position,lightwoodWalkable,0,Math.atan2(cameraOffset.x,cameraOffset.z))
      this.focus.set(this.position.x,.35,this.position.y)
    }
    this.sequence=new TransformationSequence(lightwood.objectives,passage?0:completed())
    this.renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
    if(this.previewHorizon)this.renderer.autoClear=false
    this.renderer.outputColorSpace=T.SRGBColorSpace
    this.renderer.toneMapping=T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure=passage?.92:1.08
    this.renderer.shadowMap.enabled=true
    this.renderer.shadowMap.type=T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate=false
    const moon=new T.DirectionalLight('#b2c3ff',passage?.87:1.21)
    moon.position.set(-8,17,-9);moon.target.position.set(0,0,0)
    moon.castShadow=true
    Object.assign(moon.shadow.camera,{left:-15,right:15,top:16,bottom:-16,near:2,far:49})
    moon.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches?512:1024)
    moon.shadow.normalBias=.045;moon.shadow.bias=-.00046
    moon.shadow.intensity=.57
    this.scene.fog=new T.Fog('#394670',25,65)
    this.scene.add(this.sky,new T.HemisphereLight('#c6d2ff','#61557d',passage?.44:.61),moon,moon.target)
    if(this.previewHorizon)this.sky.visible=false
    this.scenery=makeNightScenery(this.scene,!!passage)
    this.renderer.shadowMap.needsUpdate=true
    this.movement=new Movement(this.position,()=>false,{
      walkable:(x,z)=>lightwoodWalkable(x,z,!!passage),path:(a,b)=>lightwoodPath(a,b,!!passage),angle,
    })
    this.hero=new Bruna()
    this.hero.root.position.set(this.position.x,footHeight(this.position.x,this.position.y),this.position.y)
    this.hero.root.rotation.y=Math.PI
    this.party.setCompanions(pets.map(([id])=>id))
    this.scene.add(this.hero.root,...this.shadows)
    for(const [id,pet] of pets){
      this.pets.set(id,pet);pet.scale.setScalar(id==='roc'?.76:.71);this.scene.add(pet)
    }
    if(passage){
      this.handLight.intensity=16
      this.passageLantern=new HandLantern()
      this.passageLantern.place(this.scene,this.position.x,footHeight(this.position.x,this.position.y),this.position.y)
      this.scene.add(this.handLight)
    }else{
      this.portable=lampShape(true)
      this.portable.group.add(this.handLight)
      const portableGlow=this.halo('#ffa959',.49);portableGlow.position.y=-.03
      this.portable.group.add(portableGlow)
    }
    this.lamps=(passage?[]:lightwoodLampPositions).map(([x,z],i)=>{
      const lamp=lampShape()
      const base=new T.Mesh(new T.DodecahedronGeometry(.54),standard('#6d727c',.94))
      base.position.set(x,ground(x,z)+.09,z);base.scale.set(1,.43,.87)
      const pole=new T.Mesh(new T.LatheGeometry([
        new T.Vector2(.3,0),new T.Vector2(.3,.13),new T.Vector2(.18,.24),new T.Vector2(.105,.43),
        new T.Vector2(.084,1.11),new T.Vector2(.158,1.25),new T.Vector2(.174,1.33),
      ],10),standard(i===2?'#5c5360':'#605057',.89))
      pole.position.set(x,ground(x,z)+.04,z);pole.castShadow=true
      lamp.group.position.set(x,ground(x,z)+1.72,z);lamp.group.scale.setScalar(finishedScale[i])
      const star=createLanternStar()
      star.sprite.position.copy(lamp.group.position).add(new T.Vector3(0,.606*finishedScale[i],0))
      this.lampStars.push(star)
      this.scene.add(base,pole,lamp.group,star.sprite)
      const marker=document.createElement('button')
      marker.type='button';marker.className='lightwood-marker';marker.dataset.lightwoodLamp=String(i+1)
      marker.addEventListener('click',()=>this.use(i),{signal:this.input.signal})
      this.markers.push(marker)
      return lamp
    })
    if(passage){
      const route=[{x:start[0],y:start[1]},...pathSamples.filter(p=>p.z<start[1]&&p.z>passageExit[1]).map(p=>({x:p.x,y:p.z})),{x:passageExit[0],y:passageExit[1]}]
      const Guide=passage.preview?AutonomousPassageGuide:PassageGuide
      this.passageGuide=new Guide(route,passage.arrival==='north')
      this.flySprites=new FireflySprites(this.scene)
      for(const [x,z] of [[-.17,-9.41],[3.36,-9.68]]){
        const lamp=lampShape()
        lamp.glass.opacity=.85
        const base=ground(x,z)
        const pole=new T.Mesh(new T.CylinderGeometry(.066,.09,1.10,8),standard('#6a504d'))
        pole.position.set(x,base+.55,z)
        lamp.group.position.set(x,base+1.40,z)
        lamp.group.scale.setScalar(.78)
        this.scene.add(pole,lamp.group)
      }
      const [entranceX,entranceZ]=passageEntrance
      this.addPassageSign('Cap al bosc','leaf',entranceX+(passage.preview?previewBackSignOffset:0),entranceZ)
      this.addPassageSign('Cap a la vall','arrow',...passageExit)
    }
    for(let i=0;i<(passage?0:22);i++){
      const p=pathSamples[5+i*3], side=i%2===0?1:-1,x=p.x+side*1.18,z=p.z+.11*side
      const light=new T.Mesh(new T.SphereGeometry(.085,8,6),new T.MeshStandardMaterial({color:'#6d5b61',emissive:'#ffa852',emissiveIntensity:0}))
      light.position.set(x,footHeight(x,z)+.28,z)
      const base=new T.Mesh(new T.DodecahedronGeometry(.13),standard('#6f7776',.91))
      base.position.set(x,light.position.y-.19,z);base.scale.y=.74
      this.scene.add(base,light)
      this.details.push(light)
    }
    const pointGeo=new T.BufferGeometry()
    pointGeo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(this.seed.length*3),3))
    pointGeo.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(this.seed.length*3),3))
    this.sparks=new T.Points(pointGeo,new T.PointsMaterial({map:this.starGlow,vertexColors:true,size:4.4,transparent:true,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:false}))
    this.sparks.frustumCulled=false
    this.scene.add(this.sparks)
    const canvas=this.renderer.domElement
    canvas.className='lightwood-canvas';canvas.setAttribute('role','img')
    canvas.setAttribute('aria-label',(passage?nightPassageName:'Bosc de la Llum')+' en 3D. Toca el camí o fes servir les fletxes.')
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();this.hooks.error()},{signal:this.input.signal})
    canvas.addEventListener('pointerdown',event=>{
      if(this.movement.paused||!event.isPrimary||event.button!==0)return
      this.pending=null
      const area=canvas.getBoundingClientRect()
      this.ray.setFromCamera(new T.Vector2((event.clientX-area.left)/area.width*2-1,1-(event.clientY-area.top)/area.height*2),this.camera)
      const p=this.ray.ray.intersectPlane(this.plane,this.focusObject)
      if(p)this.movement.setTarget(new T.Vector2(p.x,p.z))
    },{signal:this.input.signal})
    const exit=document.createElement('button')
    exit.type='button';exit.className=passage?'lightwood-exit night-passage-exit':'lightwood-exit'
    exit.textContent=passage?'Entra a la vall →':'← Surt del bosc'
    exit.hidden=!!passage
    exit.addEventListener('click',()=>{
      if(!passage){this.hooks.exit();return}
      if(this.movement.paused)return
      this.useSign('exit')
    },{signal:this.input.signal})
    if(passage){
      const back=document.createElement('button')
      back.type='button';back.className='lightwood-exit night-passage-exit'
      back.textContent='← Torna al bosc';back.hidden=true
      back.addEventListener('click',()=>{
        if(this.movement.paused)return
        this.useSign('back')
      },{signal:this.input.signal})
      this.backButton=back
    }
    const overview=document.createElement('button')
    overview.type='button';overview.className='lightwood-overview';overview.textContent='Vista del bosc';overview.setAttribute('aria-pressed','false')
    overview.addEventListener('click',()=>{
      this.overview=!this.overview
      overview.setAttribute('aria-pressed',String(this.overview))
      overview.textContent=this.overview?'Vista de la Bruna':'Vista del bosc'
    },{signal:this.input.signal})
    this.exitButton=exit;this.overviewButton=overview
    this.host.append(canvas,...this.markers,exit,...(this.backButton?[this.backButton]:[overview]))
    this.resizeObserver=new ResizeObserver(()=>this.resize())
    this.resizeObserver.observe(host);this.resize()
    this.frame=requestAnimationFrame(this.loop)
  }

  private addPassageSign(title:string,symbol:string,x:number,z:number){
    const y=ground(x,z)
    const wooden=standard('#805835',.86)
    const post=new T.Mesh(new T.CylinderGeometry(.07,.095,1.22,7),wooden)
    post.position.set(x,y+.56,z)
    const map=new T.CanvasTexture(trailFace(title,symbol))
    map.colorSpace=T.SRGBColorSpace
    const sign=new T.Sprite(new T.SpriteMaterial({map,depthTest:true,color:'#c8bcac'}))
    sign.position.set(x,y+1.13,z);sign.scale.set(1.82,.51,1)
    this.passageSigns.push(map)
    this.scene.add(post,sign)
  }

  private halo(color:string,scale:number){
    const sprite=new T.Sprite(new T.SpriteMaterial({map:this.starGlow,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}))
    sprite.scale.setScalar(scale);return sprite
  }
  private resize(){
    this.width=this.host.clientWidth||1;this.height=this.host.clientHeight||1
    ;(this.sky.material as T.ShaderMaterial).uniforms.aspect.value=this.width/this.height
    const resolution=Math.min(devicePixelRatio||1,this.pixelLimit,Math.sqrt(1_030_000/(this.width*this.height)))
    this.renderer.setPixelRatio(resolution)
    this.renderer.setSize(this.width,this.height,false)
  }
  private nearby(index:number){
    const [x,z]=lightwood.objectives[index].point
    return Math.hypot(x-this.position.x,z-this.position.y)<1.68
  }
  use(index:number){
    const active=this.readProgress()
    if(this.passage||this.movement.paused||index!==active)return
    if(this.nearby(index)){this.hooks.challenge(index);return}
    const [x,z]=lightwood.objectives[index].point
    const middle=[1.93,.32]
    const meeting=[[-2.42,5.0],middle,[.15,-7.7]][index]
    const target=this.movement.setTarget(new T.Vector2(...meeting as [number,number]))
    if(target&&Math.hypot(target.x-x,target.y-z)<1.7)this.pending=index
  }
  nearPassageFlies(){return this.passageGuide?.near(this.position)??false}
  readMap(){this.hero?.readMap(this.camera.position)}
  endMapReading(){this.hero?.endMapReading()}
  setPaused(paused:boolean){if(paused!==this.movement.paused)this.movement.setPaused(paused)}
  setJoystick(x:number,y:number){if(x||y)this.pending=null;this.movement.joystick.set(x,y)}
  useSign(target:'back'|'exit'){
    const point=target==='back'?passageEntrance:passageExit
    if(this.signNear(point)){
      if(target==='back')this.passage?.back()
      else this.hooks.exit()
    }else if(this.movement.setTarget(new T.Vector2(...point)))this.pending=target
  }
  private signNear([x,z]:readonly [number,number]){
    return Math.hypot(x-this.position.x,z-this.position.y)<1.6
  }
  private positionSign(button:HTMLButtonElement,[x,z]:readonly [number,number]){
    const signX=x+(this.previewHorizon&&button===this.backButton?previewBackSignOffset:0)
    const p=new T.Vector3(signX,footHeight(signX,z)+1.13,z).project(this.camera)
    button.hidden=this.movement.paused||Math.abs(p.x)>1||Math.abs(p.y)>1
    button.dataset.near=String(this.signNear([x,z]))
    button.style.left=`${Math.max(68,Math.min(this.width-68,(p.x+1)*this.width/2))}px`
    const lift=this.previewHorizon&&button.dataset.near==='true'?36:0
    button.style.top=`${(1-p.y)*this.height/2-lift}px`
  }
  private positionButtons(){
    if(this.passage){
      this.positionSign(this.backButton!,passageEntrance)
      this.positionSign(this.exitButton,passageExit)
      return
    }
    const count=this.readProgress()
    for(const [i,marker] of this.markers.entries()){
      const [x,z]=lightwoodLampPositions[i]
      const p=new T.Vector3(x,ground(x,z)+2.48,z).project(this.camera)
      const visible=Math.abs(p.x)<1.02&&Math.abs(p.y)<.92&&!this.movement.paused
      marker.hidden=!visible
      marker.style.left=`${(p.x+1)*this.width/2}px`
      marker.style.top=`${(1-p.y)*this.height/2}px`
      const state=i<count?'lit':i===count?'next':'waiting'
      if(marker.dataset.state!==state){
        marker.dataset.state=state
        marker.disabled=state!=='next'
        marker.textContent=state==='lit'?'✓':String(i+1)
        marker.setAttribute('aria-label',state==='lit'?`Fanalet ${i+1} encès`:state==='next'?`Fanalet ${i+1} · ${lightwood.objectives[i].title}`:`Fanalet ${i+1} apagat`)
      }
      marker.classList.toggle('near',state==='next'&&this.nearby(i))
    }
  }
  private effects(dt:number){
    const started=this.passage||this.movement.paused?undefined:this.sequence.update(this.readProgress(),dt,!this.animate)
    if(started){
      this.burstTime=this.elapsed
      if(this.animate){this.hero.celebrate();const roc=this.pets.get('roc');if(roc)cheerRoc(roc)}
    }
    for(let i=0;i<this.lamps.length;i++){
      const em=T.MathUtils.smoothstep(this.sequence.amounts[i],0,.27)
      const lamp=this.lamps[i]
      lamp.glass.color.set(i<this.sequence.completed?'#db883e':'#5c5685')
      lamp.glass.emissiveIntensity=em*1.45
      lamp.glass.opacity=.80-em*.44
      const flame=lanternFlamePose(this.animate?this.elapsed:0,i)
      lamp.flame.visible=em>.04
      lamp.flame.scale.setScalar(Math.max(.06,em))
      lamp.flame.scale.y*=flame.height/.245
      lamp.flame.rotation.z=flame.lean*3.3
      this.lampStars[i].update(this.elapsed,i,i===this.sequence.completed,i<this.sequence.completed,!this.animate)
    }
    const [a,b,c]=this.sequence.amounts
    this.scenery.levels.value.set(a,b,c)
    this.scenery.motion.value=this.animate?this.elapsed:0
    if(!this.stopped||this.sequence.amounts.some(value=>value>0&&value<1)){
      this.scenery.flowerGrowth(this.sequence.amounts,this.animate?this.elapsed:0)
    }
    const after=this.elapsed-this.burstTime,last=this.sequence.completed-1
    const finalLight=this.sequence.amounts[2]
    for(let i=0;i<this.details.length;i++){
      const value=T.MathUtils.smoothstep(finalLight,i/28,(i+7)/29)
      this.details[i].material.emissiveIntensity=value*2.55
    }
    const points=this.sparks.geometry.getAttribute('position'),tints=this.sparks.geometry.getAttribute('color')
    const t=this.animate?this.elapsed:0
    const strength=new T.Color()
    this.seed.forEach(([a,b,c],i)=>{
      const wave=this.animate?Math.sin(t*.99+i*.85):0
      if(i>=74&&last>=0&&this.burstTime>=0&&this.animate&&after<2.35){
        const [x,z]=lightwoodLampPositions[last]
        const radius=after*(.73+c*1.73),phi=i*2.4
        points.setXYZ(i,x+Math.cos(phi)*radius,ground(x,z)+1.52+after*(.88+c*.58)-after**2*.37,z+Math.sin(phi)*radius)
        strength.setRGB(1,.61,.24).multiplyScalar(Math.max(0,1-after/2.35)*.86)
      }else{
        const day=i<20?.52:i<55?this.sequence.amounts[1]*.86:this.sequence.amounts[2]*.84
        const x=a*8+Math.sin(t*.64+i)*.41,z=b*12+Math.cos(t*.48-i*2)*.35
        points.setXYZ(i,x,.34+c*2.38+wave*.17,z)
        strength.setRGB(.94,.88,.33).multiplyScalar(day*(.70+.28*wave))
      }
      tints.setXYZ(i,strength.r,strength.g,strength.b)
    })
    points.needsUpdate=tints.needsUpdate=true
  }
  private placeActors(dt:number,moving:boolean){
    this.hero.root.position.set(this.position.x,footHeight(this.position.x,this.position.y),this.position.y)
    this.hero.update(dt,moving,this.movement.direction.x,this.movement.direction.y,!this.animate)
    if(this.passageLantern){
      this.passageLantern.update(this.hero.root,this.animate&&moving?.075*Math.sin(this.elapsed*8):0)
      this.handLight.position.copy(this.passageLantern.flame())
    }
    const portable=this.portable?.group
    let hand=this.hero.root.getObjectByName('handR')
    if(portable&&!hand)this.hero.root.traverseVisible(object=>{if(object.name==='armR'&&!hand||object.name==='elbowR')hand=object})
    if(portable&&hand&&portable.parent!==hand){
      const elbow=hand.name==='elbowR'
      hand.add(portable)
      if(hand.name==='handR')portable.position.set(.025,-.025,.045)
      else portable.position.set(elbow?.085:.119,elbow?-.265:-.448,elbow?.082:.041)
    }
    if(portable?.parent){
      const worldQuaternion=portable.parent.getWorldQuaternion(new T.Quaternion())
      portable.quaternion.copy(worldQuaternion.invert())
      portable.rotateZ(this.animate&&moving?.095*Math.sin(this.elapsed*8):0)
    }
    this.party.update(this.position,this.movement.paused?0:dt,!this.animate)
    const targets=[this.hero.root.position]
    for(const [id,pose] of this.party.entries()){
      const pet=this.pets.get(id)
      if(!pet)continue
      const x=pose.point.x,z=pose.point.y
      const burst=this.sequence.completed===3&&this.burstTime>=0&&this.animate?Math.max(0,Math.sin((this.elapsed-this.burstTime)*7))*.15*Math.max(0,1-(this.elapsed-this.burstTime)/2.1):0
      const idleDt=this.movement.paused?0:dt
      const imported=id==='roc'?animateRoc(pet,idleDt,pose.moving,!this.animate):animateGla(pet,idleDt,pose.moving,!this.animate)
      if(id==='roc'&&!imported)animateClassicRoc(pet,idleDt,pose.moving,!this.animate)
      pet.position.set(x,footHeight(x,z)+burst+(!imported&&this.animate&&pose.moving?companionHop(pose.distance,id):0),z)
      pet.rotation.y=pose.heading
      targets.push(pet.position)
    }
    this.shadows.forEach((shadow,i)=>{
      const p=targets[i]
      shadow.visible=!!p
      if(!p)return
      shadow.position.set(p.x,footHeight(p.x,p.z)+.025,p.z)
      shadow.scale.set(i?.98:1.26,i?.75:1.04,1)
    })
  }
  private updateCamera(dt:number){
    const mix=this.animate?1-Math.exp(-dt*6.5):1
    this.overviewBlend+=(Number(this.overview)-this.overviewBlend)*mix
    const lead=this.passage?Math.max(0,Math.min(3.4,(this.position.y+7.5)*.8))*T.MathUtils.smoothstep(9.55-this.position.y,0,4):0
    this.focus.lerp(new T.Vector3(this.position.x,.46,this.position.y-lead).lerp(new T.Vector3(0,.83,-.35),this.overviewBlend),mix)
    const aspect=this.width/this.height
    if(this.previewHorizon){
      this.focus.z=Math.min(this.focus.z,3.55)
      this.previewHorizon.update(this.focus.x,this.focus.z,aspect)
    }
    if(this.passage)(this.sky.material as T.ShaderMaterial).uniforms.climb.value=T.MathUtils.smoothstep(-this.position.y,1,8)
    this.camera.position.copy(this.focus).add(cameraOffset)
    this.camera.lookAt(this.focus)
    const half=T.MathUtils.lerp(aspect<.8?(this.passage?7.6:8.75):7.65,Math.max(14.3,10.6/aspect),this.overviewBlend)
    Object.assign(this.camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half,near:.1,far:95})
    this.camera.updateProjectionMatrix();this.camera.updateMatrixWorld()
  }
  private loop=(now:number)=>{
    if(this.disposed)return
    const real=(now-(this.previous||now))/1000
    const dt=Math.min(.065,real);this.previous=now
    this.stopped=this.movement.paused
    if(!this.stopped)this.elapsed+=dt
    const moving=this.movement.move(dt)
    if(this.pending!==null&&!this.stopped){
      const target=this.pending
      const near=typeof target==='number'?this.nearby(target):this.signNear(target==='back'?passageEntrance:passageExit)
      if(near){
        this.pending=null
        if(typeof target==='number')this.hooks.challenge(target)
        else this.useSign(target)
      }
    }
    if(this.disposed)return
    this.updateCamera(dt)
    this.placeActors(dt,moving)
    if(this.passageGuide){
      this.passageGuide.update(this.position,this.stopped?0:dt,moving,this.passage?.follow()??false)
      this.flySprites?.update(this.passageGuide.swarm(!this.animate).map(fly=>({...fly,height:fly.height+footHeight(fly.x,fly.y)})))
    }
    this.effects(this.stopped?0:dt)
    this.positionButtons()
    if(this.previewHorizon){
      this.renderer.clear()
      this.renderer.render(this.previewHorizon.scene,this.camera)
    }
    this.renderer.render(this.scene,this.camera)
    this.hooks.frame(moving,this.stopped?0:dt)
    if(real>0&&real<.22&&!this.stopped&&!document.hidden){
      this.bench+=real;this.benchFrames++
      if(this.bench>=2.2){
        if(this.benchFrames/this.bench<33&&this.pixelLimit>1.01){this.pixelLimit=1;this.resize()}
        this.bench=0;this.benchFrames=0
      }
    }
    this.frame=requestAnimationFrame(this.loop)
  }

  dispose(){
    if(this.disposed)return
    this.disposed=true
    cancelAnimationFrame(this.frame);this.input.abort();this.resizeObserver.disconnect();this.movement.dispose()
    const geometry=new Set<T.BufferGeometry>(),materials=new Set<T.Material>()
    this.scene.traverse(object=>{
      if(object instanceof T.Mesh||object instanceof T.Points||object instanceof T.Sprite){
        if(!(object instanceof T.Sprite))geometry.add(object.geometry)
        for(const material of Array.isArray(object.material)?object.material:[object.material])materials.add(material)
      }
      if(object instanceof T.DirectionalLight)object.shadow.dispose()
    })
    geometry.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());this.starGlow.dispose()
    this.lampStars.forEach(star=>star.sprite.material.map?.dispose())
    this.flySprites?.dispose()
    this.previewHorizon?.dispose()
    this.passageSigns.forEach(map=>map.dispose())
    this.renderer.dispose();this.renderer.forceContextLoss()
    this.renderer.domElement.remove();this.markers.forEach(marker=>marker.remove())
    this.exitButton.remove()
    this.backButton?.remove();this.overviewButton.remove()
  }
}
