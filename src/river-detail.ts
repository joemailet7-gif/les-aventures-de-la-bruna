import { height, river, riverWidth } from './land'
import { random } from './terrain'

const seed=random(934)
export const riverStones=Array.from({length:37},(_,i)=>{
  const z=-6.72+i*.367+(seed()-.5)*.19
  const side=i%2===0?1:-1
  const x=river(z)+side*(riverWidth(z)+.30+seed()*.11)
  const radius=.10+seed()*.12
  return {x,z,side,radius,y:height(x,z)}
}).filter(p=>Math.abs(p.z)>.84)

export function foamPoint(stone:typeof riverStones[number], t:number) {
  const angle=(t-.5)*Math.PI*1.15
  return {
    x:stone.x-stone.side*Math.cos(angle)*stone.radius*1.42,
    z:stone.z+Math.sin(angle)*stone.radius*1.8,
  }
}
