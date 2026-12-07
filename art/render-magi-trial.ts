import * as T from 'three'
import { loadModel } from '../src/actors'
import { magiColumns, magiFrames, magiMotion, magiSeconds, magiSpan, magiWheelieTime } from '../src/magi-trial'

const axisX=new T.Vector3(1,0,0),axisZ=new T.Vector3(0,0,1)
const scene=new T.Scene()
const camera=new T.OrthographicCamera(-magiSpan/2,magiSpan/2,magiSpan/2,-magiSpan/2,.1,20)
camera.position.set(0,.64+8*Math.sin(.56),8*Math.cos(.56))
camera.lookAt(0,.64,0)
scene.add(new T.HemisphereLight('#fff4d9','#c5aa77',2.0))
const sun=new T.DirectionalLight('#ffedc7',2.5)
sun.position.set(-4,7,5);scene.add(sun)
const rim=new T.DirectionalLight('#d0e6ff',1.15)
rim.position.set(5,3,-4);scene.add(rim)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(144,144)
renderer.setClearColor(0,0)
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.05

const model=await loadModel('magi-trial')
const turn=new T.Group()
turn.add(model);scene.add(turn)
const node=(name:string)=>{
  const part=model.getObjectByName(name)
  if(!part)throw Error('Falta el node '+name)
  return part
}
const pivot=node('bikePivotRear')
const base=new Map<string,T.Quaternion>()
const swivel=(name:string,rotation:(part:T.Object3D)=>void)=>{
  const part=node(name)
  if(!base.has(name))base.set(name,part.quaternion.clone())
  part.quaternion.copy(base.get(name)!)
  rotation(part)
}
const rear=node('rearWheel'),front=node('frontWheel')
model.position.z=-(rear.getWorldPosition(new T.Vector3()).z+front.getWorldPosition(new T.Vector3()).z)/2
turn.updateMatrixWorld(true)

function limb(first:string,second:string,last:string,target:string){
  const a=node(first),b=node(second),c=node(last),end=node(target)
  const parent=a.parent!
  const start=a.position.clone(),mid=b.position.clone(),tip=c.position.clone()
  const restA=mid.clone().sub(start),restB=tip.clone().sub(mid)
  const lengthA=restA.length(),lengthB=restB.length()
  const qA=a.quaternion.clone(),qB=b.quaternion.clone(),qC=c.quaternion.clone()
  // The authored pose includes the offset between the grip or pedal and the pivot of the mesh.
  const offset=end.worldToLocal(c.getWorldPosition(new T.Vector3()))
  const goal=()=>parent.worldToLocal(end.localToWorld(offset.clone()))
  const solve=(shift:T.Vector3)=>{
    a.position.copy(start).add(shift)
    const direction=goal().sub(a.position),d=direction.length()
    direction.normalize()
    const distance=T.MathUtils.clamp(d,Math.abs(lengthA-lengthB)+.0001,lengthA+lengthB-.0001)
    const along=(distance*distance+lengthA*lengthA-lengthB*lengthB)/(2*distance)
    const bend=restA.clone().addScaledVector(direction,-restA.dot(direction)).normalize()
    b.position.copy(a.position).addScaledVector(direction,along)
      .addScaledVector(bend,Math.sqrt(Math.max(0,lengthA*lengthA-along*along)))
    c.position.copy(a.position).addScaledVector(direction,distance)
    a.quaternion.setFromUnitVectors(restA.clone().normalize(),b.position.clone().sub(a.position).normalize()).multiply(qA)
    b.quaternion.setFromUnitVectors(restB.clone().normalize(),c.position.clone().sub(b.position).normalize()).multiply(qB)
    c.quaternion.copy(qC)
  }
  const maxHeight=(shift:T.Vector3)=>{
    const delta=goal().sub(start)
    const reach=lengthA+lengthB-.012
    return delta.y+Math.sqrt(Math.max(0,reach**2-(delta.x-shift.x)**2-(delta.z-shift.z)**2))
  }
  return {solve,maxHeight}
}
const arms=['L','R'].map(s=>limb('upperArm'+s,'forearm'+s,'hand'+s,'gripTarget'+s))
const legs=['L','R'].map(s=>limb('thigh'+s,'shin'+s,'shoe'+s,'footTarget'+s))
const hips=node('hips'),restHips=hips.position.clone()

function pose(time:number,poster=false){
  const movement=magiMotion(time)
  const {lift,steer,wheels,crank,air,compression,lean}=movement
  const t=time/magiSeconds*Math.PI*2
  turn.rotation.y=poster?-.88:movement.yaw
  swivel('bikePivotRear',part=>{
    part.rotateOnAxis(axisX,-.34*lift-.13*air)
    part.rotateOnAxis(axisZ,lean)
  })
  swivel('forkGroup',part=>part.rotateY(poster?0:steer))
  swivel('rearWheel',part=>part.rotateX(wheels))
  swivel('frontWheel',part=>part.rotateX(wheels))
  swivel('crankGroup',part=>part.rotateX(crank))
  for(const side of ['L','R'])swivel('pedal'+side,part=>part.rotateX(-crank))
  const shift=new T.Vector3(.012*Math.sin(3*t)-.35*lean,.016*Math.sin(6*t)-.033*lift-compression+air*.07,-.065*lift+compression*.45)
  shift.y=Math.min(shift.y,...legs.map(leg=>leg.maxHeight(shift)))
  hips.position.copy(restHips).add(shift)
  swivel('head',part=>{part.rotateX(.14*lift);part.rotateY(.10*Math.sin(t))})
  swivel('hairBounceGroup',part=>part.rotateX(.035*Math.sin(6*t)))
  turn.updateMatrixWorld(true)
  for(const joint of [...arms,...legs])joint.solve(shift)
  // Keep the rear tyre on the surface when pitching over its contact point.
  pivot.position.y=0
  pivot.position.y=.275-rear.getWorldPosition(new T.Vector3()).y+air
  const size=poster?384:144
  if(renderer.domElement.width!==size)renderer.setSize(size,size)
  renderer.render(scene,camera)
  return renderer.domElement
}

function magiAtlas(){
  const atlas=document.createElement('canvas'),side=144
  atlas.width=magiColumns*side
  atlas.height=Math.ceil(magiFrames/magiColumns)*side
  const c=atlas.getContext('2d')!
  for(let i=0;i<magiFrames;i++){
    c.drawImage(pose(i*magiSeconds/magiFrames),(i%magiColumns)*side,Math.floor(i/magiColumns)*side)
  }
  return atlas.toDataURL('image/webp',.88)
}
const magiPortrait=(seconds=magiWheelieTime)=>pose(seconds,true).toDataURL('image/webp',.94)
Object.assign(window,{magiAtlas,magiPortrait})

