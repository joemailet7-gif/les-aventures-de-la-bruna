import type { MillRepair, MillStation } from './mill-repair'

const artSize=1254
const tileWidth=17.5
const worldAt=(x:number,y:number)=>[(x/artSize-.5)*tileWidth,(y/artSize-.5)*tileWidth] as const
const stations=[
  {x:718,y:805,depth:870},
  {x:743,y:573,depth:638},
  {x:413,y:454,depth:493},
] as const
type Project=(x:number,y:number)=>{x:number;y:number}

function ellipse(c:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,fill:string|CanvasGradient){
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()
}
function wood(c:CanvasRenderingContext2D,top:number,bottom:number){
  const grain=c.createLinearGradient(0,top,0,bottom)
  grain.addColorStop(0,'#deb070');grain.addColorStop(.24,'#ae713c')
  grain.addColorStop(.64,'#804922');grain.addColorStop(1,'#4e2c1e')
  return grain
}
function brass(c:CanvasRenderingContext2D){
  const light=c.createLinearGradient(-14,-16,12,16)
  light.addColorStop(0,'#fff0a0');light.addColorStop(.42,'#e5af51');light.addColorStop(1,'#92613b')
  return light
}
function key(c:CanvasRenderingContext2D,fitted:boolean,turn:number){
  c.save();c.rotate(turn*Math.PI/2)
  c.beginPath();c.moveTo(0,-16);c.quadraticCurveTo(3,-16,16,10)
  c.quadraticCurveTo(17,14,12,14);c.lineTo(-12,14)
  c.quadraticCurveTo(-17,14,-16,10);c.quadraticCurveTo(-3,-16,0,-16)
  c.fillStyle=fitted?brass(c):'#5b3927';c.fill()
  c.lineWidth=2;c.strokeStyle=fitted?'#885229':'#e9b86f';c.stroke()
  if(fitted)ellipse(c,0,4,3.8,3.8,'#553b29')
  c.restore()
}
function cog(c:CanvasRenderingContext2D,x:number,y:number,r:number){
  c.save();c.translate(x,y)
  c.beginPath()
  for(let i=0;i<32;i++){
    const a=i*Math.PI/16,rad=i%4<2?r:r*.78
    c.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)
  }
  c.closePath();c.fillStyle=brass(c);c.fill();c.strokeStyle='#825333';c.lineWidth=1.6;c.stroke()
  ellipse(c,0,0,r*.31,r*.31,'#63402d')
  c.restore()
}
export function paintMillSack(c:CanvasRenderingContext2D){
  ellipse(c,0,4,21,6,'#392b214f')
  const linen=c.createLinearGradient(-18,0,17,-29)
  linen.addColorStop(0,'#a27754');linen.addColorStop(.43,'#dab382');linen.addColorStop(1,'#f9deb2')
  c.beginPath();c.moveTo(-9,-32);c.lineTo(9,-33);c.quadraticCurveTo(6,-27,8,-24)
  c.bezierCurveTo(28,-3,19,4,0,4);c.bezierCurveTo(-22,5,-24,-3,-9,-24)
  c.quadraticCurveTo(-5,-28,-9,-32);c.fillStyle=linen;c.fill()
  c.strokeStyle='#865b39';c.lineWidth=1.9;c.stroke()
  c.beginPath();c.moveTo(-8,-25);c.quadraticCurveTo(0,-21,9,-25);c.stroke()
  c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(-3,-11,0,-16)
  for(const [x,y] of [[-5,-12],[4,-9],[-5,-6]]){
    c.moveTo(0,y+3);c.quadraticCurveTo(x,y+1,x,y)
  }
  c.strokeStyle='#835b38';c.lineWidth=1.3;c.stroke()
}

