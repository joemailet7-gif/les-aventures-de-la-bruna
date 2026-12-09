import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { asset, embeddedModel } from './assets'
import { hockeyElevation, hockeyGround, hockeyLookY, hockeyMotion, hockeyRoutine, hockeySeconds, hockeySpan, hockeyStillTime } from './hockey-motion'

const modelPath='models/benet-hoquei.glb'
const characterScale=1.08
const celebrateBurstSeconds=3.0

/** Mateix model 3D articulat per a la pista en viu i el retrat dels diàlegs d’en Benet. */
export class BenetModel{
  private scene=new T.Scene()
  private camera=new T.OrthographicCamera(-hockeySpan/2,hockeySpan/2,hockeySpan/2,-hockeySpan/2,.1,24)
  private turn=new T.Group()
  private mixer:T.AnimationMixer
  private actions:Map<string,T.AnimationAction>
  private root:T.Object3D
  private feet:T.Object3D[]
  private box=new T.Box3()
  private lastTime=-1
  private lastSize=0
  private lastPoster=false
  private lastCelebrate=-1

  static async create(){
    const loader=new GLTFLoader(),bytes=embeddedModel(modelPath)
    const {scene,animations}=await (bytes?loader.parseAsync(bytes,''):loader.loadAsync(asset(modelPath)))
    try{
      const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
      return new BenetModel(scene,animations,renderer)
    }catch(error){
      release(scene)
      throw error
    }
  }

  private constructor(private model:T.Object3D,animations:T.AnimationClip[],private renderer:T.WebGLRenderer){
    renderer.setClearColor(0,0)
    renderer.toneMapping=T.ACESFilmicToneMapping
    renderer.toneMappingExposure=1.08

    // glTF 2.0 no desa el flag BackSide: invertim la cara dels 29 contorns perquè no tapin la cara ni la roba.
    model.traverse(part=>{
      if(!(part instanceof T.Mesh)||!part.name.includes('_outline'))return
      part.castShadow=false
      part.receiveShadow=false
      for(const material of ([] as T.Material[]).concat(part.material)){
        material.side=T.BackSide
        material.needsUpdate=true
      }
    })
    this.turn.add(model)
    this.scene.add(this.turn,new T.HemisphereLight('#fff5ed','#a4b4cb',2))
    const sun=new T.DirectionalLight('#fff2d6',2.2)
    sun.position.set(-4,7,5);this.scene.add(sun)
    const rim=new T.DirectionalLight('#d1e8ff',1.3)
    rim.position.set(5,3,-4);this.scene.add(rim)
    this.mixer=new T.AnimationMixer(model)
    this.actions=new Map(animations.map(clip=>[clip.name,this.mixer.clipAction(clip)]))
    this.root=model.getObjectByName('Benet')??model
    this.feet=['footL','footR'].map(name=>model.getObjectByName(name)).filter((foot):foot is T.Object3D=>!!foot)
  }

  get canvas(){return this.renderer.domElement}

