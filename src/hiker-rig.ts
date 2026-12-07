import { asset } from './assets'
import type { HikerId, HikerPose } from './hiker-motion'

type Point=readonly [number,number]
type Polygon=readonly Point[]
type Arm={shoulder:Point;elbow:Point;hand:Point;upper:Polygon;lower:Polygon}
type Layout={head:Polygon;neck:Point;eyes:readonly Point[];torso:Polygon;legs:Polygon;hip:Point;left:Arm;right:Arm}
const width=768,height=1024

// Coordinates in the original 768 × 1024 panel before it is encoded to WebP.
const layouts:Record<HikerId,Layout>={
  marti:{
    head:[[190,0],[570,0],[563,232],[479,251],[416,277],[416,294],[347,293],[343,268],[269,246],[190,237]],
    neck:[384,281],eyes:[[344,171],[425,171]],hip:[384,560],
    torso:[[247,257],[518,257],[518,313],[500,329],[482,373],[488,422],[521,542],[512,568],[414,594],[353,594],[267,561],[247,521],[269,431],[273,385],[261,345],[244,328]],
    legs:[[271,549],[375,581],[392,562],[402,581],[510,549],[592,1024],[184,1024]],
    left:{
      shoulder:[272,353],elbow:[198,452],hand:[119,544],
      upper:[[239,318],[297,346],[285,400],[260,435],[197,480],[171,466],[165,438],[205,380]],
      lower:[[182,428],[226,460],[153,526],[153,615],[43,626],[43,561],[102,500],[147,448]],
    },
    right:{
      shoulder:[495,355],elbow:[572,454],hand:[648,548],
      upper:[[525,318],[554,371],[600,436],[601,464],[575,484],[533,459],[488,423],[470,376],[476,342]],
      lower:[[551,456],[582,427],[649,486],[724,548],[730,625],[623,627],[606,549],[579,509]],
    },
  },
  martina:{
    head:[[198,0],[560,0],[546,252],[484,278],[427,277],[403,302],[341,301],[330,276],[278,276],[208,255]],
    neck:[378,283],eyes:[[334,173],[414,172]],hip:[378,551],
    torso:[[211,246],[279,246],[332,268],[347,297],[407,297],[428,269],[478,252],[536,248],[577,357],[540,432],[511,468],[505,548],[449,567],[298,569],[248,548],[238,472],[212,434],[176,369]],
    legs:[[268,537],[337,556],[421,557],[487,538],[560,985],[553,1024],[190,1024],[202,969]],
    left:{
      shoulder:[267,358],elbow:[194,452],hand:[111,548],
      upper:[[238,316],[291,340],[285,392],[251,427],[196,479],[169,468],[164,438],[215,382]],
      lower:[[179,428],[224,457],[154,518],[144,624],[49,629],[42,565],[100,507],[149,454]],
    },
    right:{
      shoulder:[487,358],elbow:[569,454],hand:[646,549],
      upper:[[519,319],[550,369],[600,437],[599,468],[572,486],[534,457],[488,418],[462,385],[465,346]],
      lower:[[549,454],[580,427],[643,483],[721,552],[726,633],[616,620],[606,550],[578,511]],
    },
  },
}

const hikerImage=(id:HikerId)=>asset('illustrat/'+id+'-excursio.webp')

type Patch={image:HTMLCanvasElement;x:number;y:number;w:number;h:number}
type ArmPatches={upper:Patch;joint:Patch;lower:Patch}
type Parts={head:Patch;torso:Patch;legs:Patch;left:ArmPatches;right:ArmPatches}

function cut(image:HTMLImageElement,polygon:Polygon):Patch{
  const x=Math.min(...polygon.map(([x])=>x)),y=Math.min(...polygon.map(([,y])=>y))
  const w=Math.max(...polygon.map(([x])=>x))-x,h=Math.max(...polygon.map(([,y])=>y))-y
  const canvas=document.createElement('canvas')
  canvas.width=Math.ceil(w*.75);canvas.height=Math.ceil(h*.75)
  const c=canvas.getContext('2d')!
  c.setTransform(canvas.width/w,0,0,canvas.height/h,-x*canvas.width/w,-y*canvas.height/h)
  c.beginPath();c.moveTo(...polygon[0]);polygon.slice(1).forEach(point=>c.lineTo(...point));c.closePath()
  c.clip();c.drawImage(image,0,0,width,height)
  return {image:canvas,x,y,w,h}
}

