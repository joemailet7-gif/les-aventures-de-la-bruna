import { modernRoute, joinedFlag } from './grove-def'
import { basketRounds } from './baskets'
import { chapterSize } from './chapters'
import type { Progress } from './progress'

export type Companion='roc'|'gla'
export type GroundPoint={x:number;y:number}
export type CompanionPose={point:GroundPoint; heading:number; distance:number; moving:boolean}

export const companionScale={roc:.86,gla:.75} as const

export const companionArt={
  roc:{name:'En Roc',height:.50*companionScale.roc,size:1.64*companionScale.roc,bounce:.08},
  gla:{name:'La Gla',height:.51*companionScale.gla,size:1.68*companionScale.gla,bounce:.10},
}
const ids=['roc','gla'] as const
const intervals=[1.35,2.44]
const separation=Math.PI/4
const stopDelay=.24
const catchUpSpeed=4.5
const distanceBetween=(a:GroundPoint,b:GroundPoint)=>Math.hypot(a.x-b.x,a.y-b.y)
const pointBetween=(a:GroundPoint,b:GroundPoint,t:number)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t})
type StopPlace={distance:number;point:GroundPoint;via?:GroundPoint}

export function companionsAt(progress:Pick<Progress,'garden'|'orchard'|'baskets'|'story'>):Companion[]{
  if(progress.story?.includes('ending'))return []
  if(modernRoute(progress))return progress.story?.includes(joinedFlag.branques)?['roc','gla']:
    progress.story?.includes(joinedFlag.roures)?['roc']:[]
  if(progress.garden!==chapterSize.garden&&!progress.story?.includes('roc')&&!progress.story?.includes(joinedFlag.roures))return []
  return progress.story?.includes(joinedFlag.branques)||progress.orchard===chapterSize.orchard&&progress.baskets===basketRounds.length?['roc','gla']:['roc']
}

export function companionFrame(heading:number) {
  return (Math.round(-heading/separation)+8)%8
}

export function companionHop(distance:number,companion:Companion) {
  return Math.abs(Math.sin(distance*Math.PI/.68))*companionArt[companion].bounce
}

export class CompanionTrail {
  private steps:{point:GroundPoint;distance:number}[]
  private poses:Partial<Record<Companion,CompanionPose>>={}
  private active:readonly Companion[]=[]
  private idleClock=0
  private stationary=0
  private cursors:Partial<Record<Companion,number>>={}
  private stops?:Partial<Record<Companion,StopPlace>>

  constructor(start:GroundPoint,private valid:(x:number,y:number)=>boolean,heading=0,private viewAngle=0){
    // Leave a little room behind Bruna on arrival, including on narrow paths.
    let best=[{...start}]
    for(const offset of [0,1,-1,2,-2,3,-3,4]){
      if(best.length>=25)break
      const angle=heading+offset*separation
      const path=[{...start}]
      for(let i=1;i<=25;i++){
        const point={x:start.x-Math.sin(angle)*i*.10,y:start.y-Math.cos(angle)*i*.10}
        if(!valid(point.x,point.y))break
        path.push(point)
      }
      if(path.length>best.length)best=path
    }
    this.steps=best.reverse().map((point,i)=>({point,distance:i*.10}))
  }

  setCompanions(active:readonly Companion[]){
    for(const id of this.active)if(!active.includes(id)){
      delete this.poses[id]
      delete this.cursors[id]
      this.stops=undefined
    }
    if(active.some(id=>!this.active.includes(id)))this.stops=undefined
    this.active=active
  }

