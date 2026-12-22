import { chapterStation, type NewChapter } from './chapters'
import type { RoutePoint } from './regions'
import { Vector2 } from 'three'
import { findGridPath } from './navigation'
import { onSerpentParkPath } from './serpent-park-path'
import { onSkatingParkPath } from './skating-park-path'

const routes={
  serpent:[[0,7.2],[-4.7,4.9],[-6.5,1.1],[-3.6,1.2],[3.2,1.2],[2.8,-.7],[5.8,-3.4]],
  trial:[[-7.2,6.5],[-4,4.6],[1,4.6],[4.8,2.3],[3.15,-.6],[3.6,-3.3],[.8,-6.8]],
  skating:[[1.05,6.9],[-2.70,4.10],[-6.30,1.35],[-4.85,-2.7],[.15,-3.80],[2.2,-2.8],[6.55,-3.75]],
  space:[[-6.3,1.7],[-3.5,1.8],[-2.25,1.1],[.8,.25],[3.1,-1.3],[2,-3.2],[0,-5.15]],
  hockey:[[0,5.2],[-2.6,3.1],[-3.3,1.2],[.8,0],[2.5,-1.25],[1.5,-2.9],[6,-3.05]],
  festival:[[0,5.2],[-2.9,3],[-3.35,1.2],[.8,.25],[3.1,-1.3],[2,-3.2],[0,-5.15]],
  mountain:[[0,5.2],[-2.6,3.1],[-3.3,1.2],[.8,0],[2.5,-1.25],[1.5,-2.9],[6,-3.05]],
  words:[[-6.3,2.0],[-3.5,1.8],[-2.25,1.1],[.6,.1],[2.2,-1.4],[1.5,-3.9],[6,-3.1]],
  caves:[[-6.3,1.7],[-3.5,1.8],[-2.25,1.1],[.8,.25],[3.1,-1.3],[2,-3.2],[0,-5.15]],
  garden:[[0,5.2],[-2.9,3],[-3.35,1.2],[.8,.25],[3.1,-1.3],[2,-3.2],[0,-5.15]],
  workshop:[[0,5.2],[2.8,3.1],[3.1,1.4],[.3,.1],[-3.1,-1.55],[-2.35,-3.2],[0,-5.15]],
  tower:[[0,5.2],[2.4,3.05],[3.1,1.25],[1.35,.05],[-2.35,-1.55],[-2.45,-3.65],[0,-5.15]],
  football:[[0,5.2],[-2.4,3.45],[-3.5,1.45],[-3.15,-.55],[-1.35,-2.75],[1.4,-3.7],[0,-5.15]],
  orchard:[[0,5.2],[-2.6,3.1],[-2.9,1.45],[.55,.1],[2.9,-1.25],[2,-3.25],[0,-5.15]],
  market:[[0,5.2],[-2.75,3.1],[-2.75,1.55],[0,.3],[3,-.8],[2.5,-3.1],[0,-5.15]],
} satisfies Record<NewChapter,RoutePoint[]>

