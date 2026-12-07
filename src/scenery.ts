import { riverStones } from './river-detail'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { extent, height, river, riverWidth, forestCipher, forestGateSpot, bridgeCartSite, bridgeNotice, chestSpot, spawn, obstacles } from './land'
import { random, trailDistance } from './terrain'

export class Sculpture {
  private pieces: T.BufferGeometry[] = []
  private dummy = new T.Object3D()
  add(geometry:T.BufferGeometry, color:string|T.Color, x:number,y:number,z:number,
      sx=1,sy=1,sz=1, rx=0,ry=0,rz=0) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone()
    this.dummy.position.set(x,y,z)
    this.dummy.rotation.set(rx,ry,rz)
    this.dummy.scale.set(sx,sy,sz)
    this.dummy.updateMatrix()
    g.applyMatrix4(this.dummy.matrix)
    const base = new T.Color(color)
    const positions = g.getAttribute('position')
    const normal = g.getAttribute('normal')
    const rgb = new Float32Array(positions.count*3)
    for(let i=0;i<positions.count;i++) {
      const variation = .88 + normal.getY(i)*.105 + .035 * Math.sin(positions.getX(i)*12+positions.getZ(i)*7)
      rgb.set([base.r*variation,base.g*variation,base.b*variation],i*3)
    }
    g.setAttribute('color',new T.BufferAttribute(rgb,3))
    this.pieces.push(g)
  }
  mesh(shadows = true, material = new T.MeshStandardMaterial({vertexColors:true,roughness:.91})) {
    const geometry = mergeGeometries(this.pieces)
    this.pieces.forEach(g=>g.dispose())
    this.pieces = []
    const result = new T.Mesh(geometry,material)
    result.castShadow = shadows
    result.receiveShadow = true
    return result
  }
}

export const orb = new T.IcosahedronGeometry(1,1)
const crown = new T.IcosahedronGeometry(1,3)
const cp = crown.getAttribute('position')
for(let i=0;i<cp.count;i++){
  const x=cp.getX(i), y=cp.getY(i), z=cp.getZ(i)
  const r = 1+.063*Math.sin(7*x+2*z)*Math.cos(y*6)+.04*Math.cos(z*12+y*5)
  cp.setXYZ(i,x*r,y*r,z*r)
}
crown.computeVertexNormals()
const bark = new T.CylinderGeometry(.65,1,1,7,1)
const board = new T.BoxGeometry(1,1,1)
const grass = new T.BufferGeometry()
grass.setAttribute('position',new T.Float32BufferAttribute([-.06,0,0,.065,0,0,.025,.32,.06,-.01,.15,.022],3))
grass.setIndex([0,1,3,1,2,3])
grass.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.6,1,.2,.5],2))
grass.computeVertexNormals()

function coniferLayer() {
  const verts: number[] = []
  const idx: number[] = []
  const count = 23
  const rows = [[-.22,.45],[-.06,.98],[.10,.91],[.31,.7],[.53,.46],[.76,.19],[.87,.015]]
  for (let j=0;j<rows.length;j++) for (let i=0;i<count;i++){
    const a=i/count*Math.PI*2
    const [h,r]=rows[j]
    const zig = Math.cos(a*5)*.07 + Math.sin(a*9)*.04
    verts.push(Math.cos(a)*r*(1+zig),h+zig*(1-j/7),Math.sin(a)*r*(1+zig))
    if(j>0){
      const n=j*count+i
      const next=j*count+(i+1)%count
      idx.push(n,next,n-count,next,next-count,n-count)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setIndex(idx)
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(verts.length / 3 * 2),2))
  g.computeVertexNormals()
  return g
}
const firLayer = coniferLayer()
const petals = new T.SphereGeometry(1,8,6)
const rock = new T.DodecahedronGeometry(1,0)
const cones = ['#214f41','#33694e','#497c50','#5c8b4d']
const leaf = ['#3b6744','#517e49','#6c9149','#8ea652']
const autumn = ['#926333','#ae7837','#ca8a3b','#d99e4a']