/** Reuses the painted benches and adds one independent working wheel beside the main mill. */
export class MillRepairScenery {
  private angle=.19
  private spinTime=0
  private speed=0
  private justStarted=false
  constructor(private mill:MillRepair){
    if(mill.state.step===4){this.speed=1.8;this.spinTime=3}
  }
  start(){this.justStarted=true}
  update(dt:number,reduced:boolean){
    if(this.mill.state.step!==4)return
    this.spinTime+=dt
    this.speed+=(1.8-this.speed)*(1-Math.exp(-dt*.87))
    if(!reduced)this.angle+=this.speed*dt
  }
  bounds(index:MillStation,point:Project,scale:number){
    const station=stations[index],p=point(...worldAt(station.x,station.y))
    const diameter=Math.max(50,scale*(index===2?1.13:.92))
    return {x:p.x-diameter/2,y:p.y-diameter/2,width:diameter,height:diameter}
  }
  layers(c:CanvasRenderingContext2D,point:Project,scale:number,t:number,reduced:boolean){
    const state=this.mill.state
    const next=Math.min(2,state.step)
    return stations.map(({x,y,depth},i)=>({
      y:worldAt(x,depth)[1]+.015,
      draw:()=>{
        const p=point(...worldAt(x,y)),k=scale*tileWidth/artSize
        c.save();c.translate(p.x,p.y);c.scale(k,k)
        if(state.step<4&&i===next){
          const a=reduced?.7:.64+.22*Math.sin(t*3)
          const halo=c.createRadialGradient(0,0,2,0,0,i===2?54:39)
          halo.addColorStop(0,`rgba(255,215,100,${a})`);halo.addColorStop(1,'#ffd56a00')
          ellipse(c,0,0,i===2?54:39,i===2?54:39,halo)
        }
        if(i===2){
          this.wheel(c)
          if(state.step===4&&(reduced||!this.justStarted||this.spinTime>.82)){
            c.translate(25,41)
            c.globalAlpha=reduced||!this.justStarted?1:Math.min(1,(this.spinTime-.82)*3.2)
            paintMillSack(c)
            c.translate(-30,1);c.rotate(-.27)
            ellipse(c,0,1,7,3,'#50392165')
            ellipse(c,0,-1,6,4,'#965e34')
            ellipse(c,0,-2,4,2.4,'#d7b079')
          }
        }else{
          ellipse(c,0,13,31,9,'#43291388')
          c.fillStyle=wood(c,-19,20);c.beginPath();c.roundRect(-29,-18,58,39,7);c.fill()
          c.strokeStyle='#744723';c.lineWidth=2;c.stroke()
          ellipse(c,-22,-11,2.4,2.4,'#eac58b');ellipse(c,22,-11,2.4,2.4,'#eac58b')
          if(i===0)key(c,state.step>=1,0)
          else{
            cog(c,-15,3,11)
            c.translate(13,0);key(c,state.step>=2,state.turn)
          }
        }
        c.restore()
      },
    }))
  }
  private wheel(c:CanvasRenderingContext2D){
    ellipse(c,2,42,38,10,'#4c352859')
    c.fillStyle=wood(c,0,47);c.beginPath();c.moveTo(-18,9);c.lineTo(-9,9)
    c.lineTo(-16,40);c.lineTo(-24,43);c.lineTo(-28,39);c.closePath();c.fill()
    c.beginPath();c.moveTo(13,8);c.lineTo(22,10);c.lineTo(30,40);c.lineTo(20,41);c.closePath();c.fill()
    c.save();c.scale(.88,1);c.rotate(this.angle)
    c.lineWidth=8;c.strokeStyle='#55331f';c.beginPath();c.arc(0,0,32,0,Math.PI*2);c.stroke()
    for(let i=0;i<8;i++){
      c.rotate(Math.PI/4);c.fillStyle=wood(c,-4,4);c.fillRect(2,-3.3,31,6.6)
      c.strokeStyle='#e3af6b';c.lineWidth=1;c.beginPath();c.moveTo(9,-2);c.lineTo(28,-2);c.stroke()
    }
    c.lineWidth=5;c.strokeStyle=wood(c,-37,32);c.beginPath();c.arc(0,0,31,0,Math.PI*2);c.stroke()
    for(let i=0;i<8;i++){
      c.rotate(Math.PI/4);ellipse(c,31,0,2.1,2.1,'#e6bb77')
    }
    // The repaired shaft carries four wooden sails on its own canvas layer.
    for(let i=0;i<4;i++){
      c.rotate(Math.PI/2)
      c.lineCap='round'
      c.strokeStyle='#6b4124';c.lineWidth=3.6
      c.beginPath();c.moveTo(6,0);c.lineTo(47,0);c.moveTo(18,9);c.lineTo(47,9)
      for(const rib of [18,25,32,39,47]){c.moveTo(rib,0);c.lineTo(rib,9)}
      c.stroke()
      c.strokeStyle='#e2b279';c.lineWidth=1.3
      c.beginPath();c.moveTo(7,-.8);c.lineTo(46,-.8);c.moveTo(19,8.2);c.lineTo(46,8.2)
      for(const rib of [18,25,32,39,47]){c.moveTo(rib-.5,1);c.lineTo(rib-.5,8)}
      c.stroke()
    }
    ellipse(c,0,0,10,10,brass(c))
    if(this.mill.state.step>=3){
      c.save();c.translate(16,0);c.scale(.28,.28);key(c,true,1);c.restore()
    }
    if(this.mill.state.step>=2){c.scale(.37,.37);key(c,true,1)}
    c.restore()
  }
}
