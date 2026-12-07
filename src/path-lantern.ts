type Point={x:number;y:number}

export const lanternTip=1.616

export function lanternSpark(time:number,index:number,active:boolean,reduced=false){
  if(reduced)return 0
  const phase=(time+.24+index*1.55)%(active?4.65:7.1)
  return phase<.78?Math.sin(Math.PI*phase/.78)**2:0
}

export function paintLanternSpark(c:CanvasRenderingContext2D,x:number,y:number,size:number,intensity:number){
  if(intensity<.02)return
  c.save();c.translate(x,y);c.scale(size,size)
  c.globalAlpha=intensity
  c.fillStyle='#ffe3a1'
  c.beginPath();c.moveTo(0,-1)
  c.quadraticCurveTo(.19,-.18,.73,0);c.quadraticCurveTo(.19,.18,0,1)
  c.quadraticCurveTo(-.19,.18,-.73,0);c.quadraticCurveTo(-.19,-.18,0,-1);c.fill()
  c.fillStyle='#fff8dc'
  c.beginPath();c.moveTo(0,-.61);c.lineTo(.25,0);c.lineTo(0,.59);c.lineTo(-.25,0);c.closePath();c.fill()
  c.restore()
}

export function lanternFlamePose(time:number,index:number){
  const phase=time+index*.79
  return {lean:Math.sin(phase*7)*.029+Math.sin(phase*11.3)*.014,
    height:.245+Math.sin(phase*8.2)*.027+Math.sin(phase*14.3)*.011}
}