  update(player:GroundPoint,dt=0,reduced=false){
    if(!reduced)this.idleClock+=dt
    const last=this.steps[this.steps.length-1]
    const length=distanceBetween(player,last.point)
    const head=last.distance+length
    if(length>.001){
      this.steps.push({point:{...player},distance:head})
      this.stops=undefined
      this.stationary=0
    }else this.stationary+=dt
    if(this.active.length&&this.stationary>=stopDelay&&!this.stops)this.stops=this.stopPlaces(player,head)
    for(const id of this.active){
      const follow=Math.max(this.steps[0].distance,head-intervals[ids.indexOf(id)])
      const prev=this.poses[id]
      const stop=this.stops?.[id]
      let cursor=this.cursors[id]??follow
      let point=this.sample(cursor,player,head)
      if(prev){
        const budget=dt*catchUpSpeed
        const target=stop?.distance??follow
        if(stop&&cursor>=target){
          const next=(!stop.via||this.clearOfPlayer(prev.point,stop.point,player))&&this.clear(prev.point,stop.point)?
            stop.point:stop.via??point
          point=this.approach(prev.point,next,budget)
        }else if(distanceBetween(prev.point,point)>.002){
          if(cursor>=target)point=prev.point
          else{
            // Rejoin at a point ahead, so the companions don't turn back when Bruna leaves.
            const next=Math.min(cursor+.65,target)
            const join=this.sample(next,player,head)
            const canJoin=this.clear(prev.point,join)
            point=this.approach(prev.point,canJoin?join:point,budget)
            if(point===join)cursor=next
          }
        }else if(cursor<target&&budget>0){
          const next=Math.min(cursor+budget,target)
          point=this.sample(next,player,head)
          if(this.clear(prev.point,point))cursor=next
          else{
            // Follow the next recorded turn if a straight stride cuts the corner.
            const bend=this.steps.find(step=>step.distance>cursor&&step.distance<next)
            if(bend&&this.clear(prev.point,bend.point)){cursor=bend.distance;point=bend.point}
            else point=prev.point
          }
        }
      }
      this.cursors[id]=cursor
      const dx=prev?point.x-prev.point.x:player.x-point.x
      const dy=prev?point.y-prev.point.y:player.y-point.y
      const delta=Math.hypot(dx,dy)
      let heading=delta>.001?Math.atan2(dx,dy):prev?.heading??0
      if(dt&&!reduced&&prev&&delta<=.001){
        const other=id==='roc'?'gla':'roc'
        const beat=(this.idleClock+(id==='gla'?1.65:0))%5.6
        const partner=this.active.includes(other)&&beat>2.5&&beat<4.05?this.poses[other]?.point:undefined
        const look=partner??player
        const facing=Math.atan2(look.x-point.x,look.y-point.y)+Math.sin(beat*1.2)*.24
        const turn=Math.atan2(Math.sin(facing-heading),Math.cos(facing-heading))
        heading+=turn*(1-Math.exp(-dt*3.1))
      }
      this.poses[id]={point, heading,
        distance:(prev?.distance??0)+(prev?delta:0), moving:!!prev&&delta>.001}
    }
    const oldest=Math.min(head-3.2,...this.active.map(id=>this.cursors[id]??head))
    while(this.steps.length>2&&this.steps[1].distance<oldest)this.steps.shift()
  }

  private clear(from:GroundPoint,to:GroundPoint){
    const count=Math.ceil(distanceBetween(from,to)/.08)
    for(let i=1;i<=count;i++){
      const {x,y}=pointBetween(from,to,i/count)
      if(!this.valid(x,y))return false
    }
    return true
  }

  private approach(from:GroundPoint,to:GroundPoint,budget:number){
    if(!budget||!this.clear(from,to))return from
    const distance=distanceBetween(from,to)
    return distance<=budget?to:pointBetween(from,to,budget/distance)
  }

  private clearOfPlayer(from:GroundPoint,to:GroundPoint,player:GroundPoint){
    const dx=to.x-from.x,dy=to.y-from.y
    const length=dx*dx+dy*dy
    const t=length?Math.max(0,Math.min(1,((player.x-from.x)*dx+(player.y-from.y)*dy)/length)):0
    return distanceBetween(player,pointBetween(from,to,t))>=.34
  }

  private stopPlaces(player:GroundPoint,head:number){
    const places:Partial<Record<Companion,StopPlace>>={}
    const sin=Math.sin(this.viewAngle),cos=Math.cos(this.viewAngle)
    const offset=(side:number,depth:number)=>({
      x:player.x+cos*side+sin*depth,
      y:player.y-sin*side+cos*depth,
    })
    for(const id of this.active){
      const side=id==='roc'?-1:1
      const fallback=id==='roc'?.59:1.22
      const cursor=this.cursors[id]??head-intervals[ids.indexOf(id)]
      const distance=Math.min(head,Math.max(cursor,head-fallback,this.steps[0].distance))
      const anchor=this.sample(distance,player,head)
      const partner=places.roc?.point
      const widths=id==='roc'?[.60,.54,.48]:[.52,.47,.42]
      places[id]={distance,point:anchor}
      const candidates=widths.flatMap(width=>[0,-.17,.17,-.32,.32].map(depth=>offset(side*width,depth)))
      const canApproach=(from:GroundPoint,to:GroundPoint)=>this.clearOfPlayer(from,to,player)&&this.clear(from,to)
      for(const point of candidates){
        if(partner&&distanceBetween(point,partner)<=.65)continue
        const direct=canApproach(anchor,point)
        const via=direct?undefined:
          [offset(0,.57),offset(0,-.57)].find(waypoint=>canApproach(anchor,waypoint)&&canApproach(waypoint,point))
        if(!via&&!direct)continue
        places[id]={distance,point,via}
        break
      }
    }
    return places
  }

  entries(){
    return this.active.flatMap(id=>{
      const pose=this.poses[id]
      return pose?[[id,pose] as const]:[]
    })
  }

  private sample(distance:number,player:GroundPoint,head:number){
    for(let i=this.steps.length-1;i>=0;i--){
      const left=this.steps[i]
      if(left.distance>distance)continue
      const right=this.steps[i+1]??{point:player,distance:head}
      if(right.distance===left.distance)return left.point
      const fraction=(distance-left.distance)/(right.distance-left.distance)
      return {
        x:left.point.x+(right.point.x-left.point.x)*fraction,
        y:left.point.y+(right.point.y-left.point.y)*fraction,
      }
    }
    return this.steps[0].point
  }
}
