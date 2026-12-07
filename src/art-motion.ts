export const plankCount=9
export const plankDelay=.125
export const plankContact=.63
export const plankDuration=.81
export const bridgeDuration=(plankCount-1)*plankDelay+plankDuration+.01

export function plankPose(elapsed:number,index:number) {
  const age=elapsed-index*plankDelay
  const travel=Math.min(1,Math.max(0,age/plankContact))
  const remaining=1-travel*travel
  const impact=Math.max(0,1-(age-plankContact)/(plankDuration-plankContact))
  const recoil=travel===1 ? Math.sin((1-impact)*Math.PI*3)*impact : 0
  return {
    visible:age>0,
    height:2.7*remaining+.075*recoil,
    drift:1.9*(1-travel)**2*(index%2===0?1:-1),
    twist:remaining,
    recoil,
  }
}

export function eyelid(time:number,period:number) {
  const phase=time%period
  return phase>.15?1:.08+.92*Math.abs(phase/.075-1)
}

export function chestGlow(age:number) {
  if(age<0 || age>2.5) return 0
  return Math.min(1,age*7)*Math.max(0,1-age/2.5)**1.3
}

export const strideDuration=.50