export const levelRoute=(id:NewChapter):readonly RoutePoint[]=>routes[id]
export const levelEntrance=(id:NewChapter)=>routes[id][0]
export function levelArrival(id:NewChapter,north:boolean):RoutePoint {
  const route=routes[id]
  const [x,y]=route[north?6:0]
  const [nx,ny]=route[north?5:1]
  const ratio=1.25/Math.hypot(nx-x,ny-y)
  return [x+(nx-x)*ratio,y+(ny-y)*ratio]
}
export const levelHouse=(id:NewChapter):RoutePoint=>{
  if(id==='mountain')return [3,-2.97]
  if(id==='hockey')return [3.5,-2.97]
  if(id==='words')return [3.5,-3.6]
  if(id==='skating')return [2.75,-3.05]
  if(id==='trial')return [3.15,-.6]
  if(id==='serpent')return [3.2,1.2]
  const [x,y]=levelArrival(id,true)
  const route=routes[id], [ax,ay]=route[5], [bx,by]=route[6]
  const dx=bx-ax,dy=by-ay, length=Math.hypot(dx,dy)
  const sign=dy<0?1:-1
  return [x+sign*(-dy/length)*.8,y+sign*(dx/length)*.8]
}
// Dimensions en unitats del món; compartides amb el dibuix i les proves de separació.
export const shopVisualSize=3.55
export const levelHouseVisual=(id:NewChapter):RoutePoint=>{
  const [x,y]=levelHouse(id)
  if(id==='trial')return [5.5,0]
  if(id==='serpent')return [5.2,1.2]
  if(id==='skating')return [2.75,-2.85]
  if(id==='mountain')return [x+.12,y-.44]
  if(id==='words'||id==='hockey')return [x-.5,y-1.3]
  if(id==='workshop'||id==='tower')return [x-2.4,y-.32]
  return [x+1.5,y-.32]
}
export const levelExit=(id:NewChapter)=>routes[id][6]
export const levelStation=(id:NewChapter,station:number):RoutePoint=>id==='garden'&&station===1?[2.1,-.57]:routes[id][1+station*2]
export const levelStop=(id:NewChapter,index:number)=>levelStation(id,chapterStation(index))

export function onLevelPath(id:NewChapter,x:number,y:number,renovatedMarket=false){
  if(id==='serpent'&&renovatedMarket)return onSerpentParkPath(x,y)
  if(id==='skating')return onSkatingParkPath(x,y)
  const route=routes[id]
  let distance=Infinity
  for(let i=1;i<route.length;i++){
    const [ax,ay]=route[i-1], [bx,by]=route[i]
    const dx=bx-ax, dy=by-ay
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)))
    distance=Math.min(distance,Math.hypot(x-ax-t*dx,y-ay-t*dy))
  }
  if(id==='market'&&renovatedMarket){
    // Raconet pavimentat que porta fins a la porta del nou edifici.
    const ax=1.2,ay=-4.4,bx=2.5,by=-5.15,dx=bx-ax,dy=by-ay
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)))
    distance=Math.min(distance,Math.hypot(x-ax-t*dx,y-ay-t*dy))
    // Només les bases sòlides: es pot caminar per davant i per darrere.
    const px=(x/17.5+.5)*1254,py=(y/17.5+.5)*1254
    if((px>851&&px<1005&&py>590&&py<622)||
       (px>826&&px<881&&py>603&&py<640)||
       (px>855&&px<989&&py>390&&py<416))return false
  }
  if(id==='workshop'&&renovatedMarket){
    const ax=-1.8,ay=-4.1,bx=-3.2,by=-5.1,dx=bx-ax,dy=by-ay
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)))
    distance=Math.min(distance,Math.hypot(x-ax-t*dx,y-ay-t*dy))
    const px=(x/17.5+.5)*1254,py=(y/17.5+.5)*1254
    if((px>703&&px<781&&py>614&&py<638)||(px>677&&px<756&&py>846&&py<870))return false
    const outline=[[490,1110],[700,1110],[770,1030],[800,950],[850,880],[900,780],[900,710],[875,650],[840,620],[785,590],[700,550],[630,500],[565,455],[510,425],[465,385],[440,360],[450,335],[500,305],[550,285],[650,280],[700,260],[700,175],[555,175],[520,235],[500,245],[450,240],[400,240],[375,245],[360,265],[350,290],[330,315],[320,365],[335,400],[380,440],[430,470],[500,510],[550,550],[590,585],[620,620],[645,650],[700,665],[750,680],[775,710],[780,755],[760,800],[730,830],[690,870],[650,920],[600,950],[545,1000],[505,1050]]
    let inside=false
    for(let i=0,j=outline.length-1;i<outline.length;j=i++){
      const [xi,yi]=outline[i],[xj,yj]=outline[j]
      if((yi>py)!==(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)inside=!inside
    }
    return inside&&distance<1.4
  }
  if(id==='orchard'&&renovatedMarket){
    const branches:readonly (readonly [RoutePoint,RoutePoint])[]=[
      [[2,-3.25],[3.35,-4.05]],
      [[0.2,4.9],[1.35,3.95]],
      [[-2.5,0.7],[-2.15,-0.55]],
      [[0.3,-4.65],[-0.45,-4.35]],
    ]
    for(const [[ax,ay],[bx,by]] of branches){
      const dx=bx-ax,dy=by-ay
      const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)))
      distance=Math.min(distance,Math.hypot(x-ax-t*dx,y-ay-t*dy))
    }
    const px=(x/17.5+.5)*1254,py=(y/17.5+.5)*1254
    if((px>720&&px<945&&py>910&&py<952)||
       (px>268&&px<480&&py>430&&py<470)||(px>728&&px<814&&py>606&&py<633))return false
  }
  if(id==='football'&&renovatedMarket){
    const ax=1.4,ay=-3.7,bx=2.55,by=-4.5,dx=bx-ax,dy=by-ay
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)))
    distance=Math.min(distance,Math.hypot(x-ax-t*dx,y-ay-t*dy))
  }
  if(id==='tower'&&renovatedMarket){
    const branch=[[-2.35,-1.55],[-.86,-1.77],[.8,-2.1],[2.2,-2.7],[3.05,-3.8]]
    for(let i=1;i<branch.length;i++){
      const [ax,ay]=branch[i-1],[bx,by]=branch[i],dx=bx-ax,dy=by-ay
      const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)))
      distance=Math.min(distance,Math.hypot(x-ax-t*dx,y-ay-t*dy))
    }
    const px=(x/17.5+.5)*1254,py=(y/17.5+.5)*1254
    if((px>638&&px<730&&py>840&&py<870)||(px>785&&px<875&&py>610&&py<638))return false
  }
  if(id!=='serpent')return distance<.86
  // L'illa i el tobogan són obstacles també a prop de l'eix del camí.
  const island=x> -4.45&&x<3.4&&y>1.45&&y<4.9
  const slide=x> -6.75&&x<-.05&&y> -5.1&&y<.9
  if(island||slide)return false
  if(distance<.86)return true
  if(distance>=2.1)return false
  // Les zones extra no envaeixen els altres elements dibuixats del parc.
  const seesaw=x> -1.55&&x<.75&&y>-.4&&y<.95
  const swing=x>.7&&x<3.05&&y> -2.3&&y<-.4
  const shop=x>3.5&&x<8.2&&y> -2.2&&y<1.85
  return !(seesaw||swing||shop)
}

