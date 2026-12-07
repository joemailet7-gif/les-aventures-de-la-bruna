import { paintHandLight } from './hand-lantern'

type Point={x:number;y:number}
export const valleyDawnSeconds=14

export function valleyDaylight(seconds:number){
  const t=Math.max(0,Math.min(1,seconds/valleyDawnSeconds))
  return t*t*(3-2*t)
}

export class NightShade{
  private shade=document.createElement('canvas')
  private brush=this.shade.getContext('2d')!

  paint(c:CanvasRenderingContext2D,width:number,height:number,hand:Point,scale:number,daylight:number){
    if(daylight>=1)return
    const resolution=.45
    const w=Math.max(1,Math.ceil(width*resolution)),h=Math.max(1,Math.ceil(height*resolution))
    if(this.shade.width!==w||this.shade.height!==h){this.shade.width=w;this.shade.height=h}
    const b=this.brush
    b.setTransform(resolution,0,0,resolution,0,0)
    b.globalCompositeOperation='source-over'
    b.clearRect(0,0,w/resolution,h/resolution)
    b.fillStyle=`rgba(9,19,48,${.79*(1-daylight)})`
    b.fillRect(0,0,w/resolution,h/resolution)
    b.globalCompositeOperation='destination-out'
    paintHandLight(b,hand,scale)
    c.drawImage(this.shade,0,0,width,height)

    const r=scale*1.55
    const amber=c.createRadialGradient(hand.x,hand.y,0,hand.x,hand.y,r)
    amber.addColorStop(0,`rgba(255,191,99,${.26*(1-daylight)})`)
    amber.addColorStop(1,'#ffbf6300')
    c.fillStyle=amber;c.fillRect(hand.x-r,hand.y-r,r*2,r*2)
    if(daylight>0){
      const morning=c.createLinearGradient(0,0,0,height*.85)
      morning.addColorStop(0,`rgba(255,188,129,${Math.sin(daylight*Math.PI)*.25})`)
      morning.addColorStop(1,'#ffbc8100')
      c.fillStyle=morning;c.fillRect(0,0,width,height)
    }
  }
}
