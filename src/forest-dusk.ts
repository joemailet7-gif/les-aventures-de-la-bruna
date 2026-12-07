import { bridgeDeckHalfLength, bridgeZ, forestCipher, river } from './land'
import { paintHandLight } from './hand-lantern'

export const forestSkyLook=.56

type Point={x:number;y:number}
export const forestPickup={x:-3.32,y:.08}
export const beyondForestBridge=(x:number)=>x<river(bridgeZ)-bridgeDeckHalfLength-.1
export const nearForestPickup=(p:Point)=>beyondForestBridge(p.x)&&Math.hypot(p.x-forestPickup.x,p.y-forestPickup.y)<.82

export const forestDuskShouldStart=(p:Point,hasGate:boolean,waitingForRoc:boolean)=>
  hasGate?!waitingForRoc&&p.x<=forestCipher.x+.78:beyondForestBridge(p.x)

const duration=5.35
const smooth=(from:number,to:number,value:number)=>{
  const t=Math.max(0,Math.min(1,(value-from)/(to-from)))
  return t*t*(3-2*t)
}

export function forestDuskFrame(elapsed:number){
  return {
    shade:smooth(1.08,3.9,elapsed),
    lift:smooth(.74,2.12,elapsed)*(1-smooth(3.45,duration,elapsed)),
    staging:elapsed>0&&elapsed<duration,
  }
}

export class ForestDusk{
  private elapsed=0
  private grabbed=.52
  private mask=document.createElement('canvas')
  private brush=this.mask.getContext('2d')!
  private sky=document.createElement('canvas')
  private skyBrush=this.sky.getContext('2d')!
  private visible=true
  frame=forestDuskFrame(0)
  get pickup(){return smooth(0,.52,this.grabbed)}

  mount(host:HTMLElement){
    this.sky.className='forest-night-sky'
    this.sky.setAttribute('aria-hidden','true')
    this.sky.style.opacity='0'
    host.prepend(this.sky)
  }

  setVisible(visible:boolean){this.visible=visible;this.sky.hidden=!visible;if(!visible)delete this.sky.dataset.lookingUp}
  dispose(){this.sky.remove()}

  update(shouldStart:boolean,dt:number,reduced:boolean,alreadyCarried:boolean){
    if(dt>0&&(this.elapsed>0||shouldStart)){
      this.elapsed=reduced||alreadyCarried?duration:Math.min(duration,this.elapsed+dt)
      this.frame=forestDuskFrame(this.elapsed)
    }
    this.grabbed=Math.min(.52,this.grabbed+dt)
  }

  restoreNight(){
    this.elapsed=duration
    this.frame=forestDuskFrame(duration)
  }

  grab(reduced:boolean){this.grabbed=reduced?.52:0}

  private paintSky(width:number,height:number){
    const {shade}=this.frame
    this.sky.style.opacity=String(shade)
    this.sky.dataset.lookingUp=String(this.frame.lift>.26)
    if(!this.visible||!shade)return
    const ratio=Math.min(1,940/Math.max(width,height))
    const w=Math.ceil(width*ratio),h=Math.ceil(height*ratio)
    if(this.sky.width===w&&this.sky.height===h&&this.sky.dataset.painted)return
    this.sky.width=w;this.sky.height=h;this.sky.dataset.painted='true'
    const c=this.skyBrush,bg=c.createLinearGradient(0,0,0,h)
    bg.addColorStop(0,'#080f2b');bg.addColorStop(.49,'#18294f');bg.addColorStop(1,'#4a587f')
    c.fillStyle=bg;c.fillRect(0,0,w,h)
    const moon={x:w*.70,y:h*.211},r=Math.min(w,h)*.039
    const halo=c.createRadialGradient(moon.x,moon.y,r*.55,moon.x,moon.y,r*4.5)
    halo.addColorStop(0,'#d8dcff61');halo.addColorStop(1,'#b1b9ff00')
    c.fillStyle=halo;c.fillRect(moon.x-r*5,moon.y-r*5,r*10,r*10)
    c.fillStyle='#f9eed0';c.beginPath();c.arc(moon.x,moon.y,r,0,Math.PI*2);c.fill()
    for(let i=0;i<94;i++){
      const x=w*((i*.61803398875+.083)%1),y=h*.76*((i*.41421356237+.024)%1)
      if(Math.hypot(x-moon.x,y-moon.y)<1.35*r)continue
      c.fillStyle=i%4===0?'#fff0c6':'#deebff'
      c.globalAlpha=.26+(i%9)*.08
      c.beginPath();c.arc(x,y,i%13===0?1.5:.48+(i%5)*.14,0,Math.PI*2);c.fill()
    }
    c.globalAlpha=1
  }

  draw(c:CanvasRenderingContext2D,width:number,height:number,exit:Point,flame:Point,carried:boolean,scale:number,showLamp:boolean,skyline:number,cipher?:Point){
    if(width<=0||height<=0)return
    const {shade:dusk,lift}=this.frame
    this.paintSky(width,height)
    if(dusk){
      const ratio=Math.min(.58,740/Math.max(width,height))
      const w=Math.ceil(width*ratio),h=Math.ceil(height*ratio)
      if(this.mask.width!==w||this.mask.height!==h){this.mask.width=w;this.mask.height=h}
      const m=this.brush
      m.setTransform(ratio,0,0,ratio,0,0)
      m.globalCompositeOperation='source-over'
      m.clearRect(0,0,width,height)
      const horizon=Math.max(0,Math.min(height*.78,skyline))
      const grade=m.createLinearGradient(0,horizon-44,0,horizon+76)
      grade.addColorStop(0,'rgba(7,17,47,'+(.97*dusk*(1-lift*.96))+')')
      grade.addColorStop(1,'rgba(7,17,47,'+(.97*dusk)+')')
      m.fillStyle=grade;m.fillRect(0,0,width,height)
      m.globalCompositeOperation='destination-out'
      const light=(at:Point,r:number,strength:number)=>{
        const g=m.createRadialGradient(at.x,at.y,0,at.x,at.y,r)
        g.addColorStop(0,'rgba(0,0,0,'+strength+')')
        g.addColorStop(.32,'rgba(0,0,0,'+strength*.85+')')
        g.addColorStop(1,'transparent')
        m.fillStyle=g;m.fillRect(at.x-r,at.y-r,r*2,r*2)
      }
      light(exit,scale*2.12,.97)
      if(carried)paintHandLight(m,flame,scale)
      else light(flame,scale*1.10,.90)
      if(cipher)light(cipher,scale*1.72,.78)
      c.drawImage(this.mask,0,0,width,height)
    }
    c.save()
    c.globalCompositeOperation='screen'
    for(const [at,r,alpha] of [[exit,scale*1.48,.34*dusk],[flame,scale*(carried?.64:.94),showLamp?.64:.32*dusk]] as const){
      if(!alpha)continue
      const g=c.createRadialGradient(at.x,at.y,0,at.x,at.y,r)
      g.addColorStop(0,'rgba(255,180,66,'+alpha+')')
      g.addColorStop(.32,'rgba(255,153,60,'+alpha*.32+')')
      g.addColorStop(1,'transparent')
      c.fillStyle=g;c.fillRect(at.x-r,at.y-r,r*2,r*2)
    }
    c.restore()
  }
}
