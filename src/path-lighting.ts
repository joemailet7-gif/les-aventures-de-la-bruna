import { paintFirefly } from './stone-fireflies'
import type { ForestDusk } from './forest-dusk'
import { TransformationSequence } from './transformations'
import { lanternSpark, lanternTip, paintLanternSpark } from './path-lantern'
import { paintHandLight } from './hand-lantern'

type Point={x:number;y:number}
type Frame={left:number;top:number;width:number;height:number}
export type LanternLight={at:Point;scale:number;active:boolean;lit:boolean}
const cuts=[1,.586,.352,0] as const
const beats=[{seconds:2.3},{seconds:2.3},{seconds:2.6}] as const
export function regionLights(solved:number){return Math.max(0,Math.min(3,Math.floor(solved/2)))}

const smooth=(value:number)=>value*value*(3-2*value)

export function lightFrontDepth(across:number,centre:number,halfWidth:number,bow:number){
  const offset=(across-centre)/halfWidth
  return bow*(Math.sqrt(Math.max(0,1-offset*offset))-.59)
}

function paintLightWave(c:CanvasRenderingContext2D,frame:Frame,direction:Point,edge:number,lanterns:readonly LanternLight[],sector:number,resolution:number){
  const {left,top,width,height}=frame
  const length=Math.hypot(direction.x,direction.y)||1
  const dx=direction.x/length,dy=direction.y/length
  const cx=left+width/2,cy=top+height/2
  const reach=(Math.abs(dx)*width+Math.abs(dy)*height)/2
  const widthAcross=(Math.abs(dy)*width+Math.abs(dx)*height)/2
  const span=Math.max(1,Math.min(reach*.19,2*reach*(1-edge),2*reach*edge))
  const split=reach*(1-2*edge)
  const bow=Math.min(reach*.29,reach*(1-edge),reach*edge)
  const across=(index:number)=>{
    const at=lanterns[index]?.at
    if(!at)return 0
    const position=(at.x-cx)*-dy+(at.y-cy)*dx
    return Math.max(-widthAcross*.58,Math.min(widthAcross*.58,position))
  }
  const centre=across(sector-1)
  const wide=widthAcross*1.4
  const blur=Math.max(1,span*.46*resolution)
  const hasFilter=typeof c.filter==='string'
  c.save()
  if(hasFilter)c.filter='blur('+blur+'px)'
  else{
    const offset=c.canvas.width+Math.ceil((width+height)*resolution)
    c.shadowColor='black';c.shadowBlur=blur*2;c.shadowOffsetX=offset
    c.translate(-offset/resolution,0)
  }
  c.translate(cx,cy);c.transform(dx,dy,-dy,dx,0,0)
  c.fillStyle='black'
  c.beginPath()
  c.moveTo(-reach*2,-wide)
  for(let sample=0;sample<=48;sample++){
    const y=wide*(2*sample/48-1)
    c.lineTo(split+lightFrontDepth(y,centre,widthAcross*.78,bow),y)
  }
  c.lineTo(-reach*2,wide);c.closePath();c.fill()
  c.restore()
}

function clipLandscape(c:CanvasRenderingContext2D,width:number,height:number,frame:Frame,art?:CanvasImageSource){
  c.globalCompositeOperation='destination-in'
  const {left,top,width:fw,height:fh}=frame
  if(art){c.drawImage(art,left,top,fw,fh);return}
  c.save()
  c.translate(left+fw/2,top+fh/2);c.scale(fw/2,fh/2)
  const feather=c.createRadialGradient(0,0,.76,0,0,1.22)
  feather.addColorStop(0,'black');feather.addColorStop(1,'transparent')
  c.fillStyle=feather
  c.fillRect(-(left+fw/2)/(fw/2),-(top+fh/2)/(fh/2),width/(fw/2),height/(fh/2))
  c.restore()
}

/** Grades the flattened scene, so the character and the foreground use the same light. */
export class PathLighting{
  private shade=document.createElement('canvas')
  private mask=this.shade.getContext('2d')!
  private coverage=document.createElement('canvas')
  private lit=this.coverage.getContext('2d')!
  private incoming=document.createElement('canvas')
  private wave=this.incoming.getContext('2d')!
  private lighting:TransformationSequence<{seconds?:number}>
  private elapsed=0
  private reduced=false
  private pending?:{phase:number;callback:()=>void}
  constructor(completed:number,phases:readonly {seconds?:number}[]=beats){this.lighting=new TransformationSequence(phases,completed)}

