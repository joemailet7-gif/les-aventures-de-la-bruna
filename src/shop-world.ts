import { asset } from './assets'
import { brunaFrame } from './bruna-appearance'

type Point={x:number;y:number}
export type ShopStop='shop-catalog'|'arcade-machine'|'shop-exit'
const artWidth=1050, artHeight=700
const interactionDistance=76
const entry={x:195,y:469}
const inside={x:254,y:510}
const stops:Record<ShopStop,Point>={
  'shop-catalog':{x:380,y:449},
  'arcade-machine':{x:696,y:458},
  'shop-exit':entry,
}
const markerPositions:Record<ShopStop,Point>={
  'shop-catalog':{x:380,y:369},
  'arcade-machine':{x:696,y:196},
  'shop-exit':{x:143,y:345},
}
const approach:Record<ShopStop,string>={
  'shop-catalog':'Acosta’t a l’aparador.',
  'arcade-machine':'Acosta’t a la recreativa.',
  'shop-exit':'Acosta’t a la porta de sortida.',
}
const directions:Record<string,Point>={
  ArrowLeft:{x:-1,y:0},a:{x:-1,y:0},ArrowRight:{x:1,y:0},d:{x:1,y:0},
  ArrowUp:{x:0,y:-1},w:{x:0,y:-1},ArrowDown:{x:0,y:1},s:{x:0,y:1},
}
const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n))

// The back edge clears the furniture; the sides follow the diagonal walls.
function floor({x,y}:Point):Point {
  y=clamp(y,441,596)
  return {x:clamp(x,179-(y-441)*.63,875+(y-441)*.49),y}
}

export class ShopWorld {
  private input=new AbortController()
  private frame=0
  private previous=0
  private elapsed=0
  private facing=4
  private pressed=new Set<string>()
  private target:Point|null=null
  private pending:ShopStop|null=null
  private joystick:Point={x:0,y:0}
  private player:Point
  private cameraX:number
  private scale=1
  private offsetX=0
  private offsetY=0
  private sprites=new Map<string,string>()
  private reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  private art:HTMLElement
  private hero:HTMLImageElement
  private viewport:HTMLElement
  private markers:HTMLButtonElement[]
  private objects:SVGPolygonElement[]
  private status:HTMLElement
  constructor(private room:HTMLElement,position:Point|null,entering:boolean,private interact:(stop:ShopStop)=>void){
    this.art=room.querySelector<HTMLElement>('.shop-map')!
    this.hero=room.querySelector<HTMLImageElement>('.shop-character')!
    this.viewport=room.querySelector<HTMLElement>('.shop-viewport')!
    this.markers=Array.from(room.querySelectorAll<HTMLButtonElement>('[data-shop-stop]'))
    this.objects=Array.from(this.art.querySelectorAll<SVGPolygonElement>('[data-shop-object]'))
    this.status=room.querySelector<HTMLElement>('.shop-status')!
    this.player=position??(entering&&!this.reduced?entry:inside)
    this.cameraX=this.player.x
    if(entering&&!this.reduced)this.target=inside
    const signal=this.input.signal
    window.addEventListener('keydown',event=>{
      if(!(event.key in directions)||event.altKey||event.metaKey||event.ctrlKey)return
      event.preventDefault()
      this.pressed.add(event.key)
    },{signal})
    window.addEventListener('keyup',event=>this.pressed.delete(event.key),{signal})
    window.addEventListener('blur',()=>{this.pressed.clear();this.joystick={x:0,y:0}},{signal})
    for(const object of this.objects){
      object.addEventListener('click',()=>this.use(object.dataset.shopObject as ShopStop),{signal})
    }
    this.viewport.addEventListener('pointerdown',event=>{
      if(event.button!==0||!event.isPrimary||(event.target as Element).closest('button,[data-shop-object]'))return
      const bounds=this.viewport.getBoundingClientRect()
      this.pending=null
      this.target=floor({x:(event.clientX-bounds.left-this.offsetX)/this.scale,y:(event.clientY-bounds.top-this.offsetY)/this.scale})
    },{signal})
    this.draw(0,false)
    this.frame=requestAnimationFrame(this.loop)
  }

