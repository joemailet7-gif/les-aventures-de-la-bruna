import * as T from 'three'
import { foamPoint, riverStones } from './river-detail'
import { Sculpture, orb } from './scenery'

export function contactShadow() {
  const mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{strength:{value:.38}},
    vertexShader:`varying vec2 vUv;
      void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float strength; varying vec2 vUv;
      void main(){
        float edge=1.-smoothstep(.04,.5,length(vUv-.5));
        gl_FragColor=vec4(.11,.085,.055,edge*edge*strength);
        #include <colorspace_fragment>
      }`,
  }))
  mesh.rotation.x=-Math.PI/2
  return mesh
}

export function sunbeams(compact:boolean) {
  const group=new T.Group()
  const shape=new T.PlaneGeometry(1,1)
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    blending:T.AdditiveBlending,
    vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;
      void main(){
        float width=mix(.30,.07,vUv.y);
        float spread=1.-smoothstep(0.,width,abs(vUv.x-.5));
        float ends=smoothstep(0.,.27,vUv.y)*(1.-smoothstep(.65,1.,vUv.y));
        gl_FragColor=vec4(1.,.78,.40,ends*spread*.115);
      }`,
  })
  const locations=[[-4.2,2.6,-2.4,2.3],[4.25,2.9,-1.9,1.75],[-2.6,3,-3.55,1.2],[4.9,2.7,-2.5,.84]]
  for(const [x,y,z,w] of compact?locations.slice(0,2):locations){
    const beam=new T.Mesh(shape,material)
    beam.position.set(x,y,z)
    beam.scale.set(w,6.4,1)
    beam.rotation.set(.12,.54,.37)
    group.add(beam)
  }
  return group
}

export function riverFoam() {
  const strips=new Sculpture()
  for(const stone of riverStones) for(let i=0;i<7;i++){
    const p=foamPoint(stone,i/6)
    strips.add(orb,i%3?'#a8cfbb':'#e0e8cb',p.x,-.148,p.z,.048,.004,.027,0,i*.3)
  }
  return strips.mesh(false,new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.48,depthWrite:false,roughness:.65}))
}
