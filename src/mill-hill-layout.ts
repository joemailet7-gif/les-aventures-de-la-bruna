import { illustratedFollowTarget,illustratedScale } from './illustrated-camera'

export type HillPoint={x:number;y:number}
const normalized=(x:number,y:number):HillPoint=>({x:x/1254,y:y/1254})
export const hillHub=normalized(420,511)
export const hillIllustrationWidth=9.5
export const hillTrail=[
  [525,1220],[546,1130],[623,1062],[744,979],[872,890],[971,776],[1020,654],
  [1043,522],[1001,397],[911,296],[790,212],[664,142],[602,78],[599,46],
].map(([x,y])=>normalized(x,y))
export const hillStops=[
  {index:3,bench:normalized(677,935)},
  {index:6,bench:normalized(909,676)},
  {index:9,bench:normalized(789,327)},
]
export const hillExitIndex=hillTrail.length-1

const steps=12
const sampleHill=(a:number,b:number,c:number,d:number,t:number)=>
  b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)))
const trailSamples:HillPoint[]=[]
const traveled=[0]
for(let i=0;i<hillTrail.length-1;i++){
  const [a,b,c,d]=[hillTrail[Math.max(0,i-1)],hillTrail[i],hillTrail[i+1],hillTrail[Math.min(hillTrail.length-1,i+2)]]
  for(let n=0;n<steps;n++){
    const t=n/steps
    trailSamples.push({x:sampleHill(a.x,b.x,c.x,d.x,t),y:sampleHill(a.y,b.y,c.y,d.y,t)})
  }
}
trailSamples.push(hillTrail[hillExitIndex])
for(let i=1;i<trailSamples.length;i++){
  const a=trailSamples[i-1],b=trailSamples[i]
  traveled.push(traveled[i-1]+Math.hypot(b.x-a.x,b.y-a.y))
}
export const hillDistance=(index:number)=>traveled[index*steps]
export const hillLength=traveled.at(-1)!
export function hillPoint(distance:number){
  if(distance<=0)return trailSamples[0]
  const index=traveled.findIndex(n=>n>=distance)
  if(index<0)return trailSamples.at(-1)!
  const a=trailSamples[index-1],b=trailSamples[index],t=(distance-traveled[index-1])/(traveled[index]-traveled[index-1])
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}
}
export function hillNearest(p:HillPoint){
  let best=Infinity,distance=0
  for(let i=1;i<trailSamples.length;i++){
    const a=trailSamples[i-1],b=trailSamples[i],dx=b.x-a.x,dy=b.y-a.y
    const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)))
    const gap=Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)
    if(gap<best){best=gap;distance=traveled[i-1]+t*(traveled[i]-traveled[i-1])}
  }
  return {distance,gap:best}
}

export function hillFrame(width:number,height:number,hero:HillPoint){
  const nativeScale=illustratedScale(width,height)
  const target=illustratedFollowTarget({x:(hero.x-.5)*hillIllustrationWidth,y:(hero.y-.5)*hillIllustrationWidth},width)
  const scale=nativeScale*hillIllustrationWidth
  // Keep the walker a little right of centre on a portrait screen, all along the same route.
  const portraitOffset=width<700?Math.min(nativeScale*1.05,width*.17):0
  return {scale,nativeScale,x:width/2-scale/2-target.x*nativeScale+portraitOffset,
    y:height*.54-scale/2-target.y*nativeScale}
}