export type WalkPoint={x:number;y:number}
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const freePathLevels=new Set<NewChapter>(['garden','workshop','market','orchard','football','tower','serpent','skating'])

function nearestPath(id:NewChapter,point:WalkPoint) {
  const route=routes[id]
  let best={x:0,y:0,segment:0,t:0,distance:Infinity}
  for(let i=0;i<route.length-1;i++){
    const [ax,ay]=route[i], [bx,by]=route[i+1]
    const dx=bx-ax,dy=by-ay
    const t=clamp(((point.x-ax)*dx+(point.y-ay)*dy)/(dx*dx+dy*dy))
    const x=ax+dx*t,y=ay+dy*t
    const distance=Math.hypot(point.x-x,point.y-y)
    if(distance<best.distance)best={x,y,segment:i,t,distance}
  }
  return best
}

export function routeClick(id:NewChapter,from:WalkPoint,to:WalkPoint,renovatedMarket=false) {
  const clear=(a:WalkPoint,b:WalkPoint)=>{
    const steps=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/(renovatedMarket?.025:.12)))
    return Array.from({length:steps+1},(_,i)=>onLevelPath(id,a.x+(b.x-a.x)*i/steps,a.y+(b.y-a.y)*i/steps,renovatedMarket)).every(Boolean)
  }
  if(((id==='market'||id==='workshop'||id==='orchard'||id==='football'||id==='tower'||id==='serpent')&&renovatedMarket)||id==='skating'){
    const valid=(point:WalkPoint)=>onLevelPath(id,point.x,point.y,renovatedMarket)
    let target=to
    if(!valid(target)){
      let found:WalkPoint|undefined
      for(let radius=.15;radius<=2.4&&!found;radius+=.15){
        for(let i=0;i<32;i++){
          const angle=i*Math.PI/16,candidate={x:to.x+Math.cos(angle)*radius,y:to.y+Math.sin(angle)*radius}
          if(valid(candidate)){found=candidate;break}
        }
      }
      if(!found)return []
      target=found
    }
    if(clear(from,target))return [target]
    return findGridPath(new Vector2(from.x,from.y),new Vector2(target.x,target.y),
      (x,y)=>onLevelPath(id,x,y,renovatedMarket),{step:.25,width:71,depth:71,originX:-8.75,originZ:-8.75,precision:.006})
  }
  if(freePathLevels.has(id)&&onLevelPath(id,to.x,to.y,renovatedMarket)&&clear(from,to))return [to]
  if(freePathLevels.has(id)&&onLevelPath(id,to.x,to.y,renovatedMarket)){
    return findGridPath(new Vector2(from.x,from.y),new Vector2(to.x,to.y),
      (x,y)=>onLevelPath(id,x,y,renovatedMarket),{step:.35,width:51,depth:51,originX:-8.75,originZ:-8.75})
  }
  const a=nearestPath(id,from), b=nearestPath(id,to)
  const route=routes[id]
  const forward=b.segment+b.t>=a.segment+a.t
  const between=forward?route.slice(a.segment+1,b.segment+1):route.slice(b.segment+1,a.segment+1).reverse()
  const [hx,hy]=levelHouse(id)
  const destination=(id==='serpent'&&onLevelPath(id,to.x,to.y)&&clear(b,to))||(Math.hypot(to.x-hx,to.y-hy)<.08&&onLevelPath(id,to.x,to.y))?to:{x:b.x,y:b.y}
  return [{x:a.x,y:a.y},...between.map(([x,y])=>({x,y})),{x:b.x,y:b.y},destination]
}

