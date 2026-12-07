import { asset } from './assets'
import { depthScale,illustratedFollowBlend } from './illustrated-camera'
import { brunaImage,explorerSprite } from './bruna-appearance'
import { companionImage } from './companion-images'
import { CompanionTrail,companionHop } from './companions'
import { MapGesture } from './map-gesture'
import { paintMillSack } from './mill-repair-scenery'
import { drawMillTrailEmblem } from './mill-trail-emblem'
import { fireflyArt,paintFirefly,StoneFireflies } from './stone-fireflies'
import { hillDistance,hillExitIndex,hillFrame,hillHub,hillLength,hillNearest,hillPoint,hillStops,hillTrail,type HillPoint } from './mill-hill-layout'
import { paintHillRotor } from './mill-hill-sails'
import type { MillHillProgress } from './mill-hill-progress'

function hillArt(name:string){
  const image=new Image()
  image.src=asset('illustrat/'+name)
  return image
}
const worldSize=16
const bootPoint=hillDistance(1)
export const workedExit=hillTrail[hillExitIndex]
const placed=(p:HillPoint)=>({x:p.x*worldSize,y:p.y*worldSize})
const guides=[...hillStops.map(stop=>stop.bench),workedExit]
const flightPaths=hillStops.map((stop,i)=>hillTrail.slice(stop.index+1,hillStops[i+1]?.index??hillExitIndex).map(placed))
const keys:Record<string,HillPoint>={
  ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},
  w:{x:0,y:-1},s:{x:0,y:1},a:{x:-1,y:0},d:{x:1,y:0},
}
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n))

export class MillHillWorld{
  readonly canvas=document.createElement('canvas')
  private context=this.canvas.getContext('2d')!
  private image=hillArt('turo-dels-molins-mitja-lluna.jpg')
  private forestArt=hillArt('turo-molins-bosc-nitid.jpg')
  private benchArt=hillArt('turo-molins-banc.png')
  private sailArt=hillArt('turo-molins-aspa.png')
  private edgeArt?:HTMLCanvasElement
  private firefly=fireflyArt()
  private reading=new MapGesture()
  private companion:CompanionTrail
  private roc=brunaImage('roc-nou-0')
  private flies:StoneFireflies
  private pressed=new Set<string>()
  private joystick={x:0,y:0}
  private goal?:number
  private distance=bootPoint
  private camera=hillFrame(390,740,hillPoint(bootPoint))
  private width=390
  private height=740
  private resolution=1
  private previous=0
  private elapsed=0
  private gait=0
  private facing=4
  private angle=-.68
  private speed=0
  private repaired:number[]
  private visibleRepairs:number
  private runningFor=0
  private reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  private paused=false

