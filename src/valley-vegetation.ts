import type { AmbientPoint } from './ambient-25d-config'

export const valleyFlowers:AmbientPoint[]=[[.255,.803],[.286,.816],[.710,.781],[.750,.753],[.812,.674],[.317,.477],[.700,.505]]
export const valleyGrass:AmbientPoint[]=[[.243,.714],[.679,.736],[.851,.584]]

export function paintValleyFlower(c:CanvasRenderingContext2D,time:number,index:number,strength=1,pixel=0){
  const sway=Math.sin(time*1.25+index*1.7)*.006*strength
  c.strokeStyle='rgba(61,119,51,.92)';c.lineWidth=Math.max(pixel,.0013);c.lineCap='round'
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(sway*.3,-.007,sway,-.018);c.stroke()
  c.fillStyle=index%2?'#f5b5d2':'#f6e9bc'
  c.beginPath()
  for(let j=0;j<5;j++){
    const a=j*Math.PI*2/5
    const x=sway+Math.cos(a)*.0033,y=-.018+Math.sin(a)*.0033
    c.moveTo(x+Math.cos(a)*.0033,y+Math.sin(a)*.0033)
    c.ellipse(x,y,.0033,.0023,a,0,Math.PI*2)
  }
  c.fill()
  c.fillStyle='#f7cc61';c.beginPath();c.arc(sway,-.018,.0018,0,Math.PI*2);c.fill()
}

export function paintValleyGrass(c:CanvasRenderingContext2D,time:number,index:number,strength=1,pixel=0){
  const sway=Math.sin(time*1.15+index*1.8)*.007*strength
  c.strokeStyle='rgba(68,139,53,.92)';c.lineWidth=Math.max(pixel,.002);c.lineCap='round'
  c.beginPath()
  for(let j=-1;j<=1;j++){
    c.moveTo(0,0)
    c.quadraticCurveTo(sway*.4+j*.003,-.013,sway+j*.007,-.027)
  }
  c.stroke()
}
