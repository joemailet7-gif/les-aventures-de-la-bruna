import { bridgeCartSite, forestCipher, forestGateSpot } from './land'
import { StoneFireflies } from './stone-fireflies'

export function forestFireflies(completed:number){
  return new StoneFireflies([bridgeCartSite,forestCipher,{x:forestGateSpot.x,y:forestGateSpot.y,height:3.85}],[
    [{x:2.45,y:.12},{x:0,y:.05},{x:-2.7,y:.1},{x:-4.2,y:.33}],
    [{x:-5.08,y:-.12},{x:-6.1,y:-.78},{x:-6.58,y:-1.10}],
  ],completed)
}

export const forestStoneScale=.85
