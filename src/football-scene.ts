export const ballInTree={x:-.52,y:1.04}
export const marcAtTree={x:.14,y:2.91}
export const brunaAtTree={x:-1.49,y:2.75}
export const catchPoint={x:.35,y:2.17}
export const rescueDuration=5.2
export const rescueCaptions=[
  'La Bruna allarga la canya des de terra.',
  'La canya mou la branca.',
  'La pilota cau!',
  'En Marc l’atrapa i ho celebra amb tres tocs!',
] as const

type Point={x:number;y:number}
const clamp=(value:number)=>Math.max(0,Math.min(1,value))
const smooth=(value:number)=>{
  const t=clamp(value)
  return t*t*(3-2*t)
}
const mix=(from:number,to:number,t:number)=>from+(to-from)*t

export function footballRescueFrame(seconds:number,reduced=false){
  const t=reduced?rescueDuration:Math.min(rescueDuration,seconds)
  const phase=t<1.06?0:t<1.92?1:t<2.82?2:3
  const sway=phase===1?Math.sin((t-1.06)*20)*Math.sin(Math.PI*(t-1.06)/.86)*.085:0
  const drop=clamp((t-1.92)/.90)
  const pole=smooth(t/.93)*(1-smooth((t-2.18)/.46))
  const touch=t>=3.35&&!reduced?Math.min(3,(t-3.35)/.61):0
  const lower=reduced?0:.62*smooth((t-2.95)/.40)
  const bounce=Math.sin((touch%1)*Math.PI)*.43
  const ball=phase<2?{x:ballInTree.x+sway,y:ballInTree.y-sway*.5}:{
    x:mix(ballInTree.x,catchPoint.x,drop),
    y:mix(ballInTree.y,catchPoint.y,drop*drop)+lower-bounce,
  }
  return {phase,sway,pole,ball,touch,complete:seconds>=(reduced?.65:rescueDuration)}
}

export function footballCamera(seconds:number,sequence:'intro'|'rescue',reduced=false){
  const close=smooth(seconds/.75)
  if(sequence==='rescue')return {x:-.64,y:1.99,zoom:reduced?1.30:mix(1,1.44,close),blend:reduced?1:close}
  const returnToMarc=smooth((seconds-1.30)/1.20)
  return {
    x:mix(ballInTree.x,-.68,returnToMarc),
    y:mix(1.15,1.92,returnToMarc),
    zoom:reduced?1.28:mix(1,1.55-returnToMarc*.20,close),
    blend:reduced?1:close,
  }
}

export function paintRescueBranch(c:CanvasRenderingContext2D,point:(x:number,y:number)=>Point,scale:number,sway:number){
  const root=point(-.93,1.43), b=point(ballInTree.x+sway,ballInTree.y-sway*.5)
  const tip=point(-.24+sway,.92-sway*.43)
  c.save()
  c.lineCap='round'
  for(const [color,width,dy] of [['#59402a',.093,0],['#976c3b',.044,-.018]] as const){
    c.strokeStyle=color;c.lineWidth=scale*width
    c.beginPath();c.moveTo(root.x,root.y);c.quadraticCurveTo(b.x-scale*.14,b.y+scale*.13+dy*scale,tip.x,tip.y+dy*scale);c.stroke()
  }
  for(const [dx,dy,size,tilt,color] of [[.12,.08,.13,-.4,'#69864c'],[.20,-.01,.15,.44,'#839c52'],[.28,-.12,.10,-.47,'#a0aa59'],[.27,.061,.10,.6,'#657947']] as const){
    c.fillStyle=color
    c.beginPath();c.ellipse(b.x+dx*scale,b.y+dy*scale,size*scale,size*.54*scale,tilt,0,Math.PI*2);c.fill()
  }
  c.restore()
}

export function paintRescuePole(c:CanvasRenderingContext2D,hand:Point,branch:Point,length:number,scale:number){
  if(length<=0)return
  const tip={x:mix(hand.x,branch.x,length),y:mix(hand.y,branch.y,length)}
  c.save()
  c.lineCap='round'
  for(const [color,width] of [['#5a422a',.078],['#ce9e58',.047],['#f5cd80',.018]] as const){
    c.strokeStyle=color;c.lineWidth=scale*width
    c.beginPath();c.moveTo(hand.x,hand.y);c.lineTo(tip.x,tip.y);c.stroke()
  }
  c.fillStyle='#f0ba62'
  for(const t of [.32,.62,1]){
    c.beginPath();c.arc(mix(hand.x,tip.x,t),mix(hand.y,tip.y,t),scale*.034,0,Math.PI*2);c.fill()
  }
  c.restore()
}
