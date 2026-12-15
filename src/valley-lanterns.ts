import { valleyExitLamps, valleyStages, valleySteps, valleyTreeLamps } from './valley-mission'

type Point={x:number;y:number}
const lights=[...valleyStages.flatMap(stage=>[...stage.lamps]),...valleyExitLamps,...valleyTreeLamps]
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const ease=(t:number)=>t*t*(3-2*t)
const between=(a:number,b:number,t:number)=>a+(b-a)*t

export const valleyDaylightFor=(progress:number)=>.26+.71*clamp(progress/valleySteps)
export const valleyShadeAlpha=(progress:number)=>.81-.72*ease(clamp((progress-6)/3))

export class ValleyLanterns {
  private patches:HTMLCanvasElement[]=[]
  private shade=document.createElement('canvas')
  private brush=this.shade.getContext('2d')!
  private lightMask=document.createElement('canvas')
  private lightBrush=this.lightMask.getContext('2d')!
  private active?:{index:number;time:number;finish:()=>void}
  constructor(private progress:()=>number){}
  get busy(){return !!this.active}
  get discovery(){
    return this.active?.index===0?clamp((this.active.time-.93)/1.15):Number(this.progress()>0)
  }
  private get litProgress(){
    return this.active?this.active.index+ease(clamp((this.active.time-.42)/.94)):this.progress()
  }
  get daylight(){return valleyDaylightFor(this.litProgress)}
  transfer(index:number,finish:()=>void){this.active={index,time:0,finish}}
  update(dt:number,reduced:boolean){
    if(!this.active)return
    this.active.time+=dt
    const duration=this.active.index===0?2.45:this.active.index===valleySteps-1?3.7:1.55
    if(reduced||this.active.time>=duration){
      const {finish}=this.active
      this.active=undefined;finish()
    }
  }
  private prepare(art:HTMLImageElement){
    const size=74,half=size/2
    for(const [x,y] of lights){
      const image=document.createElement('canvas');image.width=image.height=size
      const c=image.getContext('2d',{willReadFrequently:true})!
      const scale=art.naturalWidth/850
      c.drawImage(art,(x-half)*scale,(y-half)*scale,size*scale,size*scale,0,0,size,size)
      const pixels=c.getImageData(0,0,size,size)
      for(let py=0;py<size;py++)for(let px=0;px<size;px++){
        const i=(py*size+px)*4,dx=px-half,dy=py-half
        const r=pixels.data[i],g=pixels.data[i+1],b=pixels.data[i+2]
        const reach=1-ease(clamp(Math.hypot(dx/35,dy/34)))
        const warmth=clamp((r-g+5)/85)*clamp((r-b)/135)
        const oval=Math.hypot(dx/12,dy/15)
        const pane=1-ease(clamp((oval-.27)/.78))
        const tint=Math.max(reach*warmth*.78,pane*ease(clamp((r-123)/101)))
        const gray=(r*.22+g*.6+b*.18)*.61
        pixels.data[i]=gray*.92
        pixels.data[i+1]=gray*1.08
        pixels.data[i+2]=gray*1.12
        pixels.data[i+3]*=tint
      }
      c.putImageData(pixels,0,0)
      this.patches.push(image)
    }
  }
  backdrop(c:CanvasRenderingContext2D,art:HTMLImageElement,left:number,top:number,edge:number,time:number,reduced:boolean,
    bounds:readonly [number,number,number,number]){
    if(!this.patches.length)this.prepare(art)
    const scale=edge/850,step=this.progress(),active=this.active
    c.save()
    lights.forEach(([x,y],i)=>{
      const p={x:left+x*scale,y:top+y*scale}
      const radius=37*scale
      if(p.x+radius<bounds[0]||p.x-radius>bounds[2]||p.y+radius<bounds[1]||p.y-radius>bounds[3])return
      const amount=active?.index===i?ease(clamp((active.time-.43)/.94)):
        active?.index===valleySteps-1&&i>=valleySteps?ease(clamp((active.time-1.42-.43*((i-valleySteps)%3))/.64)):
        i<step||step===valleySteps?1:0
      if(amount<1){
        c.globalAlpha=1-amount
        c.drawImage(this.patches[i],p.x-radius,p.y-radius,radius*2,radius*2)
      }
      if(amount>0){
        const flame=reduced?1:.86+.10*Math.sin(time*4.3+i*1.63)+.04*Math.sin(time*7.7+i)
        this.halo(c,p,scale*33,amount*flame*.36)
        this.halo(c,{x:p.x,y:p.y+scale*1.5},scale*8,amount*flame*.58)
      }
    })
    c.restore()
  }
  lightLandscape(c:CanvasRenderingContext2D,hand:Point,left:number,top:number,edge:number,width:number,height:number,terrain?:CanvasImageSource){
    const progress=this.litProgress
    const alpha=valleyShadeAlpha(progress)
    const detail=.5,w=Math.max(1,Math.ceil(width*detail)),h=Math.max(1,Math.ceil(height*detail))
    if(this.shade.width!==w||this.shade.height!==h){this.shade.width=w;this.shade.height=h}
    if(this.lightMask.width!==w||this.lightMask.height!==h){this.lightMask.width=w;this.lightMask.height=h}
    const b=this.lightBrush
    b.setTransform(detail,0,0,detail,0,0)
    b.globalCompositeOperation='source-over'
    b.clearRect(0,0,w/detail,h/detail)
    const reveal=(p:Point,r:number,strength:number)=>{
      if(r<=0||p.x+r<0||p.x-r>width||p.y+r<0||p.y-r>height)return
      const gradient=b.createRadialGradient(p.x,p.y,0,p.x,p.y,r)
      gradient.addColorStop(0,'#000')
      gradient.addColorStop(.63,'#000e')
      gradient.addColorStop(.84,'#0007')
      gradient.addColorStop(1,'#0000')
      b.globalAlpha=strength
      b.fillStyle=gradient
      b.fillRect(p.x-r,p.y-r,2*r,2*r)
    }
    valleyStages.forEach((stage,i)=>{
      const amount=clamp((progress-i*3)/3)
      if(amount<=0)return
      const [x,y]=stage.lamps[0]
      const radius=[.38,.35,.37][i]
      reveal({x:left+x*edge/850,y:top+y*edge/850},edge*radius*(.37+.63*Math.sqrt(amount)),Math.min(1,amount*3.2))
      for(let j=1;j<stage.lamps.length;j++){
        const local=ease(clamp(progress-i*3-j))
        const [u,v]=stage.lamps[j]
        if(local>0)reveal({x:left+u*edge/850,y:top+v*edge/850},edge*(.065+.14*local),local*.83)
      }
    })
    reveal(hand,edge*.112,.87)
    b.globalAlpha=1
    if(terrain){
      b.globalCompositeOperation='destination-in'
      b.drawImage(terrain,left,top,edge,edge)
    }
    const shade=this.brush
    shade.setTransform(1,0,0,1,0,0)
    shade.globalCompositeOperation='source-over'
    shade.clearRect(0,0,w,h)
    shade.fillStyle=`rgba(9,17,44,${alpha})`
    shade.fillRect(0,0,w,h)
    shade.globalCompositeOperation='destination-out'
    shade.drawImage(this.lightMask,0,0)
    c.drawImage(this.shade,0,0,width,height)
  }
  halo(c:CanvasRenderingContext2D,p:Point,r:number,alpha:number){
    const {x,y}=p
    const light=c.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,'#fff2a8');light.addColorStop(.24,'#ffc251b0')
    light.addColorStop(1,'#ffb34e00')
    c.globalAlpha=alpha
    c.fillStyle=light;c.fillRect(x-r,y-r,r*2,r*2)
    c.globalAlpha=1
  }
  sparks(c:CanvasRenderingContext2D,hand:Point,left:number,top:number,edge:number,reduced:boolean){
    const event=this.active
    if(!event||reduced)return
    const scale=edge/850
    const [x,y]=lights[event.index],target={x:left+x*scale,y:top+y*scale}
    c.save()
    this.halo(c,hand,Math.max(10,scale*23),clamp(1-event.time/1.3)*.84)
    if(event.index===valleySteps-1&&event.time>1.3){
      const i=Math.min(valleyExitLamps.length-1,Math.floor((event.time-1.3)/.65))
      const [lx,ly]=valleyExitLamps[i]
      this.flight(c,target,{x:left+lx*scale,y:top+ly*scale},(event.time-1.3-i*.65)/.65,scale)
    }else{
      this.flight(c,hand,target,event.time,scale)
    }
    c.restore()
  }
  private flight(c:CanvasRenderingContext2D,from:Point,to:Point,time:number,scale:number){
    for(let i=0;i<11;i++){
      const phase=(time-i*.065)/.62
      if(phase<=0||phase>=1)continue
      const t=ease(phase),arch=Math.sin(Math.PI*t)
      const p={x:between(from.x,to.x,t)+Math.sin(i*2.7+t*4)*arch*scale*12,
        y:between(from.y,to.y,t)-(17+i%4*6)*arch*scale}
      const size=Math.max(1.6,(2.3+i%3)*scale)
      this.halo(c,p,size*3,arch*.62)
      c.fillStyle='#fff9ce';c.globalAlpha=.7+arch*.3
      c.beginPath();c.moveTo(p.x,p.y-size);c.lineTo(p.x+size*.7,p.y);c.lineTo(p.x,p.y+size)
      c.lineTo(p.x-size*.7,p.y);c.closePath();c.fill()
    }
  }
}
