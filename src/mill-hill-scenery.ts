import { asset } from './assets'
import { routeClick } from './level-layout'
import type { AmbientDefinition, AmbientKind } from './ambient-25d-config'
import type { MillHillProgress } from './mill-hill-progress'
import { brokenSailEnds, paintHillRotor } from './mill-hill-sails'
import { RegionSigns, trailBounds } from './region-signs'
import { fireflyArt, paintFirefly, StoneFireflies } from './stone-fireflies'

const size=1254
const artWidth=17.5
const uv=(x:number,y:number)=>[x/size,y/size] as const
const worldAt=(x:number,y:number)=>({x:(x/size-.5)*artWidth,y:(y/size-.5)*artWidth})
const stops=[worldAt(692,943),worldAt(843,662),worldAt(510,510)]
const benches=[worldAt(599,923),worldAt(949,652),worldAt(324,604)]
const hub=worldAt(615,573),foot=worldAt(615,691)
const exit=worldAt(606,224)
const exitSign=worldAt(629,210)
const exitSignWidth=1.62
const acorn=worldAt(514,690)
const guides=[...benches.map(p=>({...p,height:.88})),{...exitSign,height:1.18}]
const destinations=[...stops,exit]
const routes=stops.map((from,i)=>routeClick('workshop',from,destinations[i+1],true))
const silhouette=[[409,80],[437,81],[439,112],[679,277],[678,315],[668,322],[667,425],[697,675],[718,786],[675,856],[590,882],[490,896],[308,895],[222,881],[152,856],[102,813],[112,717],[138,598],[157,406],[172,333],[149,323],[149,290],[389,114]] as const
const foliage=(id:string,depth:number,points:number[][])=>({id,depth:depth/size,
  shapes:[points.map(([x,y])=>uv(x,y))]})
export const millHillForeground=[
  foliage('Roure vora el molí',806,[[741,719],[736,746],[716,767],[686,775],[686,794],[691,805],[678,808],[660,799],[656,778],[630,782],[611,765],[604,742],[608,713],[624,687],[644,672],[669,654],[693,656],[715,674],[729,691]]),
  foliage('Roure del revolt',782,[[537,718],[545,694],[562,677],[584,647],[603,635],[626,642],[642,654],[650,683],[645,707],[625,727],[615,728],[616,752],[612,780],[598,784],[581,776],[588,743],[571,746],[554,740]]),
  foliage('Roure del voral dret',1045,[[826,909],[848,879],[877,861],[906,829],[930,825],[965,830],[991,848],[998,872],[1014,889],[1018,909],[1009,940],[981,961],[954,979],[936,979],[931,1021],[919,1043],[901,1040],[885,1036],[899,1004],[898,978],[875,971],[848,969],[833,955],[820,931]]),
]

function art(file:string){const img=new Image();img.src=asset('illustrat/'+file);return img}
type Point={x:number;y:number}
type Project=(x:number,y:number)=>Point
const TWO_PI=Math.PI*2
const REPAIR_SECONDS=4
const FIT_START=1.02,FIT_END=2.41
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const ease=(n:number)=>{const t=clamp(n);return t*t*(3-2*t)}

const plant=(index:number,x:number,y:number,path:number[][]=[])=>{
  const [u,v]=uv(x,y)
  return {id:'mill-plant-'+index,name:'Flors del Turó',kind:(path.length?'sway':'flower') as AmbientKind,group:'plants' as const,
    x:u,y:v,depth:v,anchor:[u,v] as [number,number],path:path.map(([a,b])=>[a/size,b/size] as [number,number]),scale:1,speed:.83,strength:.8,variant:index}
}
const butterfly=(index:number,path:number[][])=>{
  const points=path.map(([x,y])=>[x/size,y/size] as [number,number]),[x,y]=points[0]
  return {id:'mill-butterfly-'+index,name:'Papallona del Turó',kind:'butterfly' as const,group:'animals' as const,
    x,y,depth:y+.05,anchor:[x,y] as [number,number],path:points,scale:.82,speed:.72+index*.13,strength:.9}
}
export const millHillAmbient:AmbientDefinition=[
  plant(0,304,1013,[[284,1008],[285,988],[290,967],[305,955],[333,967],[334,989],[328,1007]]),
  plant(1,1111,749,[[1075,743],[1093,718],[1114,702],[1145,735],[1132,752]]),
  plant(2,639,354,[[609,349],[632,305],[655,305],[673,339],[670,359]]),
  plant(3,539,943),plant(4,896,774),
  ...[[558,961],[631,912],[825,1010],[914,805],[926,674],[787,563],
    [656,502],[355,635],[369,588],[253,518],[307,377],[340,301],
    [690,251],[520,188],[441,236],[242,429]].map(([x,y],i)=>plant(i+5,x,y)),
  butterfly(0,[[453,911],[384,839],[460,760],[521,840]]),
  butterfly(1,[[969,659],[1062,594],[1070,747],[967,801]]),
  butterfly(2,[[485,302],[586,254],[661,288],[589,348]]),
]

