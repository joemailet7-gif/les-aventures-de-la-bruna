import * as T from 'three'
import { forestCipher, forestGateSpot, forestGateApproach, height } from './land'
import { gateGlyphs } from './lake-story'

export const rocAt={x:-3.42,y:.45}
export const gateLantern=new T.Vector2(forestCipher.x-.42,forestCipher.y-.19)
const gateAngle=Math.atan2(forestGateApproach.x-forestGateSpot.x,forestGateApproach.y-forestGateSpot.y)
export function blocksForestGate(x:number,z:number){
  const dx=x-forestGateSpot.x,dz=z-forestGateSpot.y
  const cosine=Math.cos(gateAngle),sine=Math.sin(gateAngle)
  return Math.abs(dx*cosine-dz*sine)<1.34&&Math.abs(dx*sine+dz*cosine)<.23
}

export function makeForestGate(){
  const root=new T.Group()
  root.position.set(forestGateSpot.x,height(forestGateSpot.x,forestGateSpot.y),forestGateSpot.y)
  root.rotation.y=gateAngle
  const oak=[ '#805133','#945f39','#a76c40','#98603b' ].map(color=>new T.MeshStandardMaterial({color,roughness:.83}))
  const iron=new T.MeshStandardMaterial({color:'#373537',metalness:.23,roughness:.7})
  const bronze=new T.MeshStandardMaterial({color:'#bd8641',metalness:.4,roughness:.47})
  const stone=new T.MeshStandardMaterial({color:'#747466',roughness:.91})
  function box(parent:T.Group,w:number,h:number,d:number,x:number,y:number,z:number,material:T.Material){
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material)
    mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh)
  }
  for(const side of [-1,1]){
    const x=side*1.48
    box(root,.47,.35,.65,x,.16,0,stone)
    box(root,.31,2.8,.42,x,1.43,0,oak[0])
    box(root,.42,.19,.55,x,2.82,0,oak[2])
    box(root,.39,.12,.52,x,2.60,0,oak[1])
  }
  box(root,3.4,.25,.46,0,2.76,0,oak[1])
  box(root,3.16,.075,.52,0,2.87,0,oak[2])
  const leaves=[-1,1].map(side=>{
    const wing=new T.Group();wing.position.set(side*1.30,.18,.045);root.add(wing)
    for(let i=0;i<5;i++){
      const h=2.02+.20*Math.sin((i+.5)*Math.PI/10)
      box(wing,.248,h,.116,-side*(i+.5)*.259,h/2,0,oak[i%oak.length])
    }
    for(const y of [.53,1.57]){
      box(wing,1.21,.13,.16,-side*.65,y,.045,oak[0])
      box(wing,.40,.10,.040,-side*.23,y,.143,iron)
      for(const x of [.09,.32])box(wing,.048,.048,.032,-side*x,y,.17,bronze)
    }
    return wing
  })
  const clasp=new T.Group()
  clasp.position.set(1.17,1.12,.12);leaves[0].add(clasp)
  const loop=new T.Mesh(new T.TorusGeometry(.113,.032,8,24),iron)
  loop.position.set(0,.119,.084);clasp.add(loop)
  box(clasp,.31,.26,.115,0,-.01,.09,bronze)
  box(clasp,.052,.093,.024,0,-.02,.152,iron)
  const place=gateLantern
  const lampBase=new T.Mesh(new T.DodecahedronGeometry(.28),stone)
  lampBase.position.set(place.x,height(place.x,place.y)-.11,place.y)
  lampBase.scale.set(1,.46,1);lampBase.receiveShadow=true
  let opening=-1
  return {root,lampBase,update(open:boolean,dt:number,reduced:boolean,rattle:number){
    if(opening<0)opening=open?1:0
    if(open)opening=reduced?1:Math.min(1,opening+dt/1.45)
    else opening=0
    const ease=opening*opening*(3-2*opening)
    leaves.forEach((leaf,i)=>leaf.rotation.y=(i===0?-1:1)*1.62*ease+(i===0?rattle*.14:0))
    clasp.rotation.z=rattle
    clasp.visible=opening<.12
  }}
}

export const latchSwing=(remaining:number)=>Math.sin((1-remaining)*32)*remaining*.26
export const gateCloseupSeconds=1.2
export function gateCloseup(remaining:number){
  const fraction=Math.max(0,Math.min(1,(gateCloseupSeconds-remaining)/.38,remaining/.26))
  return fraction*fraction*(3-2*fraction)
}

export function cipherFace(){
  const face=document.createElement('canvas');face.width=512;face.height=120
  const c=face.getContext('2d')!
  c.fillStyle='#945f39';c.fillRect(0,0,face.width,face.height)
  c.lineWidth=9;c.strokeStyle='#e2ae69';c.strokeRect(7,10,498,100)
  c.textAlign='center';c.textBaseline='middle';c.font='59px Georgia,serif';c.fillStyle='#fff0b8'
  gateGlyphs.forEach((glyph,i)=>c.fillText(glyph,60+i*98,62))
  return face
}

type Point={x:number;y:number}
export function drawForestGate(c:CanvasRenderingContext2D,at:Point,s:number,open:number,rattle:number){
  c.save();c.translate(at.x,at.y);c.scale(s,s*.88)
  const wood=c.createLinearGradient(0,-2.65,.3,0)
  wood.addColorStop(0,'#bd8249');wood.addColorStop(1,'#6b412c')
  c.fillStyle='#352618';c.fillRect(-1.66,-.12,3.32,.13)
  c.fillStyle=wood;c.strokeStyle='#543321';c.lineWidth=.058
  for(const x of [-1.58,1.25]){
    c.beginPath();c.roundRect(x,-2.81,.33,2.81,.055);c.fill();c.stroke()
    c.fillStyle='#aa7853';c.fillRect(x-.048,-2.75,.426,.16)
    c.fillStyle=wood
  }
  c.beginPath();c.roundRect(-1.70,-2.84,3.40,.24,.06);c.fill();c.stroke()
  c.save();c.translate(-1.24,0);drawWing(1)
  c.restore();c.save();c.translate(1.24,0);drawWing(-1);c.restore()
  function drawWing(side:number){
    c.scale(side*(1-.79*open),1)
    for(let i=0;i<5;i++){
      c.fillStyle=i%2?'#98633e':'#ad7247'
      c.fillRect(i*.247,-2.43,.236,2.25)
      c.fillStyle='#de9d5c63';c.fillRect(i*.247+.037,-2.35,.017,2.09)
    }
    c.fillStyle='#714731'
    c.fillRect(.02,-1.91,1.18,.13);c.fillRect(.02,-.79,1.18,.13)
  }
  if(open<.12){
    c.save();c.translate(0,-1.49);c.rotate(rattle);c.translate(0,1.49)
    c.strokeStyle='#433a33';c.lineWidth=.067
    c.beginPath();c.arc(0,-1.41,.125,Math.PI,0);c.stroke()
    c.fillStyle='#d99845';c.beginPath();c.roundRect(-.17,-1.42,.34,.29,.045);c.fill()
    c.fillStyle='#513728';c.fillRect(-.034,-1.36,.068,.13)
    c.restore()
  }
  c.restore()
}
