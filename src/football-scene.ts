type Point={x:number;y:number}
export const ballInTree={x:-.52,y:1.04}
export const marcAtTree={x:-.17,y:3.26}
export const brunaAtTree={x:-2.42,y:3.57}
export const catchPoint={x:-.50,y:3.11}
const foot={x:-1.55,y:3.34}
export const equipmentSites=[[-4.08,3.55],[-2.08,-1.13],[-4.38,1.08]] as const
const angles=[-2.77,-3.3,-1.22]
const clamp=(v:number)=>Math.max(0,Math.min(1,v))
function smooth(v:number){const t=clamp(v);return t*t*(3-2*t)}
const mix=(a:number,b:number,t:number)=>a+(b-a)*t
export const between=(a:Point,b:Point,t:number)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)})
const segment=1.09
export const rescueDuration=6.7
export const rescueCaptions=['Ja tenim els tres trams!','Aixequem l’escala!','Amunt, Gla!','Una empenteta…','La pilota cau!','Ja la tens, Marc!']

// El peu de l’escala no llisca quan s’alça. Els trams comparteixen els punts d’unió.
export function joint(i:number,lift:number){
  const angle=mix(-3.04,-1.21,lift),length=segment*i*mix(1,.70,lift)
  return {x:foot.x+Math.cos(angle)*length,y:foot.y+Math.sin(angle)*length}
}

export function footballRescueFrame(seconds:number,reduced=false){
  const t=reduced?rescueDuration:Math.min(rescueDuration,seconds)
  const lift=smooth((t-.35)/1.52)
  const climb=smooth((t-1.95)/1.62)*(1-smooth((t-4.1)/1.72))
  const phase=t<.35?0:t<1.95?1:t<3.54?2:t<4.08?3:t<5.44?4:5
  const sway=phase===3?Math.sin((t-3.54)*23)*Math.sin(Math.PI*(t-3.54)/.54)*.085:0
  const drop=clamp((t-4.08)/.88),bounce=clamp((t-4.96)/.48)
  const ball={
    x:mix(ballInTree.x,catchPoint.x-.11,drop)+sway+.11*bounce,
    y:mix(ballInTree.y,catchPoint.y,drop*drop)-sway*.5-.27*4*bounce*(1-bounce),
  }
  return {phase,sway,climb,lift,ball,caught:t>=5.44,complete:seconds>=(reduced?.65:rescueDuration)}
}

export function footballCamera(seconds:number,sequence:'intro'|'rescue',reduced=false){
  const close=smooth(seconds/.75)
  if(sequence==='rescue')return {x:mix(-2.7,-1.39,close),y:2.06,zoom:mix(1,1.23,close),blend:reduced?1:close}
  const back=smooth((seconds-1.30)/1.20)
  return {x:mix(ballInTree.x,-.68,back),y:mix(1.15,1.92,back),zoom:reduced?1.28:mix(1,1.55-back*.20,close),blend:reduced?1:close}
}

export function atSection(i:number,waiting=false){
  const [x,y]=equipmentSites[i]
  return waiting?{x:x+(i===1?-.82:.8),y:y-.18}:{x,y:y+.38}
}

export function deliveryFrame(i:number,seconds:number,origin:Point,reduced=false){
  const [x,y]=equipmentSites[i]
  const destination=between(joint(i,0),joint(i+1,0),.5)
  const pickup=atSection(i),end={x:destination.x,y:destination.y+.39}
  const duration=[1.29,2.38,1.16][i]
  const approach=Math.max(.24,Math.hypot(origin.x-x,origin.y-pickup.y)/2.9)
  const t=reduced?20:seconds-approach
  const walk=clamp((t-.38)/duration)
  const lower=smooth((t-.38-duration)/.42)
  const hold=smooth(t/.38)*(1-lower)
  const bend=i===1?-.82*Math.sin(Math.PI*walk):0
  let marc=t<0?between(origin,pickup,1+t/approach):between(pickup,end,walk)
  marc.x+=bend
  const place=between({x,y},destination,walk)
  place.x+=bend
  place.y-=hold*(.34+.035*Math.sin(walk*duration*13))
  const tied=smooth((t-duration-.8)/.6)
  const release=smooth((t-duration-1.4)/1.6)
  if(i<2){
    // Aparta els peus del tram acabat de deixar perquè es vegi el nus.
    marc.y-=.91*smooth((t-duration-.82)/.7)
  }
  if(i===2){
    marc=between(marc,marcAtTree,release)
    marc.y+=Math.sin(Math.PI*release)*.77
  }
  return {i,marc,place,walk,hold,tied,walking:i<2&&t>duration+.82&&t<duration+1.52||t<0||walk>0&&walk<1||i===2&&release>0&&release<1,
    phase:lower===1?1:0,complete:reduced?seconds>.48:t>=duration+(i===2?3.05:1.66)}
}

type Delivery=ReturnType<typeof deliveryFrame>

function paintSection(c:CanvasRenderingContext2D,img:HTMLImageElement,scale:number,center:Point,angle:number,length:number,width:number,shadow:number){
  if(!img.complete||!img.naturalWidth)return
  c.save()
  c.translate(center.x,center.y)
  c.rotate(angle+Math.PI/2)
  c.scale(scale,scale)
  c.shadowColor='rgba(53,30,12,'+shadow+')'
  c.shadowBlur=scale*.048;c.shadowOffsetX=scale*.025;c.shadowOffsetY=scale*.05
  c.drawImage(img,-width/2,-length/2,width,length)
  c.restore()
}

export function drawSections(c:CanvasRenderingContext2D,img:HTMLImageElement,scale:number,point:(x:number,y:number)=>Point,step:number,delivery?:Delivery,lift=step===6&&!delivery?1:0){
  const count=delivery?delivery.i:Math.floor(step/2)
  const angle=mix(-3.04,-1.21,lift)
  const placed=count+(delivery?.phase??0)
  for(let i=0;i<placed;i++){
    const p=between(joint(i,lift),joint(i+1,lift),.5)
    paintSection(c,img,scale,point(p.x,p.y),angle,segment*mix(1,.70,lift)+.026,mix(.54,.59,lift),.45)
  }
  for(let i=1;i<placed;i++){
    const p=joint(i,lift),s=point(p.x,p.y),tie=delivery?.i===i?delivery.tied:1
    c.save();c.translate(s.x,s.y);c.scale(scale,scale);c.rotate(angle+Math.PI/2)
    for(const side of [-1,1]){
      const x=side*mix(.22,.238,lift)
      for(let j=0;j<6*tie;j++){
        c.fillStyle=j%2?'#965523':'#eec482'
        c.fillRect(x-.07,-.066+.022*j,.14,.026)
      }
    }
    c.restore()
  }
  for(let i=count;i<3;i++){
    const [x,y]=equipmentSites[i]
    if(delivery?.i!==i)paintSection(c,img,scale,point(x,y),angles[i],segment,.55,.57)
  }
}

export function drawCarried(c:CanvasRenderingContext2D,img:HTMLImageElement,scale:number,point:(x:number,y:number)=>Point,d:Delivery){
  if(d.phase===1)return
  const p=point(d.place.x,d.place.y)
  paintSection(c,img,scale,p,mix(angles[d.i],-3.04,clamp(d.hold+d.walk)),segment,.55,.25)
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

export function paintFootballGrass(c:CanvasRenderingContext2D,scale:number,point:(x:number,y:number)=>Point,time:number){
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
