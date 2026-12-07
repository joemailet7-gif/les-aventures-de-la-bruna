import { challengeCount } from './math'
import { bridgeHeight, bridgeZ, bridgeCartSite, height, river } from './land'

const reach=9*.274
export const repairPlankWidth=reach/challengeCount-.021
export const repairPlankCount=challengeCount
export const cartDeckHeight=.56
export const repairX=(index:number)=>river(bridgeZ)+reach*.5-(index+.5)*reach/challengeCount
const duration=.78

export function cartPlank(index:number){
  return {
    x:bridgeCartSite.x+(index%3-1)*.29,
    y:height(bridgeCartSite.x,bridgeCartSite.y)+cartDeckHeight+.057+Math.floor(index/3)*.12,
    z:bridgeCartSite.y+(index%2-.5)*.14,
  }
}

export class BridgeRepair {
  private flight?:{time:number;finish:()=>void}
  constructor(private fitted:number){}
  get ready(){return this.fitted===challengeCount}
  get cargo(){return challengeCount-this.fitted-Number(!!this.flight)}
  get settled(){return this.fitted}
  animate(solved:number,finish:()=>void){
    if(solved<=this.fitted){finish();return}
    if(solved!==this.fitted+1||this.flight){this.restore(solved);finish();return}
    this.flight={time:0,finish}
  }
  restore(solved:number){
    const finish=this.flight?.finish
    this.flight=undefined
    this.fitted=solved
    finish?.()
  }
  pose(index:number){
    const x=repairX(index),y=bridgeHeight(x)-.068
    if(index<this.fitted)return {x,y,z:bridgeZ,turn:0}
    if(index!==this.fitted||!this.flight)return
    const start=cartPlank(challengeCount-1-index)
    const t=Math.min(1,this.flight.time/duration)
    const ease=t*t*(3-2*t)
    return {
      x:start.x+(x-start.x)*ease,
      y:start.y+(y-start.y)*ease+Math.sin(Math.PI*t)*1.13,
      z:start.z+(bridgeZ-start.z)*ease,
      turn:Math.sin(Math.PI*t)*.46,
    }
  }
  update(dt:number,landed:()=>void){
    if(!this.flight)return
    this.flight.time+=dt
    if(this.flight.time<duration)return
    const {finish}=this.flight
    this.flight=undefined
    this.fitted++
    landed()
    finish()
  }
}