export function slideAlongPath(id:NewChapter,point:WalkPoint,dx:number,dy:number,heading:number,renovatedMarket=false) {
  const next={x:point.x+dx,y:point.y+dy}
  if(onLevelPath(id,next.x,next.y,renovatedMarket))return next
  if(id==='serpent'||id==='skating'||((id==='market'||id==='workshop'||id==='orchard'||id==='football'||id==='tower')&&renovatedMarket)){
    const horizontal={x:point.x+dx,y:point.y},vertical={x:point.x,y:point.y+dy}
    if(Math.abs(dx)>=Math.abs(dy)){
      if(onLevelPath(id,horizontal.x,horizontal.y,renovatedMarket))return horizontal
      if(onLevelPath(id,vertical.x,vertical.y,renovatedMarket))return vertical
    }else{
      if(onLevelPath(id,vertical.x,vertical.y,renovatedMarket))return vertical
      if(onLevelPath(id,horizontal.x,horizontal.y,renovatedMarket))return horizontal
    }
    return point
  }
  const {segment,t}=nearestPath(id,point)
  const route=routes[id]
  const [ax,ay]=route[segment], [bx,by]=route[segment+1]
  const tx=bx-ax,ty=by-ay
  const along=tx*dx+ty*dy
  const direction=Math.abs(along)>.02?Math.sign(along):heading
  if((direction>0&&segment===route.length-2&&t===1)||(direction<0&&segment===0&&t===0))return point
  const stride=Math.hypot(dx,dy)/Math.hypot(tx,ty)*.87
  const tangent={x:point.x+tx*direction*stride,y:point.y+ty*direction*stride}
  if(onLevelPath(id,tangent.x,tangent.y))return tangent
  const safe=nearestPath(id,tangent)
  const distance=Math.hypot(safe.x-point.x,safe.y-point.y)
  const ratio=distance?Math.min(1,Math.hypot(dx,dy)/distance):0
  return {x:point.x+(safe.x-point.x)*ratio,y:point.y+(safe.y-point.y)*ratio}
}


