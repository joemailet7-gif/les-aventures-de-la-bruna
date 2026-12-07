import { levelRoute, levelHouse, onLevelPath } from './level-layout'

type Point={x:number;y:number}
/** Cons a l'exterior de la zona caminable; no alteren les col·lisions. */
export function serpentPathCones():Point[]{
 const route=levelRoute('serpent'),[hx,hy]=levelHouse('serpent'),out:Point[]=[]
 for(let i=0;i<route.length-1;i++){
  const [ax,ay]=route[i],[bx,by]=route[i+1],dx=bx-ax,dy=by-ay,length=Math.hypot(dx,dy)
  const count=Math.max(1,Math.floor(length/2.1))
  for(let k=1;k<=count;k++)for(const side of [-1,1]){
   const t=k/(count+1),x=ax+dx*t-side*dy/length*1.55,y=ay+dy*t+side*dx/length*1.55
   if(onLevelPath('serpent',x,y)||Math.hypot(x-hx,y-hy)<1.45)continue
   if(out.some(p=>Math.hypot(p.x-x,p.y-y)<.75))continue
   out.push({x,y})
  }
 }
 return out
}
export function drawPathCone(c:CanvasRenderingContext2D,x:number,y:number,scale:number){
 c.save();c.translate(x,y);c.scale(scale,scale)
 c.fillStyle='rgba(59,45,25,.22)';c.beginPath();c.ellipse(0,.015,.18,.052,0,0,Math.PI*2);c.fill()
 c.fillStyle='#ce6e32';c.beginPath();c.ellipse(0,-.035,.17,.055,0,0,Math.PI*2);c.fill()
 c.fillStyle='#ec9351';c.beginPath();c.moveTo(-.125,-.055);c.lineTo(-.035,-.35);c.quadraticCurveTo(0,-.38,.035,-.35);c.lineTo(.125,-.055);c.quadraticCurveTo(0,-.01,-.125,-.055);c.fill()
 c.fillStyle='#fff5d8';c.beginPath();c.moveTo(-.079,-.205);c.lineTo(.079,-.205);c.lineTo(.055,-.275);c.lineTo(-.055,-.275);c.closePath();c.fill()
 c.restore()
}
