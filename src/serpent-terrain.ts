import { findGridPath } from './navigation'
import type { Vector2 } from 'three'

// Coordenades compartides entre el decorat i les col·lisions.
export const parkTrees = [[-8,6],[-7,1],[-8,-3],[-4,-4],[1,-4.3],[8,-3.9],[8,6],[-4,8],[4,8],[-8,3.6],[-7.9,-4.1],[7.9,-1.8],[8.1,3.1],[-6.4,8],[6.7,8],[-2,-8.2],[2,-8.1]] as const
export const parkObjects = {
  slide: {x:-4.5,z:-1.65,w:4,d:3.2},
  maze: {x:-1.8,z:4.0,w:3.8,d:2.7},
  shop: {x:5.2,z:-.6,w:3.3,d:2.6},
  ropes: {x:1.1,z:-2.6,w:2.4,d:2.4},
  swing: {x:0,z:.25,w:2,d:1.1},
} as const
export const parkFriends = [[-3.75,2],[ -5.75,1.1],[1.15,-.85]] as const
export const parkBenches = [[-7.2,4.3],[5.3,5.8],[-.9,-4.25]] as const
export const serpentShopDoor=[5.2,1.35] as const

export function serpentWalkable(x:number,z:number){
  if(!Number.isFinite(x+z)||Math.abs(x)>8.8||z>8.65||z< -8.55)return false
  if((Math.abs(x)/9.1)**6+(Math.abs(z)/9.1)**6>1)return false
  if(z< -4.85&&z> -7.2&&Math.abs(x-5.8)>.79)return false
  if(Object.values(parkObjects).some(o=>Math.abs(x-o.x)<o.w/2+.32&&Math.abs(z-o.z)<o.d/2+.32))return false
  if(parkTrees.some(([tx,tz])=>Math.hypot(x-tx,z-tz)<.57))return false
  if(parkFriends.some(([fx,fz])=>Math.hypot(x-fx,z-fz)<.48))return false
  return !parkBenches.some(([bx,bz])=>Math.abs(x-bx)<1.1&&Math.abs(z-bz)<.48)
}

/** Terra i vores del diorama, amb els camins pintats a la mateixa malla. */
export function makeSerpentTerrain(T:typeof import('three')){
  const slices=160,rings=72,positions:number[]=[],colors:number[]=[],indices:number[]=[]
  const green=new T.Color('#71934d'),light=new T.Color('#a8b660'),sand=new T.Color('#d9b47d')
  function edge(a:number){
    const c=Math.cos(a),s=Math.sin(a)
    return Math.pow(Math.pow(Math.abs(c),6)+Math.pow(Math.abs(s),6),-1/6)
  }
  function vertex(x:number,z:number){
    const river=z< -4.85&&z> -7.2
    const y=river?-.22:0
    positions.push(x,y,z)
    const shade=.5+.25*Math.sin(x*.7+z*.5)+.2*Math.cos(z*1.1-x*.4)
    const plaza=Math.sqrt((x/6.65)**2+((z-2)/4.8)**2)
    const path=Math.min(plaza,Math.max(Math.abs(x)/1.3,Math.abs(z-7.25)/2.15),Math.max(Math.abs(x-5.8)/1.02,Math.abs(z+4.15)/1.3))
    const trail=1-T.MathUtils.smoothstep(path,.89,1.08)
    const col=green.clone().lerp(light,shade).lerp(sand,trail*.95).multiplyScalar(.98+.02*Math.sin(x*1.7+z*2.3))
    if(river)col.set('#719487')
    colors.push(col.r,col.g,col.b)
  }
  vertex(0,0)
  for(let r=1;r<=rings;r++)for(let i=0;i<slices;i++){
    const a=i/slices*Math.PI*2,scale=r/rings*edge(a)
    vertex(Math.cos(a)*9.08*scale,Math.sin(a)*9.08*scale)
    const p=1+(r-1)*slices+i,q=1+(r-1)*slices+(i+1)%slices
    if(r===1)indices.push(0,q,p)
    else indices.push(p-slices,q,p,p-slices,q-slices,q)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.setIndex(indices);geometry.computeVertexNormals()
  const top=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));top.receiveShadow=true
  const cliffPos:number[]=[],cliffColors:number[]=[],cliffIndices:number[]=[]
  const layers=[[0,1],[-.35,1.004],[-.95,.98],[-1.55,.93],[-2.05,.84],[-2.35,.7],[-2.4,.02]]
  const shades=['#71814b','#786047','#6a4e40','#57443a','#524039','#443837','#443837']
  for(let j=0;j<layers.length;j++)for(let i=0;i<slices;i++){
    const a=i/slices*Math.PI*2, [h,scale]=layers[j], e=edge(a)*scale
    const ripple=j&&j<layers.length-1?.07*Math.sin(a*11+j):0
    cliffPos.push(Math.cos(a)*9.08*e,h+ripple,Math.sin(a)*9.08*e)
    const color=new T.Color(shades[j]).multiplyScalar(.90+.1*Math.sin(a*17+j))
    cliffColors.push(color.r,color.g,color.b)
    if(j){const p=(j-1)*slices+i,q=(j-1)*slices+(i+1)%slices,r=j*slices+i,s=j*slices+(i+1)%slices;cliffIndices.push(p,q,r,q,s,r)}
  }
  const cliffGeo=new T.BufferGeometry()
  cliffGeo.setAttribute('position',new T.Float32BufferAttribute(cliffPos,3));cliffGeo.setAttribute('color',new T.Float32BufferAttribute(cliffColors,3));cliffGeo.setIndex(cliffIndices);cliffGeo.computeVertexNormals()
  const cliff=new T.Mesh(cliffGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}));cliff.receiveShadow=true
  return {top,cliff}
}

export function serpentWalkPath(from:Vector2,to:Vector2){
  return findGridPath(from,to,serpentWalkable,{step:.4,width:45,depth:43,originX:-8.8,originZ:-8.4})
}
