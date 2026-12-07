import { Vector2 } from 'three'
import { bridgeZ, bridgeDeckHalfLength, places, river, walkable, type Place } from './land'
import { findPath } from './navigation'

const keys: Record<string,[number,number]> = {
  ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],
  ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],
}
const forestAngle=Math.atan2(13.5,19)
export class Movement {
  readonly direction=new Vector2()
  readonly joystick=new Vector2()
  private held=new Set<string>()
  private input=new AbortController()
  private route:Vector2[]=[]
  private scripted=false
  paused=false
  constructor(readonly position:Vector2, private repaired:()=>boolean, private navigation?:{
    walkable:(x:number,z:number)=>boolean
    path:(from:Vector2,to:Vector2)=>Vector2[]
    angle:number
  },private barrier?:(x:number,y:number)=>boolean) {
    const options={signal:this.input.signal}
    window.addEventListener('keydown',e=>{
      if(this.paused || this.scripted || !keys[e.key] || e.altKey || e.ctrlKey || e.metaKey) return
      if((e.target as HTMLElement)?.matches('button, input') && !e.key.startsWith('Arrow'))return
      e.preventDefault()
      this.held.add(e.key)
    },options)
    window.addEventListener('keyup',e=>this.held.delete(e.key),options)
    window.addEventListener('blur',()=>this.clearInput(),options)
  }
  dispose() {
    this.input.abort()
  }
  private clearInput() {
    this.held.clear()
    this.joystick.set(0,0)
  }
  setPaused(paused:boolean) {
    this.paused=paused
    this.clearInput()
    if(paused)this.route=[]
  }
  setScripted(active:boolean){
    this.scripted=active
    this.clearInput()
  }
  setTarget(target:Vector2) {
    if(this.navigation)this.route=this.navigation.path(this.position,target)
    else if(this.repaired() && Math.sign(this.position.x-river(this.position.y)) !== Math.sign(target.x-river(target.y)) && Math.abs(target.x)>1.9) {
      const center=river(bridgeZ)
      const side=Math.sign(this.position.x-river(this.position.y))
      const start=new Vector2(center+side*bridgeDeckHalfLength,bridgeZ)
      const end=new Vector2(center-side*bridgeDeckHalfLength,bridgeZ)
      this.route=[...findPath(this.position,start,true),end,...findPath(end,target,true)]
    } else this.route=findPath(this.position,target,this.repaired())
    return this.route.at(-1)
  }
  isNear(place:Place,radius?:number) {
    return this.position.distanceTo(places[place])<(radius??1.64)
  }
  move(dt:number) {
    if(this.paused || !dt) return false
    const manual=this.scripted?new Vector2():this.joystick.clone()
    for(const key of this.held)manual.add(new Vector2(...keys[key]))
    if(manual.lengthSq()>.04){
      this.route=[]
      const {x,y}=manual.clampLength(0,1)
      const angle=this.navigation?.angle??forestAngle
      this.direction.set(x*Math.cos(angle)+y*Math.sin(angle),-x*Math.sin(angle)+y*Math.cos(angle))
    } else {
      while(this.route.length && this.position.distanceToSquared(this.route[0])<.000001){
        this.position.copy(this.route[0])
        this.route.shift()
      }
      const next=this.route[0]
      if(!next)return false
      this.direction.copy(next).sub(this.position)
      this.direction.multiplyScalar(Math.min(1/this.direction.length(),1/(dt*3.55)))
    }
    const dx=this.direction.x*dt*3.55,dz=this.direction.y*dt*3.55
    const p=this.position
    const ready=this.repaired()
    const walk=this.navigation?.walkable??((x:number,z:number)=>walkable(x,z,ready))
    const canWalk=(x:number,z:number)=>!this.barrier?.(x,z)&&walk(x,z)
    if(canWalk(p.x+dx,p.y+dz)){p.x+=dx;p.y+=dz;return true}
    if(manual.lengthSq()>.04){
      if(dx && canWalk(p.x+dx,p.y))p.x+=dx
      else if(dz && canWalk(p.x,p.y+dz))p.y+=dz
      else return false
      return true
    }
    this.route=[]
    return false
  }
}
