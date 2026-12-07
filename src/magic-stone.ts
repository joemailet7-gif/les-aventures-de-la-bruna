import { asset } from './assets'

type Point={x:number;y:number}
export function magicStoneImage(){
  const image=new Image()
  image.src=asset('illustrat/pedra-magica.webp')
  return image
}

export function paintMagicStone(c:CanvasRenderingContext2D,image:HTMLImageElement,at:Point,scale:number,index:number,lit:boolean,burst=1,shadow=true){
  const x=at.x,y=at.y-scale*.99
  const ink=['#ffe3a0','#c9fa9f','#a5f4ff'][index]
  c.save()
  c.translate(at.x,at.y)
  c.scale(scale,scale)
  if(shadow){
    c.save();c.translate(-.35,.014);c.rotate(-.07);c.scale(1.27,.29)
    const shade=c.createRadialGradient(0,0,.06,0,0,.72)
    shade.addColorStop(0,'#171f1f9c');shade.addColorStop(.45,'#1c25257c');shade.addColorStop(1,'#1c252500')
    c.fillStyle=shade;c.fillRect(-.72,-.72,1.44,1.44);c.restore()
  }
  if(image.complete&&image.naturalWidth){
    c.filter=lit?'none':'brightness(.69) saturate(.69)'
    c.drawImage(image,-.61,-1.66,1.22,1.72)
    c.filter='none'
  }else{
    c.fillStyle=lit?'#596965':'#3c4744'
    c.beginPath();c.moveTo(-.46,-.05);c.lineTo(-.37,-1.31);c.quadraticCurveTo(-.08,-1.81,.25,-1.56)
    c.lineTo(.43,-.21);c.quadraticCurveTo(.27,.06,-.46,-.05);c.fill()
  }
  c.restore()
  if(!lit)return
  c.save()
  c.translate(x,y)
  c.scale(scale,scale)
  const flare=Math.min(1,burst/.11)*(1-burst)**1.6
  const halo=c.createRadialGradient(0,0,0,0,0,.49+flare*.46)
  halo.addColorStop(0,ink)
  halo.addColorStop(.45,ink+'72')
  halo.addColorStop(1,ink+'00')
  c.fillStyle=halo
  c.globalAlpha=.28+flare*.58
  c.fillRect(-1,-1,2,2)
  c.globalAlpha=1
  c.strokeStyle='#1f332f';c.lineJoin='round';c.lineCap='round'
  c.lineWidth=.058
  c.beginPath()
  if(index===0){
    c.moveTo(-.15,.113);c.quadraticCurveTo(-.17,-.13,.16,-.16)
    c.quadraticCurveTo(.18,.082,-.08,.09);c.moveTo(-.14,.14);c.lineTo(.086,-.078)
  }else if(index===1){
    c.moveTo(.10,-.17);c.bezierCurveTo(-.24,-.19,-.25,.16,.01,.19)
    c.quadraticCurveTo(.145,.19,.19,.07);c.bezierCurveTo(-.03,.16,-.16,-.056,.10,-.17)
  }else{
    c.moveTo(0,-.195);c.quadraticCurveTo(.035,-.04,.17,0);c.quadraticCurveTo(.03,.05,0,.18)
    c.quadraticCurveTo(-.03,.04,-.17,0);c.quadraticCurveTo(-.03,-.036,0,-.195)
  }
  c.stroke()
  c.strokeStyle=ink
  c.lineWidth=.036+flare*.019
  c.shadowColor=ink
  c.shadowBlur=scale*(.19+flare*.27)
  c.stroke()
  c.strokeStyle='#fffdf0'
  c.lineWidth=.014+flare*.009
  c.stroke()
  const digit=String(index+1)
  c.font='800 .26px Georgia,serif'
  c.textAlign='center'
  c.textBaseline='middle'
  c.shadowBlur=0
  c.lineWidth=.038
  c.strokeStyle='#24332e'
  c.strokeText(digit,0,.36)
  c.fillStyle=ink
  c.fillText(digit,0,.36)
  if(flare>0){
    for(let i=0;i<18;i++){
      const angle=i*2.39996
      const reach=(.16+burst*.76)*(.65+(i%5)*.12)
      spark(c,Math.cos(angle)*reach,Math.sin(angle)*reach-burst*.38,.038+(i%3)*.007,i%3===0?'#fffdf0':ink,flare)
    }
  }
  c.restore()
}

function spark(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string,opacity:number){
  c.globalAlpha=opacity
  c.fillStyle=color
  c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x,y-r*.30,x,y-r)
  c.quadraticCurveTo(x+r*.27,y,x+r,y);c.quadraticCurveTo(x,y+r*.26,x,y+r)
  c.quadraticCurveTo(x-r*.28,y,x-r,y);c.fill()
}
