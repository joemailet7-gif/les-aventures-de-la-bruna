import { Vector2 } from 'three'
import { gardenSpot } from './land'

export const forestSigns={
  start:{at:new Vector2(6.95,5.35),title:'Inici del camí',symbol:'leaf'},
  garden:{at:gardenSpot,title:'Final del camí',symbol:'arrow'},
} as const

export const signWidth=1.70
export const signHeight=.54
export const signCenter=1.02
export const signAngle=.52

export function paintSign(title:string,symbol:string) {
  const canvas=document.createElement('canvas')
  canvas.width=384
  canvas.height=104
  const c=canvas.getContext('2d')!
  const wood=c.createLinearGradient(0,0,0,104)
  wood.addColorStop(0,'#b78148')
  wood.addColorStop(.42,'#81522c')
  wood.addColorStop(1,'#694023')
  c.fillStyle=wood
  c.fillRect(0,0,384,104)
  for(let i=0;i<24;i++){
    const y=(i*17)%102
    c.strokeStyle=i%2?'#492c1c31':'#efbd752d'
    c.lineWidth=1+i%3
    c.beginPath();c.moveTo(0,y)
    c.bezierCurveTo(100,y+Math.sin(i)*10,255,y-8,384,y+3)
    c.stroke()
  }
  c.strokeStyle='#d7a46d'
  c.lineWidth=3
  c.strokeRect(8,8,368,88)
  for(const x of [20,364]){
    c.fillStyle='#512d1d';c.beginPath();c.arc(x,52,5,0,Math.PI*2);c.fill()
    c.fillStyle='#caa475';c.beginPath();c.arc(x-1,50,2,0,Math.PI*2);c.fill()
  }
  c.fillStyle='#fff2ca'
  c.strokeStyle='#fff2ca';c.lineWidth=4;c.lineCap='round';c.lineJoin='round'
  c.beginPath()
  if(symbol==='arrow'){c.moveTo(40,52);c.lineTo(75,52);c.moveTo(61,38);c.lineTo(75,52);c.lineTo(61,66)}
  if(symbol==='bridge'){c.moveTo(39,63);c.quadraticCurveTo(56,30,76,63);c.moveTo(41,50);c.lineTo(74,50)}
  if(symbol==='leaf'){c.moveTo(41,65);c.quadraticCurveTo(36,39,73,32);c.quadraticCurveTo(76,65,41,65);c.lineTo(63,45)}
  c.stroke()
  c.font='bold 47px sans-serif'
  c.textAlign='center';c.textBaseline='middle'
  c.shadowColor='#281509';c.shadowOffsetY=2;c.shadowBlur=3
  c.fillText(title,219,53,260)
  return canvas
}

export const trailFace=(title:string,symbol:string)=>symbol==='flag'?paintFlag('active'):paintSign(title,symbol)

export function paintFlag(state:'active'|'waiting'|'done') {
  const canvas=document.createElement('canvas')
  canvas.width=192
  canvas.height=104
  const c=canvas.getContext('2d')!
  const cloth=c.createLinearGradient(0,0,135,104)
  const colors={active:['#bd7845','#9a4a37'],waiting:['#9c906a','#706549'],done:['#61906e','#395e4d']}
  cloth.addColorStop(0,colors[state][0])
  cloth.addColorStop(1,colors[state][1])
  c.beginPath()
  c.moveTo(35,5);c.quadraticCurveTo(100,13,183,7)
  c.lineTo(150,53);c.lineTo(181,97)
  c.quadraticCurveTo(95,86,35,98);c.closePath()
  c.fillStyle=cloth;c.fill()
  c.strokeStyle='#f2d59c';c.lineWidth=4;c.stroke()
  c.strokeStyle='#f9e4b5';c.lineWidth=5;c.lineCap='round';c.lineJoin='round'
  c.beginPath()
  if(state==='done'){c.moveTo(82,54);c.lineTo(96,67);c.lineTo(125,37)}
  else if(state==='active'){
    c.moveTo(104,29);c.lineTo(104,74);c.moveTo(83,51);c.lineTo(125,51)
    c.moveTo(90,37);c.lineTo(118,65);c.moveTo(118,37);c.lineTo(90,65)
  }else{c.arc(104,51,11,0,Math.PI*2)}
  c.stroke()
  return canvas
}
