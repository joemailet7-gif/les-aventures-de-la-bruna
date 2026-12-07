export const glaClips=['repos','rosegar','curiosa','saltiro','gest'] as const
export const glaFrames=12
export const glaAtlasColumns=16
export const glaHopSeconds=.82

export const glaClipKey=(name:string)=>name==='festa'||name==='saludar'?'gest':name

export function glaIdle(seconds:number){
  const time=seconds%14.4
  if(time>=3.2&&time<6)return {clip:'rosegar',phase:(time-3.2)/2.8} as const
  if(time>=8.1&&time<11.5)return {clip:'curiosa',phase:(time-8.1)/3.4} as const
  return {clip:'repos',phase:(time%4)/4} as const
}
