import * as T from 'three'
import { findGridPath } from './navigation'


export const start=[.05,9.55] as const
export const passageExit=[1.59,-9.28] as const
export const lightwoodLampPositions=[[-3.8,5.11],[3.28,-.41],[-1.48,-7.79]] as const
export const passageStoneSites=[lightwoodLampPositions[0],[.15,-.14],lightwoodLampPositions[2]] as const
export const trail=[[.05,10.9],[-1.7,8.55],[-2.35,6.25],[-2.05,4.65],[-.75,2.84],[1.55,1.05],[1.86,-.62],[1.2,-3.26],[-.62,-5.3],[-.02,-7.58],[1.65,-9.46],[2.58,-10.4]] as const
export const trees=[
  [-5.54,9.09,1.12],[-6.82,5.72,1.2],[-7.34,1.88,.96],[-7.4,-4.4,1.18],[-6.67,-7.8,.96],[-3.5,-9.89,1.24],[-1.5,-10.71,.94],[1.21,-10.85,.95],[4.55,-9.5,1.16],[6.32,-7.85,1.16],[7.1,-4.85,.94],[7.5,-.81,1.12],[7.15,3.12,.94],[6.08,7.56,1.03],
  [3.82,7.2,1.2],[5.2,4.86,.73],[-4.2,2.28,.95],[-4.56,-.49,.88],[-3.61,-4.33,.97],[2.77,-5.05,1],[4.15,-7.03,.77],[4.18,1.78,.86],[-4.45,7.52,.76],[-2.92,-7.1,.7],[-1.9,9.42,.73],[2.85,8.98,.79],[-5.58,-5.31,.68],[5.78,-3.7,.79],
] as const
const pathCurve=new T.CatmullRomCurve3(trail.map(([x,z])=>new T.Vector3(x,0,z)))
export const pathSamples=pathCurve.getPoints(80)

export function trailDistance(x:number,z:number){
  let min=Infinity
  for(const p of pathSamples)min=Math.min(min,(x-p.x)**2+(z-p.z)**2)
  return Math.sqrt(min)
}
export const creek=(x:number)=>-1.94+.48*Math.sin(.43*x)
export const crossing=(x:number,z:number)=>Math.abs(x-(1.56+(z+1.8)*.16))<.94&&z> -3.26&&z<-.45
export const contour=(x:number,z:number)=>(Math.abs(x)/8.75)**4+(Math.abs(z)/11.55)**4
export function ground(x:number,z:number){
  const shore=T.MathUtils.smoothstep(Math.abs(z-creek(x)),.54,1.02)
  const meadow=.07*Math.sin(x*.9+z*.58)+.065*Math.cos(z*.89-x*.41)
  const hill=.36*T.MathUtils.smoothstep(trailDistance(x,z),2,5.9)
  return (meadow+hill+.06)*shore-.49*(1-shore)
}
export function passageRelief(x:number,z:number){
  return T.MathUtils.smoothstep(contour(x,z),.94,4)*(.41*Math.sin(x*.41-z*.27)+.6*Math.cos(z*.27)-.22)
}
export function footHeight(x:number,z:number){
  const level=ground(x,z)
  if(!crossing(x,z))return level
  return Math.max(level,.07+.23*(1-T.MathUtils.smoothstep(Math.abs(z+1.82),.55,1.5)))
}
export function lightwoodWalkable(x:number,z:number,passage=false){
  if(!Number.isFinite(x+z)||contour(x,z)>.915)return false
  if(Math.abs(z-creek(x))<.96&&!crossing(x,z))return false
  if(trailDistance(x,z)>2.35&&!(z<-6&&Math.hypot(x+.1,z+8)<3.1))return false
  if(z>-10.28&&z< -9.02&& (Math.hypot(x+1.75,z+9.52)<.47||Math.hypot(x-2.22,z+9.72)<.47))return false
  if(trees.some(([tx,tz,size])=>Math.hypot(tx-x,tz-z)<.47*size))return false
  return passage||!lightwoodLampPositions.some(([px,pz])=>Math.hypot(x-px,z-pz)<.55)
}
export function lightwoodPath(from:T.Vector2,to:T.Vector2,passage=false){
  return findGridPath(from,to,(x,z)=>lightwoodWalkable(x,z,passage),{step:.31,width:57,depth:75,originX:-8.65,originZ:-11.45})
}

export function terrainGeometry(passage=false){
  const rings=47,slices=112,positions:number[]=[],colors:number[]=[],indices:number[]=[]
  const moss=new T.Color('#476e55'),green=new T.Color('#6c8f62'),sand=new T.Color('#a59270'),bank=new T.Color('#415a63')
  const tint=new T.Color()
  const edge=(a:number)=>Math.pow(Math.cos(a)**4+Math.sin(a)**4,-.25)*(1+.025*Math.sin(7*a)+.018*Math.cos(11*a))
  function vertex(x:number,z:number,y:number,layer=0){
    positions.push(x,y,z)
    if(layer)tint.set(layer===1?'#35484b':layer===2?'#233844':'#182935')
    else{
      const shade=.52+.24*Math.sin(x*1.77+z*1.12)+.18*Math.cos(z*2.14-x*.4)
      tint.copy(moss).lerp(green,shade).lerp(sand,(1-T.MathUtils.smoothstep(trailDistance(x,z),.75,1.32))*.96)
      tint.lerp(bank,1-T.MathUtils.smoothstep(Math.abs(z-creek(x)),.88,1.23))
    }
    colors.push(...tint.toArray())
  }
  if(passage){
    const across=132,deep=124
    for(let j=0;j<=deep;j++)for(let i=0;i<=across;i++){
      const x=-35+70*i/across
      const hollow=Math.exp(-((x-2.1)**2)/35)
      const north=-16.5+1.6*hollow-1.6*Math.sin(x*.31)
      const z=T.MathUtils.lerp(north,43,j/deep)
      vertex(x,z,ground(x,z)+passageRelief(x,z))
      if(i&&j){
        const p=j*(across+1)+i
        indices.push(p,p-across-1,p-1,p-1,p-across-1,p-across-2)
      }
    }
  }else{
    vertex(0,0,ground(0,0))
    for(let r=1;r<=rings+3;r++)for(let i=0;i<slices;i++){
    const a=i/slices*Math.PI*2,layer=Math.max(0,r-rings)
    const k=edge(a)*(layer?[0,1.005,.96,.86][layer]:r/rings)
    const x=8.75*k*Math.cos(a),z=11.55*k*Math.sin(a)
    vertex(x,z,layer?ground(x,z)-[0,.42,1.06,1.57][layer]+.07*Math.sin(a*18):ground(x,z),layer)
    const p=1+(r-1)*slices+i,q=1+(r-1)*slices+(i+1)%slices
    if(r===1)indices.push(0,q,p)
    else indices.push(p-slices,q,p,p-slices,q-slices,q)
    }
  }
  const mesh=new T.BufferGeometry()
  mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  mesh.setIndex(indices);mesh.computeVertexNormals()
  return mesh
}
