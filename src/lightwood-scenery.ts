import * as T from 'three'
import { Sculpture, orb, parkTree } from './scenery'
import { random } from './terrain'
import { creek, footHeight, ground, lightwoodLampPositions, passageRelief, pathSamples, terrainGeometry, trailDistance, trees } from './lightwood-terrain'
import { lightwood } from './lightwood-def'

const box=new T.BoxGeometry(1,1,1)
const stone=new T.DodecahedronGeometry(1,0)
const stalk=new T.CylinderGeometry(.6,1,1,6)
const round=new T.SphereGeometry(1,9,7)
const petal=new T.SphereGeometry(1,7,5)

export function nightSky(passage=false,skyOnly=false){
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthTest:false,depthWrite:false,toneMapped:false,uniforms:{aspect:{value:1},passage:{value:Number(passage)},climb:{value:0},skyOnly:{value:Number(skyOnly)},starShift:{value:new T.Vector2()}},
    vertexShader:'varying vec2 p; void main(){p=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:`varying vec2 p;uniform float aspect;uniform float passage;uniform float climb;uniform float skyOnly;uniform vec2 starShift;
      float hash(vec2 q){return fract(sin(dot(q,vec2(117.5,269.4)))*43758.5453);}
      void main(){
        vec3 c=mix(vec3(.029,.050,.098),vec3(.007,.012,.042),smoothstep(.12,1.,p.y));
        vec2 st=(p+starShift)*vec2(42.*aspect,42.);vec2 cell=floor(st);float star=hash(cell);
        vec2 jitter=vec2(hash(cell+17.),hash(cell+59.))*.65+.18;
        float glow=(1.-smoothstep(.015,mix(.04,.12,star),length(fract(st)-jitter)))*step(.85,star)*smoothstep(.42,.78,p.y);
        c+=glow*vec3(.19,.24,.41);
        if(skyOnly<.5){
          vec2 moon=(p-vec2(.16,.825))*vec2(aspect,1.);
          float d=length(moon);c+=vec3(.07,.105,.18)*exp(-d*14.);
          float surface=.048*cos(moon.x*145.+sin(moon.y*179.))*cos(moon.y*88.);
          c=mix(c,vec3(.53,.64,.82)+surface,1.-smoothstep(.021,.023,d));
        }
        float mist=(p.y-.51)/.215;
        c+=vec3(.013,.026,.058)*exp(-mist*mist);
        float ridge=.34+.044*sin(p.x*14.+.7)+.029*cos(p.x*29.)+.014*sin(p.x*51.);
        float nearRidge=.23+.05*sin(p.x*17.-.8)+.023*cos(p.x*43.);
        if(passage>.5){
          float notch=(p.x-.56)*5.5;
          float saddle=exp(-notch*notch);
          float west=(p.x-.1)*5.,east=(p.x-.87)*4.8;
          float slopes=max(exp(-west*west),exp(-east*east));
          ridge=.634+climb*.058+.139*slopes+.022*sin(p.x*32.+.8)+.012*sin(p.x*71.)-.07*saddle;
          nearRidge=.565+climb*.065+.113*slopes+.025*cos(p.x*25.-1.)+.009*sin(p.x*57.)-.07*saddle;
          c=mix(c,vec3(.073,.106,.161),1.-smoothstep(ridge-.002,ridge+.004,p.y));
          c=mix(c,vec3(.025,.047,.077),1.-smoothstep(nearRidge-.002,nearRidge+.004,p.y));
        }else if(skyOnly<.5){
          c=mix(c,vec3(.021,.042,.076),1.-smoothstep(ridge-.02,ridge+.012,p.y));
          c=mix(c,vec3(.015,.034,.059),1.-smoothstep(nearRidge-.01,nearRidge+.014,p.y));
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  }))
  sky.frustumCulled=false;sky.renderOrder=-100
  return sky
}

