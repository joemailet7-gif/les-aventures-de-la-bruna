import type { Firefly } from './stone-fireflies'

type Point={x:number;y:number}
const lead=1.65
export class PassageGuide {
  private lengths=[0]
  protected distance:number
  protected time=0
  constructor(private path:readonly Point[],north=false){
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i]
      this.lengths.push(this.lengths[i-1]+Math.hypot(b.x-a.x,b.y-a.y))
    }
    this.distance=north?this.length:lead
  }
  protected get length(){return this.lengths.at(-1)!}
  get progress(){return this.distance}
  protected nearest(point:Point){
    let best=Infinity,at=0
    for(let i=1;i<this.path.length;i++){
      const a=this.path[i-1],b=this.path[i],dx=b.x-a.x,dy=b.y-a.y
      const length=this.lengths[i]-this.lengths[i-1]
      if(!length)continue
      const t=Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy)/(length*length)))
      const gap=(point.x-a.x-t*dx)**2+(point.y-a.y-t*dy)**2
      if(gap<best){best=gap;at=this.lengths[i-1]+t*length}
    }
    return at
  }
  get center(){
    const index=this.lengths.findIndex((length,i)=>i>0&&length>=this.distance)
    if(index<1)return this.path.at(-1)!
    const a=this.path[index-1],b=this.path[index]
    const t=(this.distance-this.lengths[index-1])/(this.lengths[index]-this.lengths[index-1])
    const verge=.76*Math.max(0,1-(this.distance-lead)/2.8)
    return {x:a.x+(b.x-a.x)*t+verge,y:a.y+(b.y-a.y)*t}
  }
  near(point:Point){const c=this.center;return Math.hypot(c.x-point.x,c.y-point.y)<1.22}
  update(point:Point,dt:number,moving:boolean,following:boolean){
    this.time+=dt
    if(!moving||!following)return
    const target=Math.min(this.length,this.nearest(point)+lead)
    const delta=target-this.distance
    if(delta>0||delta< -1.35)this.distance+=Math.sign(delta)*Math.min(Math.abs(delta),dt*3.58)
  }
  swarm(reduced=false):Firefly[]{
    const center=this.center,time=reduced?0:this.time
    return Array.from({length:3},(_,i)=>{
      const turn=time*(i%2?.94:-1.22)+i*2.18
      return {x:center.x+Math.cos(turn)*(.37+i*.06),y:center.y+Math.sin(turn)*.34,
        height:1.04+.18*i+Math.sin(time*1.7+i)*.16,glow:.85+.14*Math.sin(time*2.6+i*2.22),angle:Math.cos(turn)*.58}
    })
  }
}

export class AutonomousPassageGuide extends PassageGuide {
  private lastPlayerDistance?:number
  private speed=0
  private flightEnd?:number

  override update(point:Point,dt:number,moving:boolean,following:boolean){
    this.time+=dt
    const playerDistance=this.nearest(point)
    const advance=playerDistance-(this.lastPlayerDistance??playerDistance)
    this.lastPlayerDistance=playerDistance
    if(!following||!moving||advance<.001){
      this.speed=0
      return
    }

    const ahead=this.distance-playerDistance
    // Choose a point on the trail at take-off, then wait there for the Bruna.
    if(this.flightEnd===undefined||this.distance>=this.flightEnd-.045){
      if(ahead>2.65||this.distance>=this.length-.045)return
      this.flightEnd=Math.min(this.length,this.distance+6.6)
      this.speed=0
    }
    const room=Math.min(this.flightEnd-this.distance,5.35-ahead)
    const pace=Math.max(0,Math.min(7.05,room*5))
    this.speed+=(pace-this.speed)*(1-Math.exp(-dt*5))
    this.distance+=Math.max(0,Math.min(room,this.speed*dt))
  }
}
