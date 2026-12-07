import * as T from 'three'
import { roomCameraTarget } from './room-camera'
import { findGridPath } from './navigation'
import { asset } from './assets'
import { brunaFrame } from './bruna-appearance'
import { decorItem, type DecorItem, type Decoration, type DecorSlot } from './decor'

type P3=readonly [number,number,number]
const slotPositions:Record<DecorSlot,P3>={
  'wall-left':[-2.12,2.01,-2.391],
  'wall-middle':[-.40,2.01,-2.391],
  'wall-right':[1.30,2.01,-2.391],
  'wall-side-a':[-3.14,2.01,-1.18],
  'wall-side-b':[-3.14,2.01,.10],
  desk:[1.52,.85,-1.32],
  shelf:[-.09,1.033,-1.75],
  bed:[-2.38,.11,.27],
  cabinet:[0,.13,-1.66],
  table:[1.65,.12,-1.12],
  rug:[.22,.09,.99],
  floor:[2.49,.036,1.35],
  cover:[-2.38,.81,.42],
  pillow:[-2.37,.81,-.31],
  ceiling:[1.50,2.18,-.74],
}
const modes={stars:1,nebula:2,galaxy:3} as const
const clamp=(value:number,min:number,max:number)=>Math.min(max,Math.max(min,value))
const artSpan=9.75
const entry=new T.Vector2(-2.83,1.96)
const roomGrid={step:.18,width:33,depth:29,originX:-2.88,originZ:-2.27}
const heroScale=1.50
const furniture=['rug','bed','cabinet','table'] as const
type FurnitureSlot=typeof furniture[number]
const supports={desk:'table',shelf:'cabinet'} as const
const footprints={
  bed:[-3.14,-1.58,-.97,1.39],
  cabinet:[-.74,.82,-2.28,-1.22],
  table:[.70,2.60,-1.93,-.46],
  floor:[2.14,3.05,.99,1.74],
} as const
type Occluder=readonly [number,number,number,number,number,number]
const furnitureMasks:Partial<Record<FurnitureSlot,readonly Occluder[]>>={
  bed:[[-2.38,.51,.20,1.26,.57,2.04],[-2.38,1.02,-.84,1.2,.80,.12]],
  cabinet:[[-.03,.50,-1.77,1.32,1.00,.75]],
  table:[[1.64,.78,-1.38,1.55,.14,.78],[2.04,.42,-.80,.52,.12,.47]],
}
const beds:Record<string,{width:number;rise:number}>={
  'llit-moli':{width:26,rise:64},'llit-ferro':{width:25,rise:63},'llit-conill':{width:24,rise:63},
  'llit-dosser':{width:27,rise:63},'llit-muntanya':{width:25,rise:62.7},'llit-coet':{width:26,rise:63},
  'llit-selva':{width:25,rise:63},
}
const flatMounts=new Set<DecorSlot>(['rug','cover'])

function productSize(item:DecorItem,ratio:number){
  const limit=item.mount==='rug'?[2.68,2.28]:item.mount==='cover'?[1.13,1.55]:
    item.mount==='floor'?item.id==='mirall-sencer'?[.74,1.49]:item.id==='tenda-exploradora'?[1.28,1.39]:[1.12,.86]:
    item.mount==='cabinet'?[1.49,1.38]:item.mount==='ceiling'?[.86,1.06]:
    item.mount==='pillow'?[.63,.45]:item.kind==='wall'?[1.29,1.06]:[.71,.62]
  const height=Math.min(limit[1],limit[0]/ratio)
  return [height*ratio,height] as const
}

function texture(name:string){
  const tex=new T.TextureLoader().load(asset('illustrat/'+name+'.webp'))
  tex.colorSpace=T.SRGBColorSpace
  return tex
}

