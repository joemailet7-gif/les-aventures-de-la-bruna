/** Moviment al tros de terra entre els troncs i la rampa del circuit il·lustrat. */
export const magiSeconds=18
export const magiFrames=324
export const magiColumns=18
export const magiSpan=2.45
export const magiGround=.5+.64*Math.cos(.56)/magiSpan
export const magiStillTime=1.125
export const magiWheelieTime=9.1

const hops=[[11.78,.15],[12.68,.21]] as const
const route=[
  // Temps, avanç al recorregut i velocitat a la sortida del punt.
  [0,0,.051],
  [7,.69,.034],
  [11.45,.806,.021],
  [13.5,.855,.009],
  [15.15,.875,.010],
  [18,1,.051],
] as const

function alongRoute(time:number){
  const next=route.findIndex(([at])=>at>time)
  const [start,from,enterRate]=route[next-1]
  const [end,to,exitRate]=route[next]
  const duration=end-start,t=(time-start)/duration
  const t2=t*t,t3=t2*t
  return (2*t3-3*t2+1)*from+(t3-2*t2+t)*duration*enterRate
    +(-2*t3+3*t2)*to+(t3-t2)*duration*exitRate
}
const smooth=(start:number,end:number,time:number)=>{
  const t=Math.max(0,Math.min(1,(time-start)/(end-start)))
  return t*t*(3-2*t)
}
const window=(start:number,full:number,release:number,end:number,time:number)=>
  smooth(start,full,time)*(1-smooth(release,end,time))

export function magiMotion(seconds:number,reduced=false){
  const time=reduced?magiStillTime:((seconds%magiSeconds)+magiSeconds)%magiSeconds
  const a=alongRoute(time)*Math.PI*2
  const dx=-.63*Math.sin(a),dy=.90*Math.cos(a)
  const wheelie=window(7.15,8,10.30,11.40,time)
  const balance=window(13.40,13.92,15.20,15.85,time)
  const correction=Math.sin((time-13.4)*Math.PI*2*1.75)
  let air=0,compression=0
  for(const [takeoff,height] of hops){
    const flight=(time-takeoff)/.42
    if(flight>0&&flight<1)air=height*4*flight*(1-flight)
    compression+=.085*window(takeoff-.27,takeoff-.12,takeoff-.08,takeoff+.04,time)
      +.095*window(takeoff+.37,takeoff+.47,takeoff+.51,takeoff+.70,time)
  }
  return {
    x:-1.95+.63*Math.cos(a)+balance*correction*.023,y:.81+.90*Math.sin(a),
    yaw:Math.atan2(dx,dy/.53),lift:wheelie*(.93+.07*Math.cos(time*4)),
    air,compression,lean:balance*correction*.063,
    steer:-.14-.045*Math.sin(2*a)+balance*correction*.13,
    wheels:4*a,crank:3*a,
  }
}

export class MagiTrialSprite{
  private time=0
  get pose(){return magiMotion(this.time,this.reduced)}
  get frame(){
    const time=this.reduced?magiStillTime:this.time
    return Math.floor(time*magiFrames/magiSeconds)%magiFrames
  }

  constructor(private atlas:HTMLImageElement,private reduced:boolean){}
  update(dt:number){this.time=(this.time+dt)%magiSeconds}

  draw(c:CanvasRenderingContext2D,x:number,y:number,scale:number){
    if(!this.atlas.naturalWidth||!this.atlas.complete)return
    const frame=this.frame,side=this.atlas.naturalWidth/magiColumns,span=scale*magiSpan*1.2
    const {air,yaw}=this.pose
    const shadow=c.createRadialGradient(0,0,0,0,0,1)
    shadow.addColorStop(0,'rgba(55,43,21,'+(.38-air*.7)+')')
    shadow.addColorStop(1,'rgba(55,43,21,0)')
    c.save()
    c.translate(x,y)
    c.rotate(.48*Math.cos(yaw))
    c.scale(span*(.26+air*.18),span*(.075+air*.10))
    c.fillStyle=shadow
    c.fillRect(-1,-1,2,2)
    c.restore()
    c.drawImage(this.atlas,(frame%magiColumns)*side,Math.floor(frame/magiColumns)*side,side,side,
      x-span/2,y-span*magiGround,span,span)
  }
}
