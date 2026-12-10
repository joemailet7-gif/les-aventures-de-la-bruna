import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { asset, embeddedModel } from './assets'
import { skatingColumns, skatingFrames, skatingGround, skatingMotion, skatingRoutine, skatingSeconds, skatingSpan, skatingStillTime } from './skating-motion'

const modelPath='models/nerine-patinatge.glb'
const characterScale=1.16
const choreographySpeed=1.65

/** Same articulated model for the live compositor, portrait and offline fallback. */
export class NerineModel{
  private scene=new T.Scene()
  private camera=new T.OrthographicCamera(-skatingSpan/2,skatingSpan/2,skatingSpan/2,-skatingSpan/2,.1,24)
  private turn=new T.Group()
  private mixer:T.AnimationMixer
  private actions:Map<string,T.AnimationAction>
  private root:T.Object3D
  private feet:T.Object3D[]
  private box=new T.Box3()
  private lastTime=-1
  private lastSize=0
  private lastPoster=false

  static async create(){
    const loader=new GLTFLoader(),bytes=embeddedModel(modelPath)
    const {scene,animations}=await (bytes?loader.parseAsync(bytes,''):loader.loadAsync(asset(modelPath)))
    try{
      const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
      return new NerineModel(scene,animations,renderer)
    }catch(error){
      release(scene)
      throw error
    }
  }

  private constructor(private model:T.Object3D,animations:T.AnimationClip[],private renderer:T.WebGLRenderer){
    renderer.setClearColor(0,0)
    renderer.toneMapping=T.ACESFilmicToneMapping
    renderer.toneMappingExposure=1.08

    this.turn.add(model)
    this.scene.add(this.turn,new T.HemisphereLight('#fff4e2','#adb1bf',2.1))
    const sun=new T.DirectionalLight('#ffebd0',2.35)
    sun.position.set(-4,7,5);this.scene.add(sun)
    const rim=new T.DirectionalLight('#d1e8ff',1.4)
    rim.position.set(5,3,-4);this.scene.add(rim)
    this.mixer=new T.AnimationMixer(model)
    this.actions=new Map(animations.map(clip=>[clip.name,this.mixer.clipAction(clip)]))
    this.root=model.getObjectByName('nerineRoot')!
    this.feet=['skateL','skateR'].map(name=>model.getObjectByName(name)!)
  }

  get canvas(){return this.renderer.domElement}

  render(time:number,size:number,poster=false){
    if(time===this.lastTime&&size===this.lastSize&&poster===this.lastPoster)return this.canvas
    const next=skatingRoutine.findIndex(({start})=>start>time)
    const index=next<0?skatingRoutine.length-1:next-1
    const phase=skatingRoutine[index],before=skatingRoutine[index-1]
    const blend=T.MathUtils.smoothstep(time-phase.start,0,.42)
    this.mixer.stopAllAction()
    const use=(part:typeof phase,weight:number)=>{
      const action=this.actions.get(part.clip)!
      const seconds=time-part.start+(part.start===0?skatingSeconds-skatingRoutine.at(-1)!.start:0)
      action.reset().play().setEffectiveWeight(weight)
      action.time=part.clip==='lliscament'?seconds%part.duration:Math.min(part.duration,seconds)
    }
    if(before&&blend<1)use(before,1-blend)
    use(phase,before?blend:1)
    this.mixer.update(0)
    this.model.position.y=0
    this.turn.rotation.y=poster?-.26:skatingMotion(time).yaw
    this.turn.updateMatrixWorld(true)
    const surface=Math.min(...this.feet.map(foot=>this.box.setFromObject(foot).min.y))
    this.model.position.y=this.root.position.y-surface
    if(this.lastSize!==size)this.renderer.setSize(size,size,false)
    if(this.lastTime<0||this.lastPoster!==poster){
      const half=poster?.92:skatingSpan/2
      this.camera.left=-half;this.camera.right=half;this.camera.top=half;this.camera.bottom=-half
      this.camera.updateProjectionMatrix()
      const elevation=poster?.16:.56
      const lookY=poster?.76:.78
      this.camera.position.set(0,lookY+8*Math.sin(elevation),8*Math.cos(elevation))
      this.camera.lookAt(0,lookY,0)
    }
    this.renderer.render(this.scene,this.camera)
    this.lastTime=time
    this.lastSize=size
    this.lastPoster=poster
    return this.canvas
  }

  dispose(){
    this.mixer.stopAllAction()
    this.mixer.uncacheRoot(this.model)
    release(this.model)
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}

function release(model:T.Object3D){
  const geometries=new Set<T.BufferGeometry>()
  const materials=new Set<T.Material>()
  model.traverse(part=>{
    if(!(part instanceof T.Mesh))return
    geometries.add(part.geometry)
    for(const material of ([] as T.Material[]).concat(part.material))materials.add(material)
  })
  for(const geometry of geometries)geometry.dispose()
  for(const material of materials)material.dispose()
}

export class NerineSprite{
  private time=0
  private model?:NerineModel
  private atlas?:HTMLImageElement
  private disposed=false
  private readonly onLost=()=>{
    this.model?.canvas.removeEventListener('webglcontextlost',this.onLost)
    this.model?.dispose()
    this.model=undefined
    this.atlas=this.fallback()
  }

  constructor(private fallback:()=>HTMLImageElement,private reduced:boolean){
    void NerineModel.create().then(model=>{
      if(this.disposed){model.dispose();return}
      this.model=model
      model.canvas.addEventListener('webglcontextlost',this.onLost)
    }).catch(()=>{if(!this.disposed)this.atlas=fallback()})
  }

  get seconds(){return this.reduced?skatingStillTime:this.time}
  get pose(){return skatingMotion(this.seconds)}
  get frame(){return Math.floor(this.seconds*skatingFrames/skatingSeconds)%skatingFrames}
  update(dt:number){this.time=(this.time+dt*choreographySpeed)%skatingSeconds}
  dispose(){
    this.disposed=true
    this.model?.canvas.removeEventListener('webglcontextlost',this.onLost)
    this.model?.dispose()
  }

  draw(c:CanvasRenderingContext2D,x:number,y:number,scale:number){
    if(!this.model&&(!this.atlas?.complete||!this.atlas.naturalWidth))return
    const span=scale*characterScale*skatingSpan,left=x-span/2,top=y-span*skatingGround
    const density=c.getTransform().a
    if(left+span<0||top+span<0||left*density>c.canvas.width||top*density>c.canvas.height)return
    const {air}=this.pose
    c.fillStyle='rgba(65,40,35,'+(.24-air*.11)+')'
    c.beginPath()
    c.ellipse(x,y,scale*characterScale*(.245+air*.10),scale*characterScale*(.05+air*.03),0,0,Math.PI*2)
    c.fill()
    if(this.model){
      const size=Math.min(768,Math.ceil(span*density/32)*32)
      const time=Math.floor(this.seconds*30)/30
      c.drawImage(this.model.render(time,size),left,top,span,span)
    }else if(this.atlas){
      const side=this.atlas.naturalWidth/skatingColumns
      c.drawImage(this.atlas,(this.frame%skatingColumns)*side,Math.floor(this.frame/skatingColumns)*side,side,side,left,top,span,span)
    }
  }
}