function galaxyTexture(spiral=false){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const ctx=canvas.getContext('2d')!
  let noise=18301
  const rand=()=>{noise=(Math.imul(noise,1664525)+1013904223)>>>0;return noise/4294967296}
  const colors=['#665bff','#3989ff','#bb54db','#fd79ca','#3748ce','#638fff']
  ctx.globalCompositeOperation='screen'
  for(let i=0;i<240;i++){
    const x=rand()*512,y=rand()*512
    const vein=Math.sin(x*.012)*95+256
    const radius=21+rand()*82
    const dx=x-256,dy=(y-256)*1.43
    const r=Math.hypot(dx,dy)
    const fade=spiral
      ? Math.exp(-r*r/22000)*(.23+.77*Math.pow(Math.abs(Math.cos(Math.atan2(dy,dx)-r*.024)),5))
      : Math.exp(-Math.pow((y-vein)/133,2))
    const grad=ctx.createRadialGradient(x,y,0,x,y,radius)
    grad.addColorStop(0,colors[i%colors.length])
    grad.addColorStop(1,'#0000')
    ctx.globalAlpha=fade*(.08+rand()*.16)
    ctx.fillStyle=grad
    ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
  }
  return canvas
}

const projectionVertex=`
varying vec3 vWorld;
void main(){
  vWorld=(modelMatrix*vec4(position,1.0)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.0);
}`
const projectionFragment=`
uniform sampler2D clouds;
uniform float strength;
uniform float time;
uniform float style;
uniform vec3 lamp;
varying vec3 vWorld;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  vec3 ray=normalize(vWorld-lamp);
  vec2 uv=vec2(atan(ray.x,ray.z)*.15915+.5,asin(clamp(ray.y,-1.,1.))*.31831+.5);
  uv=uv*vec2(1.35,1.8)+vec2(time*.007,-time*.004);
  vec2 center=fract(uv)-.5;
  float angle=.28+time*.023;
  mat2 rotation=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  vec2 cloudUV=rotation*center+.5;
  if(style>2.5){
    float r=length(center);
    angle+=r*7.;
    cloudUV=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*center*1.35+.5;
  }
  vec3 fog=texture2D(clouds,clamp(cloudUV,0.001,.999)).rgb;
  vec2 p=uv*vec2(128,96);
  vec2 cell=floor(p);
  float seed=hash(cell);
  vec2 local=fract(p)-vec2(.20+.60*hash(cell+2.),.20+.60*hash(cell+7.));
  float d=dot(local,local);
  float core=exp(-d*(110.+80.*seed));
  float rim=exp(-d*32.);
  float star=(core+.28*rim)*smoothstep(.78,.975,seed);
  float edge=smoothstep(-.23,.37,ray.y);
  vec3 blue=vec3(.52,.76,1.);
  vec3 pink=vec3(1.,.57,.85);
  vec3 stars=mix(blue,pink,seed)*star;
  vec3 color=stars*1.3+fog*(style<1.5?.12:style<2.5?1.35:1.65);
  float opacity=clamp(max(max(color.r,color.g),color.b)*strength*edge,0.,.86);
  gl_FragColor=vec4(color/max(.001,max(max(color.r,color.g),color.b)),opacity);
}`

export class DecorRoom {
  private frame=0
  private input=new AbortController()
  private resize:ResizeObserver
  private renderer:T.WebGLRenderer|null=null
  private fallback:CanvasRenderingContext2D|null=null
  private canvas:HTMLCanvasElement
  private scene=new T.Scene()
  private camera=new T.OrthographicCamera()
  private objects=new T.Group()
  private resources:T.Texture[]=[]
  private ambient=new T.HemisphereLight('#fff0e2','#a68bbd',2.05)
  private key=new T.DirectionalLight('#fff0dd',2.1)
  private lamp=new T.PointLight('#83a8ff',0,2.8)
  private projection:T.ShaderMaterial|null=null
  private cloud=galaxyTexture()
  private spiral=galaxyTexture(true)
  private hero:T.Sprite|null=null
  private heroFrames=new Map<string,T.Texture>()
  private pictures=new Map<string,HTMLImageElement>()
  private decoration:Decoration
  private player=entry.clone()
  private route:T.Vector2[]=[]
  private goingOut=false
  private overview=false
  private pan=0
  private panY=0
  private span=0
  private art:HTMLElement
  private furnitureArt=new Map<FurnitureSlot,HTMLImageElement>()
  private furnitureOcclusion=new Map<FurnitureSlot,T.Mesh[]>()
  private contact?:T.CanvasTexture
  private night:HTMLElement
  private door:HTMLButtonElement
  private joystick={x:0,y:0}
  private pressed=new Set<string>()
  private direction=0
  private phase=0
  private dark=0
  private style=2
  private last=0
  private elapsed=0
  private stamp=0
  private placementKey=''
  private reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  private width=0
  private height=0
  private markers:NodeListOf<HTMLElement>

