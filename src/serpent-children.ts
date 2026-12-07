// Els tres infants es passen la pilota a la gespa del tobogan.
export const serpentChildren=['jana','berta','jan'] as const
export type SerpentChild=typeof serpentChildren[number]
type ChildPose=0|1|2
export const serpentChildArt=(child:SerpentChild,pose:ChildPose=0)=>
  `illustrat/serpent-${child==='jan'?'joan':child}-${pose}.png`

const beat=1.78
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const bump=(time:number,start:number,duration:number)=>Math.sin(Math.PI*clamp((time-start)/duration))**2

export function serpentPass(time:number,reduced:boolean){
  const turn=reduced?0:Math.floor(time/beat)
  const t=reduced?0:time-turn*beat
  const flight=clamp((t-.37)/.75)
  const lift=flight<.68?.25*Math.sin(Math.PI*flight/.68):.085*Math.sin(Math.PI*(flight-.68)/.32)
  return {from:turn%3,to:(turn+1)%3,t,travel:flight*(2-flight),lift}
}

export function serpentPlay(child:SerpentChild,time:number,reduced:boolean){
  const flip=child==='berta'&&serpentPass(time,reduced).to===2
  const rest={pose:0 as ChildPose,x:0,y:0,lift:0,bend:0,lean:0,flip}
  if(reduced)return rest
  const i=serpentChildren.indexOf(child)
  const {from,to,t}=serpentPass(time,false)
  const push=i===from?bump(t,.05,.77):0
  const catchBall=i===to?bump(t,.79,.84):0
  const direction=child==='jana'?-1:child==='jan'?1:to===2?-1:1
  const hop=child==='jana'?.104:child==='jan'?.073:.037
  const pose=push>.58||catchBall>.68?2:push>.14||catchBall>.11?1:0
  return {...rest,pose:pose as ChildPose,x:direction*(push*.11+catchBall*.14),y:.055*catchBall,
    lift:hop*catchBall,bend:.095*push+.035*catchBall,lean:-direction*(.062*push+.081*catchBall)+.012*Math.sin(time*2.3+i)}
}
