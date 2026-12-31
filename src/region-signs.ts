import { paintFlag, paintSign } from './trail-signs'
import { levelRoute, levelStation, onLevelPath } from './level-layout'
import { serpentParkLanterns } from './serpent-park-path'
import type { NewChapter } from './chapters'
import { valleyCrescent, valleyCrescentColor } from './valley-story'
import { drawMillTrailEmblem } from './mill-trail-emblem'

export type TrailMark='entrance'|'exit'|'flag'|'lantern'|'stone'
type Point={x:number;y:number}
type RoutePoint=readonly [number,number]
export const lanternSpacing=2.65
// Aquestes bases estan situades al voral que es veu al dibuix.
const illustratedLanterns:Partial<Record<NewChapter,readonly (RoutePoint|undefined)[]>>={
  garden:[[-1.52,2.93],[2.56,.32],undefined],
  workshop:[[4.12,1.83],[-.82,.82],undefined],
  market:[[-4.15,1.95],[2.53,1.18],[2.60,-4.17]],
  orchard:[[-2.70,4.50],[1.35,.90],[3.30,-2.75]],
  football:[[-3.20,4.90],[-5,-.25],[.30,-2.04]],
  mountain:[undefined,[-.85,-.75],undefined],
  words:[[-4.88,3.12],[1.55,.60],[.53,-4.56]],
  caves:[[-3.90,2.80],[.95,1.15],[.32,-3.40]],
  festival:[undefined,[-1.65,-1.90],[3.26,-3.76]],
  hockey:[undefined,undefined,[1.70,-4.16]],
  space:[[-3.45,2.67],[1.85,1.08],[3.70,-2.84]],
  skating:[[-5.75,3.85],[-4.35,-3.85],[4.55,-0.45]],
  trial:[[-3.30,3.30],undefined,undefined],
}
function trailVerge([x,y]:RoutePoint,[dx,dy]:RoutePoint,onPath:(x:number,y:number)=>boolean,previous:readonly RoutePoint[]):RoutePoint{
  const length=Math.hypot(dx,dy)
  if(!length)return [x,y]
  const nx=-dy/length,ny=dx/length
  const side=x*nx+y*ny>0?-1:1
  const position=(gap:number,along:number):RoutePoint=>[x+nx*gap+dx/length*along,y+ny*gap+dy/length*along]
  let best:RoutePoint|undefined,score=Infinity
  for(const direction of [side,-side]){
    for(const along of [0,.38,-.38,.72,-.72,.98,-.98]){
      for(let gap=.86;gap<2.5;gap+=.12){
        const edge=position(direction*gap,along),lamp=position(direction*(gap+.19),along)
        if(onPath(...edge)||onPath(...lamp))continue
        const spacing=Math.min(Infinity,...previous.map(([px,py])=>Math.hypot(px-lamp[0],py-lamp[1])))
        const cost=gap+Math.abs(along)*.7+(direction===side?0:.15)+Math.max(0,lanternSpacing-spacing)*12
        if(cost<score){best=lamp;score=cost}
      }
    }
  }
  return best??position(side*2.65,0)
}

export function stationVerge(region:NewChapter,index:number,station:RoutePoint,renovated=false,previous:readonly RoutePoint[]=[]):RoutePoint{
  if(region==='serpent'&&renovated)return serpentParkLanterns[index]
  if(region==='serpent'&&index===2)return [1.52,-.96]
  const authored=illustratedLanterns[region]
  const fixed=authored?.[index]
  if(fixed)return fixed
  const route=levelRoute(region)
  const [ax,ay]=route[index*2], [bx,by]=route[index*2+2]
  const upcoming=authored?.slice(index+1).filter(point=>point!==undefined)??[]
  return trailVerge(station,[bx-ax,by-ay],(x,y)=>onLevelPath(region,x,y,renovated),[...previous,...upcoming])
}
export const stationScale=(index:number)=>[.93,.86,.79][index]

