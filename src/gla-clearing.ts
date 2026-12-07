import { RocIdleSprite, spriteReady, type SpriteImage } from './roc-idle-sprite'
import { MapGesture } from './map-gesture'
import { Vector2 } from 'three'
import { Movement } from './movement'
import { findGridPath } from './navigation'
import { asset } from './assets'
import { explorerSprite } from './bruna-appearance'
import { CompanionTrail, type Companion } from './companions'
import { GlaSprite } from './gla-sprite'
import { glaArtPath, companionImage } from './companion-images'
import { drawHandLantern,handLanternAnchor } from './hand-lantern'
import { glaZone } from './lake-story'

const size=18
const point=(x:number,y:number)=>new Vector2(x*size,y*size)
const trail=[[.46,.98,.09],[.50,.80,.15],[.43,.71,.205],[.61,.60,.115],[.66,.49,.058],[.44,.34,.061],[.51,.20,.045],[.44,.07,.045]] as const
const entry=point(.50,.89)
const exit=point(.48,.15)
const stump=point(.686,.346)
const targets=[point(.43,.72),point(.54,.38),exit]

function walk(x:number,y:number){
  const u=x/size,v=y/size
  if(v<.10||v>.982)return false
  return trail.slice(1).some(([bx,by,br],i)=>{
    const [ax,ay,ar]=trail[i],dx=bx-ax,dy=by-ay
    const t=Math.max(0,Math.min(1,((u-ax)*dx+(v-ay)*dy)/(dx*dx+dy*dy)))
    return Math.hypot(u-ax-t*dx,v-ay-t*dy)<ar+(br-ar)*t
  })
}

const images=new Map<string,HTMLImageElement>()
function picture(path:string){
  if(!images.has(path)){const image=new Image();image.src=path;images.set(path,image)}
  return images.get(path)!
}

type Hooks={objective:(index:number)=>void;exit:()=>void;frame:(moving:boolean,dt:number,near:number)=>void}
export class GlaClearing{
  readonly id='branques'
  private canvas=document.createElement('canvas')
  private c=this.canvas.getContext('2d')!
  private hero=entry.clone()
  private camera=entry.clone()
  private scale=1
  private width=1
  private height=1
  private frame=0
  private previous=0
  private seconds=0
  private stride=0
  private facing=4
  private motion=matchMedia('(prefers-reduced-motion: reduce)').matches
  private observer:ResizeObserver
  private tag=document.createElement('button')
  private target=-1
  private dialogue=false
  private reunited=false
  private reunion=0
  private movement=new Movement(this.hero,()=>true,{
    walkable:walk,path:(from,to)=>findGridPath(from,to,walk,{step:.24,width:76,depth:76,originX:0,originZ:0}),angle:0,
  })
  private companions=new CompanionTrail(this.hero,walk,Math.PI)

  constructor(private host:HTMLElement,private progress:()=>number,party:readonly Companion[],private hooks:Hooks,met:boolean){
    this.reunited=met;this.reunion=met?1:0
    this.setCompanions(party)
    this.canvas.setAttribute('role','img');this.canvas.setAttribute('aria-label',glaZone.title+' · Camina pel sender')
    this.tag.type='button';this.tag.className='grove-point gla-waypoint';this.tag.hidden=true
    host.append(this.canvas,this.tag)
    this.tag.onclick=()=>{
      const index=this.progress()
      if(this.near(index)){if(index===2)this.hooks.exit();else this.hooks.objective(index)}
      else {this.target=index;this.movement.setTarget(targets[index])}
    }
    this.canvas.onpointerdown=e=>{
      if(this.movement.paused||!e.isPrimary||e.button!==0)return
      const box=this.canvas.getBoundingClientRect();this.target=-1
      const x=(e.clientX-box.left-this.width/2)/this.scale+this.camera.x
      const y=(e.clientY-box.top-this.height*.58)/this.scale+this.camera.y
      this.movement.setTarget(new Vector2(x,y))
    }
    this.observer=new ResizeObserver(()=>this.resize())
    this.observer.observe(host);this.resize()
    this.frame=requestAnimationFrame(this.loop)
  }
  setPaused(value:boolean){this.movement.setPaused(value);if(value)this.target=-1}
  setJoystick(x:number,y:number){if(!this.movement.paused){this.movement.joystick.set(x,y);if(x||y)this.target=-1}}
  setCompanions(party:readonly Companion[]){this.companions.setCompanions(party)}
  near(index:number,radius=1.5){return this.hero.distanceTo(targets[index]??exit)<radius}
  focus(kind:'intro'|'ending'|null){this.dialogue=kind!==null;if(kind==='intro')this.reunited=true}
  celebrate(){}
  finish(after:()=>void){after()}
  dispose(){cancelAnimationFrame(this.frame);this.movement.dispose();this.observer.disconnect();this.canvas.remove();this.tag.remove()}