  position(){return {...this.player}}

  setJoystick(x:number,y:number){this.joystick={x,y}}

  use(stop:ShopStop){
    if(this.near(stop)){this.pending=null;this.interact(stop)}
    else {this.pending=stop;this.target=floor(stops[stop]);this.status.textContent=approach[stop]}
  }

  private near(stop:ShopStop){
    const point=stops[stop]
    return Math.hypot(point.x-this.player.x,point.y-this.player.y)<interactionDistance
  }

  dispose(){
    cancelAnimationFrame(this.frame)
    this.input.abort()
  }

  private move(dt:number){
    let {x,y}=this.joystick
    for(const key of this.pressed){
      x+=directions[key].x
      y+=directions[key].y
    }
    const manual=Math.hypot(x,y)>.08
    if(manual){
      this.pending=null
      this.target=null
    }else if(this.target){
      x=this.target.x-this.player.x
      y=this.target.y-this.player.y
    }
    const distance=Math.hypot(x,y)
    if(!manual&&distance<3){
      this.target=null
      return false
    }
    if(!distance||!dt)return false
    const stride=Math.min(285*dt,manual?Infinity:distance)
    const next=floor({x:this.player.x+x/distance*stride,y:this.player.y+y/distance*stride})
    const dx=next.x-this.player.x,dy=next.y-this.player.y
    if(Math.hypot(dx,dy)<.01)return false
    this.status.textContent=''
    this.player=next
    this.facing=(8-Math.round(Math.atan2(dx,dy)/(Math.PI/4)))%8
    return true
  }

  private draw(dt:number,moving:boolean){
    const w=this.viewport.clientWidth,h=this.viewport.clientHeight
    if(!w||!h)return
    const overview=Math.min(w/artWidth,h/artHeight,1.14)
    // In portrait the walls and floor fill the view while the camera follows the walk.
    this.scale=w<h?Math.max(overview,Math.min(h/artHeight,1.14)):overview
    const follow=this.reduced?1:1-Math.exp(-dt*9)
    this.cameraX+=(this.player.x-this.cameraX)*follow
    const roomWidth=artWidth*this.scale
    this.offsetX=roomWidth<=w?(w-roomWidth)/2:clamp(w/2-this.cameraX*this.scale,w-roomWidth,0)
    this.offsetY=(h-artHeight*this.scale)/2
    this.art.style.transform=`translate(${this.offsetX}px,${this.offsetY}px) scale(${this.scale})`
    this.hero.style.transform=`translate(${this.player.x}px,${this.player.y}px)`
    const sprite=brunaFrame(this.facing,moving&&!this.reduced?this.elapsed:undefined)
    if(this.hero.dataset.sprite!==sprite){
      this.hero.dataset.sprite=sprite
      if(!this.sprites.has(sprite))this.sprites.set(sprite,asset(`illustrat/${sprite}.webp`))
      this.hero.src=this.sprites.get(sprite)!
    }
    for(const button of this.markers){
      const stop=button.dataset.shopStop as ShopStop
      const point=markerPositions[stop]
      button.style.left=`${this.offsetX+point.x*this.scale}px`
      button.style.top=`${this.offsetY+point.y*this.scale}px`
      button.classList.toggle('near',this.near(stop))
    }
    for(const object of this.objects){
      object.classList.toggle('near',this.near(object.dataset.shopObject as ShopStop))
    }
  }

  private loop=(now:number)=>{
    const dt=Math.min(.05,(now-(this.previous||now))/1000)
    this.previous=now
    const moving=this.move(dt)
    if(this.input.signal.aborted)return
    this.elapsed=moving?this.elapsed+dt:0
    this.draw(dt,moving)
    if(this.pending&&this.near(this.pending)){
      const stop=this.pending
      this.pending=null
      this.target=null
      this.interact(stop)
      if(this.input.signal.aborted)return
    }
    this.frame=requestAnimationFrame(this.loop)
  }
}
