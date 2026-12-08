// Una sola coreografia sincronitza el recorregut d’en Benet i les animacions dins la pista d’hoquei.
export const hockeySeconds=22
export const hockeySpan=4.8
export const hockeyLookY=.78
export const hockeyElevation=.56
export const hockeyGround=.5+hockeyLookY*Math.cos(hockeyElevation)/hockeySpan
export const hockeyStillTime=9.2

// Límits interiors segurs de la pista blava en unitats del món (pantalla-hockey-pista.png).
export const hockeyBounds={minX:-4.1,maxX:-.8,minY:-3.3,maxY:-1.75} as const

export const hockeyRoutine=[
  {start:0,clip:'patinar',duration:4.8},
  {start:4.4,clip:'regat',duration:3.6},
  {start:7.7,clip:'tocs',duration:3.6},
  {start:11.0,clip:'patinar',duration:4.8},
  {start:14.2,clip:'xut',duration:3.0},
  {start:17.0,clip:'celebrar',duration:3.2},
  {start:19.8,clip:'patinar',duration:4.8},
] as const

const marks=[
  [0,-3.85,-2.55,1.15],
  [2.2,-2.70,-1.92,1.48],
  [4.4,-1.15,-2.18,-.45],
  [6.0,-1.45,-2.92,-1.35],
  [7.7,-2.10,-2.55,-.25],
  [11.0,-2.10,-2.48,-.20],
  [12.6,-3.45,-2.88,-1.86],
  // Xuta des de prop del cercle central apuntant cap a la porteria (-0.59, -3.21).
  [14.2,-2.35,-2.35,2.02-2*Math.PI],
  [17.0,-2.35,-2.35,2.02-2*Math.PI],
  [19.8,-2.05,-2.15,.18-2*Math.PI],
  [22,-3.85,-2.55,1.15-2*Math.PI],
] as const

export function hockeyMotion(seconds:number,reduced=false){
  const time=reduced?hockeyStillTime:((seconds%hockeySeconds)+hockeySeconds)%hockeySeconds
  const next=marks.findIndex(([t])=>t>time)
  const [start,x,y,yaw]=marks[next-1]
  const [end,nx,ny,nyaw]=marks[next]
  const t=(time-start)/(end-start)
  const ease=t*t*(3-2*t)
  return {
    at:{x:x+(nx-x)*ease,y:y+(ny-y)*ease},
    yaw:yaw+(nyaw-yaw)*ease,
    // Aproxima el salt de celebració per suavitzar l’ombra sobre el terra de la pista.
    air:Math.max(0,1-Math.abs(time-18.2)/.55)**1.6,
  }
}