export function paintPathLantern(c:CanvasRenderingContext2D,at:Point,scale:number,number:number,lit:boolean,active:boolean,time=0){
  c.save()
  c.translate(at.x,at.y)
  c.scale(scale,scale)

  c.fillStyle='#352b2884'
  c.beginPath();c.ellipse(.056,.008,.26,.063,0,0,Math.PI*2);c.fill()
  const metal=c.createLinearGradient(-.28,0,.28,0)
  metal.addColorStop(0,'#5e362f');metal.addColorStop(.29,'#a46b42')
  metal.addColorStop(.42,'#f3c682');metal.addColorStop(.64,'#b97d4c');metal.addColorStop(1,'#643c31')
  c.fillStyle=metal
  c.beginPath();c.roundRect(-.20,-.081,.40,.094,.03);c.fill()
  c.beginPath();c.roundRect(-.118,-.19,.236,.135,.04);c.fill()
  c.beginPath();c.roundRect(-.056,-.75,.112,.61,.024);c.fill()
  c.strokeStyle='#f9d99e90';c.lineWidth=.018
  c.beginPath();c.moveTo(-.015,-.18);c.lineTo(-.015,-.65);c.stroke()
  c.strokeStyle='#7e4f31';c.lineWidth=.024
  c.beginPath()
  c.moveTo(-.022,-.45);c.bezierCurveTo(-.32,-.50,-.34,-.75,-.22,-.73)
  c.bezierCurveTo(-.16,-.72,-.16,-.67,-.22,-.67)
  c.moveTo(.022,-.45);c.bezierCurveTo(.32,-.50,.34,-.75,.22,-.73)
  c.bezierCurveTo(.16,-.72,.16,-.67,.22,-.67);c.stroke()

  const roof=c.createLinearGradient(-.23,-1.39,.23,-1.16)
  roof.addColorStop(0,'#f2b96c');roof.addColorStop(.48,'#976042');roof.addColorStop(1,'#633b33')
  c.fillStyle=roof;c.strokeStyle=active?'#ffe6a9':'#bc8f5c';c.lineWidth=.025
  c.beginPath()
  c.moveTo(-.386,-1.19);c.quadraticCurveTo(-.12,-1.22,0,-1.53)
  c.quadraticCurveTo(.12,-1.22,.386,-1.19);c.lineTo(.31,-1.12)
  c.lineTo(-.31,-1.12);c.closePath();c.fill();c.stroke()
  c.fillStyle=metal
  c.beginPath();c.roundRect(-.048,-lanternTip,.096,.152,.032);c.fill()
  c.beginPath();c.arc(0,-1.615,.056,0,Math.PI*2);c.fill()

  c.fillStyle=metal;c.strokeStyle='#603b2e';c.lineWidth=.021
  c.beginPath()
  c.moveTo(-.306,-1.14);c.lineTo(.306,-1.14);c.lineTo(.233,-.72)
  c.lineTo(.078,-.63);c.lineTo(-.078,-.63);c.lineTo(-.233,-.72);c.closePath()
  c.fill();c.stroke()
  const glass=c.createLinearGradient(0,-1.11,0,-.69)
  glass.addColorStop(0,lit?'#9f4826':active?'#54756e':'#40596b')
  glass.addColorStop(1,lit?'#f6a33b':active?'#182f34':'#182b3c')
  c.fillStyle=glass
  c.beginPath()
  c.moveTo(-.248,-1.103);c.lineTo(.248,-1.103);c.lineTo(.181,-.748)
  c.lineTo(0,-.686);c.lineTo(-.181,-.748);c.closePath();c.fill()
  c.strokeStyle=lit?'#b77035':'#d0ae79';c.lineWidth=.016;c.stroke()
  if(lit){
    c.save();c.clip()
    const {lean,height}=lanternFlamePose(time,number)
    const aura=c.createRadialGradient(0,-.835,.016,0,-.855,.197)
    aura.addColorStop(0,'#ffec9ddd');aura.addColorStop(.42,'#ffc54d9e');aura.addColorStop(1,'#ffb33c00')
    c.fillStyle=aura;c.fillRect(-.27,-1.115,.54,.44)
    c.fillStyle='#743318'
    c.beginPath();c.roundRect(-.063,-.769,.126,.035,.011);c.fill()
    const flame=c.createLinearGradient(0,-.774,0,-.774-height)
    flame.addColorStop(0,'#fff5bb');flame.addColorStop(.50,'#ffd057');flame.addColorStop(1,'#ff9d25')
    c.fillStyle=flame
    c.beginPath();c.moveTo(0,-.773)
    c.bezierCurveTo(-.121,-.797,-.075,-.903,lean,-.774-height)
    c.bezierCurveTo(lean+.014,-.926,.130,-.844,.061,-.798)
    c.quadraticCurveTo(.041,-.775,0,-.773);c.fill()
    c.fillStyle='#fffbd2'
    c.beginPath();c.moveTo(0,-.784)
    c.bezierCurveTo(-.058,-.797,-.039,-.857,lean*.47,-.871)
    c.bezierCurveTo(.023,-.847,.066,-.810,.034,-.790);c.fill()
    c.restore()
  }
  c.strokeStyle=lit?'#fff0a7a8':'#eff9ed54';c.lineWidth=.021
  c.beginPath();c.moveTo(-.178,-1.06);c.lineTo(-.126,-.773)
  c.moveTo(.18,-1.06);c.lineTo(.135,-.81);c.stroke()

  if(lit){
    c.fillStyle='#9a6034';c.strokeStyle='#eec77c';c.lineWidth=.018
    c.beginPath();c.roundRect(-.124,-.668,.248,.209,.056);c.fill();c.stroke()
  }
  c.fillStyle='#ffefc2'
  c.textAlign='center';c.textBaseline='middle'
  c.font=lit?'900 .156px Nunito, sans-serif':'900 .30px Nunito, sans-serif'
  if(number)c.fillText(String(number),0,lit?-.557:-.9)

  if(active){
    c.fillStyle='#fff0ae';c.strokeStyle='#93622f';c.lineWidth=.027
    c.beginPath();c.roundRect(-.38,-.622,.76,.275,.105);c.fill();c.stroke()
    c.fillStyle='#27564c';c.font='900 .164px Nunito, sans-serif'
    c.fillText('REPTE',0,-.474)
  }
  c.restore()
}