export class MillHillScenery {
  readonly background=art('pantalla-workshop-recuperada.webp')
  readonly stop=stops
  readonly exit=exit
  private tower=art('turo-dels-molins-mitja-lluna.jpg')
  private bench=art('turo-molins-banc.png')
  private blade=art('turo-molins-aspa.png')
  private glyph=fireflyArt()
  private signs=new RegionSigns()
  private exitArt=art('turo-cartell-espiga.png')
  private flies:StoneFireflies
  private visible:number
  private repair=-1
  private elapsedRepair=0
  private finishRepair?:()=>void
  private angle=-.68
  private angularSpeed:number
  private runningFor:number

  constructor(private progress:MillHillProgress){
    this.visible=Math.floor(progress.state.solved/3)
    this.angularSpeed=progress.state.running?.86:0
    this.runningFor=progress.state.running?4:0
    this.flies=new StoneFireflies(guides,routes,this.active())
  }
  private active(){return this.progress.state.running?3:Math.min(2,this.visible)}
  reveal(finish:()=>void){
    this.repair=Math.floor(this.progress.state.solved/3)-1
    this.elapsedRepair=0
    this.finishRepair=finish
  }
  camera(reduced:boolean){
    if(reduced||this.repair<0)return
    const t=this.elapsedRepair
    const amount=ease(t/.85)*(1-ease((t-2.95)/.93))
    const angle=this.angle+this.repair*Math.PI/2
    return {amount,x:hub.x+Math.cos(angle)*.39,y:hub.y+Math.sin(angle)*.32-.33}
  }
  update(dt:number,reduced:boolean){
    if(this.repair!==-1){
      this.elapsedRepair+=dt
      if(reduced||this.elapsedRepair>=FIT_END)this.visible=this.repair+1
      if(this.elapsedRepair>=(reduced?.26:REPAIR_SECONDS)){
        this.repair=-1
        const finish=this.finishRepair
        this.finishRepair=undefined
        finish?.()
      }
    }
    if(this.progress.state.running){
      this.runningFor+=dt
      this.angularSpeed+=(.86-this.angularSpeed)*(1-Math.exp(-dt*.91))
      if(!reduced)this.angle+=this.angularSpeed*dt
    }
    if(this.repair<0)this.flies.update(this.active(),dt,reduced)
  }
  describe(){return `${this.visible+1} de 4 aspes senceres. ${this.progress.state.running?'Molí en marxa.':'Molí aturat.'}`}
  bounds(index:number,point:Project,scale:number){
    if(index===3){
      const p=point(exitSign.x,exitSign.y)
      if(this.exitArt.naturalWidth){
        const {x,y,width,height}=this.exitFrame(p,scale)
        const padding=Math.max(6,(44-width)/2,(44-height)/2)
        return {x:x-padding,y:y-padding,width:width+padding*2,height:height+padding*2}
      }
      const bounds=trailBounds('exit',p,scale)
      return {...bounds,y:bounds.y-scale*.46,height:bounds.height+scale*.46}
    }
    const anchor=benches[index]
    const p=point(anchor.x,anchor.y),d=Math.max(54,scale*1.7)
    return {x:p.x-d/2,y:p.y-d*.84,width:d,height:d}
  }
  private exitFrame(p:Point,scale:number){
    const width=scale*exitSignWidth
    const height=width*this.exitArt.naturalHeight/this.exitArt.naturalWidth
    return {x:p.x-width/2,y:p.y-height,width,height}
  }
  private drawExit(c:CanvasRenderingContext2D,p:Point,scale:number){
    if(!this.exitArt.naturalWidth){this.signs.draw(c,'exit',p,scale,'active',false,false,'above');return}
    const {x,y,width,height}=this.exitFrame(p,scale)
    c.save()
    c.fillStyle='#45312050';c.beginPath();c.ellipse(p.x+scale*.035,p.y,width*.135,width*.032,0,0,TWO_PI);c.fill()
    c.drawImage(this.exitArt,x,y,width,height)
    c.fillStyle='#fff0c8';c.shadowColor='#492709';c.shadowOffsetY=width*.009;c.shadowBlur=width*.009
    c.font=`700 ${width*.151}px Fraunces, Georgia, serif`;c.textAlign='center';c.textBaseline='middle'
    const cy=y+height*.48
    c.fillText('Parades',x+width*.429,cy,width*.54)
    c.strokeStyle='#fff0c8';c.lineWidth=width*.024;c.lineCap='round';c.lineJoin='round'
    c.beginPath();c.moveTo(x+width*.741,cy);c.lineTo(x+width*.861,cy)
    c.moveTo(x+width*.812,cy-width*.049);c.lineTo(x+width*.861,cy);c.lineTo(x+width*.812,cy+width*.049);c.stroke()
    c.restore()
  }
  private drawTower(c:CanvasRenderingContext2D,p:Point,scale:number,reduced:boolean){
    if(!this.tower.naturalWidth)return
    const model=scale*17.5*.315,k=model/size
    const x=p.x-420*k,y=p.y-511*k
    c.save();c.beginPath()
    for(const [i,[u,v]] of silhouette.entries())i?c.lineTo(x+u*k,y+v*k):c.moveTo(x+u*k,y+v*k)
    c.closePath();c.clip();c.drawImage(this.tower,x,y,model,model);c.restore()
    if(!this.blade.naturalWidth)return
    const span=scale*1.96
    const t=this.elapsedRepair
    const shown=Array.from({length:3},(_,i)=>Number(i<this.visible))
    const joining=reduced||this.repair===-1?undefined:{index:this.repair,
      dock:ease((t-FIT_START)/(FIT_END-FIT_START)),light:ease((t-2.13)/.3)*(1-ease((t-2.45)/.72))}
    // The turns nearest the first two benches repair first. The third is seen from the other side of the bend.
    paintHillRotor(c,this.blade,this.tower,p.x,p.y,model,this.angle-Math.PI/2,shown,span,model,1.96,joining)
    if(reduced||this.repair===-1||t>3.32)return
    const angle=this.angle+this.repair*Math.PI/2
    c.save();c.translate(p.x,p.y);c.scale(1,.93);c.rotate(angle)
    const seam=span*brokenSailEnds[this.repair]
    const warmth=ease((t-.45)/.62)*(1-ease((t-2.62)/.7))
    const glow=c.createRadialGradient(seam,0,0,seam,0,scale*.58)
    glow.addColorStop(0,'#ffecad');glow.addColorStop(.38,'#ffbf6a80');glow.addColorStop(1,'#ffbf6a00')
    c.globalCompositeOperation='screen';c.globalAlpha=warmth*.76;c.fillStyle=glow
    c.fillRect(seam-scale*.58,-scale*.58,scale*1.16,scale*1.16)
    const ring=clamp((t-FIT_END)/.62)
    if(ring>0&&ring<1){
      c.globalAlpha=.78*Math.sin(ring*Math.PI);c.strokeStyle='#ffdc8d';c.lineWidth=Math.max(1,scale*.025)
      c.beginPath();c.ellipse(seam,0,scale*(.15+ring*.65),scale*(.12+ring*.45),0,0,TWO_PI);c.stroke()
    }
    c.restore()
    for(let i=0;i<23;i++){
      const progress=(t-.52)*.64-i*.046
      if(progress<0||progress>1)continue
      const radius=seam+(span-seam)*progress
      const wander=Math.sin(i*2.7+t*8)*scale*(.09+.18*Math.sin(progress*Math.PI))
      paintFirefly(c,this.glyph,{x:p.x+Math.cos(angle)*radius-Math.sin(angle)*wander,
        y:p.y+(Math.sin(angle)*radius+Math.cos(angle)*wander)*.93},scale*(.23+i%4*.069),
      Math.sin(progress*Math.PI)*(1-ease((t-2.68)/.65)),TWO_PI*progress)
    }
  }
  layers(c:CanvasRenderingContext2D,point:Project,scale:number,reduced:boolean){
    return [
      ...benches.map(anchor=>({y:anchor.y,draw:()=>{
        if(!this.bench.naturalWidth)return
        const p=point(anchor.x,anchor.y),w=scale*1.48,h=w*this.bench.naturalHeight/this.bench.naturalWidth
        c.save();c.translate(p.x,p.y)
        c.save();c.translate(w*.08,0);c.scale(1,.27)
        const shade=c.createRadialGradient(0,0,w*.09,0,0,w*.59)
        shade.addColorStop(0,'#382b2161');shade.addColorStop(.64,'#382b213c');shade.addColorStop(1,'#382b2100')
        c.fillStyle=shade;c.fillRect(-w*.6,-w*.6,w*1.2,w*1.2);c.restore()
        c.drawImage(this.bench,-w/2,-h*.92,w,h);c.restore()
      }})),
      {y:foot.y,draw:()=>this.drawTower(c,point(hub.x,hub.y),scale,reduced)},
      {y:acorn.y,draw:()=>{
        if(!this.progress.state.running||(!reduced&&this.runningFor<.68))return
        const p=point(acorn.x,acorn.y)
        c.save();c.translate(p.x,p.y);c.scale(scale*.023,scale*.023)
        c.globalAlpha=reduced?1:Math.min(1,(this.runningFor-.68)*2.1)
        c.fillStyle='#916238';c.beginPath();c.ellipse(0,1,6,3,-.24,0,TWO_PI);c.fill()
        c.fillStyle='#d5aa72';c.beginPath();c.ellipse(1,0,4,2,-.24,0,TWO_PI);c.fill();c.restore()
      }},
      {y:exitSign.y,draw:()=>{if(this.progress.state.running)this.drawExit(c,point(exitSign.x,exitSign.y),scale)}},
    ]
  }
  swarm(c:CanvasRenderingContext2D,point:Project,scale:number,time:number){
    for(const fly of this.flies.swarm(time))paintFirefly(c,this.glyph,point(fly.x,fly.y-fly.height),scale*.39,fly.glow,fly.angle)
  }
}
