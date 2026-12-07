// Una sola coreografia sincronitza el recorregut i els fotogrames del model.
export const skatingSeconds=20
export const skatingFrames=360
export const skatingColumns=18
export const skatingSpan=2.8
export const skatingGround=.5+.87*Math.cos(.56)/skatingSpan
export const skatingStillTime=16.5

export const skatingRoutine=[
  {start:0,clip:'lliscament',duration:4},
  {start:3.7,clip:'pirueta',duration:3},
  {start:6.3,clip:'angel',duration:4},
  {start:9.9,clip:'salt',duration:2.6},
  {start:12.15,clip:'lliscament',duration:4},
  {start:15.75,clip:'salutacio',duration:3.2},
  {start:18.55,clip:'lliscament',duration:4},
] as const

const marks=[
  [0,-2.45,.22,2.1],
  [2,-1.6,-.80,1.95],
  [3.9,.15,-1.10,1.58],
  [6.25,.15,-1.10,1.58],
  [8.3,1.70,-.89,1.19],
  [10.35,2.55,-.03,.43],
  [11.23,2.63,.26,.28],
  [12.4,2.48,.72,-.57],
  [13.7,1.30,1.03,-1.32],
  [15.8,-.85,1.05,0],
  [18.3,-.85,1.05,0],
  [19.28,-1.82,.85,-1.48],
  [20,-2.45,.22,2.1-2*Math.PI],
] as const

export function skatingMotion(seconds:number,reduced=false){
  const time=reduced?skatingStillTime:((seconds%skatingSeconds)+skatingSeconds)%skatingSeconds
  const next=marks.findIndex(([t])=>t>time)
  const [start,x,y,yaw]=marks[next-1]
  const [end,nx,ny,nyaw]=marks[next]
  const t=(time-start)/(end-start)
  const ease=t*t*(3-2*t)
  return {
    at:{x:(x+(nx-x)*ease)*.63-.4,y:(y+(ny-y)*ease)*.8+.6},
    yaw:yaw+(nyaw-yaw)*ease,
    // Aproxima el salt del clip per fer més suau l’ombra quan s’enlaira.
    air:Math.max(0,1-Math.abs(time-11.22)/.63)**1.6,
  }
}
