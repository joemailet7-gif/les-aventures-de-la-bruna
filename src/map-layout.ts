import type { Stage } from './interstage'

type Stop={id:Stage;x:number;y:number;side:'left'|'right'}
const spacing=76
const edge=54
const bend=.58

export function mapLayout(route:readonly Stage[]){
  const stops:Stop[]=route.map((id,i)=>({
    id,x:i%2===0?43:57,y:edge+(route.length-1-i)*spacing,side:i%2===0?'left':'right',
  }))
  return {stops,height:2*edge+Math.max(0,route.length-1)*spacing}
}

export function mapCurve(from:Stop,to:Stop){
  const dy=(to.y-from.y)*bend
  return 'M'+from.x+' '+from.y+'C'+from.x+' '+(from.y+dy)+' '+to.x+' '+(to.y-dy)+' '+to.x+' '+to.y
}

export function mapTravelStops(stops:readonly Stop[],from:Stage,to:Stage){
  const a=stops.findIndex(stop=>stop.id===from),b=stops.findIndex(stop=>stop.id===to)
  if(a<0||b<0)return []
  const leg=stops.slice(Math.min(a,b),Math.max(a,b)+1)
  return a<=b?leg:leg.reverse()
}

export function mapTravelPoint(stops:readonly Stop[],progress:number):readonly [number,number]{
  if(progress<=0||stops.length===1)return [stops[0].x,stops[0].y]
  if(progress>=1)return [stops[stops.length-1].x,stops[stops.length-1].y]
  const step=progress*(stops.length-1)
  const i=Math.floor(step),t=step-i,q=1-t
  const a=stops[i],b=stops[i+1],dy=(b.y-a.y)*bend
  return [
    q*q*(1+2*t)*a.x+t*t*(3-2*t)*b.x,
    q**3*a.y+3*q*q*t*(a.y+dy)+3*q*t*t*(b.y-dy)+t**3*b.y,
  ]
}

export function mapScrollTop(y:number,viewport:number,content:number){
  return Math.max(0,Math.min(content-viewport,y-viewport*.55))
}