const patch=(c:CanvasRenderingContext2D,p:Patch)=>c.drawImage(p.image,p.x,p.y,p.w,p.h)
function pivot(c:CanvasRenderingContext2D,[x,y]:Point,angle:number){
  c.translate(x,y);c.rotate(angle);c.translate(-x,-y)
}
function rotated(point:Point,[x,y]:Point,angle:number):Point{
  const dx=point[0]-x,dy=point[1]-y
  return [x+dx*Math.cos(angle)-dy*Math.sin(angle),y+dx*Math.sin(angle)+dy*Math.cos(angle)]
}
function reach(arm:Arm,[x,y]:Point,bend:number):Point{
  const [sx,sy]=arm.shoulder,[ex,ey]=arm.elbow,[hx,hy]=arm.hand
  const upper=Math.hypot(ex-sx,ey-sy),lower=Math.hypot(hx-ex,hy-ey)
  const facing=Math.atan2(y-sy,x-sx)
  const distance=Math.max(Math.abs(upper-lower)+.1,Math.min(upper+lower-.1,Math.hypot(x-sx,y-sy)))
  const from=Math.atan2(ey-sy,ex-sx),fore=Math.atan2(hy-ey,hx-ex)
  const shoulder=facing+bend*Math.acos((upper*upper+distance*distance-lower*lower)/(2*upper*distance))
  const elbow= -bend*(Math.PI-Math.acos((upper*upper+lower*lower-distance*distance)/(2*upper*lower)))
  const angle=shoulder-from
  const forearm=elbow-(fore-from)
  return [Math.atan2(Math.sin(angle),Math.cos(angle)),Math.atan2(Math.sin(forearm),Math.cos(forearm))]
}
function drawArm(c:CanvasRenderingContext2D,layout:Arm,art:ArmPatches,bend:number,elbow:number){
  c.save()
  pivot(c,layout.shoulder,bend)
  patch(c,art.upper)
  if(Math.abs(elbow)>.22)patch(c,art.joint)
  pivot(c,layout.elbow,elbow)
  patch(c,art.lower)
  c.restore()
  return rotated(rotated(layout.hand,layout.elbow,elbow),layout.shoulder,bend)
}

function mapProp(c:CanvasRenderingContext2D,left:Point,right:Point,weight:number){
  c.save()
  c.globalAlpha*=weight
  const x=(left[0]+right[0])/2,y=(left[1]+right[1])/2+2
  c.translate(x,y)
  c.rotate(Math.max(-.21,Math.min(.21,(right[1]-left[1])*.004)))
  const paper=c.createLinearGradient(0,-68,0,45)
  paper.addColorStop(0,'#fff2c4');paper.addColorStop(1,'#d5aa65')
  c.beginPath()
  c.moveTo(-95,-54);c.lineTo(-53,-65);c.lineTo(0,-52);c.lineTo(51,-64);c.lineTo(94,-49)
  c.lineTo(92,34);c.lineTo(50,43);c.lineTo(0,33);c.lineTo(-48,45);c.lineTo(-89,31);c.closePath()
  c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#74543d';c.fillStyle=paper;c.stroke();c.fill()
  c.lineWidth=4;c.strokeStyle='#a7814d';c.beginPath();c.moveTo(-50,-59);c.lineTo(-48,38)
  c.moveTo(0,-49);c.lineTo(0,27);c.moveTo(51,-58);c.lineTo(50,37);c.stroke()
  c.strokeStyle='#648867';c.lineWidth=8;c.save();c.setLineDash([9,6])
  c.beginPath();c.moveTo(-69,14);c.bezierCurveTo(-44,-33,-17,26,17,-5);c.quadraticCurveTo(38,-28,65,-26);c.stroke();c.restore()
  c.fillStyle='#ac543e';c.beginPath();c.arc(65,-26,7,0,Math.PI*2);c.fill()
  c.restore()
}

function ropeProp(c:CanvasRenderingContext2D,left:Point,right:Point,weight:number,tug:number){
  c.save()
  c.globalAlpha*=weight
  c.translate((left[0]+right[0])/2,(left[1]+right[1])/2+38)
  const coil=new Path2D()
  for(let i=0;i<4;i++){
    const x=i*7-11,y=i*7-8
    coil.moveTo(x+62-i*5,y)
    coil.ellipse(x,y,62-i*5,50-i*4,-.28+i*.10,0,Math.PI*2)
  }
  coil.moveTo(34,33);coil.bezierCurveTo(48,52,55,65,45+tug*.35,89)
  c.lineCap='round';c.strokeStyle='#69452d';c.lineWidth=14;c.stroke(coil)
  c.strokeStyle='#e0aa63';c.lineWidth=8;c.stroke(coil)
  c.restore()
}

