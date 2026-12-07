import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { batchModel } from './actors'
import { creekZ, groundAt, highDeck, highTrees, islandRadius, oakPaths, oakTrees, rampHeight } from './grove-terrain'
import type { GroveId } from './grove-def'

const paint=(color:string,roughness=.77)=>new T.MeshStandardMaterial({color,roughness})
const rockColors=['#81978a','#a7aa91','#676e68'].map(c=>paint(c))
const plankColors=['#bd8952','#d9a56a','#9c673f','#c39562'].map(c=>paint(c))
const beam=paint('#744532'),rope=paint('#dcb07a'),bark=paint('#805339'),hart=paint('#ba8050')
const leafStyles=['#759b4b','#95ad56','#5b8546','#aeb960','#4c7d57','#649a72'].map(c=>paint(c,.87))
let seed=34
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const wood=new RoundedBoxGeometry(1,1,1,2,.075)
const stone=new T.IcosahedronGeometry(1,1)
const foliage=new T.IcosahedronGeometry(1,1)
const leaves=foliage.getAttribute('position')
for(let i=0;i<leaves.count;i++){
 const x=leaves.getX(i),y=leaves.getY(i),z=leaves.getZ(i)
 const r=1+.14*Math.sin(12*x+8*y+4*z)*Math.cos(9*z-3*y)
 leaves.setXYZ(i,x*r,y*r,z*r)
}
foliage.computeVertexNormals()
wood.userData.groveShared=true;stone.userData.groveShared=true;foliage.userData.groveShared=true
for(const mat of [...rockColors,...plankColors,...leafStyles,beam,rope,bark,hart])mat.userData.groveShared=true

