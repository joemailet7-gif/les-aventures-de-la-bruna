import { Vector2 } from 'three'
import { findGridPath } from './navigation'
import type { GroveId } from './grove-def'

export const groveGrid={step:.31,width:66,depth:65,originX:-10,originZ:-9.9,precision:.075}
export const creekZ=-2.8
export const highDeck=2.36
export const oakPaths=[
  [[.1,8.3],[.35,5.25],[-.7,1.8],[1,-1.1],[1,-4.15],[1,-7.5]],
  [[-.7,1.8],[-4.5,.85],[-6.45,-.05]],
  [[-.7,1.8],[3.4,2.7],[6.15,1.35]],
] as const
export const treeWalk=[[-2,-4.6],[-2,-7.2],[3.2,-7.2],[4,-7.85]] as const
export const oakTrees=[[-7.3,4.8,.65],[-5.7,7.1,.59],[-8.25,1.1,.58],[-7.2,-5.05,.58],[-4.8,-7.65,.46],[-2.6,-6,.54],[3.8,-6.45,.55],[6.3,-5.7,.64],[7.9,-2.3,.58],[8,3.5,.62],[5.9,6.5,.57]] as const
export const highTrees=[[-6.9,5.8,.65],[3.9,6.2,.49],[-5.3,2.1,.73],[4.8,1.8,.56],[-6.6,-2.5,.63],[5.9,-.6,.62],[-4.65,-5.7,.64],[.0,-8.30,.58],[6.65,-4.3,.58],[7.35,3.7,.51]] as const

export function groundAt(x:number,z:number){
  return .09*Math.sin(z*.7+x*.55)+.075*Math.cos(x*.9-z*.26)
}
export function islandRadius(x:number,z:number){
  const angle=Math.atan2(z,x)
  return Math.hypot(x/9.5,z/9.7)-(.99+.032*Math.sin(angle*4)+.018*Math.cos(angle*7))
}
const rect=(x:number,z:number,x0:number,x1:number,z0:number,z1:number)=>x>=x0&&x<=x1&&z>=z0&&z<=z1
export const rampHeight=(z:number)=>highDeck*Math.max(0,Math.min(1,(5-z)/3))

export function groveSurface(id:GroveId,x:number,z:number,completed:number):number|null{
  if(islandRadius(x,z)>-.09)return null
  const trees=id==='roures'?oakTrees:highTrees
  if(trees.some(([tx,tz,r])=>Math.hypot(x-tx,z-tz)<r+.27))return null
  if(id==='roures'){
    if(Math.abs(z-creekZ)<1.05){
      return completed>=3&&Math.abs(x-1)<=.82?.15:null
    }
    if(Math.hypot(x-1.4,z-5.35)<.47)return null
    return groundAt(x,z)
  }
  if(z>=5)return groundAt(x,z)
  if(completed>=1&&rect(x,z,-2.87,-1.13,2,5))return rampHeight(z)
  if(rect(x,z,-3.85,-.2,-.55,2.01))return highDeck
  if(completed>=2&&rect(x,z,-2.9,-1.1,-3.6,-.53))return highDeck
  if(rect(x,z,-3.65,-.35,-5.7,-3.59))return highDeck
  if(rect(x,z,-2.92,-1.12,-7.88,-5.69))return highDeck
  if(rect(x,z,-2.91,2.85,-7.91,-6.48))return highDeck
  if(rect(x,z,2.80,5.35,-8.40,-6.23))return highDeck
  return null
}

export function grovePath(id:GroveId,from:Vector2,to:Vector2,completed:number){
  return findGridPath(from,to,(x,z)=>groveSurface(id,x,z,completed)!==null,groveGrid)
}