const trees = [
  [-8.1,-3.65,.87,2],[-7.4,-4.6,.93,0],[-9.15,.68,.77,0],[-7.80,2.35,.66,1],
  [-8.65,2.8,.75,0],[-6.66,3.3,.94,0],[-5.4,4.2,1.01,1],[-3.9,5.5,.7,0],
  [-3.55,-5.6,1.07,2],[-2.48,-4.58,.88,0],[-2.65,-6.7,.82,0],[-7.3,-5.6,.78,0],
  [2.5,-6.06,1.12,0],[3.9,-5.25,1.2,2],[5.25,-5.5,.84,0],[6.6,-4.83,1.02,0],
  [8.2,-3.13,1.13,3],[8.7,-1.26,.88,0],[7.02,-.65,.9,1],[5.75,-2.33,.78,0],
  [3.55,-2.4,.85,1],[9,1.47,.73,0],[8.5,3.15,.82,1],[7.6,4.84,.64,3],
  [2.6,5.4,.72,0],[1.65,6.12,.67,1],[-3.4,-2.4,.7,0],[-5.48,2.92,.62,3],
]

export const treeObstacles=trees.map(([x,z,s])=>({x,z,radius:.36*s}))

function limb(b:Sculpture,a:T.Vector3,v:T.Vector3,r:number,color:string) {
  const mid = a.clone().lerp(v,.5)
  const dir = v.clone().sub(a)
  const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize())
  const e = new T.Euler().setFromQuaternion(q)
  b.add(bark,color,mid.x,mid.y,mid.z,r,dir.length(),r,e.x,e.y,e.z)
}

/** Arbre individual amb els mateixos materials i siluetes que el bosc. */
export function parkTree(kind:number) {
  const s=new Sculpture()
  const trunk=new T.Vector3(0,.12,0)
  for(let i=0;i<5;i++){
    const a=i*Math.PI*2/5
    limb(s,trunk,new T.Vector3(Math.cos(a)*.48,.02,Math.sin(a)*.48),.085,'#765138')
  }
  limb(s,new T.Vector3(0,-.05,0),new T.Vector3(.10,2.15,-.06),.19,'#77503b')
  for(let i=0;i<7;i++){
    const a=i*2.4, x=Math.cos(a)*(.45+(i%3)*.09), z=Math.sin(a)*(.50+(i%2)*.13)
    const y=1.75+(i%4)*.16
    limb(s,new T.Vector3(.06,.9,0),new T.Vector3(x,y,z),.09,'#76513b')
    const c=(kind===1?autumn:leaf)[i%4], r=.53+(i%3)*.07
    s.add(crown,c,x,y+.28,z,r,r*.91,r,.2,a,.32)
  }
  s.add(crown,(kind===1?autumn:leaf)[3],.09,2.75,-.08,.71,.7,.7,.12,.19)
  return s.mesh()
}