  render(time:number,size:number,poster=false,celebrateAt?:number){
    const celebrateKey=celebrateAt??-1
    if(time===this.lastTime&&size===this.lastSize&&poster===this.lastPoster&&celebrateKey===this.lastCelebrate)return this.canvas

    this.mixer.stopAllAction()
    let celebrating=false
    if(poster){
      const action=this.actions.get('tocs')??this.actions.values().next().value
      if(action){action.reset().play().setEffectiveWeight(1);action.time=.15}
    }else if(celebrateAt!==undefined){
      celebrating=true
      const action=this.actions.get('celebrar')
      if(action){action.reset().play().setEffectiveWeight(1);action.time=celebrateAt%3.2}
    }else{
      const next=hockeyRoutine.findIndex(({start})=>start>time)
      const index=next<0?hockeyRoutine.length-1:next-1
      const phase=hockeyRoutine[index],before=hockeyRoutine[index-1]
      const blend=T.MathUtils.smoothstep(time-phase.start,0,.35)
      celebrating=phase.clip==='celebrar'||(before?.clip==='celebrar'&&blend<1)
      const use=(part:typeof phase,weight:number)=>{
        const action=this.actions.get(part.clip)
        if(!action)return
        const seconds=time-part.start+(part.start===0?hockeySeconds-hockeyRoutine.at(-1)!.start:0)
        action.reset().play().setEffectiveWeight(weight)
        action.time=part.clip==='patinar'?seconds%part.duration:Math.min(part.duration,seconds)
      }
      if(before&&blend<1)use(before,1-blend)
      use(phase,before?blend:1)
    }

    this.mixer.update(0)
    // Neutralitza la translació i rotació horitzontals cuites al node arrel del GLB
    // perquè la coreografia de hockey-motion.ts situï en Benet dins la pista.
    const hop=celebrating?Math.max(0,this.root.position.y-.055):0
    this.root.position.x=0
    this.root.position.z=0
    this.root.rotation.set(0,0,0)

    this.model.position.y=0
    this.turn.rotation.y=poster?-.32:celebrateAt!==undefined?.12:hockeyMotion(time).yaw
    this.turn.updateMatrixWorld(true)
    const surface=this.feet.length?Math.min(...this.feet.map(foot=>this.box.setFromObject(foot).min.y)):0
    this.model.position.y=hop-surface

    if(this.lastSize!==size)this.renderer.setSize(size,size,false)
    if(this.lastTime<0||this.lastPoster!==poster){
      const half=poster?1.08:hockeySpan/2
      this.camera.left=-half;this.camera.right=half;this.camera.top=half;this.camera.bottom=-half
      this.camera.updateProjectionMatrix()
      const elevation=poster?.20:hockeyElevation
      this.camera.position.set(0,hockeyLookY+8*Math.sin(elevation),8*Math.cos(elevation))
      this.camera.lookAt(0,hockeyLookY,0)
    }
    this.renderer.render(this.scene,this.camera)
    this.lastTime=time
    this.lastSize=size
    this.lastPoster=poster
    this.lastCelebrate=celebrateKey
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
  const textures=new Set<T.Texture>()
  model.traverse(part=>{
    if(!(part instanceof T.Mesh))return
    geometries.add(part.geometry)
    for(const material of ([] as T.Material[]).concat(part.material)){
      materials.add(material)
      if('map' in material&&material.map instanceof T.Texture)textures.add(material.map)
    }
  })
  for(const geometry of geometries)geometry.dispose()
  for(const texture of textures)texture.dispose()
  for(const material of materials)material.dispose()
}

export class BenetSprite{
  private time=0
  private celebrateTimer=0
  private model?:BenetModel
  private atlas?:HTMLImageElement
  private disposed=false
  private readonly onLost=()=>{
    this.model?.canvas.removeEventListener('webglcontextlost',this.onLost)
    this.model?.dispose()
    this.model=undefined
    this.atlas=this.fallback()
  }

  constructor(private fallback:()=>HTMLImageElement,private reduced:boolean){
    void BenetModel.create().then(model=>{
      if(this.disposed){model.dispose();return}
      this.model=model
      model.canvas.addEventListener('webglcontextlost',this.onLost)
    }).catch(()=>{if(!this.disposed)this.atlas=fallback()})
  }

  get seconds(){return this.reduced?hockeyStillTime:this.time}
  get pose(){return hockeyMotion(this.seconds)}
  celebrate(){if(!this.reduced)this.celebrateTimer=celebrateBurstSeconds}
  update(dt:number){
    this.time=(this.time+dt)%hockeySeconds
    if(this.celebrateTimer>0)this.celebrateTimer=Math.max(0,this.celebrateTimer-dt)
  }
  dispose(){
    this.disposed=true
    this.model?.canvas.removeEventListener('webglcontextlost',this.onLost)
    this.model?.dispose()
  }

  draw(c:CanvasRenderingContext2D,x:number,y:number,scale:number){
    if(!this.model&&(!this.atlas?.complete||!this.atlas.naturalWidth))return
    const span=scale*characterScale*hockeySpan,left=x-span/2,top=y-span*hockeyGround
    const density=c.getTransform().a
    if(left+span<0||top+span<0||left*density>c.canvas.width||top*density>c.canvas.height)return
    const {air}=this.pose
    const celebrateHop=this.celebrateTimer>0?Math.max(0,Math.sin((celebrateBurstSeconds-this.celebrateTimer)*Math.PI/celebrateBurstSeconds))*.15:air
    c.fillStyle='rgba(24,49,78,'+(.27-celebrateHop*.11)+')'
    c.beginPath()
    c.ellipse(x,y,scale*characterScale*(.23+celebrateHop*.09),scale*characterScale*(.055+celebrateHop*.025),0,0,Math.PI*2)
    c.fill()
    if(this.model){
      const size=Math.min(768,Math.ceil(span*density/32)*32)
      const time=Math.floor(this.seconds*24)/24
      const celebrateAt=this.celebrateTimer>0?Math.floor((celebrateBurstSeconds-this.celebrateTimer)*24)/24:undefined
      c.drawImage(this.model.render(time,size,false,celebrateAt),left,top,span,span)
    }else if(this.atlas){
      const fallbackSize=scale*2.05
      c.drawImage(this.atlas,x-fallbackSize/2,y-fallbackSize*.97,fallbackSize,fallbackSize)
    }
  }
}

let portraitPromise:Promise<string|undefined>|undefined
export function benetPortraitUrl(){
  return portraitPromise??=(async()=>{
    let model:BenetModel|undefined
    try{
      model=await BenetModel.create()
      return model.render(hockeyStillTime,384,true).toDataURL('image/png')
    }catch{
      return undefined
    }finally{
      model?.dispose()
    }
  })()
}