  private resize(){
    this.width=this.host.clientWidth||1;this.height=this.host.clientHeight||1
    const dpr=Math.min(devicePixelRatio||1,1.5)
    this.canvas.width=Math.ceil(this.width*dpr);this.canvas.height=Math.ceil(this.height*dpr)
    this.c.setTransform(dpr,0,0,dpr,0,0)
    this.scale=Math.max(this.width/size,this.height/(this.width/this.height<.85?13.8:17))
  }
  private mapGesture=new MapGesture()
  private glaSprite=new GlaSprite()
  private rocIdleSprite=new RocIdleSprite()
  readMap(){this.mapGesture.play()}
  endMapReading(){this.mapGesture.stop()}
  private project(at:Vector2){return {x:this.width/2+(at.x-this.camera.x)*this.scale,y:this.height*.58+(at.y-this.camera.y)*this.scale}}
  private loop=(now:number)=>{
    const dt=Math.min(.065,(now-(this.previous||now))/1000);this.previous=now
    const moving=this.movement.move(dt)
    if(!this.movement.paused){this.seconds+=dt;this.companions.update(this.hero,dt,this.motion)}
    if(moving){
      this.stride+=dt
      const {x,y}=this.movement.direction
      this.facing=(Math.round(Math.atan2(x,y)/(Math.PI/4))+8)%8
    }else this.stride=0
    if(this.reunited)this.reunion=Math.min(1,this.reunion+(this.motion?1:dt/1.35))
    const wait=this.dialogue&&this.progress()===0?targets[0]:this.hero
    const half=this.width/(2*this.scale),v=this.height/this.scale
    const tx=Math.max(half,Math.min(size-half,wait.x))
    const ty=Math.max(v*.58,Math.min(size-v*.42,wait.y))
    this.camera.lerp(new Vector2(tx,ty),this.motion?1:1-Math.exp(-6*dt))
    const followRoc=this.companions.entries().find(([id])=>id==='roc')?.[1]
    this.rocIdleSprite.update(this.movement.paused?0:dt,!!followRoc?.moving,this.motion)
    this.draw(moving)
    const step=this.progress(),near=this.near(step)
    this.hooks.frame(moving,dt,near?step:-1)
    if(this.target===step&&near&&!this.movement.paused){this.target=-1;if(step===2)this.hooks.exit();else this.hooks.objective(step)}
    this.frame=requestAnimationFrame(this.loop)
  }

  private draw(moving:boolean){
    const {c,scale}=this
    const base=this.project(point(0,0)),art=picture(asset('illustrat/clariana-gla.jpg'))
    c.clearRect(0,0,this.width,this.height)
    if(art.complete&&art.naturalWidth)c.drawImage(art,base.x,base.y,size*scale,size*scale)
    else {c.fillStyle='#174039';c.fillRect(0,0,this.width,this.height)}
    for(let i=0;i<12;i++){
      const dot=this.project(point(.28+i*.036+.012*Math.sin(this.seconds*.8+i),.24+i%6*.103+.013*Math.cos(this.seconds+i)))
      c.fillStyle='rgba(255,223,120,'+(.29+.24*Math.sin(this.seconds*1.8+i))+')'
      c.beginPath();c.arc(dot.x,dot.y,1.8,0,Math.PI*2);c.fill()
    }
    const bruna=explorerSprite(this.facing,moving&&!this.motion?this.stride:undefined,false)
    const actors:{at:Vector2;img:SpriteImage;w:number;hero:boolean;jump:number}[]=[{at:this.hero,img:bruna,w:1.80,hero:true,jump:0}]
    for(const [id,pose] of this.companions.entries()){
      const fallback=picture(asset('illustrat/'+id+'.webp'))
      let at=new Vector2(pose.point.x,pose.point.y)
      if(id==='roc'&&this.dialogue&&this.progress()===0)at.lerp(point(.412,.725),this.reunion)
      const frame=companionImage(id,pose,fallback)
      const image=id==='gla'?this.glaSprite.image(frame,pose,this.seconds,this.motion):
        pose.moving?frame:this.rocIdleSprite.image(frame,pose.heading,this.motion)
      actors.push({at,img:image,w:id==='roc'?1.07:.79,hero:false,jump:0})
    }
    if(!this.companions.entries().some(([id])=>id==='gla')){
      const at=point(.37,.724).lerp(point(.455,.701),this.reunion)
      const greeting=this.reunion>0&&this.reunion<1?this.reunion:undefined
      const image=this.glaSprite.image(picture(glaArtPath()),{heading:-Math.PI/4,moving:false,distance:0},this.seconds,this.motion,greeting)
      actors.push({at,img:image,w:.9,hero:false,jump:this.motion||image instanceof HTMLCanvasElement?0:Math.sin(Math.PI*this.reunion)*.4})
    }
    if(this.progress()===0){
      const b=this.project(point(.468,.739))
      c.font=Math.round(scale*.49)+'px sans-serif';c.textAlign='center';c.fillText('🧺',b.x,b.y)
    }
    if(this.progress()===2){
      const map=this.project(stump)
      c.font=Math.round(scale*.47)+'px sans-serif';c.textAlign='center';c.fillText('📜',map.x,map.y-2)
    }
    actors.sort((a,b)=>a.at.y-b.at.y).forEach(({at,img,w,hero,jump})=>{
      if(!spriteReady(img))return
      const p=this.project(at),size=w*scale
      c.fillStyle='#081d2070';c.beginPath();c.ellipse(p.x,p.y+1,size*.23,size*.083,0,0,Math.PI*2);c.fill()
      const x=p.x-size/2,y=p.y-size*.86-jump*scale
      const reading=hero&&this.mapGesture.draw(c,x,y,size)
      if(!reading)c.drawImage(img,x,y,size,size)
      if(hero&&!reading)drawHandLantern(c,handLanternAnchor(p,scale,this.facing,this.motion?0:this.stride*10,0,true),scale)
    })
    const step=this.progress(),at=this.project(step===1?stump:targets[step]??exit)
    this.tag.hidden=this.movement.paused||at.x<20||at.x>this.width-20||at.y<130||at.y>this.height-20
    this.tag.style.setProperty('--x',at.x+'px');this.tag.style.setProperty('--y',at.y-scale*.56+'px')
    const label=['Els aglans de la Gla','Busca el mapa','Segueix el camí'][step]
    if(this.tag.textContent!==label)this.tag.textContent=label
  }
}