function compassProp(c:CanvasRenderingContext2D,hand:Point,weight:number){
  c.save();c.globalAlpha*=weight;c.translate(hand[0]-3,hand[1]-17);c.rotate(.4)
  c.lineWidth=7;c.strokeStyle='#866046';c.fillStyle='#d8aa62'
  c.beginPath();c.arc(0,0,29,0,Math.PI*2);c.fill();c.stroke()
  c.fillStyle='#f8ead0';c.beginPath();c.arc(0,0,21,0,Math.PI*2);c.fill()
  c.fillStyle='#b74732';c.beginPath();c.moveTo(-6,4);c.lineTo(0,-20);c.lineTo(6,4);c.fill()
  c.fillStyle='#537b80';c.beginPath();c.moveTo(-6,2);c.lineTo(0,18);c.lineTo(6,2);c.fill()
  c.restore()
}

export class HikerRig{
  readonly image=new Image()
  private parts?:Parts
  private layout:Layout
  constructor(id:HikerId){
    this.layout=layouts[id]
    this.image.src=hikerImage(id)
  }
  get ready(){return this.image.complete&&this.image.naturalWidth>0}
  private prepare(){
    const make=(polygon:Polygon)=>cut(this.image,polygon)
    const arm=(data:Arm)=>{
      const [x,y]=data.elbow
      const joint=Array.from({length:16},(_,i):Point=>{
        const angle=i*Math.PI/8
        return [x+Math.cos(angle)*18,y+Math.sin(angle)*18]
      })
      return {upper:make(data.upper),joint:make(joint),lower:make(data.lower)}
    }
    const l=this.layout
    return {head:make(l.head),torso:make(l.torso),legs:make(l.legs),left:arm(l.left),right:arm(l.right)}
  }

  draw(c:CanvasRenderingContext2D,x:number,y:number,size:number,pose:HikerPose,opacity=1){
    if(!this.ready||opacity<=0)return
    this.parts??=this.prepare()
    const parts=this.parts,l=this.layout
    c.save()
    c.globalAlpha*=opacity
    c.fillStyle='rgba(37,49,35,.23)'
    c.beginPath()
    c.ellipse(x,y+size*.015,size*(.20-pose.lift*.26),size*.044,0,0,Math.PI*2)
    c.fill()
    c.translate(x,y-size*pose.lift)
    c.scale(size/height,size/height)
    c.translate(-l.hip[0],-1010)
    patch(c,parts.legs)
    c.translate(l.hip[0],l.hip[1])
    c.rotate(pose.body);c.scale(1,1+pose.breath)
    c.translate(-l.hip[0],-l.hip[1])
    // Shoulder caps overlap the jacket so the sleeve seams stay attached.
    patch(c,parts.torso)
    const hand=(side:'left'|'right',target?:Point,bend=1)=>{
      const arm=l[side]
      const rest=pose[side],forearm=pose[side==='left'?'leftElbow':'rightElbow']
      const angles=target?reach(arm,target,bend):[rest,forearm]
      return drawArm(c,arm,parts[side],rest+(angles[0]-rest)*pose.weight,forearm+(angles[1]-forearm)*pose.weight)
    }
    const straps=pose.reach==='straps',shade=pose.reach==='horizon',rope=pose.reach==='rope'
    const left=hand('left',straps?[301,408-pose.tug]:rope?[293,508-pose.tug*.2]:undefined)
    if(!shade){
      const right=hand('right',straps?[455,408+pose.tug]:rope?[453,487+pose.tug]:undefined,-1)
      if(rope&&pose.weight>.12)ropeProp(c,left,right,Math.min(1,(pose.weight-.12)*2),pose.tug)
      if(pose.prop==='map'&&pose.weight>.10)mapProp(c,left,right,Math.min(1,(pose.weight-.10)*2))
      if(pose.prop==='compass'&&pose.weight>.15)compassProp(c,right,Math.min(1,(pose.weight-.15)*2))
    }
    c.save()
    pivot(c,l.neck,pose.head)
    c.translate(l.neck[0]+pose.turn*17,0)
    c.scale(1-Math.abs(pose.turn)*.104,1)
    c.translate(-l.neck[0],0)
    patch(c,parts.head)
    this.drawEyes(c,pose)
    c.restore()
    if(shade)hand('right',[445,147])
    c.restore()
  }

  private drawEyes(c:CanvasRenderingContext2D,pose:HikerPose){
    if(pose.blink<.05&&Math.abs(pose.turn)<.027&&pose.down<.04)return
    const image=this.image,factor=image.naturalWidth/width
    for(const [x,y] of this.layout.eyes){
      c.save()
      c.beginPath();c.ellipse(x,y,27,17,0,0,Math.PI*2);c.clip()
      if(pose.blink>.05){
        c.drawImage(image,(x-30)*factor,(y+20)*factor,60*factor,8*factor,x-30,y-18,60,36)
        const h=Math.max(3,34*(1-pose.blink))
        c.drawImage(image,(x-28)*factor,(y-17)*factor,56*factor,34*factor,x-28,y-h/2,56,h)
      }else{
        c.drawImage(image,pose.turn*10,pose.down*7.5,width,height)
      }
      c.restore()
    }
  }
}
