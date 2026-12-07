import { Vector2 } from 'three'

export const spawn = new Vector2(5.55, 3.8)
export const bridgeNotice = new Vector2(3.1, .77)
export const chestSpot = new Vector2(-3.24, .95)
export const chestApproach=chestSpot.clone().add(new Vector2(-.15,-.80))
export const gardenSpot=new Vector2(-5.0,1.35)
export const forestCipher=new Vector2(-4.98,.68)
export const forestGateSpot=new Vector2(-7.48,-1.66)
export const forestGateApproach=new Vector2(-6.58,-1.09)
export const forestGateExit=new Vector2(-8.27,-2.15)
export const forestExitSign=new Vector2(-8.66,-2.38)
export const bridgeCartSite=new Vector2(3.55,-1.07)
export const bridgeCartApproach=new Vector2(3.38,.16)
export const workshopSpot=new Vector2(4.65,-2.5)
export const marketSpot=new Vector2(5.85,2.1)
export const places = {bridge:bridgeNotice,chest:chestSpot,garden:gardenSpot,workshop:workshopSpot,market:marketSpot}
export type Place = keyof typeof places
export const bridgeZ = .05
export const bridgeDeckHalfLength=8*.274+.127
export const bridgeDeckHalfWidth=.735
export const waterHeight=-.155

export function onBridge(x:number,z:number){
  return Math.abs(x-river(bridgeZ))<=bridgeDeckHalfLength && Math.abs(z-bridgeZ)<=bridgeDeckHalfWidth-.14
}

export function walkingHeight(x:number,z:number,repaired:boolean){
  return repaired&&onBridge(x,z)?bridgeHeight(x):height(x,z)
}
export const extent = { x: 10.35, z: 7.75 }

export function river(z: number) {
  return -.35 + .88 * Math.sin(z * .49) + .25 * Math.sin(z * .94)
}
export function riverWidth(z: number) {
  return 1.19 + .14 * Math.cos(z * .56)
}
export function height(x: number, z: number) {
  const hills = .13 * Math.sin(x * .6 + z * .31) + .10 * Math.sin(z * .81 - x * .17)
  const bank = Math.min(1, Math.max(0, (Math.abs(x - river(z)) - riverWidth(z)) / 1.12))
  return -.37 + bank * (.51 + hills)
}
export function bridgeHeight(x: number) {
  return .31 + .13 * Math.cos(Math.min(1, Math.abs(x - river(bridgeZ)) / 2.23) * Math.PI / 2)
}

export const obstacles: { x: number; z: number; radius: number }[] = []
export function walkable(x: number, z: number, repaired: boolean) {
  if ((x / 9.95) ** 2 + (z / 7.35) ** 2 > 1) return false
  const dx=x-bridgeCartSite.x,dz=Math.abs(z-bridgeCartSite.y)
  if((Math.abs(dx)<.65&&dz<.97)||(dx>.5&&dx<1.38&&Math.abs(dz-.45)<.12))return false
  if (repaired && onBridge(x,z)) return true
  if (Math.abs(x - river(z)) < riverWidth(z) + .32 || height(x,z)<waterHeight+.025) return false
  return !obstacles.some(o => Math.hypot(x - o.x, z - o.z) < o.radius)
}
