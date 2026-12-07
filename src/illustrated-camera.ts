type Point={x:number;y:number}
type DepthSample={y:number;factor:number}

export const valleyDepth:readonly DepthSample[]=[
  {y:.13,factor:.86},{y:.33,factor:.93},{y:.51,factor:.98},{y:.81,factor:1.04},
]

export function illustratedScale(width:number,height:number){
  return Math.min(87,Math.max(45,height/11.85),Math.max(57,width/15))
}

export function illustratedFollowTarget(player:Point,width:number):Point{
  const narrow=width<700
  return {x:player.x*(narrow?.90:.36),y:player.y*(narrow?.73:.39)+.26}
}

export const illustratedFollowBlend=(dt:number)=>1-Math.exp(-dt*7)

export function depthScale(depth:number,samples:readonly DepthSample[]=valleyDepth){
  const next=samples.findIndex(point=>point.y>=depth)
  if(next<0)return samples.at(-1)!.factor
  if(next===0)return samples[0].factor
  const a=samples[next-1],b=samples[next]
  return a.factor+(b.factor-a.factor)*(depth-a.y)/(b.y-a.y)
}
