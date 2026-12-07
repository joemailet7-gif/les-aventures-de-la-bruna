import { gateAvailable, lakeRoute, glaZone } from './lake-story'
import { regionIds, regions, routeFor, unlocked, type RoutePoint } from './regions'
import { groveProgress, groveZones, isGrove, joinedFlag, modernRoute, type GroveId } from './grove-def'
import type { NewChapter } from './chapters'
import type { Progress } from './progress'

export const nightPassage='night-passage'
export const nightPassageName='El sender de mitjanit'
export type Stage=NewChapter|GroveId|'forest'|typeof nightPassage
export const stages:readonly Stage[]=['forest','roures',nightPassage,'garden','workshop','market','branques',...regionIds.slice(3)]
export const stageName=(stage:Stage,p?:Pick<Progress,'story'>)=>stage==='branques'&&p&&lakeRoute(p)?glaZone.title:stage==='forest'?'El bosc dels nombres':stage===nightPassage?nightPassageName:isGrove(stage)?groveZones[stage].title:regions[stage].name
export const atlasPoint=([x,y]:RoutePoint):RoutePoint=>[53+x*2.48,120+y*.25]
export const stagePoint=(stage:Stage):RoutePoint=>stage==='forest'?[53,132]:stage===nightPassage?[43,121]:stage==='roures'?[38,123.5]:stage==='branques'?[65,90]:
  atlasPoint(routeFor(stage).at(-1)!)

export function stageAvailable(stage:Stage,p:Progress){
  if(stage==='forest')return true
  if(lakeRoute(p)&&(!gateAvailable(p)||stage==='roures'))return false
  if(stage===nightPassage)return lakeRoute(p)&&p.story?.includes('fanalet-trobat')===true
  if(stage==='garden'&&lakeRoute(p)&&!p.garden&&!p.story?.includes('sender-creuat'))return false
  if(isGrove(stage))return groveProgress(p,stage)
  if(!unlocked(stage,p))return false
  if(!modernRoute(p))return true
  const branch=stages.indexOf(stage)>=stages.indexOf('orchard')
  return p.story?.includes(joinedFlag[branch?'branques':'roures'])??false
}
export const storyStages=(p:Pick<Progress,'story'>)=>stages.filter(stage=>lakeRoute(p)?stage!=='roures':stage!==nightPassage)
export const visibleStages=(p:Progress)=>storyStages(p).filter(stage=>stageAvailable(stage,p))
export function adjacentStage(p:Progress,stage:Stage,direction:1|-1){
  const route=modernRoute(p)?storyStages(p):storyStages(p).filter(id=>!isGrove(id)||id===stage)
  return route[route.indexOf(stage)+direction]
}

export function stagePath(a:Stage,b:Stage,route:readonly Stage[]=stages):RoutePoint[]{
  const start=route.indexOf(a),end=route.indexOf(b)
  if(start===end)return [stagePoint(a)]
  const first=Math.min(start,end),last=Math.max(start,end)
  const points:RoutePoint[]=[stagePoint(route[first])]
  for(let i=first+1;i<=last;i++){
    const stage=route[i]
    if(stage==='forest')continue
    if(stage===nightPassage||isGrove(stage)){points.push(stagePoint(stage));continue}
    const path=routeFor(stage).map(atlasPoint)
    points.push(...(isGrove(route[i-1])?path.slice(2):path))
  }
  return start<end?points:points.reverse()
}

export function sampleJourney(points:readonly RoutePoint[],fraction:number):RoutePoint {
  if(fraction<=0)return points[0]
  if(fraction>=1)return points.at(-1)!
  const lengths=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]))
  let distance=fraction*lengths.reduce((total,length)=>total+length,0)
  for(const [i,length] of lengths.entries()){
    if(length>0&&distance<length){
      const [x,y]=points[i],[nx,ny]=points[i+1]
      return [x+(nx-x)*distance/length,y+(ny-y)*distance/length]
    }
    distance-=length
  }
  return points.at(-1)!
}