export function makeScenery() {
  const big = new Sculpture()
  const small = new Sculpture()
  const rand = random(287)
  for(const tree of treeObstacles)if(!obstacles.includes(tree))obstacles.push(tree)
  for(const [x,z,s,kind] of trees) {
    const y = height(x,z)
    const root = new T.Vector3(x,y+.17*s,z)
    for(let i=0;i<5;i++){
      const a=i*1.256+rand()*.35
      const xx=x+Math.sin(a)*.53*s, zz=z+Math.cos(a)*.53*s
      limb(big,root,new T.Vector3(xx,height(xx,zz)+.015,zz),.105*s,'#765138')
    }
    limb(big,new T.Vector3(x,y-.11,z),new T.Vector3(x+.13*s,y+2.7*s,z-.08*s),.21*s,'#77503b')
    for(let j=0;j<7;j++){
      const a=j*Math.PI*2/7
      const dx=Math.cos(a)*.182*s,dz=Math.sin(a)*.182*s
      limb(big,new T.Vector3(x+dx,y+.07,z+dz),new T.Vector3(x+dx*.86+.043*s,y+(.66+j%3*.16)*s,z+dz*.9),
        (.019+j%3*.006)*s,j%2?'#967052':'#594232')
    }
    for(let j=0;j<5;j++){
      const a=j*2.4+x
      const mx=x+Math.cos(a)*(.23+j*.062)*s,mz=z+Math.sin(a)*(.23+j*.062)*s
      big.add(orb,j%2?'#718341':'#879a4a',mx,height(mx,mz)+.038,mz,.21*s,.07*s,.14*s,.12,a)
    }
    if(kind===0) {
      const slender=z<-.6 && x>0
      for(let i=0;i<(slender?6:5);i++) {
        const r=(1.15-i*.146)*s*(slender?.77:1)
        big.add(firLayer,cones[Math.min(3,Math.floor(i*.8))],x+i*.027*s,y+(.95+i*.5)*s,z-i*.014*s,r,.99*s,r,0,i*.67)
      }
    } else {
      const palette = kind===3 ? ['#5d6d47','#7c934d','#9ca65c','#b9b571'] : x>5 || (x<0 && z>2) ? autumn : leaf
      for(let i=0;i<7;i++) {
        const a=i*2.4
        const spread=kind===2?1.32:kind===3?.67:1
        const dx=Math.cos(a)*(.48+rand()*.27)*s*spread, dz=Math.sin(a)*(.52+rand()*.32)*s*spread
        const ty=y+(1.95+rand()*.61+(kind===3?i*.16:0))*s
        limb(big,new T.Vector3(x+.075,y+.94*s,z),new T.Vector3(x+dx,ty,z+dz),.11*s,'#76513b')
        const scale=(.56+rand()*.30)*s
        big.add(crown,palette[i%4],x+dx,ty+.3*s,z+dz,scale*spread,scale*(kind===2?.68:kind===3?1.24:.93),scale,.2,a,.32)
      }
      big.add(crown,palette[3],x+.09*s,y+3.07*s,z-.095*s,.77*s,.75*s,.76*s,.12,.19)
      big.add(crown,palette[2],x-.53*s,y+2.66*s,z-.28*s,.62*s,.62*s,.59*s,.12,.79)
    }
  }

  for(const {x,y,z,radius:r} of riverStones){
    big.add(rock,'#879589',x,y+.045,z,r*1.05,r*.63,r*1.2,.24,x,.35)
    big.add(orb,'#818d55',x+.025,y+.045+r*.47,z,r*.74,r*.18,r*.77,.24,x)
  }
  for(let i=0;i<105;i++){
    const z=-7.1+rand()*14.2
    const x=river(z)+(rand()>.5?1:-1)*(riverWidth(z)+.23+rand()*.49)
    if(Math.abs(z)<1.03 || (x/extent.x)**2+(z/extent.z)**2>.98) continue
    const s=.06+rand()*.23
    big.add(rock,['#788575','#687671','#949079','#a29982'][i%4],x,height(x,z)+s*.29,z,s*1.33,s*.68,s,.18,rand()*6,.28)
    if(i%6===0) big.add(orb,'#849154',x,height(x,z)+s*.67,z,s*.96,s*.16,s*.77,0,rand()*6)
  }
  for(let i=0;i<68;i++){
    const a=rand()*Math.PI*2
    const r=.89+rand()*.095
    const x=Math.cos(a)*extent.x*r,z=Math.sin(a)*extent.z*r
    if(Math.abs(x-river(z))<1.7)continue
    const s=.09+rand()*.24
    big.add(rock,['#97917b','#827e70','#a89b87'][i%3],x,height(x,z),z,s*1.4,s,s,.15,rand()*6,.28)
  }

  const greens = ['#5e843d','#88a647','#a3ae5c','#6b943f','#47794c']
  const flowerColors = ['#f2c563','#df946f','#f5e4b2','#bb9dcc','#efb0a5']
  const noPlant = [forestCipher,forestGateSpot,bridgeNotice,chestSpot,spawn,bridgeCartSite]
  for(let i=0;i<1250;i++){
    const a=rand()*Math.PI*2,r=Math.sqrt(rand())*.983
    const x=Math.cos(a)*extent.x*r,z=Math.sin(a)*extent.z*r
    const y=height(x,z)
    if(trailDistance(x,z)<.63 || Math.abs(x-river(z))<riverWidth(z)+.46 ||
      noPlant.some(p=>Math.hypot(x-p.x,z-p.y)<.72))continue
    const h=.35+rand()*.86
    const az=rand()*6.28
    for(let n=0;n<3;n++) small.add(grass,greens[(i+n)%5],x+(n-1)*.043,y-.025,z,h,h,h,.17,az+n*2,.13*n)
    if(i%14===0){
      for(let n=0;n<3;n++){
        const xx=x+.20*(rand()-.5),zz=z+.22*(rand()-.5)
        const hh=.13+rand()*.15
        small.add(bark,'#65873f',xx,y+hh*.5,zz,.018,hh,.018,0,0,.09)
        for(let j=0;j<5;j++){
          const rad=j*Math.PI*.4
          small.add(petals,flowerColors[i%5],xx+.042*Math.cos(rad),y+hh,zz+.042*Math.sin(rad),.047,.022,.027,.13,-rad)
        }
        small.add(petals,'#dcb448',xx,y+hh+.016,zz,.031,.024,.032)
      }
    }
  }
  for(let i=0;i<420;i++){
    const x=-8.5+rand()*17,z=-5.7+rand()*11.4
    const distance=trailDistance(x,z)
    if(distance<.76 || distance>1.28 || Math.abs(x-river(z))<1.84 ||
      noPlant.some(p=>Math.hypot(x-p.x,z-p.y)<.85)) continue
    const y=height(x,z), angle=rand()*6.28
    for(let j=0;j<6;j++){
      const a=angle+j*Math.PI/3
      const dx=Math.cos(a)*.115,dz=Math.sin(a)*.115
      small.add(petals,j%2?'#729951':'#5e8144',x+dx,y+.067+j%3*.027,z+dz,.17,.027,.048,0,-a, .35)
    }
    if(i%3===0){
      small.add(bark,'#6a8543',x,y+.16,z,.016,.28,.016,.12,angle)
      for(let j=0;j<4;j++){
        const a=j*Math.PI/2
        small.add(petals,flowerColors[i%5],x+.047*Math.cos(a),y+.30,z+.047*Math.sin(a),.059,.023,.039,.1,-a)
      }
      small.add(petals,'#e9b74f',x,y+.323,z,.039,.021,.04)
    }
  }
  const clusters = [[6,2.1],[7.25,2.63],[4.2,3.4],[2.1,-2.1],[-3.7,1.9],[-5.1,-2.9],[-7,-.6],[-6.5,2.5],[4.6,-2.5]]
  for(let i=0;i<clusters.length;i++){
    const [x,z]=clusters[i]
    for(let n=0;n<4;n++){
      const xx=x+(rand()-.5)*.65,zz=z+(rand()-.5)*.69,y=height(xx,zz)
      const s=.095+rand()*.112
      big.add(petals,'#e8c99b',xx,y+s*.55,zz,s*.28,s*.68,s*.28)
      big.add(petals,i%2?'#a26640':'#b45342',xx,y+s*1.12,zz,s,s*.48,s)
      for(let m=0;m<4;m++){
        const a=rand()*6.28,r=s*(.2+rand()*.49)
        big.add(petals,'#f3d8a5',xx+Math.cos(a)*r,y+s*(1.56-r/s*.22),zz+Math.sin(a)*r,s*.14,s*.055,s*.15)
      }
    }
  }
  for(let i=0;i<trees.length;i++){
    const [x,z,s]=trees[i]
    for(let j=0;j<4;j++){
      const a=rand()*6.28,r=.62+rand()*.65
      const xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r
      if(trailDistance(xx,zz)<.71 || Math.abs(xx-river(zz))<1.75)continue
      const size=(.18+rand()*.3)*s
      big.add(crown,greens[j%5],xx,height(xx,zz)+size*.41,zz,size,size*.64,size*.92,.13,rand()*6)
    }
  }

  for(let i=0;i<110;i++){
    const x=-8+rand()*16,z=-5.8+rand()*11.6
    if(trailDistance(x,z)>.62 || Math.abs(x-river(z))<1.9)continue
    const s=.026+rand()*.044
    small.add(rock,i%2?'#c2a071':'#e2bf8e',x,height(x,z)+.014,z,s,.029,s*.72,.3,rand()*6)
  }
  const lowMaterial = new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide})
  return [big.mesh(),small.mesh(false,lowMaterial)]
}

