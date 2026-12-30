import { TransformationSequence } from './transformations'

type Point={x:number;y:number}
type OrbitPoint=Point&{height?:number}
export type Firefly=Point&{height:number;glow:number;angle:number}
export const fireflyCount=12
const runeBurstSeconds=2.8
const flightSeconds=5.6
// In missions with a fourth destination the third transition is a real
// journey, not the forest's short final fade. Keep it at the same leisurely
// world-space pace, with extra time for longer routes.
const missionCruiseSpeed=1.5
const farewellSeconds=1.25
const discoveryFarewellSeconds=4.7
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const ease=(n:number)=>n*n*(3-2*n)
const mix=(a:number,b:number,t:number)=>a+(b-a)*t

function flightRoute(points:readonly Point[]){
  const distance=[0]
  for(let i=1;i<points.length;i++){
    distance.push(distance[i-1]+Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y))
  }
  const at=(t:number)=>{
    const target=t*distance[distance.length-1]
    const i=distance.findIndex((length,index)=>index>0&&length>=target)
    if(i<1)return points[points.length-1]
    const a=points[i-1],b=points[i],length=distance[i]-distance[i-1]
    const f=length>0?(target-distance[i-1])/length:0
    return {x:mix(a.x,b.x,f),y:mix(a.y,b.y,f)}
  }
  return {at,length:distance[distance.length-1]}
}

function orbit(center:OrbitPoint,i:number,time:number):Firefly{
  const angle=i*2.39996+time*(i%2?1.1:-.9)+Math.sin(time*2.05+i)*.3
  const radius=.38+(i%4)*.078
  return {
    x:center.x+Math.cos(angle)*radius,
    y:center.y+Math.sin(angle)*radius*.55,
    height:(center.height??1.54)+.22*Math.sin(i*1.81+time*(1.45+i*.08))+(i%3)*.095,
    glow:.69+.29*(.5+.5*Math.sin(time*3.4+i*2.71)),
    angle:Math.sin(angle)*.8,
  }
}

export class StoneFireflies{
  private sequence:TransformationSequence<{seconds:number}>
  private done?:()=>void
  private route:ReturnType<typeof flightRoute>[]
  private readonly phases:readonly {seconds:number}[]
  constructor(private stones:readonly OrbitPoint[],paths:readonly (readonly Point[])[],completed:number,private discovery=false){
    this.route=paths.slice(0,Math.max(0,stones.length-1)).map((path,index)=>flightRoute([stones[index],...path,stones[index+1]]))
    this.phases=Array.from({length:Math.max(3,stones.length)},(_,i)=>({
      seconds:i<stones.length-1
        ? (stones.length>3?Math.max(flightSeconds,(this.route[i]?.length??0)/missionCruiseSpeed):flightSeconds)
        : discovery?discoveryFarewellSeconds:farewellSeconds,
    }))
    this.sequence=new TransformationSequence(this.phases,completed)
  }

  update(completed:number,dt:number,reduced:boolean){
    this.sequence.update(completed,dt,reduced)
  }

  afterLighting(done:()=>void){this.done=done}
  finish(){
    if(this.sequence.amounts[2]!==1||!this.done)return
    const done=this.done;this.done=undefined;done()
  }

  burst(index:number){
    const amount=this.sequence.amounts[index]
    return index<this.stones.length-1?clamp(amount*this.phases[index].seconds/runeBurstSeconds):amount
  }

  swarm(time:number,discovered=0):Firefly[]{
    const active=this.sequence.completed
    if(this.discovery&&active===0){
      if(discovered<=0)return []
      return Array.from({length:fireflyCount},(_,i)=>{
        const target=orbit(this.stones[0],i,time)
        const amount=ease(clamp((discovered-i*.015)/.83)),angle=i*2.39996
        return {...target,x:target.x+Math.cos(angle)*(1-amount)*1.6,
          y:target.y+Math.sin(angle)*(1-amount)*1.35,
          height:mix(.14,target.height,amount),glow:target.glow*amount}
      })
    }
    const phase=active>0?this.sequence.amounts[active-1]:1
    if(active>=this.stones.length&&phase===1)return []
    return Array.from({length:fireflyCount},(_,i)=>{
      if(phase===1)return orbit(this.stones[active],i,time)
      const start=orbit(this.stones[active-1],i,time)
      const order=i/(fireflyCount-1)
      if(active>=this.stones.length){
        const lift=ease(phase)
        return {...start,x:start.x+(order-.5)*lift*1.47,height:start.height+lift*1.1,glow:start.glow*(1-lift)}
      }
      const end=orbit(this.stones[active],i,time)
      const travel=ease(clamp((phase-.055-order*.133)/.80))
      const along=this.route[active-1].at(travel)
      const air=Math.sin(travel*Math.PI)
      return {
        x:along.x+mix(start.x-this.stones[active-1].x,end.x-this.stones[active].x,travel)+air*Math.sin(time*5+i)*.18,
        y:along.y+mix(start.y-this.stones[active-1].y,end.y-this.stones[active].y,travel)+air*Math.cos(time*4+i)*.14,
        height:mix(start.height,end.height,travel)+air*(.19+(i%3)*.1),
        glow:mix(start.glow,end.glow,travel),angle:mix(start.angle,end.angle,travel),
      }
    })
  }
}

export function paintFirefly(c:CanvasRenderingContext2D,art:CanvasImageSource,at:Point,scale:number,glow:number,angle:number){
  if(glow<=0)return
  c.save()
  c.globalAlpha=glow
  c.translate(at.x,at.y)
  c.rotate(angle)
  c.drawImage(art,-scale/2,-scale/2,scale,scale)
  c.restore()
}

export function fireflyArt(){
  const canvas=document.createElement('canvas')
  canvas.width=64;canvas.height=64
  const c=canvas.getContext('2d')!
  const halo=c.createRadialGradient(32,34,0,32,34,28)
  halo.addColorStop(0,'#ffe783e8');halo.addColorStop(.25,'#f3e46092')
  halo.addColorStop(.54,'#d3e36b39');halo.addColorStop(1,'#e9f39400')
  c.fillStyle=halo;c.fillRect(0,0,64,64)
  c.fillStyle='#edf6cbba'
  for(const sign of [-1,1]){
    c.beginPath();c.ellipse(32+sign*5,27,7,2.7,sign*.62,0,Math.PI*2);c.fill()
  }
  c.fillStyle='#687a45';c.beginPath();c.ellipse(32,30,3.5,6,0,0,Math.PI*2);c.fill()
  c.fillStyle='#fff5a6';c.beginPath();c.ellipse(32,34.5,4.1,5.3,0,0,Math.PI*2);c.fill()
  c.fillStyle='#ffffdd';c.beginPath();c.ellipse(31.5,34.5,2.5,3.0,0,0,Math.PI*2);c.fill()
  return canvas
}