function mesh(root:T.Group,geo:T.BufferGeometry,mat:T.Material,x:number,y:number,z:number,sx=1,sy=1,sz=1){
  const m=new T.Mesh(geo,mat)
  m.position.set(x,y,z);m.scale.set(sx,sy,sz)
  m.castShadow=true;m.receiveShadow=true;root.add(m);return m
}
function bar(root:T.Group,from:T.Vector3,to:T.Vector3,bottom:number,top:number,mat:T.Material){
  const direction=to.clone().sub(from),middle=from.clone().lerp(to,.5)
  const m=mesh(root,new T.CylinderGeometry(top,bottom,direction.length(),7),mat,middle.x,middle.y,middle.z)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize())
  return m
}
function woodAt(root:T.Group,mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
  return mesh(root,wood,mat,x,y,z,w,h,d)
}
function tree(root:T.Group,x:number,z:number,h:number,width:number,high:boolean){
  const y=groundAt(x,z),t=width*.23
  const base=new T.Vector3(x,y,z),mid=new T.Vector3(x+.16,y+h*.57,z+.14),crown=new T.Vector3(x-.10,y+h,z)
  bar(root,base,mid,t*1.22,t*.66,bark)
  bar(root,mid,crown,t*.71,t*.29,bark)
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3+rnd()*.4
    const dir=new T.Vector3(Math.cos(a),0,Math.sin(a))
    bar(root,base.clone().add(new T.Vector3(0,.18,0)),base.clone().addScaledVector(dir,width*.55),t*.55,.048,bark)
    const start=mid.clone().add(new T.Vector3(0,(rnd()-.32)*h*.24,0))
    const end=crown.clone().addScaledVector(dir,width*(.51+rnd()*.21)).add(new T.Vector3(0,-h*.12,0))
    bar(root,start,end,t*.52,.06,i%3?bark:hart)
    if(high&&i%2===0){
      const fern=end.clone().lerp(start,.50)
      mesh(root,stone,leafStyles[i%6],fern.x,fern.y+.15,fern.z,.45,.20,.40)
    }
    const col=(i+(high?3:0))%6
    for(let j=0;j<4;j++){
      const r=width*(.34+rnd()*.22),shift=(rnd()-.5)*width*.7
      const crownPiece=mesh(root,foliage,leafStyles[(col+j%3)%6],end.x+shift,end.y+width*(.06+rnd()*.42),end.z+(rnd()-.5)*width*.72,r,r*(.61+rnd()*.34),r*.9)
      crownPiece.rotation.y=rnd()*6.26
    }
  }
  mesh(root,stone,leafStyles[1],crown.x,crown.y+width*.37,crown.z,width*.58,width*.39,width*.56)
}
function circlePoint(radius:number,a:number){
  const rim=.99+.032*Math.sin(a*4)+.018*Math.cos(a*7)
  return [9.5*radius*rim*Math.cos(a),9.7*radius*rim*Math.sin(a)] as const
}
function creekBed(x:number,z:number,forest:boolean){
  const bank=Math.abs(z-creekZ)-.91
  return groundAt(x,z)-(forest?0:Math.max(0,Math.min(.78,.56-bank*.76)))
}
function radialGeometry(rings:number,segments:number,point:(i:number,a:number)=>{position:readonly number[];color:T.Color},reverse=false){
  const positions:number[]=[],colors:number[]=[],indices:number[]=[]
  for(let i=0;i<=rings;i++)for(let j=0;j<=segments;j++){
    const {position,color}=point(i,j/segments*Math.PI*2)
    positions.push(...position);colors.push(color.r,color.g,color.b)
    if(i<rings&&j<segments){
      const a=i*(segments+1)+j,b=a+segments+1
      if(reverse)indices.push(a,b,b+1,a,b+1,a+1)
      else indices.push(a,b+1,b,a,a+1,b+1)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setIndex(indices)
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals()
  return geometry
}
function ground(scene:T.Scene,id:GroveId){
  const forest=id==='branques'
  const meadow=new T.Color(forest?'#436b54':'#718d48'),light=new T.Color(forest?'#7f9970':'#a7ad56'),path=new T.Color('#ddb47e'),dark=new T.Color('#364535')
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.96})
  const top=radialGeometry(39,110,(i,a)=>{
    const [x,z]=circlePoint(i/39,a)
    const y=creekBed(x,z,forest)
    const bank=Math.abs(z-creekZ)-.91
    let road=20
    for(const points of (forest?[[[-2,9],[-2,4.8]]] as const:oakPaths)){
      for(let s=1;s<points.length;s++){
        const [ax,az]=points[s-1],[bx,bz]=points[s],dx=bx-ax,dz=bz-az
        const f=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
        road=Math.min(road,Math.hypot(x-ax-dx*f,z-az-dz*f))
      }
    }
    const color=meadow.clone().lerp(light,.33+.24*Math.sin(x*.95+z*.48)+.13*Math.cos(z*2.3)+rnd()*.19)
    color.lerp(path,Math.max(0,Math.min(1,(1.38-road)*2.25))*(forest||bank>.36?1:Math.max(0,bank/.36)))
    color.lerp(dark,Math.max(0,(i-36)*.085))
    return {position:[x,y,z],color}
  })
  const soil=['#526045','#65503a','#77553e','#725041','#4c3d34','#47372e','#3a302b'].map(c=>new T.Color(c))
  const wall=radialGeometry(soil.length-1,110,(i,a)=>{
    const [x,z]=circlePoint([1,1.006,.983,.977,.947,.926,.895][i],a)
    const uneven=(Math.sin(a*9)+Math.sin(a*17)*.4)*i*.021
    const y=creekBed(x,z,forest)-i*.238+uneven
    const color=soil[i].clone().multiplyScalar(.83+rnd()*.18)
    return {position:[x,y,z],color}
  })
  for(const geometry of [top,wall]){
    const surface=new T.Mesh(geometry,material);surface.receiveShadow=true;scene.add(surface)
  }
}
function streamGeometry(){
  const geo=new T.PlaneGeometry(2,2,48,10);geo.rotateX(-Math.PI/2)
  const positions=geo.getAttribute('position')
  for(let i=0;i<positions.count;i++){
    const f=positions.getX(i),z=creekZ+positions.getZ(i)*1.085
    const edge=(sign:number)=>{
      let lower=0,upper=10
      for(let j=0;j<12;j++){
        const mid=(lower+upper)*.5
        if(islandRadius(sign*mid,z)<-.012)lower=mid
        else upper=mid
      }
      return sign*lower
    }
    positions.setXYZ(i,T.MathUtils.lerp(edge(-1),edge(1),.5+f*.5),0,z-creekZ)
  }
  geo.computeVertexNormals();return geo
}
function shrubs(root:T.Group,id:GroveId){
  const flower=['#faf3c5','#e6a98b','#d6b8de','#ecce69'].map(c=>paint(c))
  for(let i=0;i<310;i++){
    const x=(rnd()-.5)*18.5,z=(rnd()-.5)*19
    if(islandRadius(x,z)>-.04||(id==='roures'&&Math.abs(z-creekZ)<1.3))continue
    const nearRoad=id==='branques'?z>4.6&&Math.abs(x+2)<1.85:oakPaths.some(line=>line.some(([a,b],j)=>{
      if(j===0)return false
      const [px,pz]=line[j-1]
      const t=Math.max(0,Math.min(1,((x-px)*(a-px)+(z-pz)*(b-pz))/((a-px)**2+(b-pz)**2)))
      return Math.hypot(x-px-t*(a-px),z-pz-t*(b-pz))<1.10
    }))
    if(nearRoad)continue
    const y=groundAt(x,z),r=.08+rnd()*.20
    if(i%9===0){
      mesh(root,stone,rockColors[i%3],x,y+.08,z,r*2.8,r*1.45,r*2.3).rotation.y=rnd()*6
      continue
    }
    for(let j=-1;j<=1;j++){
      const tuft=mesh(root,stone,leafStyles[(i+j+1)%6],x+j*r*.37,y+r*.54,z,r*.26,r*(1+rnd()*.45),r*.22)
      tuft.rotation.z=-j*.6
    }
    if(i%3===0)for(let j=0;j<3;j++){
      const t=j*2.1+i
      mesh(root,stone,flower[(i+j)%4],x+Math.cos(t)*r*.73,y+r*(1.03+.35*rnd()),z+Math.sin(t)*r*.75,r*.35,r*.17,r*.32)
    }
  }
}
function deck(g:T.Group,x:number,z:number,w:number,d:number,y=highDeck){
  const count=Math.ceil(d/.31)
  for(let i=0;i<count;i++){
    const zz=z-d/2+(i+.5)*d/count
    woodAt(g,plankColors[i%4],x,y-.09,zz,w,.18,d/count-.025)
    for(const s of [-1,1])woodAt(g,beam,x+s*(w*.43),y+.003,zz,.043,.014,.043)
  }
  for(const s of [-1,1])woodAt(g,beam,x+s*w*.39,y-.23,z,.14,.25,d+.12)
}
function rail(g:T.Group,y:number,ax:number,az:number,bx:number,bz:number){
  const len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(len/1.05))
  for(let i=0;i<=n;i++){
    const x=T.MathUtils.lerp(ax,bx,i/n),z=T.MathUtils.lerp(az,bz,i/n)
    woodAt(g,beam,x,y+.3,z,.13,.74,.13)
    woodAt(g,plankColors[1],x,y+.695,z,.17,.11,.17)
    if(i<n){
      const x2=T.MathUtils.lerp(ax,bx,(i+1)/n),z2=T.MathUtils.lerp(az,bz,(i+1)/n)
      const points=[new T.Vector3(x,y+.57,z),new T.Vector3((x+x2)/2,y+.44,(z+z2)/2),new T.Vector3(x2,y+.57,z2)]
      mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points),5,.031,5),rope,0,0,0)
    }
  }
}
function post(g:T.Group,x:number,z:number,y:number){
  const base=groundAt(x,z)
  bar(g,new T.Vector3(x+.10,base,z-.12),new T.Vector3(x,y-.1,z),.15,.105,beam)
  bar(g,new T.Vector3(x+.12,y-.85,z-.55),new T.Vector3(x,y-.15,z),.06,.055,hart)
}
function numberTexture(label:string,color='#fff3c3'){
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=96
  const ctx=canvas.getContext('2d')!
  ctx.font='900 52px Nunito, sans-serif';ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText(label,128,50,234)
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
  return tex
}
function label(root:T.Group,text:string,x:number,y:number,z:number,w=1.25,rotation=0){
  const panel=mesh(root,new T.PlaneGeometry(w,w*.40),new T.MeshBasicMaterial({map:numberTexture(text),transparent:true,alphaTest:.03,depthWrite:false}),x,y,z)
  panel.rotation.y=rotation;panel.castShadow=false;return panel
}
function sign(root:T.Group,x:number,z:number,text:string,tilt=0){
  const y=groundAt(x,z)
  woodAt(root,beam,x,y+.58,z,.13,1.17,.13)
  const board=new T.Group();board.position.set(x,y+1.04,z);board.rotation.y=tilt
  woodAt(board,plankColors[2],0,0,0,1.72,.42,.15);label(board,text,0,0,.082,1.54)
  root.add(board)
}
function acorn(g:T.Group,x:number,y:number,z:number,tilt=0){
  const piece=new T.Group();piece.position.set(x,y,z);piece.rotation.z=tilt
  mesh(piece,stone,plankColors[1],0,0,0,.093,.118,.09)
  mesh(piece,stone,beam,0,.078,0,.102,.049,.10)
  woodAt(piece,beam,.02,.138,0,.03,.042,.025);g.add(piece)
}
function basket(g:T.Group,x:number,z:number){
  const group=new T.Group();group.position.set(x,groundAt(x,z)+.26,z)
  const profile=[[.29,0],[.30,.06],[.36,.15],[.42,.28],[.47,.40],[.48,.43]]
  mesh(group,new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),20),plankColors[2],0,0,0)
  for(const [r,y] of profile){
    const band=mesh(group,new T.TorusGeometry(r,.018,5,24),rope,0,y,0)
    band.rotation.x=Math.PI/2
  }
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7
    bar(group,new T.Vector3(.29*Math.sin(a),.02,.29*Math.cos(a)),new T.Vector3(.47*Math.sin(a),.42,.47*Math.cos(a)),.012,.013,rope)
  }
  group.rotation.x=-.97;group.rotation.z=.13;g.add(group)
  const scattered=new T.Group(),stored=new T.Group()
  for(let i=0;i<8;i++){
    const a=i*2.39,r=.62+(i%3)*.22,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r
    acorn(scattered,px,groundAt(px,pz)+.10,pz,.5+Math.sin(a))
    if(i<6)acorn(stored,x+Math.cos(a)*.22,groundAt(x,z)+.44+(i%2)*.09,z+Math.sin(a)*.22,.4)
  }
  g.add(scattered,stored)
  return {group,scattered,stored}
}

