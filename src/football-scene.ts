export const ballInTree={x:-.52,y:1.04}
export const marcAtTree={x:-.17,y:2.91}
export const brunaAtTree={x:-2.07,y:2.75}
export const catchPoint={x:-.40,y:2.17}
export const rescueDuration=8.5
export const rescueCaptions=[
  'L’escala ja és a punt!',
  'Amunt, Gla! Una empenteta…',
  'La pilota cau!',
  'Un bot… i tres tocs amb el peu!',
  'En Marc xuta…',
  'Gol! Ho hem fet entre tots!',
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
  const phase=t<1.06?0:t<1.92?1:t<2.82?2:t<5.25?3:t<6.53?4:5
  const sway=phase===1?Math.sin((t-1.06)*20)*Math.sin(Math.PI*(t-1.06)/.86)*.085:0
  const drop=clamp((t-1.92)/.90)
  const climb=smooth((t-.34)/.91)*(1-smooth((t-2.02)/1.10))
  const touch=t>=3.35&&!reduced?Math.min(3,(t-3.35)/.61):0
  const bounce=Math.sin((touch%1)*Math.PI)*.43
  const ball=phase<2?{x:ballInTree.x+sway,y:ballInTree.y-sway*.5}:{
    x:mix(ballInTree.x,catchPoint.x,drop),
    y:mix(ballInTree.y,catchPoint.y,drop*drop),
  }

  // Després del bot, en Marc condueix la pilota per la gespa i xuta a porteria.
  const run=smooth((t-2.95)/1.94)
  const shot=clamp((t-5.25)/1.28)
  // Voreja la capçada per l’esquerra abans de trepitjar el camp.
  const marc={
    x:mix(marcAtTree.x,2.38,smooth((t-3.96)/1.29))-1.10*Math.sin(Math.PI*run),
    y:mix(marcAtTree.y,-.48,smooth((t-3.16)/1.22)),
  }
  if(t>2.85&&!reduced){
    const grass=marc.y-.13
    const fall=clamp((t-2.85)/.32)
    const rebound=clamp((t-3.17)/.18)
    ball.x=marc.x+mix(-.23,.23,run)+.38*shot
    ball.y=mix(catchPoint.y,grass,fall*fall)-.13*4*rebound*(1-rebound)-bounce
    if(shot>0)ball.y=mix(-.61,-3.34,shot)-.52*4*shot*(1-shot)
  }
  return {phase,sway,climb,lift:reduced?1:smooth(t/.46),ball,touch,marc,shot,goal:shot===1,complete:seconds>=(reduced?.65:rescueDuration)}
}

