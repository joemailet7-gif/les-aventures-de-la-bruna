import * as T from 'three'
import { nightSky } from './lightwood-scenery'
import { senderParallax } from './sender-parallax'

const fullscreenVertex='varying vec2 p; void main(){p=uv;gl_Position=vec4(position.xy,1.,1.);}'

/** Separate sky, moon and mountain layers. Each ridge is transparent above its silhouette. */
export class SenderPreviewHorizon {
  readonly scene=new T.Scene()
  private sky=nightSky(false,true)
  private moon=this.moonLayer()
  private ridges=[this.ridge(false),this.ridge(true)]

  constructor(){this.scene.add(this.sky,this.moon,...this.ridges)}

  private moonLayer(){
    const material=new T.ShaderMaterial({
      transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
      uniforms:{shift:{value:new T.Vector2()},aspect:{value:1}},
      vertexShader:fullscreenVertex,
      fragmentShader:`varying vec2 p;uniform vec2 shift;uniform float aspect;
        void main(){
          vec2 pos=(p-vec2(.17,.825)+vec2(shift.x,-shift.y))*vec2(aspect,1.);
          float d=length(pos);
          float disk=1.-smoothstep(.021,.023,d);
          float aura=.25*exp(-d*19.)*(1.-smoothstep(.11,.20,d));
          float markings=.048*cos(pos.x*145.+sin(pos.y*179.))*cos(pos.y*88.);
          gl_FragColor=vec4(mix(vec3(.25,.39,.61),vec3(.53,.64,.82)+markings,disk),max(aura,disk));
          #include <colorspace_fragment>
        }`,
    })
    const moon=new T.Mesh(new T.PlaneGeometry(2,2),material)
    moon.frustumCulled=false;moon.renderOrder=0
    return moon
  }

  private ridge(near:boolean){
    const material=new T.ShaderMaterial({
      transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
      uniforms:{shift:{value:new T.Vector2()},nearRidge:{value:Number(near)}},
      vertexShader:fullscreenVertex,
      fragmentShader:`varying vec2 p; uniform vec2 shift; uniform float nearRidge;
        void main(){
          float x=p.x+shift.x;
          float saddle=(x-.57)*5.5;
          float notch=exp(-saddle*saddle);
          float west=(x-.06)*4.65,east=(x-.90)*4.1;
          float peaks=max(exp(-west*west),exp(-east*east));
          float closeWest=(x+.1)*3.65,closeEast=(x-1.11)*4.75;
          float closePeaks=max(exp(-closeWest*closeWest),exp(-closeEast*closeEast));
          float farHeight=.671+.101*peaks+.024*sin(x*30.+.8)+.011*sin(x*71.)-.071*notch;
          float nearHeight=.489+.139*closePeaks+.031*cos(x*24.-1.4)+.011*sin(x*56.)-.061*notch;
          float crest=mix(farHeight,nearHeight,nearRidge)+shift.y;
          vec3 c=mix(vec3(.093,.134,.198),vec3(.026,.048,.083),nearRidge);
          c=mix(c*.76,c,smoothstep(.22,crest,p.y));
          gl_FragColor=vec4(c,1.-smoothstep(crest-.002,crest+.002,p.y));
          #include <colorspace_fragment>
        }`,
    })
    const mesh=new T.Mesh(new T.PlaneGeometry(2,2),material)
    mesh.frustumCulled=false
    mesh.renderOrder=near?2:1
    return mesh
  }

  update(x:number,z:number,aspect:number){
    const {stars,moon,far,near}=senderParallax(x,z,aspect)
    this.sky.material.uniforms.aspect.value=aspect
    this.sky.material.uniforms.starShift.value.set(...stars)
    this.moon.material.uniforms.aspect.value=aspect
    this.moon.material.uniforms.shift.value.set(...moon)
    this.ridges[0].material.uniforms.shift.value.set(...far)
    this.ridges[1].material.uniforms.shift.value.set(...near)
  }

  dispose(){
    for(const layer of [this.sky,this.moon,...this.ridges]){
      layer.geometry.dispose()
      layer.material.dispose()
    }
  }
}
