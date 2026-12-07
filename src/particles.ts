import * as T from 'three'
import { random } from './terrain'
import { height, river } from './land'
import { Sculpture, orb } from './scenery'

const vertex = `
  attribute float aSize;
  attribute float aAlpha;
  varying float opacity;
  void main(){
    opacity=aAlpha;
    gl_PointSize=aSize;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`
const fragment = `
  uniform vec3 tint;
  varying float opacity;
  void main(){
    vec2 p=abs(gl_PointCoord-.5);
    float glow=exp(-dot(p,p)*12.);
    float star=exp(-p.x*25.-p.y*4.)+exp(-p.y*25.-p.x*4.);
    gl_FragColor=vec4(tint,opacity*(glow*.33+star*.6)*smoothstep(.51,.28,length(p)));
    #include <colorspace_fragment>
  }
`
function lights(count:number,color:string) {
  const geo=new T.BufferGeometry()
  const xyz=new Float32Array(count*3)
  const sizes=new Float32Array(count)
  const alphas=new Float32Array(count)
  geo.setAttribute('position',new T.BufferAttribute(xyz,3))
  geo.setAttribute('aSize',new T.BufferAttribute(sizes,1))
  geo.setAttribute('aAlpha',new T.BufferAttribute(alphas,1))
  const object=new T.Points(geo,new T.ShaderMaterial({
    uniforms:{tint:{value:new T.Color(color)}},vertexShader:vertex,fragmentShader:fragment,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  }))
  object.frustumCulled=false
  const sync=()=>Object.values(geo.attributes).forEach(a=>a.needsUpdate=true)
  return {object,xyz,sizes,alphas,sync}
}

export class Particles {
  readonly group=new T.Group()
  private ambient=lights(76,'#ffdb85')
  private magic=lights(88,'#ffcb70')
  private rand=random(347)
  private seeds=Array.from({length:76},()=>{
    const a=this.rand()*6.28,r=Math.sqrt(this.rand())*.96
    return [Math.cos(a)*9.6*r,Math.sin(a)*7*r,.15+this.rand()*2.4,this.rand()*8]
  })
  private bursts:{x:number;y:number;z:number;vx:number;vy:number;vz:number;life:number}[]=[]
  private butterflies:T.Group[]=[]
  constructor() {
    this.group.add(this.ambient.object,this.magic.object)
    const palettes=['#e9a95d','#f0c9b2','#b6adf2','#f2c478','#e8a493']
    for(const color of palettes){
      const butterfly=new T.Group()
      for(const s of [-1,1]){
        const shape=new Sculpture()
        shape.add(orb,color,s*.072,0,0,.083,.013,.067,0,s*.4)
        shape.add(orb,color,s*.05,0,.067,.058,.012,.046,0,-s*.35)
        shape.add(orb,'#f3d88c',s*.10,.013,-.016,.023,.009,.024)
        butterfly.add(shape.mesh(false))
      }
      this.butterflies.push(butterfly)
      this.group.add(butterfly)
    }
  }
  burst(at:T.Vector3,strength=24) {
    for(let i=0;i<strength;i++){
      const a=this.rand()*6.28,s=.6+this.rand()*2.1
      this.bursts.push({x:at.x,y:at.y,z:at.z,vx:Math.sin(a)*s,vy:1.7+this.rand()*2.0,vz:Math.cos(a)*s,life:.65+this.rand()*.68})
    }
    this.bursts=this.bursts.slice(-88)
  }
  update(time:number,dt:number,pixels:number,reduced:boolean) {
    const k = reduced ? 0 : time
    this.seeds.forEach(([x,z,y,p],i)=>{
      this.ambient.xyz.set([x+.25*Math.sin(k*.63+p),height(x,z)+y+.23*Math.cos(k+p),z+.25*Math.sin(k*.71+p)],i*3)
      this.ambient.alphas[i]=.42+.38*Math.sin(k*1.15+p*1.9)
      this.ambient.sizes[i]=(4+3*Math.cos(p))*pixels
    })
    this.butterflies.forEach((b,i)=>{
      const a=k*(.65+i*.08)+i*2.3
      const z=-3.3+i*1.6+Math.sin(a)*.55
      const x=river(z)+(i%2===0?1:-1)*(2.8+Math.cos(a)*.55)
      b.position.set(x,height(x,z)+.59+.25*Math.sin(a*1.6),z)
      b.rotation.y=a
      b.children[0].rotation.z=.70*Math.sin(k*15+i)
      b.children[1].rotation.z=-b.children[0].rotation.z
    })
    this.bursts=this.bursts.filter(p=>p.life>0)
    this.magic.alphas.fill(0)
    this.bursts.forEach((p,i)=>{
      p.x+=p.vx*dt
      p.y+=p.vy*dt
      p.z+=p.vz*dt
      p.vy-=5.2*dt
      p.life-=dt
      this.magic.xyz.set([p.x,p.y,p.z],i*3)
      this.magic.sizes[i]=Math.min(1,Math.max(0,p.life)*2)*21*pixels
      this.magic.alphas[i]=Math.min(1,Math.max(0,p.life)*2)
    })
    this.ambient.sync()
    this.magic.sync()
  }
}