  constructor(private host:HTMLElement,decoration:Decoration,private leave:()=>void){
    this.decoration=decoration
    this.canvas=host.querySelector('canvas')!
    this.markers=host.querySelectorAll('[data-room-slot]')
    this.art=host.querySelector('.room-art')!
    this.night=host.querySelector('.room-night')!
    this.door=host.querySelector('.room-door')!
    try{
      const gl=this.canvas.getContext('webgl2',{alpha:true,antialias:true})
      if(gl){
        this.renderer=new T.WebGLRenderer({canvas:this.canvas,context:gl})
        this.renderer.setClearColor('#000000',0)
        this.renderer.outputColorSpace=T.SRGBColorSpace
        this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
      }
    }catch{}
    if(!this.renderer)this.fallback=this.canvas.getContext('2d')
    this.camera.position.set(7.56,7.7,10.48)
    this.camera.lookAt(-.24,1.15,-.40)
    this.camera.near=.1
    this.camera.far=45
    if(this.renderer)this.build()
    this.update(decoration)
    this.resize=new ResizeObserver(()=>this.size())
    this.resize.observe(host)
    this.size()
    if(!this.reduced)this.walkTo(new T.Vector2(-1.94,1.99))
    const signal=this.input.signal
    const arrows=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']
    window.addEventListener('keydown',e=>{
      if(!arrows.includes(e.key)||e.metaKey||e.ctrlKey||e.altKey)return
      e.preventDefault()
      this.pressed.add(e.key)
    },{signal})
    window.addEventListener('keyup',e=>this.pressed.delete(e.key),{signal})
    window.addEventListener('blur',()=>{this.pressed.clear();this.setJoystick(0,0)},{signal})
    this.canvas.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary)return
      const rect=this.canvas.getBoundingClientRect()
      const ndc=new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2)
      const ray=new T.Raycaster()
      ray.setFromCamera(ndc,this.camera)
      const hit=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3())
      if(hit&&hit.x>=-3.20&&hit.x<=3.22&&hit.z>=-2.33&&hit.z<=2.83)this.walkTo(new T.Vector2(hit.x,hit.z))
    },{signal})
    this.frame=requestAnimationFrame(this.loop)
  }

  private box(w:number,h:number,d:number,color:string,x:number,y:number,z:number,parent:T.Object3D=this.scene){
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.76}))
    mesh.position.set(x,y,z)
    parent.add(mesh)
    return mesh
  }

  private build(){
    this.scene.add(this.ambient,this.key,this.lamp,this.objects)
    this.key.position.set(2,7,3)
    const maskMaterial=new T.MeshBasicMaterial({colorWrite:false})
    const addMask=([x,y,z,w,h,d]:Occluder)=>{
      const mask=new T.Mesh(new T.BoxGeometry(w,h,d),maskMaterial)
      mask.position.set(x,y,z)
      mask.renderOrder=-10
      this.scene.add(mask)
      return mask
    }
    addMask([2.6,2.23,-2.40,1.00,1.24,.12])
    for(const slot of furniture)this.furnitureOcclusion.set(slot,(furnitureMasks[slot]??[]).map(addMask))
    const cloudTexture=new T.CanvasTexture(this.cloud)
    cloudTexture.colorSpace=T.SRGBColorSpace
    this.resources.push(cloudTexture)
    this.projection=new T.ShaderMaterial({vertexShader:projectionVertex,fragmentShader:projectionFragment,
      uniforms:{clouds:{value:cloudTexture},strength:{value:0},time:{value:0},style:{value:2},lamp:{value:new T.Vector3()}},
      transparent:true,depthWrite:false,side:T.DoubleSide})
    const shade=document.createElement('canvas')
    shade.width=shade.height=48
    const brush=shade.getContext('2d')!,glow=brush.createRadialGradient(24,24,3,24,24,24)
    glow.addColorStop(0,'#55351f85');glow.addColorStop(1,'#55351f00')
    brush.fillStyle=glow;brush.fillRect(0,0,48,48)
    this.contact=new T.CanvasTexture(shade)
    const surface=(w:number,h:number,x:number,y:number,z:number,rx=0,ry=0)=>{
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),this.projection!)
      mesh.position.set(x,y,z)
      mesh.rotation.set(rx,ry,0)
      this.scene.add(mesh)
    }
    surface(6.47,3.22,0,1.66,-2.484)
    surface(5.15,3.22,-3.235,1.66,.12,0,Math.PI/2)
    surface(6.5,.56,0,3.375,-2.28,-Math.PI/2)
    surface(.44,4.95,-3.14,3.375,.39,-Math.PI/2)
    this.hero=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false}))
    this.hero.scale.set(1.15*heroScale,1.15*heroScale,1)
    this.scene.add(this.hero)
  }

  position(){return this.player.clone()}
  restorePosition(position:T.Vector2){this.route=[];this.player.copy(position);this.frameRoom(1,true)}
  setJoystick(x:number,y:number){this.joystick={x,y}}
  update(decoration:Decoration){
    this.decoration=decoration
    const key=JSON.stringify(decoration.placed)
    if(key===this.placementKey)return
    this.placementKey=key
    for(const slot of furniture){
      const id=decoration.placed[slot],variant=slot==='bed'&&id?beds[id]:undefined
      for(const mesh of this.furnitureOcclusion.get(slot)??[])mesh.visible=id===slot||!!variant
      let layer=this.furnitureArt.get(slot)
      if(id!==slot&&!variant){layer?.remove();continue}
      if(!layer){
        layer=new Image()
        layer.alt=''
        layer.className='room-furniture'
        layer.dataset.furniture=slot
        this.furnitureArt.set(slot,layer)
      }
      if(layer.dataset.product!==id){
        layer.dataset.product=id
        layer.classList.toggle('room-bed-variant',!!variant)
        layer.style.setProperty('--bed-width',(variant?.width??100)+'%')
        layer.style.setProperty('--bed-foot',(variant?.rise??100)+'%')
        layer.src=asset('illustrat/'+(variant?'shop-'+id:'bedroom-'+slot)+'.webp')
      }
      this.art.append(layer)
    }
    this.route=[]
    this.repositionIfBlocked()
    this.frameRoom(1,true)
    if(!this.renderer)return
    const stamp=++this.stamp
    for(const object of [...this.objects.children])if(object.userData.ownedMesh)this.clean(object)
    this.objects.clear()
    for(const [slot,id] of Object.entries(decoration.placed)){
      const item=decorItem(id)
      if(!item)continue
      const mount=slot as DecorSlot
      const [x,y,z]=this.slotPoint(mount)
      if(item.collection==='posters'){
        const frame=new T.Group()
        frame.userData.ownedMesh=true
        this.box(.85,1.13,.09,'#5c3b59',0,0,0,frame)
        this.box(.787,1.066,.047,'#caa465',0,0,.049,frame)
        const photo=texture(item.image)
        const art=new T.Mesh(new T.PlaneGeometry(.736,1.012),new T.MeshStandardMaterial({map:photo,roughness:.91}))
        art.position.z=.076
        frame.add(art)
        frame.position.set(x,y,z)
        if(slot.startsWith('wall-side-'))frame.rotation.y=Math.PI/2
        this.objects.add(frame)
      }else if(item.image.startsWith('shop-')&&mount!=='bed'){
        this.placeRaster(item,mount,stamp)
      }
    }
  }

  private placeRaster(item:DecorItem,slot:DecorSlot,stamp:number){
    const image=this.image(item.image)
    const add=()=>{
      if(this.stamp!==stamp||this.input.signal.aborted||!image.naturalWidth)return
      const [x,y,z]=this.slotPoint(slot)
      const [w,h]=productSize(item,image.naturalWidth/image.naturalHeight)
      const map=new T.Texture(image);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
      if(item.kind==='wall'||flatMounts.has(slot)){
        const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.20}))
        mesh.position.set(x,y,z)
        if(flatMounts.has(slot))mesh.rotation.x=-Math.PI/2
        if(slot.startsWith('wall-side-'))mesh.rotation.y=Math.PI/2
        mesh.userData.ownedMesh=true;this.objects.add(mesh)
        return
      }
      if(this.contact&&slot!=='ceiling'){
        const shadow=new T.Mesh(new T.PlaneGeometry(w*.91,w*.54),new T.MeshBasicMaterial({map:this.contact,transparent:true,depthWrite:false}))
        shadow.rotation.x=-Math.PI/2;shadow.position.set(x,y+.009,z)
        shadow.userData.ownedMesh=true;this.objects.add(shadow)
      }
      const prop=new T.Sprite(new T.SpriteMaterial({map,alphaTest:.18,transparent:false}))
      prop.center.set(.5,.052)
      prop.position.set(x,y,z)
      prop.scale.set(w,h,1)
      prop.userData.ownedMesh=true;this.objects.add(prop)
    }
    if(image.complete)add()
    else image.addEventListener('load',add,{once:true})
  }

  private size(){
    this.width=this.host.clientWidth
    this.height=this.host.clientHeight
    if(!this.width||!this.height)return
    if(this.renderer)this.renderer.setSize(this.width,this.height,false)
    else {this.canvas.width=this.width;this.canvas.height=this.height}
    this.frameRoom(1,true)
  }

  toggleOverview(){
    this.overview=!this.overview
    this.frameRoom(1,true)
    return this.overview
  }

  private frameRoom(dt:number,force=false){
    if(!this.width||!this.height)return
    this.camera.updateMatrixWorld()
    const up=new T.Vector3().setFromMatrixColumn(this.camera.matrixWorld,1)
    const playerY=new T.Vector3(this.player.x,0,this.player.y).sub(new T.Vector3(-.24,1.15,-.40)).dot(up)
    const target=roomCameraTarget(this.width,this.height,this.overview,this.player.x,this.player.y,playerY)
    const factor=this.reduced?1:Math.min(1,dt*7)
    const pan=this.pan+(target.x-this.pan)*factor
    const panY=this.panY+(target.y-this.panY)*factor
    if(!force&&Math.abs(pan-this.pan)<.003&&Math.abs(panY-this.panY)<.003&&target.span===this.span)return
    this.pan=pan
    this.panY=panY
    this.span=target.span
    this.camera.left=pan-target.viewWidth/2
    this.camera.right=pan+target.viewWidth/2
    this.camera.top=panY+target.span/2
    this.camera.bottom=panY-target.span/2
    this.camera.updateProjectionMatrix()
    this.camera.updateMatrixWorld()
    const artSize=this.height*artSpan/target.span
    this.art.style.width=this.art.style.height=artSize+'px'
    this.art.style.left=(this.width/2-pan*this.width/target.viewWidth)+'px'
    this.art.style.top=(this.height/2+panY*this.height/target.span)+'px'
    const [doorX,doorY]=this.point([-2.96,1.05,1.96])
    this.door.style.left=doorX+'px'
    this.door.style.top=doorY+'px'
    this.door.style.setProperty('--door-size',artSize*.20+'px')
    for(const marker of this.markers){
      const slot=marker.dataset.roomSlot as DecorSlot
      const [x,y,z]=this.slotPoint(slot)
      const p=this.point(slot.startsWith('wall')?[x,y-.59,z]:[x+.34,y,z+.27])
      marker.style.left=p[0]+'px'
      marker.style.top=p[1]+'px'
    }
  }

  private point(pos:P3){
    const v=new T.Vector3(...pos).project(this.camera)
    return [(v.x+1)*this.width/2,(1-v.y)*this.height/2] as const
  }

  private slotPoint(slot:DecorSlot):P3{
    const position=slotPositions[slot]
    if((slot==='desk'||slot==='shelf')&&!this.decoration.placed[supports[slot]])
      return [position[0],.04,position[2]]
    return position
  }

  private walkable=(x:number,z:number)=>{
    if(x< -2.97||x>3.11||z< -2.26||z>2.71)return false
    return !(Object.entries(footprints) as [FurnitureSlot,readonly number[]][]).some(([slot,[left,right,back,front]])=>
      this.decoration.placed[slot]&&x>left&&x<right&&z>back&&z<front)
  }

  private repositionIfBlocked(){
    if(this.walkable(this.player.x,this.player.y))return
    let closest=entry
    let distance=Infinity
    for(let row=0;row<roomGrid.depth;row++)for(let col=0;col<roomGrid.width;col++){
      const x=roomGrid.originX+col*roomGrid.step
      const z=roomGrid.originZ+row*roomGrid.step
      const squared=(x-this.player.x)**2+(z-this.player.y)**2
      if(squared>=distance||!this.walkable(x,z))continue
      closest=new T.Vector2(x,z)
      distance=squared
    }
    this.player.copy(closest)
  }

  private walkTo(position:T.Vector2){
    this.goingOut=false
    this.route=findGridPath(this.player,position,this.walkable,roomGrid)
  }

  exitThroughDoor(){
    this.walkTo(entry)
    this.goingOut=true
  }

  private move(dt:number){
    const dx=this.joystick.x+Number(this.pressed.has('ArrowRight'))-Number(this.pressed.has('ArrowLeft'))
    const dz=this.joystick.y+Number(this.pressed.has('ArrowDown'))-Number(this.pressed.has('ArrowUp'))
    const direction=new T.Vector2()
    const manual=Math.hypot(dx,dz)>.08
    if(manual){
      this.route=[]
      this.goingOut=false
      direction.set(dx*.813+dz*.582,dz*.813-dx*.582).clampLength(0,1).multiplyScalar(dt*2.75)
    }else{
      while(this.route.length&&this.player.distanceToSquared(this.route[0])<.00001)this.route.shift()
      if(!this.route.length)return false
      direction.subVectors(this.route[0],this.player).clampLength(0,dt*2.75)
    }
    if(direction.lengthSq()<1e-10)return false
    const {x,y:z}=this.player
    if(this.walkable(x+direction.x,z+direction.y))this.player.add(direction)
    else if(manual&&this.walkable(x+direction.x,z))this.player.x+=direction.x
    else if(manual&&this.walkable(x,z+direction.y))this.player.y+=direction.y
    else {this.route=[];return false}
    this.direction=(8-Math.round(Math.atan2(direction.x,direction.y)/(Math.PI/4)))%8
    return true
  }

  private image(name:string){
    if(!this.pictures.has(name)){
      const image=new Image()
      image.src=asset('illustrat/'+name+'.webp')
      this.pictures.set(name,image)
    }
    return this.pictures.get(name)!
  }

  private flat(c:CanvasRenderingContext2D,quad:readonly P3[],color:string,img?:CanvasImageSource,alpha=1,drift=0){
    const [a,b,d,e]=quad.map(p=>this.point(p))
    c.save()
    c.globalAlpha=alpha
    c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...d);c.lineTo(...e);c.closePath()
    c.fillStyle=color
    c.fill()
    if(img){
      c.clip()
      const w=img instanceof HTMLCanvasElement?img.width:(img as HTMLImageElement).naturalWidth
      const h=img instanceof HTMLCanvasElement?img.height:(img as HTMLImageElement).naturalHeight
      if(w&&h){
        c.setTransform((b[0]-a[0])/w,(b[1]-a[1])/w,(e[0]-a[0])/h,(e[1]-a[1])/h,a[0],a[1])
        if(drift){
          c.translate(w/2,h/2)
          c.rotate(drift)
          c.scale(1.13,1.13)
          c.translate(-w/2,-h/2)
        }
        c.drawImage(img,0,0)
      }
    }
    c.restore()
  }

  private paintFallback(c:CanvasRenderingContext2D,heroName:string){
    const fill=(q:readonly P3[],color:string)=>this.flat(c,q,color)
    const back=[[-3.22,3.25,-2.48],[3.27,3.25,-2.48],[3.27,.10,-2.48],[-3.22,.10,-2.48]] as const
    const side=[[-3.23,3.25,2.69],[-3.23,3.25,-2.48],[-3.23,.12,-2.48],[-3.23,.12,2.69]] as const
    const top=[[-3.29,3.38,-2.58],[3.29,3.38,-2.58],[3.29,3.38,-1.98],[-3.29,3.38,-1.98]] as const
    c.clearRect(0,0,this.width,this.height)
    if(this.dark>.01){
      for(const surface of [back,side,top]){
        if(this.style>1)this.flat(c,surface,'#0000',this.style===3?this.spiral:this.cloud,this.dark*.36,.025+Math.sin(this.elapsed*.19)*.10)
        const [a,b,d,e]=surface.map(p=>this.point(p))
        c.save()
        c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...d);c.lineTo(...e);c.closePath();c.clip()
        for(let n=0;n<96;n++){
          const u=((n*83%149)/149+this.elapsed*.008)%1,v=(n*113%151)/151
          const x=a[0]+(b[0]-a[0])*u+(e[0]-a[0])*v,y=a[1]+(b[1]-a[1])*u+(e[1]-a[1])*v
          c.fillStyle=n%5===0?'#ffd9f6':'#d6e8ff'
          c.globalAlpha=this.dark*(n%4===0?.88:.44)
          c.beginPath();c.arc(x,y,n%5===0?1.45:.70,0,Math.PI*2);c.fill()
        }
        c.restore()
      }
    }
    const front:(()=>void)[]=[]
    const heroDepth=this.player.x*.56+this.player.y*.82
    for(const [slot,id] of Object.entries(this.decoration.placed)){
      const item=decorItem(id)
      if(!item)continue
      const mount=slot as DecorSlot
      const [x,y,z]=this.slotPoint(mount)
      const image=this.image(item.image)
      if(item.collection==='posters'){
        const plane=(w:number,h:number,depth:number):readonly P3[]=>slot.startsWith('wall-side-')?[[x+(depth-z),y+h,z+w],[x+(depth-z),y+h,z-w],[x+(depth-z),y-h,z-w],[x+(depth-z),y-h,z+w]]:[[x-w,y+h,depth],[x+w,y+h,depth],[x+w,y-h,depth],[x-w,y-h,depth]]
        fill(plane(.423,.567,z),'#553b51')
        fill(plane(.382,.526,z+.037),'#cda76c')
        this.flat(c,plane(.348,.493,z+.070),'#eee0bd',image)
      }else if(item.image.startsWith('shop-')&&mount!=='bed'){
        if(!image.complete||!image.naturalWidth)continue
        const [w,h]=productSize(item,image.naturalWidth/image.naturalHeight)
        if(flatMounts.has(mount)){
          const paint=()=>this.flat(c,[[x-w/2,y,z-h/2],[x+w/2,y,z-h/2],[x+w/2,y,z+h/2],[x-w/2,y,z+h/2]],'#0000',image)
          const [bedX,,bedZ]=slotPositions.bed
          if(mount==='cover'&&bedX*.56+bedZ*.82>heroDepth)front.push(paint)
          else paint()
        }else if(item.kind==='wall'){
          const rectangle:readonly P3[]=slot.startsWith('wall-side-')?[[x,y+h/2,z+w/2],[x,y+h/2,z-w/2],[x,y-h/2,z-w/2],[x,y-h/2,z+w/2]]:
            [[x-w/2,y+h/2,z],[x+w/2,y+h/2,z],[x+w/2,y-h/2,z],[x-w/2,y-h/2,z]]
          this.flat(c,rectangle,'#0000',image)
        }else{
          const paint=()=>{
            const [sx,sy]=this.point([x,y,z]),px=this.height/this.span
            if(mount!=='ceiling'){
              c.fillStyle='#55351f48';c.beginPath();c.ellipse(sx,sy,w*px*.30,w*px*.095,0,0,Math.PI*2);c.fill()
            }
            c.drawImage(image,sx-w*px/2,sy-h*px*.948,w*px,h*px)
          }
          if(x*.56+z*.82>heroDepth)front.push(paint)
          else paint()
        }
      }else if(item.kind==='wall'){
        this.flat(c,slot.startsWith('wall-side-')?[[x,y+.59,z+.59],[x,y+.59,z-.59],[x,y-.59,z-.59],[x,y-.59,z+.59]]:[[x-.59,y+.59,z],[x+.59,y+.59,z],[x+.59,y-.59,z],[x-.59,y-.59,z]],'#0000',image)
      }else if(item.kind==='surface'){
        const p=this.point([x,y,z]),size=this.art.clientWidth*.116
        if(image.complete&&image.naturalWidth)c.drawImage(image,p[0]-size/2,p[1]-size*.65,size,size*.72)
        if(this.dark>.08){
          const glow=c.createRadialGradient(p[0],p[1]-size*.44,2,p[0],p[1]-size*.44,size*.6)
          glow.addColorStop(0,'#9ba3ffa8');glow.addColorStop(1,'#687aff00')
          c.fillStyle=glow;c.fillRect(p[0]-size,p[1]-size,size*2,size*1.2)
        }
      }
    }
    const p=this.point([this.player.x,0,this.player.y])
    const hero=this.image(heroName),w=this.art.clientWidth*.124*heroScale
    c.fillStyle='#38222b5c';c.beginPath();c.ellipse(p[0],p[1],w*.23,w*.085,0,0,Math.PI*2);c.fill()
    if(hero.complete&&hero.naturalWidth)c.drawImage(hero,p[0]-w/2,p[1]-w*.86,w,w)
    for(const slot of furniture){
      const layer=this.furnitureArt.get(slot)
      const [x,,z]=this.slotPoint(slot)
      if(slot==='rug'||!layer?.isConnected||!layer.complete||!layer.naturalWidth||x*.56+z*.82<=heroDepth)continue
      const rect=layer.getBoundingClientRect(),host=this.host.getBoundingClientRect()
      c.drawImage(layer,rect.left-host.left,rect.top-host.top,rect.width,rect.height)
    }
    front.forEach(paint=>paint())
  }

  private loop=(now:number)=>{
    const dt=Math.min(.05,(now-(this.last||now))/1000)
    this.last=now
    if(!this.reduced)this.elapsed+=dt
    const moving=this.move(dt)
    if(this.goingOut&&this.player.distanceToSquared(entry)<.01){this.leave();return}
    this.frameRoom(dt)
    this.phase=moving?this.phase+dt:0
    const heroName=brunaFrame(this.direction,moving&&!this.reduced?this.phase:undefined)
    const active=this.decoration.projector
    if(active)this.style=modes[active]
    this.dark+=(Number(Boolean(active))-this.dark)*(this.reduced?1:Math.min(1,dt*2.0))
    this.night.style.opacity=String(this.dark)
    this.host.style.setProperty('--room-dark',String(this.dark))
    if(!this.width||!this.height){this.frame=requestAnimationFrame(this.loop);return}
    if(this.renderer&&this.hero&&this.projection){
      if(!this.heroFrames.has(heroName))this.heroFrames.set(heroName,texture(heroName))
      const image=this.heroFrames.get(heroName)!
      if(this.hero.material.map!==image){this.hero.material.map=image;this.hero.material.needsUpdate=true}
      this.hero.position.set(this.player.x,.46*heroScale,this.player.y)
      this.key.intensity=2.1-this.dark*1.69
      this.ambient.intensity=2.05-this.dark*1.37
      const slot=Object.entries(this.decoration.placed).find(([,id])=>id==='projector')?.[0] as DecorSlot|undefined
      if(slot){
        const [x,y,z]=this.slotPoint(slot)
        this.lamp.position.set(x,y+.51,z+.045)
        this.projection.uniforms.lamp.value.copy(this.lamp.position)
      }
      this.lamp.intensity=this.dark*.88
      this.projection.uniforms.strength.value=this.dark*.87
      this.projection.uniforms.time.value=this.elapsed
      this.projection.uniforms.style.value=this.style
      this.renderer.render(this.scene,this.camera)
    }else if(this.fallback)this.paintFallback(this.fallback,heroName)
    this.frame=requestAnimationFrame(this.loop)
  }

  private clean(root:T.Object3D){
    root.traverse(obj=>{
      if(obj instanceof T.Sprite){
        if(obj!==this.hero){obj.material.map?.dispose();obj.material.dispose()}
        return
      }
      if(!(obj instanceof T.Mesh))return
      obj.geometry.dispose()
      const materials=Array.isArray(obj.material)?obj.material:[obj.material]
      for(const m of materials){if(m.map&&m.map!==this.contact)m.map.dispose();m.dispose()}
    })
  }

  dispose(){
    this.input.abort()
    cancelAnimationFrame(this.frame)
    this.resize.disconnect()
    this.clean(this.scene)
    for(const material of this.resources)material.dispose()
    for(const image of this.heroFrames.values())image.dispose()
    this.projection?.dispose()
    this.contact?.dispose()
    this.hero?.material.dispose()
    this.renderer?.dispose()
    this.renderer?.forceContextLoss()
  }
}