  constructor(private host:HTMLElement,private mill:MillHillProgress,private update:()=>void){
    this.visibleRepairs=Math.floor(mill.state.solved/3)
    this.repaired=Array.from({length:3},(_,i)=>Number(i<this.visibleRepairs))
    this.runningFor=mill.state.running?4:0
    this.speed=mill.state.running?.86:0
    if(mill.state.solved>0)this.distance=hillDistance(hillStops[Math.min(2,this.visibleRepairs)].index)
    this.companion=new CompanionTrail(placed(hillPoint(this.distance)),(x,y)=>hillNearest({x:x/worldSize,y:y/worldSize}).gap<.05,Math.PI)
    this.flies=new StoneFireflies(guides.map((point,i)=>({...placed(point),height:i===3?.46:1.04})),flightPaths,this.guideIndex())
    this.companion.setCompanions(['roc'])
    this.reading.prepareBook()
    this.canvas.setAttribute('aria-label','El turó dels molins. Toca el camí o utilitza les fletxes.')
    this.canvas.setAttribute('role','img')
    host.append(this.canvas)
    new ResizeObserver(()=>this.resize()).observe(host)
    this.resize()
    this.canvas.addEventListener('pointerdown',event=>{
      if(this.paused||!event.isPrimary||event.button!==0)return
      const rect=this.canvas.getBoundingClientRect()
      const point={x:(event.clientX-rect.x-this.camera.x)/this.camera.scale,y:(event.clientY-rect.y-this.camera.y)/this.camera.scale}
      const closest=hillNearest(point)
      if(closest.gap<.15)this.goal=closest.distance
    })
    window.addEventListener('keydown',event=>{
      if(this.paused||!keys[event.key]||event.altKey||event.metaKey||event.ctrlKey)return
      event.preventDefault();this.pressed.add(event.key)
    })
    window.addEventListener('keyup',event=>this.pressed.delete(event.key))
    window.addEventListener('blur',()=>{this.pressed.clear();this.setJoystick(0,0)})
    requestAnimationFrame(this.frame)
  }
  revealRepair(){this.visibleRepairs=Math.floor(this.mill.state.solved/3)}
  private guideIndex(){return this.mill.state.running?3:Math.min(2,this.visibleRepairs)}
  private view(hero:HillPoint){return hillFrame(this.width,this.height,hero)}
  setPaused(paused:boolean){
    this.paused=paused
    if(paused){this.goal=undefined;this.pressed.clear();this.setJoystick(0,0)}
  }
  setJoystick(x:number,y:number){this.joystick={x,y}}
  readAdventureBook(){this.reading.play('book')}
  endMapReading(){this.reading.stop()}
  near(index:number){return Math.abs(this.distance-hillDistance(index))<.026}
  walkTo(index:number){this.goal=hillDistance(index)}
  bounds(index:number,exit=false){
    const point=exit?workedExit:hillStops[index].bench
    const at=this.screen(point),size=Math.max(54,this.camera.scale*.10)
    return {x:at.x-size/2,y:at.y-size*(exit?.5:.82),width:size,height:size}
  }
  private screen(point:HillPoint){
    return {x:this.camera.x+point.x*this.camera.scale,y:this.camera.y+point.y*this.camera.scale}
  }
  private resize(){
    this.width=this.host.clientWidth||390
    this.height=this.host.clientHeight||740
    this.resolution=Math.min(devicePixelRatio||1,2.1,Math.sqrt(1_600_000/(this.width*this.height)))
    this.canvas.width=Math.round(this.width*this.resolution)
    this.canvas.height=Math.round(this.height*this.resolution)
    this.canvas.style.width=this.width+'px';this.canvas.style.height=this.height+'px'
    this.camera=this.view(hillPoint(this.distance))
  }
  private move(dt:number){
    if(this.paused)return false
    let {x,y}=this.joystick
    for(const key of this.pressed){x+=keys[key].x;y+=keys[key].y}
    const input=Math.hypot(x,y)
    const previous=this.distance
    if(input>.08){
      this.goal=undefined
      const before=hillPoint(previous-.008),after=hillPoint(previous+.008)
      const dx=after.x-before.x,dy=after.y-before.y
      const along=(x*dx+y*dy)/(input*Math.hypot(dx,dy))
      if(Math.abs(along)>.23)this.distance=clamp(previous+Math.sign(along)*Math.min(input,1)*.233*dt,0,hillLength)
    }else if(this.goal!==undefined){
      const gap=this.goal-previous
      this.distance+=Math.sign(gap)*Math.min(Math.abs(gap),dt*.246)
    }
    if(previous===this.distance)return false
    const a=hillPoint(previous),b=hillPoint(this.distance)
    this.facing=(8-Math.round(Math.atan2(b.x-a.x,b.y-a.y)/(Math.PI/4)))%8
    return true
  }
  private frame=(now:number)=>{
    const dt=Math.min(.05,(now-(this.previous||now))/1000)
    this.previous=now;this.elapsed+=dt
    const moving=this.move(dt),hero=hillPoint(this.distance)
    this.gait=moving?this.gait+dt:0
    this.companion.update(placed(hero),this.paused?0:dt,this.reduced)
    const frame=this.view(hero)
    const blend=this.reduced?1:illustratedFollowBlend(dt)
    this.camera.x+=(frame.x-this.camera.x)*blend
    this.camera.y+=(frame.y-this.camera.y)*blend
    this.repaired.forEach((value,i)=>{if(i<this.visibleRepairs)this.repaired[i]=this.reduced?1:Math.min(1,value+dt*1.38)})
    if(this.mill.state.running){
      this.runningFor+=dt
      this.speed+=(.86-this.speed)*(1-Math.exp(-dt*.91))
      if(!this.reduced)this.angle+=this.speed*dt
    }
    this.flies.update(this.guideIndex(),dt,this.reduced)
    const description=`${1+this.repaired.filter(amount=>amount===1).length} de 4 aspes senceres. ${this.speed>0?'Molí en marxa.':'Molí aturat.'}`
    if(this.canvas.getAttribute('aria-description')!==description)this.canvas.setAttribute('aria-description',description)
    this.draw(hero,moving)
    this.update()
    requestAnimationFrame(this.frame)
  }
  private drawBackground(){
    const c=this.context,{x,y,scale}=this.camera
    c.fillStyle='#334a29';c.fillRect(0,0,this.width,this.height)
    if(this.forestArt.complete&&this.forestArt.naturalWidth){
      const cover=Math.max(this.width,this.height)+scale*.45
      const across=(x+scale/2-this.width/2)*.38
      const down=(y+scale/2-this.height/2)*.38
      c.save()
      c.translate((this.width-cover)/2+across,(this.height-cover)/2+down)
      c.drawImage(this.forestArt,0,0,cover,cover)
      c.restore()
    }
    if(!this.image.naturalWidth)return
    if(!this.edgeArt){
      const tile=this.edgeArt=document.createElement('canvas')
      tile.width=tile.height=this.image.naturalWidth
      const b=tile.getContext('2d')!,side=tile.width
      b.drawImage(this.image,0,0,side,side)
      b.globalCompositeOperation='destination-in'
      const verge=b.createLinearGradient(0,0,0,side)
      verge.addColorStop(0,'#0000');verge.addColorStop(.055,'#000')
      verge.addColorStop(.945,'#000');verge.addColorStop(1,'#0000')
      b.fillStyle=verge;b.fillRect(0,0,side,side)
      const sides=b.createLinearGradient(0,0,side,0)
      sides.addColorStop(0,'#0000');sides.addColorStop(.025,'#000')
      sides.addColorStop(.975,'#000');sides.addColorStop(1,'#0000')
      b.fillStyle=sides;b.fillRect(0,0,side,side)
    }
    c.drawImage(this.edgeArt,x,y,scale,scale)
  }
  private drawBench(index:number){
    if(!this.benchArt.naturalWidth)return
    const c=this.context,point=hillStops[index].bench,p=this.screen(point)
    const width=this.camera.scale*.128*depthScale(point.y)
    const height=width*this.benchArt.naturalHeight/this.benchArt.naturalWidth
    c.save();c.translate(p.x,p.y)
    c.save();c.translate(width*.1,height*.012);c.scale(1,.34)
    const contact=c.createRadialGradient(0,0,width*.055,0,0,width*.55)
    contact.addColorStop(0,'#34291991');contact.addColorStop(.58,'#34291958');contact.addColorStop(1,'#34291900')
    c.fillStyle=contact;c.fillRect(-width*.55,-width*.55,width*1.1,width*1.1)
    c.restore()
    c.drawImage(this.benchArt,-width/2,-height*.91,width,height)
    c.restore()
  }
  private draw(hero:HillPoint,moving:boolean){
    const c=this.context
    c.setTransform(this.resolution,0,0,this.resolution,0,0)
    this.drawBackground()
    const hub=this.screen(hillHub),scale=this.camera.scale
    if(this.sailArt.naturalWidth)paintHillRotor(c,this.sailArt,this.image,hub.x,hub.y,scale,this.angle,this.repaired)
    const nearRepair=this.repaired.findIndex(n=>n>0&&n<1)
    if(nearRepair!==-1){
      const a=this.angle+(nearRepair+1)*Math.PI/2,r=scale*.162
      paintFirefly(c,this.firefly,{x:hub.x+Math.cos(a)*r,y:hub.y+Math.sin(a)*r*.93},scale*.099,.8,0)
    }
    const layers=hillStops.map((stop,index)=>({depth:stop.bench.y,draw:()=>this.drawBench(index)}))
    if(this.mill.state.running&&(this.reduced||this.runningFor>.68)){
      const p={x:.433,y:.721},at=this.screen(p)
      layers.push({depth:p.y,draw:()=>{
        c.save();c.translate(at.x,at.y);c.scale(scale*.0017,scale*.0017)
        c.globalAlpha=this.reduced?1:Math.min(1,(this.runningFor-.68)*2.1)
        paintMillSack(c);c.translate(-27,3)
        c.fillStyle='#886039';c.beginPath();c.ellipse(0,-1,6,3,-.24,0,7);c.fill()
        c.fillStyle='#d5aa72';c.beginPath();c.ellipse(1,-2,4,2,-.24,0,7);c.fill();c.restore()
      }})
      const exit=this.screen(workedExit)
      drawMillTrailEmblem(c,exit.x,exit.y-2,scale*.037)
    }
    layers.push({depth:hero.y,draw:()=>{
      const p=this.screen(hero),size=this.camera.nativeScale*2.13*depthScale(hero.y)
      this.shadow(p,size)
      const x=p.x-size/2,y=p.y-size*.86
      if(this.reading.draw(c,x,y,size))return
      const image=explorerSprite(this.facing,moving&&!this.reduced?this.gait:undefined)
      if(image.complete&&image.naturalWidth)c.drawImage(image,x,y,size,size)
    }})
    for(const [id,pose] of this.companion.entries()){
      const point={x:pose.point.x/worldSize,y:pose.point.y/worldSize},at=this.screen(point)
      const image=companionImage(id,pose,this.roc),size=this.camera.nativeScale*1.41*depthScale(point.y)
      layers.push({depth:point.y,draw:()=>{
        this.shadow(at,size)
        const hop=pose.moving&&!this.reduced?companionHop(pose.distance,id)*scale/worldSize:0
        if(image.complete&&image.naturalWidth)c.drawImage(image,at.x-size/2,at.y-size*.845-hop,size,size)
      }})
    }
    layers.sort((a,b)=>a.depth-b.depth).forEach(item=>item.draw())
    for(const fly of this.flies.swarm(this.reduced?0:this.elapsed)){
      paintFirefly(c,this.firefly,this.screen({x:fly.x/worldSize,y:(fly.y-fly.height)/worldSize}),scale*.038,fly.glow,fly.angle)
    }
  }
  private shadow(at:HillPoint,size:number){
    const c=this.context
    c.fillStyle='#25341e65';c.beginPath();c.ellipse(at.x,at.y-1,size*.19,size*.05,0,0,7);c.fill()
  }
}
