// Les pauses llargues alternen ensumar, observar i tornar a aixecar el cap.
const pauses=[1.25,6.7,12.9] as const
export const rocSniffSeconds=2.35
const repeat=19
const wagSeconds=2.1
export const rocIdleFrames=10
export const rocSniffFrames=18
export const rocAtlasColumns=14

export function rocIdlePose(seconds:number){
  const clock=seconds%repeat
  const start=pauses.find(at=>clock>=at&&clock<at+rocSniffSeconds)
  const sniff=start===undefined?undefined:(clock-start)/rocSniffSeconds
  return rocIdleSample((seconds%wagSeconds)/wagSeconds,sniff)
}

export function rocIdleSample(wag:number,sniff?:number){
  // Ease both the start and the recovery of the head dip.
  const bow=sniff===undefined?0:Math.sin(Math.PI*sniff)**1.45
  const t=sniff===undefined?wag:sniff
  return {wag,sniff,bow,tail:Math.sin(t*Math.PI*2)*(sniff===undefined?.21:.31),
    glance:.12*Math.sin(t*Math.PI*2+.45)*(1-bow)}
}

export class RocIdleClock{
  seconds=0
  update(dt:number,moving=false,reduced=false){
    if(moving||reduced)this.seconds=0
    else this.seconds+=dt
    return rocIdlePose(this.seconds)
  }
}