export function makeNightScenery(scene:T.Scene,passage=false){
  const levels={value:new T.Vector3()},centres={value:lightwoodLampPositions.map(([x,z])=>new T.Vector2(x,z))}
  function warmed(mat:T.MeshStandardMaterial){
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{woodsLights:levels,woodsCentres:centres})
      shader.vertexShader='varying vec3 woodsWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        vec4 woodsPoint=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          woodsPoint=instanceMatrix*woodsPoint;
        #endif
        woodsWorld=(modelMatrix*woodsPoint).xyz;
        #include <project_vertex>`)
      shader.fragmentShader='varying vec3 woodsWorld;uniform vec3 woodsLights;uniform vec2 woodsCentres[3];\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float amber=0.;
        for(int i=0;i<3;i++){
          float distanceFromLight=length((woodsWorld.xz-woodsCentres[i])*vec2(.87,1.));
          float spread=woodsLights[i];
          float wave=(1.-smoothstep(spread*7.9-.55,spread*7.9+.5,distanceFromLight))*smoothstep(0.,.18,spread);
          amber+=wave*(1.-smoothstep(.85,6.85,distanceFromLight));
        }
        amber=min(amber,1.13)*(1.-.72*smoothstep(1.3,4.7,woodsWorld.y));
        totalEmissiveRadiance+=(vec3(.62,.30,.085)*diffuseColor.rgb+vec3(.105,.044,.010))*amber;`)
    }
    return mat
  }
  const natural=warmed(new T.MeshStandardMaterial({vertexColors:true,roughness:.94}))
  const top=new T.Mesh(terrainGeometry(passage),natural);top.receiveShadow=true
  scene.add(top)
  const rng=random(946)
  const matrix=new T.Object3D()
  for(let kind=0;kind<5;kind++){
    const base=parkTree(kind===1?1:0)
    const treeList=trees.filter((_,i)=>i%5===kind)
    const mesh=new T.InstancedMesh(base.geometry,natural,treeList.length)
    ;(base.material as T.Material).dispose()
    treeList.forEach(([x,z,scale],i)=>{
      matrix.position.set(x,ground(x,z),z)
      matrix.rotation.set(0,rng()*Math.PI*2,0)
      matrix.scale.set(scale*(kind===3?.81:1),scale*(kind===3?1.38:kind===1?.93:1.2),scale)
      matrix.updateMatrix();mesh.setMatrixAt(i,matrix.matrix)
      mesh.setColorAt(i,new T.Color(['#bfd0e5','#d7c3c8','#b2d7ca','#b0d1dd','#c9d4c5'][kind]))
    })
    mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh)
  }
  const small=new Sculpture(),wood=new Sculpture()
  const moss=['#5a8065','#385f53','#627c69','#788b65'],stoneTint=['#66788a','#75897f','#565e76']
  for(let i=0;i<550;i++){
    const x=(rng()-.5)*16.3,z=(rng()-.5)*21.9
    const distance=trailDistance(x,z)
    if((x/8.3)**4+(z/11)**4>.94||Math.abs(z-creek(x))<.86||distance<.94)continue
    const y=ground(x,z),size=.05+rng()*.17
    if(i%4===0){
      small.add(stone,stoneTint[i%3],x,y+.06,z,size*1.25,size*.73,size,.48,rng()*6,0)
    }else if(i%7===0){
      small.add(stalk,'#d8c7a4',x,y+.077,z,.027,.155,.027)
      small.add(round,i%2?'#9170ab':'#aa6d52',x,y+.159,z,size*.62,.053,size*.62)
      for(let j=0;j<3;j++)small.add(petal,'#ede1bf',x+Math.cos(j*2.2)*size*.34,y+.195,z+Math.sin(j*2.2)*size*.34,.012,.009,.012)
    }else{
      for(let b=0;b<4;b++){
        const a=b*1.7+rng(),r=.046+rng()*.08
        small.add(petal,moss[(i+b)%4],x+Math.cos(a)*.08,y+.07+r*.8,z+Math.sin(a)*.10,r*.62,r*1.86,r,.45,a,-.42)
      }
    }
  }
  for(let i=0;i<31;i++){
    const p=pathSamples[i*2+6]
    const y=footHeight(p.x,p.z)+.012
    if(Math.abs(p.z-creek(p.x))<1.09)continue
    small.add(stone,'#9b8c78',p.x+(rng()-.5)*1.25,y,p.z,.08+rng()*.14,.022,.095,0,rng()*5,0)
  }
  for(let i=0;i<17;i++){
    const z=-3.17+i*.168,x=1.56+(z+1.8)*.16,y=footHeight(x,z)
    wood.add(box,i%3===0?'#a27352':'#856248',x,y-.067,z,1.88,.131,.157,0,.15,0)
    for(const side of [-1,1]){
      if(i%4===0){
        wood.add(stalk,'#765642',x+side*.91,y+.26,z,.049,.62,.049)
        wood.add(orb,'#b38853',x+side*.91,y+.61,z,.072,.074,.07)
      }
      if(i<16)wood.add(box,'#8e674d',x+side*.91,y+.49,z+.08,.075,.072,.206,0,-.15,0)
    }
  }
  // Basalt seating and a small standing-stone ring frame the final clearing.
  for(let i=0;i<8;i++){
    const a=2.46+i*.46,x=-.76+2.02*Math.cos(a),z=-7.78+2.06*Math.sin(a),y=ground(x,z)
    small.add(stone,i%2?'#74828d':'#526975',x,y+.21,z,.29,.45+(i%3)*.16,.34,.18,a,.26)
  }
  // A vine-covered root arch marks the far clearing.
  const arch=[[-1.75,-9.52], [2.22,-9.72]] as const
  for(const [i,[x,z]] of arch.entries()){
    const y=ground(x,z),toward=i===0?1:-1
    const bough=new T.CatmullRomCurve3([
      new T.Vector3(x,y+.08,z),new T.Vector3(x-.13*toward,y+1.02,z),
      new T.Vector3(x+.17*toward,y+2.02,z-.08),new T.Vector3(x+.82*toward,y+2.91,z-.22),
      new T.Vector3(x+1.85*toward,y+3.22,z-.33),
    ])
    for(let j=0;j<3;j++){
      const points=bough.getPoints(17).map((p,k)=>p.clone().add(new T.Vector3(Math.sin(k*.4+j)*.071,j*.021,Math.cos(k*.34+j)*.074)))
      const root=new T.TubeGeometry(new T.CatmullRomCurve3(points),20,j===0?.13:.076,7)
      wood.add(root,['#6c5448','#8a6956','#785548'][j],0,0,0);root.dispose()
    }
    for(let j=0;j<24;j++){
      const q=bough.getPointAt(.41+.59*j/24),a=j*2.4,r=.12+rng()*.13
      small.add(petal,j%5===0?'#a47aaf':['#4b7760','#628a67','#829b6d'][j%3],
        q.x+Math.cos(a)*.16,q.y+Math.sin(a)*.11,q.z+.15*Math.cos(a*.7),r,.075,r*.66,.5,a,.32)
    }
    for(let j=0;j<4;j++){
      const a=j*1.53
      small.add(stone,stoneTint[j%3],x+Math.cos(a)*.33,y+.12,z+Math.sin(a)*.37,.21,.26,.19,.28,a,0)
    }
  }
  scene.add(small.mesh(false,natural),wood.mesh(true,natural))

  const waterPos:number[]=[],waterUV:number[]=[],waterIndex:number[]=[]
  const span=passage?35:8.5,segments=passage?384:136
  for(let i=0;i<=segments;i++){
    const x=-span+i/segments*2*span,centre=creek(x)
    const grade=passage?passageRelief(x,centre):0
    for(const sign of [-1,1]){waterPos.push(x,-.27+grade,centre+sign*(.8+.05*Math.cos(x)));waterUV.push((x+8.5)/17,(sign+1)*.5)}
    if(i>0){const b=i*2;waterIndex.push(b-2,b-1,b,b,b-1,b+1)}
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(waterPos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(waterUV,2));geo.setIndex(waterIndex)
  const motion={value:0}
  const stream=new T.Mesh(geo,new T.ShaderMaterial({
    uniforms:{woodsLights:levels,clock:motion},side:T.DoubleSide,
    vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 p;uniform vec3 woodsLights;uniform float clock;
      void main(){
        float v=p.y;
        float ripple=pow(.5+.5*sin(v*65.+sin(p.x*87.+clock*.52)*2.6+clock*1.22),17.);
        float ed=1.-smoothstep(.31,.5,abs(v-.5));
        float silver=ripple*ed*(.24+.12*sin(p.x*45.+clock*.47));
        float reflection=(p.x-.68)*4.6;
        float gold=pow(.5+.5*sin(p.x*95.+v*8.+clock*1.13),5.)*exp(-reflection*reflection)*ed*woodsLights.y;
        vec3 c=mix(vec3(.023,.068,.126),vec3(.031,.118,.185),ed);
        c+=vec3(.13,.22,.33)*silver+vec3(.44,.20,.038)*gold*(.38+.62*ripple);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  }))
  scene.add(stream)

  const beds:T.InstancedMesh[]=[]
  const flower=new Sculpture()
  flower.add(stalk,'#5e8767',0,.115,0,.019,.23,.019)
  flower.add(petal,'#618a62',.055,.12,0,.08,.019,.035,0,0,.38)
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    flower.add(petal,i%2?'#c9a0c9':'#f0d5d7',Math.cos(a)*.065,.232,Math.sin(a)*.065,.053,.023,.045,.18,a,0)
  }
  flower.add(round,'#e1bc72',0,.252,0,.036,.029,.036)
  const flowerMesh=flower.mesh(false,natural)
  const plots=lightwood.objectives.map(({point:[x,z]},sector)=>Array.from({length:sector===0?24:19},(_,i)=>{
    const side=i%2?-1:1
    const p=pathSamples[Math.min(79,10+sector*26+i%11)]
    const px=p.x+side*(1.21+rng()*.48),pz=p.z+(rng()-.5)*.38
    const [fx,fz]=Math.abs(pz-creek(px))>1.09?[px,pz]:[x+(rng()-.5)*1.9,z+1.05+rng()*.6]
    return [fx,fz,.68+rng()*.52,ground(fx,fz)]
  }))
  for(const plot of plots){
    const bed=new T.InstancedMesh(flowerMesh.geometry,natural,plot.length)
    bed.frustumCulled=false;beds.push(bed);scene.add(bed)
  }
  return {levels,motion,flowerGrowth(state:readonly number[],clock:number){
    beds.forEach((bed,i)=>{
      for(const [j,[x,z,size,y]] of plots[i].entries()){
        const glow=T.MathUtils.smoothstep(state[i],j/65,.68+j/68)
        matrix.position.set(x,y,z)
        matrix.rotation.set(.045*Math.sin(clock*1.6+j)*glow,j*1.8,0)
        matrix.scale.set(size*(.42+.58*glow),size*(.26+.74*glow),size*(.42+.58*glow))
        matrix.updateMatrix();bed.setMatrixAt(j,matrix.matrix)
      }
      bed.instanceMatrix.needsUpdate=true
    })
  }}
}