  update(completed:number,dt:number,reduced:boolean){
    this.elapsed+=dt;this.reduced=reduced
    this.lighting.update(completed,dt,reduced)
  }
  afterLighting(callback:()=>void,phase:number=beats.length){this.pending={phase,callback}}
  finish(){
    if(!this.pending||this.lighting.amounts[this.pending.phase-1]!==1)return
    const {callback}=this.pending;this.pending=undefined;callback()
  }

  get reveal(){
    const area=this.lighting.amounts.reduce((sum,n)=>sum+smooth(n),0)
    const segment=Math.min(2,Math.floor(area)),fraction=area-segment
    return cuts[segment]+(cuts[segment+1]-cuts[segment])*fraction
  }

  private sectorMask(c:CanvasRenderingContext2D,width:number,height:number,frame:Frame,direction:Point,
    lanterns:readonly LanternLight[],sector:number,ratio:number,art?:CanvasImageSource){
    c.setTransform(ratio,0,0,ratio,0,0)
    c.globalCompositeOperation='source-over'
    c.clearRect(0,0,width,height)
    if(sector===3){c.fillStyle='black';c.fillRect(0,0,width,height);return}
    paintLightWave(c,frame,direction,cuts[sector],lanterns,sector,ratio)
    clipLandscape(c,width,height,frame,art)
  }

  draw(c:CanvasRenderingContext2D,width:number,height:number,frame:Frame,direction:Point,flame:Point,scale:number,lanterns:readonly LanternLight[]=[],art?:CanvasImageSource,entrance?:Point){
    const edge=this.reveal
    if(edge<=0||width<1||height<1)return
    const ratio=Math.min(.58,760/Math.max(width,height))
    const w=Math.ceil(width*ratio),h=Math.ceil(height*ratio)
    if(this.shade.width!==w||this.shade.height!==h){
      this.shade.width=this.coverage.width=this.incoming.width=w
      this.shade.height=this.coverage.height=this.incoming.height=h
    }
    const mask=this.mask
    mask.setTransform(ratio,0,0,ratio,0,0)
    mask.globalCompositeOperation='source-over'
    mask.clearRect(0,0,width,height)
    mask.fillStyle='rgba(4,9,28,.98)'
    mask.fillRect(0,0,width,height)
    mask.globalCompositeOperation='destination-out'
    if(entrance){
      const {left,top,width:fw,height:fh}=frame
      const sx=(entrance.x-left)/fw-.5,sy=(entrance.y-top)/fh-.5
      const horizontal=Math.abs(sx)>Math.abs(sy)
      const side=Math.sign(horizontal?sx:sy)||1
      const dx=horizontal?side:0,dy=horizontal?0:side
      const crest={x:entrance.x+dx*scale*.65,y:entrance.y+dy*scale*.65}
      const softness=scale*3.05
      const spill=this.wave
      spill.setTransform(ratio,0,0,ratio,0,0)
      spill.globalCompositeOperation='source-over'
      spill.clearRect(0,0,width,height)
      const fade=spill.createLinearGradient(crest.x-dx*softness,crest.y-dy*softness,crest.x,crest.y)
      fade.addColorStop(0,'transparent')
      fade.addColorStop(.45,'rgba(0,0,0,.16)')
      fade.addColorStop(1,'rgba(0,0,0,.51)')
      spill.fillStyle=fade
      spill.fillRect(0,0,width,height)
      // The path keeps a little more of the light from the previous area.
      const glow=spill.createRadialGradient(entrance.x,entrance.y,0,entrance.x,entrance.y,scale*1.9)
      glow.addColorStop(0,'rgba(0,0,0,.22)')
      glow.addColorStop(1,'transparent')
      spill.fillStyle=glow;spill.fillRect(0,0,width,height)
      clipLandscape(spill,width,height,frame,art)
      mask.drawImage(this.incoming,0,0,width,height)
    }

    const amounts=this.lighting.amounts
    const completed=amounts.filter(amount=>amount===1).length
    if(completed>0){
      this.sectorMask(this.lit,width,height,frame,direction,lanterns,completed,ratio,art)
      mask.drawImage(this.coverage,0,0,width,height)
    }
    const amount=amounts[completed]??0
    const source=lanterns[completed]
    if(amount>0&&source){
      this.sectorMask(this.wave,width,height,frame,direction,lanterns,completed+1,ratio,art)
      const x=source.at.x,y=source.at.y-source.scale*.90
      const distance=Math.hypot(Math.max(Math.abs(x),Math.abs(width-x)),Math.max(Math.abs(y),Math.abs(height-y)))
      const radius=source.scale*.45+distance*smooth(amount)*1.24
      const sweep=this.wave.createRadialGradient(x,y,radius*.78,x,y,radius)
      sweep.addColorStop(0,'black');sweep.addColorStop(1,'transparent')
      this.wave.globalCompositeOperation='destination-in'
      this.wave.fillStyle=sweep;this.wave.fillRect(0,0,width,height)
      mask.drawImage(this.incoming,0,0,width,height)

      // The small bloom marks the physical source while the sector opens.
      const bloom=mask.createRadialGradient(x,y,0,x,y,source.scale*1.95)
      bloom.addColorStop(0,`rgba(0,0,0,${.77*Math.sin(Math.PI*amount)})`)
      bloom.addColorStop(1,'transparent')
      mask.fillStyle=bloom;mask.fillRect(x-source.scale*2,y-source.scale*2,source.scale*4,source.scale*4)
    }
    const {x,y}=flame
    paintHandLight(mask,flame,scale)
    c.drawImage(this.shade,0,0,width,height)

    // Warm core from the travelling lantern, with the wider halo rendered into the shade.
    c.save()
    c.globalCompositeOperation=art?'screen':'source-over'
    const glow=c.createRadialGradient(x,y,0,x,y,scale*.76)
    glow.addColorStop(0,'rgba(255,179,68,.25)')
    glow.addColorStop(1,'transparent')
    c.fillStyle=glow;c.fillRect(x-scale,y-scale,2*scale,2*scale)
    c.restore()
    lanterns.forEach(({at,scale:s,active,lit},i)=>{
      if(!lit)paintLanternSpark(c,at.x,at.y-s*lanternTip,s*.16,lanternSpark(this.elapsed,i,active,this.reduced))
    })
  }
}