export function makeChest() {
  const dark='#714230', trim='#e1a04b', wood='#a8633e', black='#493027'
  const body=new Sculpture()
  const lid=new Sculpture()
  body.add(board,dark,0,.28,0,1,.48,.66)
  body.add(board,black,0,.48,0,.94,.1,.61)
  for(let i=0;i<4;i++){
    body.add(board,wood,0,.12+i*.10,.342,1,.085,.06)
    body.add(board,wood,0,.12+i*.10,-.342,1,.085,.06)
  }
  for(const x of [-.39,.39]){
    body.add(board,trim,x,.275,.37,.073,.46,.034)
    body.add(board,trim,x,.275,-.37,.073,.46,.034)
  }
  for(let i=0;i<10;i++){
    const a=(i+.5)/10*Math.PI
    const z=-.35+(.35+Math.cos(a)*.35)
    const y=Math.sin(a)*.245
    lid.add(board,wood,0,y,z+.35,1,.082,.126,a-Math.PI*.5)
    for(const x of [-.39,.39]) lid.add(board,trim,x,y+.03,z+.35,.073,.059,.13,a-Math.PI*.5)
  }
  lid.add(board,trim,0,-.06,.713,.166,.177,.044)
  lid.add(orb,'#594128',0,-.056,.747,.026,.036,.016)
  const pivot=new T.Group()
  pivot.position.set(0,.48,-.35)
  pivot.add(lid.mesh())
  const group=new T.Group()
  group.add(body.mesh(),pivot)
  return {group,pivot}
}