export function footballCamera(seconds:number,sequence:'intro'|'rescue',reduced=false){
  const close=smooth(seconds/.75)
  if(sequence==='rescue'){
    const pan=smooth((seconds-3.88)/1.41)
    return {x:mix(-1.07,2.62,pan),y:mix(1.7,-1.92,smooth((seconds-3.1)/2.3)),zoom:mix(1,1.24,close),blend:reduced?1:close}
  }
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

export const ladderFoot={x:-1.55,y:2.73}
export const ladderTop={x:-.78,y:1.26}

export function paintLadder(c:CanvasRenderingContext2D,foot:Point,top:Point,rungs:number,scale:number){
  const length=Math.hypot(top.x-foot.x,top.y-foot.y)/scale
  if(length<.1)return
  c.save()
  c.translate(foot.x,foot.y)
  c.rotate(Math.atan2(top.y-foot.y,top.x-foot.x)+Math.PI/2)
  c.scale(scale,scale)
  // Les vores de cada peça comparteixen el mateix perfil de fusta que els bancs.
  const width=Math.min(.57,length*.48)
  function wood(x:number,y:number,w:number,h:number,rail:boolean){
    const g=c.createLinearGradient(x,y,x+(rail?w:0),y+(rail?0:h))
    g.addColorStop(0,'#ffe7a0');g.addColorStop(.31,'#eca951');g.addColorStop(.74,'#c5722c');g.addColorStop(1,'#84441e')
    c.fillStyle=g;c.strokeStyle='#5e3017';c.lineWidth=.019
    c.beginPath();c.roundRect(x,y,w,h,.028);c.fill();c.stroke()
    c.strokeStyle='#6d351d55';c.lineWidth=.008
    c.beginPath();c.moveTo(x+w*.25,y+h*.26);c.lineTo(x+w*(rail?.38:.86),y+h*(rail?.86:.36));c.stroke()
  }
  for(const s of [-1,1])wood(s*width*.43-.05,-length,.1,length+.045,true)
  for(let i=0;i<rungs;i++){
    const y=-length*(i+.64)/(rungs+.25)
    wood(-width*.55,y-.05,width*1.1,.10,false)
    for(const s of [-1,1]){
      c.fillStyle='#653a21';c.beginPath();c.arc(s*width*.43,y,.021,0,Math.PI*2);c.fill()
      c.fillStyle='#f8da88';c.beginPath();c.arc(s*width*.43-.005,y-.006,.009,0,Math.PI*2);c.fill()
    }
  }
  for(const s of [-1,1])for(let i=0;i<3;i++){
    c.fillStyle=i===1?'#52bda2':'#166452'
    c.fillRect(s*width*.43-.061,-.118+i*.026,.122,.026)
  }
  c.restore()
}

export const equipmentSites=[[-4.34,3.46],[-2,-1.13],[-2.15,1.66]] as const

export function paintEquipment(c:CanvasRenderingContext2D,scale:number,point:(x:number,y:number)=>Point,step:number,time:number,site:number){
  const [x,y]=equipmentSites[site]
  if(site===2&&step<2)return
  const base=point(x,y)
  c.save()
  c.translate(base.x,base.y)
  c.scale(scale,scale)
  c.fillStyle='#42251252'
  c.beginPath()
  c.ellipse(0,.04,.62,.085,0,0,Math.PI*2)
  c.fill()
  if(site===2){
    // L’escala es queda al peu del roure encara que es torni a la Clariana.
    const count=Math.min(6,step)
    const foot={x:0,y:.06}
    paintLadder(c,foot,{x:.38*count/6,y:-count*.26},count,1)
  }else if(step<2*site+2){
    paintLadder(c,{x:-.56,y:-.04},{x:.55,y:-.18},2+step%2,1)
    if(site===1){
      for(let j=0;j<4;j++){
        c.strokeStyle=['#713c1e','#fac36b'][j%2]
        c.lineWidth=.043
        c.beginPath();c.ellipse(-.40,-.32-j*.035,.19,.075,0,0,Math.PI*2);c.stroke()
      }
    }
  }
  c.restore()
  if(site!==0)return
  c.save()
  for(const [gx,gy] of [[-3.45,3.8],[-1.42,.51],[1.35,-1.34],[3.58,-2.16],[-2.58,-3.22]]){
    const foot=point(gx,gy)
    for(let i=0;i<9;i++){
      const left=foot.x+(i-4)*scale*.036
      const sway=scale*(.065*Math.sin(time*1.6+i*.24)+.028*(i-4))
      c.strokeStyle=i%2?'#659530':'#c6da57'
      c.lineWidth=scale*.021
      c.beginPath()
      c.moveTo(left,foot.y)
      c.quadraticCurveTo(left,foot.y-scale*.086,left+sway,foot.y-scale*(.1+.04*(i%3)))
      c.stroke()
    }
  }
  for(const [i,[x,y]] of [[-3.1,4.2],[-2.2,-2.36],[1.5,-4.6]].entries()){
    const p=point(x+.32*Math.sin(time+i),y+.15*Math.sin(2*time+i))
    c.save()
    c.translate(p.x,p.y)
    c.rotate(.45*Math.cos(time+i))
    c.fillStyle=i===1?'#6ccef4':'#ffb631'
    c.strokeStyle='#693f25'
    c.lineWidth=scale*.012
    for(const side of [-1,1]){
      const wing=.07+.034*Math.sin(time*15+i)
      c.beginPath()
      c.ellipse(side*wing,0,wing,.12,side*.4,0,Math.PI*2)
      c.fill()
      c.stroke()
    }
    c.restore()
  }
  c.restore()
}