export function buildGrove(scene:T.Scene,id:GroveId){
  seed=id==='roures'?244:682
  ground(scene,id)
  const stable=new T.Group()
  const branches=id==='branques'
  const trees=branches?highTrees:oakTrees
  for(const [index,[x,z,r]] of trees.entries()){
    tree(stable,x,z,branches?4.1+r*4.8+(index%3)*.37:2.25+r*2.15,r*(branches?3.15:3.96),branches)
  }
  shrubs(stable,id)
  const changes:T.Object3D[][]=[[],[],[]]
  let supplies:ReturnType<typeof basket>|undefined
  let ribbon:T.Group|undefined
  let way:T.Group|undefined
  const waterUniform={time:{value:0}}
  if(!branches){
    const baskets=new T.Group();scene.add(baskets)
    supplies=basket(baskets,1.4,5.35)
    sign(stable,-4.45,.85,'♠  Avets',.15);sign(stable,3.32,2.62,'♣  Bolets',-.2);sign(stable,2.12,.75,'♦  Roure',.10)
    way=new T.Group();sign(way,-.02,-.29,'→  Gla',.18);scene.add(way)
    const water=new T.Mesh(streamGeometry(),new T.MeshStandardMaterial({color:'#4cabad',roughness:.22,metalness:.20,transparent:true,opacity:.94}))
    water.position.set(0,-.28,creekZ);water.receiveShadow=true
    water.material.onBeforeCompile=shader=>{
      shader.uniforms.groveTime=waterUniform.time
      shader.vertexShader='varying vec2 groveWater;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroveWater=position.xz;')
      shader.fragmentShader='varying vec2 groveWater;\nuniform float groveTime;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float ripple=sin(groveWater.x*6.1+groveWater.y*8.4+sin(groveWater.x*1.85)*1.3+groveTime*2.25);
        float small=sin(groveWater.y*15.+groveWater.x*3.3-groveTime*2.8);
        diffuseColor.rgb+=vec3(.12,.18,.18)*pow(max(0.,ripple),8.)*(.39+small*.29);`)
    };scene.add(water)
    for(const side of [-1,1])for(let i=0;i<32;i++){
      const x=-8.6+i*.55,z=creekZ+side*(1.1+rnd()*.33)
      if(islandRadius(x,z)>-.035)continue
      mesh(stable,stone,rockColors[i%3],x,groundAt(x,z)-.17,z,.27+rnd()*.14,.19+rnd()*.16,.32).rotation.y=rnd()*6
    }
    for(let i=0;i<4;i++){
      const step=new T.Group(),z=-1.88-i*.62
      mesh(step,stone,rockColors[i%3],1,.005,z,.90,.19,.42)
      const number=label(step,String(2+i*2),1,.206,z,.65)
      number.rotation.x=-Math.PI/2;changes[2].push(step);scene.add(step)
    }
    ribbon=new T.Group()
    const clip=mesh(ribbon,new T.TorusKnotGeometry(.16,.043,30,6,2,3),paint('#cd6765'),1.52,.53,-6.57)
    clip.rotation.set(.6,.3,0);woodAt(ribbon,plankColors[2],1.52,.20,-6.57,.31,.40,.29);scene.add(ribbon)
  }else{
    deck(stable,-2,1,3.94,3.17);deck(stable,-2,-4.68,3.65,2.36)
    deck(stable,-2,-6.60,2.15,2.59);deck(stable,.29,-7.2,4.70,1.72);deck(stable,4.04,-7.28,2.79,2.62)
    for(const [x,z] of [[-3.5,1.63],[-.48,.19],[-3.4,-5.24],[-.60,-4.15],[-2.70,-7.46],[.52,-7.62],[4.76,-7.52]])post(stable,x,z,highDeck)
    for(const [a,b,c,d] of [[-3.93,2.36,-3.93,-.57],[-.07,2.37,-.07,-.57],[-3.76,-3.58,-3.76,-5.73],[-.22,-3.58,-.22,-5.73],[-3.1,-5.82,-3.1,-7.98],[-2.92,-8,2.65,-8],[.1,-6.31,2.7,-6.31],[5.33,-8.45,5.33,-6.19],[2.89,-8.51,5.36,-8.51]])rail(stable,highDeck,a,b,c,d)
    const stair=new T.Group()
    // Beams and rope remain while the missing treads are repaired.
    for(const x of [-2.98,-1.02]){
      bar(stable,new T.Vector3(x,groundAt(x,5)+.01,5.05),new T.Vector3(x,highDeck-.1,1.99),.075,.075,beam)
      bar(stable,new T.Vector3(x,.67,5),new T.Vector3(x,highDeck+.66,2.01),.026,.026,rope)
    }
    for(let i=0;i<12;i++){
      const z=4.89-i*.25
      const piece=new T.Group();woodAt(piece,plankColors[i%4],-2,rampHeight(z)-.07,z,1.96,.17,.225)
      if(i%3===1){const lab=label(piece,String(3+Math.floor(i/3)),-2,rampHeight(z)+.022,z,.34);lab.rotation.x=-Math.PI/2}
      changes[0].push(piece);stair.add(piece)
    }
    scene.add(stair)
    const bridge=new T.Group()
    for(const x of [-3,-1]){
      const sag=[new T.Vector3(x,highDeck+.63,-.55),new T.Vector3(x,highDeck+.35,-2.1),new T.Vector3(x,highDeck+.63,-3.6)]
      mesh(stable,new T.TubeGeometry(new T.CatmullRomCurve3(sag),18,.037,6),rope,0,0,0)
      for(const z of [-.54,-3.6])woodAt(stable,beam,x,highDeck+.30,z,.16,.78,.16)
    }
    for(let i=0;i<10;i++){
      const z=-.68-i*.30
      const piece=new T.Group();woodAt(piece,i<4?plankColors[1]:plankColors[0],-2,highDeck-.08,z,1.96,.17,.268)
      for(const x of [-2.86,-1.14]){
        bar(piece,new T.Vector3(x,highDeck,z),new T.Vector3(x,highDeck+.49-.12*Math.sin(i*Math.PI/9),z),.024,.022,rope)
      }
      if(i===1||i===6){const lab=label(piece,i===1?'3':'4',-2,highDeck+.024,z,.40);lab.rotation.x=-Math.PI/2}
      changes[1].push(piece);bridge.add(piece)
    }
    scene.add(bridge)
    const landing=new T.Group()
    for(let i=0;i<6;i++){
      const x=-1.65+i*.79
      const pad=mesh(landing,new T.CircleGeometry(.13,12),new T.MeshBasicMaterial({color:'#fff0a0'}),x,highDeck+.021,-7.28)
      pad.rotation.x=-Math.PI*.5
    }
    changes[2].push(landing);scene.add(landing)
    sign(stable,-3.68,5.26,'↑  Gla',.21)
  }
  const merged=batchModel(stable)
  const sourceGeometry=new Set<T.BufferGeometry>()
  stable.traverse(object=>{if(object instanceof T.Mesh&&!object.geometry.userData.groveShared)sourceGeometry.add(object.geometry)})
  sourceGeometry.forEach(geo=>geo.dispose())
  scene.add(merged)
  return (progress:readonly number[],time:number)=>{
    waterUniform.time.value=time
    if(supplies){
      supplies.group.rotation.x=-.97*(1-progress[0]);supplies.group.rotation.z=.13*(1-progress[0])
      supplies.scattered.visible=progress[0]<.53;supplies.stored.visible=!supplies.scattered.visible
    }
    if(way){way.visible=progress[1]>.03;way.position.y=(progress[1]-1)*.7}
    if(ribbon){ribbon.visible=progress[2]>=.95;ribbon.rotation.y=0}
    for(const [step,parts] of changes.entries())for(const [i,part] of parts.entries()){
      const fraction=Math.max(0,Math.min(1,progress[step]*1.7-i/Math.max(1,parts.length)*.67))
      part.visible=fraction>0
      part.position.y=-(1-fraction)*.53
    }
  }
}