export function routeMarkScale(region:NewChapter,kind:TrailMark,x:number,y:number){
  if(kind==='entrance')return 1
  if(kind==='exit')return .74
  let nearest=0,distance=Infinity
  for(let i=0;i<3;i++){
    const [sx,sy]=levelStation(region,i),d=Math.hypot(x-sx,y-sy)
    if(d<distance){nearest=i;distance=d}
  }
  return stationScale(nearest)
}
const face={entrance:{x:-.89,y:-1.06,width:1.78,height:.49},
  exit:{x:-.89,y:-1.06,width:1.78,height:.49},
  flag:{x:-.19,y:-1.10,width:1.06,height:.57},
  lantern:{x:-.51,y:-1.7,width:1.02,height:1.7},stone:{x:-.61,y:-1.66,width:1.22,height:1.72}}

export function flagState(step:number,station:number,basketsPending:boolean):'active'|'done'|'waiting' {
  if(step<2*station)return 'waiting'
  return step<2*(station+1)||basketsPending?'active':'done'
}

export function trailBounds(kind:TrailMark,at:Point,scale:number){
  const {x,y,width}=face[kind]
  const padding=.06*scale
  const extra=Math.max(0,(44-width*scale)/2)
  return {x:at.x+x*scale-padding-extra,y:at.y+y*scale-padding,
    width:width*scale+2*(padding+extra),height:-y*scale+2*padding}
}

export class RegionSigns {
  private entrance=paintSign('Inici del camí','leaf')
  private exit=paintSign('Segueix el camí','arrow')
  private exitCrescent=new Path2D(valleyCrescent)
  private flags={active:paintFlag('active'),waiting:paintFlag('waiting'),done:paintFlag('done')}

  draw(c:CanvasRenderingContext2D,kind:Exclude<TrailMark,'lantern'|'stone'>,at:Point,scale:number,state:keyof RegionSigns['flags']='active',lit=false,moon=false,wheat:boolean|'above'=false){
    const {x,y,width,height}=face[kind]
    const image=kind==='flag'?this.flags[state]:this[kind]
    c.save()
    c.translate(at.x,at.y)
    c.scale(scale,scale)
    if(lit){
      const light=c.createRadialGradient(.25,-.75,.02,.25,-.75,.95)
      light.addColorStop(0,'rgba(255,250,185,.85)')
      light.addColorStop(.42,'rgba(255,235,135,.38)')
      light.addColorStop(1,'rgba(255,238,170,0)')
      c.fillStyle=light
      c.beginPath();c.arc(.25,-.75,.95,0,Math.PI*2);c.fill()
    }
    c.fillStyle='#36261550'
    c.beginPath();c.ellipse(.04,.01,.23,.064,0,0,Math.PI*2);c.fill()
    c.fillStyle='#634226'
    c.fillRect(-.053,y+.01,.106,-y)
    c.fillStyle='#b17a49'
    c.fillRect(-.04,y+.01,.033,-y)
    if(kind!=='flag'){
      c.fillStyle='#57351c'
      c.fillRect(x-.027,y+.035,width+.063,height+.047)
    }
    c.drawImage(image,x,y,width,height)
    if(wheat==='above'){
      c.fillStyle='#755031';c.fillRect(-.055,y-.28,.11,.31)
      drawMillTrailEmblem(c,0,y-.20,.23)
    }else if(wheat)drawMillTrailEmblem(c,x-.23,y+height/2,.27)
    if(moon){
      c.translate(x-.22,y+height/2)
      c.scale(.024,.024)
      c.translate(-14,-14)
      c.beginPath();c.arc(14,14,13,0,Math.PI*2)
      c.fillStyle='#204839';c.fill()
      c.strokeStyle='#b58545';c.lineWidth=2;c.stroke()
      c.fillStyle=valleyCrescentColor;c.fill(this.exitCrescent)
    }
    c.restore()
  }
}
