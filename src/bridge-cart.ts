import * as T from 'three'
import { Sculpture } from './scenery'
import { bridgeCartSite, height } from './land'
import { cartDeckHeight, cartPlank, repairPlankCount } from './bridge-repair'

export const timber=['#dfad72','#d1a069','#bd8a52','#e1b481','#ca985f']
const box=new T.BoxGeometry(1,1,1)
const ring=new T.TorusGeometry(.35,.059,8,22)
const shaft=new T.CylinderGeometry(.065,.065,1,12)
const wood='#9a6138',dark='#594231'

export function bridgeCartModel(){
  const {x,y:z}=bridgeCartSite
  const y=height(x,z)
  const body=new Sculpture()
  body.add(box,'#795235',x,y+cartDeckHeight-.05,z,1.02,.105,1.59)
  body.add(shaft,dark,x-.12,y+.38,z,1,1.87,1,Math.PI/2)
  for(const side of [-1,1]){
    body.add(box,wood,x,y+.66,z+side*.77,1.12,.19,.075)
    body.add(box,dark,x+.88,y+.53,z+side*.45,.92,.07,.07,0,0,-.07)
    body.add(box,wood,x+side*.49,y+.65,z,.083,.15,1.49)
    const wheelZ=z+side*.86
    body.add(ring,dark,x-.12,y+.39,wheelZ)
    body.add(shaft,'#b67b45',x-.12,y+.39,wheelZ,1.4,.15,1.4,Math.PI/2)
    for(let i=0;i<4;i++)body.add(box,'#a87448',x-.12,y+.39,wheelZ,.055,.68,.052,0,0,i*Math.PI/4)
  }
  const group=new T.Group()
  group.add(body.mesh())
  const cargo=Array.from({length:repairPlankCount},(_,i)=>{
    const at=cartPlank(i),plank=new Sculpture()
    plank.add(box,timber[i%timber.length],at.x,at.y,at.z,.26,.106,1.47,0,(i%3-1)*.025)
    const mesh=plank.mesh()
    group.add(mesh)
    return mesh
  })
  return {group,cargo}
}

type Project=(x:number,y:number,z:number)=>{x:number;y:number}
export function drawBridgeCart(c:CanvasRenderingContext2D,project:Project,cargo:number,zoom:number){
  const {x,y:z}=bridgeCartSite,ground=height(x,z)
  const at=(dx:number,dy:number,dz:number)=>project(x+dx,ground+dy,z+dz)
  const drawBox=(dx:number,dy:number,dz:number,sx:number,sy:number,sz:number,color:string)=>{
    const vertices=[[-1,-1],[1,-1],[1,1],[-1,1]]
    const layer=(ey:number)=>vertices.map(([ex,ez])=>at(dx+ex*sx/2,dy+ey*sy/2,dz+ez*sz/2))
    const polygon=(points:{x:number;y:number}[],fill:string)=>{
      c.fillStyle=fill;c.beginPath()
      points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y))
      c.closePath();c.fill()
    }
    const top=layer(1),bottom=layer(-1)
    polygon([top[2],top[3],bottom[3],bottom[2]],'#774925')
    polygon([top[1],top[2],bottom[2],bottom[1]],'#895833')
    polygon(top,color)
  }
  const wheel=(side:number)=>{
    const center=at(-.12,.39,side*.86)
    c.beginPath()
    for(let i=0;i<=24;i++){
      const theta=i*Math.PI/12
      const p=at(-.12+.35*Math.cos(theta),.39+.35*Math.sin(theta),side*.86)
      if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y)
    }
    c.closePath();c.strokeStyle=dark;c.lineWidth=.11*zoom;c.stroke()
    c.strokeStyle='#bc8b5a';c.lineWidth=.035*zoom;c.stroke()
    for(let i=0;i<8;i++){
      const theta=i*Math.PI/4,p=at(-.12+.34*Math.cos(theta),.39+.34*Math.sin(theta),side*.86)
      c.beginPath();c.moveTo(center.x,center.y);c.lineTo(p.x,p.y);c.stroke()
    }
    c.fillStyle=wood;c.beginPath();c.arc(center.x,center.y,.077*zoom,0,Math.PI*2);c.fill()
  }
  const shadow=at(0,.01,0)
  c.fillStyle='#37261738';c.beginPath();c.ellipse(shadow.x,shadow.y,.85*zoom,.34*zoom,-.19,0,Math.PI*2);c.fill()
  wheel(-1)
  drawBox(0,cartDeckHeight-.05,0,1.02,.105,1.59,wood)
  for(const side of [-1,1])drawBox(.88,.53,side*.45,.92,.07,.07,'#b88450')
  drawBox(0,.65,-.77,1.12,.19,.075,wood)
  for(let i=0;i<cargo;i++){
    const p=cartPlank(i)
    drawBox(p.x-x,p.y-ground,p.z-z,.26,.106,1.47,timber[i%timber.length])
  }
  drawBox(0,.65,.77,1.12,.19,.075,'#b47a48')
  wheel(1)
}