export function lightFrame(points:readonly Point[]):Frame{
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y)
  const left=Math.min(...xs),top=Math.min(...ys)
  return {left,top,width:Math.max(1,Math.max(...xs)-left),height:Math.max(1,Math.max(...ys)-top)}
}

/** Composites the same light over WebGL without reading back the 3D scene. */
export class NightOverlay extends PathLighting{
  private canvas=document.createElement('canvas')
  private ctx=this.canvas.getContext('2d')!
  constructor(host:HTMLElement,completed:number,phases?:readonly {seconds?:number}[]){
    super(completed,phases)
    this.canvas.className='night-overlay'
    this.canvas.setAttribute('aria-hidden','true')
    host.append(this.canvas)
  }
  private prepare(width:number,height:number,visible:boolean){
    this.canvas.hidden=!visible||width<1||height<1
    if(this.canvas.hidden)return false
    const ratio=Math.min(1,960/Math.max(width,height))
    const w=Math.max(1,Math.round(width*ratio)),h=Math.max(1,Math.round(height*ratio))
    if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h}
    this.ctx.setTransform(ratio,0,0,ratio,0,0)
    this.ctx.clearRect(0,0,width,height)
    return true
  }
  render(width:number,height:number,frame:Frame,direction:Point,flame:Point,scale:number,lanterns?:readonly LanternLight[],entrance?:Point){
    if(this.prepare(width,height,this.reveal>0))this.draw(this.ctx,width,height,frame,direction,flame,scale,lanterns,undefined,entrance)
  }
  renderForest(width:number,height:number,dusk:ForestDusk,exit:Point,flame:Point,carried:boolean,scale:number,showLamp:boolean,skyline:number,cipher:Point|undefined,
    guides?:{art:CanvasImageSource;flies:readonly (Point&{angle:number;glow:number})[]}){
    if(!this.prepare(width,height,dusk.frame.shade>0||showLamp||!!guides?.flies.length))return
    dusk.draw(this.ctx,width,height,exit,flame,carried,scale,showLamp,skyline,cipher)
    if(guides)for(const fly of guides.flies)paintFirefly(this.ctx,guides.art,fly,scale*.33,fly.glow,fly.angle)
  }
  hide(){this.canvas.hidden=true}
  dispose(){this.canvas.remove()}
}
