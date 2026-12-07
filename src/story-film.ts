import { animateGla, isAnimatedGla, animateRoc, newBrunaRig } from './imported-characters'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Bruna, findEyes, loadModel } from './actors'
import { explorerModel } from './explorer-bruna'
import { parkTree } from './scenery'
const V=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const soft=(a:number,b:number,t:number)=>T.MathUtils.smoothstep(t,a,b)
const tone=(color:string)=>new T.MeshStandardMaterial({color,roughness:.84})
const box=(parent:T.Object3D,color:string,x:number,y:number,z:number,w:number,h:number,d:number)=>{
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),tone(color))
  mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh)
  return mesh
}
const rounded=(parent:T.Object3D,color:string,x:number,y:number,z:number,w:number,h:number,d:number)=>{
  const mesh=new T.Mesh(new T.SphereGeometry(1,24,16),tone(color))
  mesh.scale.set(w,h,d);mesh.position.set(x,y,z)
  mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh)
  return mesh
}
const cushion=(parent:T.Object3D,color:string,x:number,y:number,z:number,w:number,h:number,d:number)=>{
  const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,h*.38),tone(color))
  mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh)
  return mesh
}
function lighting(scene:T.Scene,night:boolean){
  scene.add(new T.HemisphereLight(night?'#a7becf':'#fff4d9',night?'#544463':'#71865a',night?1.17:2.25))
  const sun=new T.DirectionalLight(night?'#b9cfff':'#ffe3ab',night?1.8:3.15)
  sun.position.set(night?-4:5,8,4);sun.castShadow=true
  sun.shadow.mapSize.set(1024,1024)
  Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,far:35})
  sun.shadow.normalBias=.027
  scene.add(sun)
}

function bedroom(model:T.Group){
  const scene=new T.Scene()
  scene.background=new T.Color('#1b2136')
  lighting(scene,true)
  box(scene,'#663e35',0,-.12,0,8,.24,6)
  for(let i=0;i<13;i++)box(scene,['#a47051','#9a6245','#ae7955'][i%3],(i-6)*.56,-.018,0,.551,.04,5.94)
  box(scene,'#746381',0,1.9,-2.34,8,3.8,.15)
  box(scene,'#615470',-3.85,1.9,-.26,.16,3.8,4.2)
  box(scene,'#bf926e',0,.085,-2.22,7.7,.15,.09)
  box(scene,'#4c3449',-2.32,2.36,-2.20,1.67,1.88,.12)
  const windowPane=box(scene,'#314c77',-2.32,2.36,-2.12,1.48,1.68,.03)
  ;(windowPane.material as T.MeshStandardMaterial).emissive.set('#365685')
  ;(windowPane.material as T.MeshStandardMaterial).emissiveIntensity=.48
  for(const x of [-2.32,-3.1,-1.54])box(scene,'#ad816f',x,2.36,-2.07,.055,1.74,.065)
  for(const y of [1.50,2.25,3.22])box(scene,'#ad816f',-2.32,y,-2.07,1.61,.055,.066)
  rounded(scene,'#fbf2cc',-2.70,2.81,-2.05,.18,.18,.025)
  for(let i=0;i<10;i++)rounded(scene,'#cbd6ee',-3.01+(i*.591%1.35),1.65+(i*.33%1.47),-2.08,.015,.015,.01)

  // A small carved wooden bed, a pillow and a quilt around the seated character.
  box(scene,'#946047',.12,.27,-.26,2.28,.25,2.92)
  for(const x of [-.94,1.17])for(const z of [-1.60,1.06])box(scene,'#ad7651',x,.29,z,.15,.58,.16)
  box(scene,'#ab7755',.12,.70,-1.64,2.23,1.23,.16)
  for(let i=0;i<8;i++)box(scene,'#c28d68',-.81+i*.264,.83,-1.54,.018,.89,.025)
  cushion(scene,'#d8c4bf',.12,.48,-.28,2.15,.37,2.84)
  cushion(scene,'#e9c8d9',.10,.73,-1.16,1.62,.22,.68)
  cushion(scene,'#8d6c9c',.12,.71,.48,2.14,.25,1.48)
  for(let i=0;i<5;i++)box(scene,i%2?'#b893af':'#a47ca8',-.68+i*.39,.836,.73,.017,.004,.93)
  box(scene,'#96674f',-1.73,.40,-1.10,.73,.78,.67)
  box(scene,'#b98a67',-1.73,.80,-1.10,.85,.1,.76)
  box(scene,'#c89572',-1.73,.48,-.75,.61,.26,.035)
  rounded(scene,'#eed19b',-1.72,.48,-.709,.058,.058,.044)
  const lampStem=new T.Mesh(new T.CylinderGeometry(.046,.067,.37,16),tone('#a57555'))
  lampStem.position.set(-1.74,1.035,-1.12);scene.add(lampStem)
  const shadeMat=new T.MeshStandardMaterial({color:'#ffcf85',emissive:'#ffb569',emissiveIntensity:.46,roughness:.7})
  const shade=new T.Mesh(new T.CylinderGeometry(.19,.32,.33,32,1,true),shadeMat)
  shade.position.set(-1.74,1.32,-1.12);shade.material.side=T.DoubleSide;scene.add(shade)
  const lamp=new T.PointLight('#ffbd77',13,8,2);lamp.position.set(-1.74,1.29,-.99);scene.add(lamp)
  const rug=new T.Mesh(new T.CircleGeometry(1.52,52),tone('#626b91'))
  rug.rotation.x=-Math.PI/2;rug.scale.y=.64;rug.position.set(.11,.013,1.45);scene.add(rug)
  box(scene,'#b48768',2.19,1.96,-2.08,1.53,.075,.43)
  for(let i=0;i<5;i++){
    const spine=box(scene,['#7d9a8d','#bd8f87','#a28bb9','#d2aa75','#9b7676'][i],1.71+i*.16,2.12,-2.10,.135,.26+i*.031,.25)
    spine.rotation.z=(i===4?-.17:0)
    box(scene,'#e6c6a2',1.71+i*.16,2.08,-1.969,.090,.014,.005)
  }
  rounded(scene,'#aa866d',2.67,2.12,-2.07,.21,.21,.14)
  rounded(scene,'#bc967a',2.67,2.37,-2.06,.163,.145,.135)
  for(const dx of [-.10,.10])rounded(scene,'#b38c70',2.67+dx,2.49,-2.06,.075,.079,.063)
  box(scene,'#c4966d',.39,2.66,-2.23,.73,.82,.09)
  box(scene,'#d4aaaf',.39,2.66,-2.18,.63,.72,.015)
  rounded(scene,'#e7c894',.39,2.70,-2.17,.19,.19,.01)

  // The pink headband follows the same articulated head as the original model.
  const head=model.getObjectByName('head')
  if(head){
    const braid=Array.from({length:35},(_,i)=>{
      const a=(i/34-.5)*Math.PI
      return V(Math.sin(a)*.306,.432+.11*Math.cos(a)+Math.sin(i*1.7)*.011,.21*Math.cos(a)+.027)
    })
    head.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(braid),42,.020,8,false),tone('#e2a4d7')))
  }
  model.traverse(o=>{
    if(o instanceof T.Mesh&&!Array.isArray(o.material)&&o.material instanceof T.MeshStandardMaterial){
      const original=o.material.name
      if(original.includes('maragda')||original==='Mocador'||original.includes('Ros castany')||original.includes('Reflex mel')){
        o.material=o.material.clone()
        o.material.color.set(original.includes('maragda')?'#ca9cc9':original==='Mocador'?'#8a668f':'#ac7b50')
      }
    }
    if(/motxilla|tirant/i.test(o.name))o.visible=false
  })
  const hero=new T.Group();hero.add(model);hero.position.set(.12,.24,-.36);scene.add(hero)
  const pose=(t:number,sleep:number)=>{
    hero.position.y=.24+Math.sin(t*1.35)*.012+.13*sleep
    hero.position.z=-.36+.20*sleep
    hero.rotation.set(-sleep*.91,Math.sin(t*.48)*.035,-sleep*.09)
    if(head)head.rotation.set(.32+sleep*.18,Math.sin(t*.68)*.09,-sleep*.14)
    for(const [i,side] of ['L','R'].entries()){
      model.getObjectByName('arm'+side)?.rotation.set(-1.19+sleep*.51+Math.sin(t*1.7+i)*.035,0,(i?1:-1)*.19)
      model.getObjectByName('leg'+side)?.rotation.set(-1.46+sleep*.25,0,(i?1:-1)*.08)
    }
    const blink=1-.94*Math.max(0,1-Math.abs((t%4.2)-3.87)*10)
    for(const eye of findEyes(model))eye.scale.y=Math.max(.05,blink*(1-sleep))
  }

  const book=new T.Group();book.position.set(.13,.91,.37);book.rotation.x=.13;scene.add(book)
  box(book,'#436355',0,0,0,1.33,.07,.84)
  for(const side of [-1,1]){
    const page=box(book,'#f5dfb0',side*.307,.055,0,.604,.042,.78)
    page.rotation.z=side*.07
  }
  const figures=new T.Group();figures.position.y=.077;book.add(figures)
  const river=box(figures,'#6baec4',.23,0,0,.17,.009,.67);river.rotation.y=-.47
  for(let i=0;i<8;i++){
    const tree=parkTree(0);tree.scale.setScalar(.058+(i%3)*.012);tree.position.set(-.54+(i*.123% .66),.015,-.26+(i*.181% .48));figures.add(tree)
  }
  for(let i=0;i<7;i++)box(figures,'#b47e52',.08+i*.042,.025,.04,.041,.025,.145)
  const leaf=rounded(scene,'#78a64a',.89,.878,.68,.097,.011,.047)
  leaf.rotation.y=.61;leaf.visible=false
  figures.scale.y=.42
  return {scene,pose,leaf}
}

function lake(cabin:T.Group,fox:T.Group,squirrel:T.Group,hero:Bruna){
  const scene=new T.Scene()
  scene.background=new T.Color('#a9c9cf')
  scene.fog=new T.Fog('#b8d4c8',16,42)
  lighting(scene,false)
  const bank=new T.Shape()
  bank.moveTo(-13,-11);bank.lineTo(14,-11);bank.lineTo(14,10);bank.lineTo(-13,10);bank.closePath()
  const hole=new T.Path();hole.absellipse(-3,-.1,4.4,3.3,0,Math.PI*2,true);bank.holes.push(hole)
  const grass=tone('#729458')
  grass.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 landscapePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlandscapePoint=position.xy;')
    shader.fragmentShader='varying vec2 landscapePoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float meadow=sin(landscapePoint.x*1.42+landscapePoint.y*.6)*sin(landscapePoint.y*1.27);
      float blades=sin(landscapePoint.x*79.0+landscapePoint.y*31.0)*sin(landscapePoint.y*73.0);
      diffuseColor.rgb*=.93+.11*meadow+.042*blades;`)
  }
  const ground=new T.Mesh(new T.ShapeGeometry(bank,56),grass)
  ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground)
  const waterTime={value:0}
  const waterMat=new T.MeshStandardMaterial({color:'#40889b',roughness:.25,metalness:.19})
  waterMat.onBeforeCompile=shader=>{
    shader.uniforms.uLakeTime=waterTime
    shader.vertexShader='varying vec2 lakePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlakePoint=position.xy;')
    shader.fragmentShader='varying vec2 lakePoint;uniform float uLakeTime;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float flow=sin(lakePoint.y*42.0+sin(lakePoint.x*19.0+uLakeTime*.9)*1.8-uLakeTime*2.1);
      float crossflow=sin(lakePoint.x*32.0+lakePoint.y*17.0+uLakeTime*.8);
      float sparkle=smoothstep(.82,1.0,flow)*smoothstep(.0,1.0,crossflow);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.68,.64),.22*sparkle+.27*smoothstep(.62,1.0,length(lakePoint)));`)
  }
  const water=new T.Mesh(new T.CircleGeometry(1,96),waterMat)
  water.rotation.x=-Math.PI/2;water.scale.set(4.48,3.38,1);water.position.set(-3,-.04,.1);scene.add(water)
  const glints=Array.from({length:17},(_,i)=>{
    const mesh=rounded(scene,'#a9d2c1',-3+(i*.727%5)-2.5,-.027,(i*.652%3.4)-1.7,.15+i%4*.048,.002,.020)
    mesh.castShadow=false
    return mesh
  })
  for(let i=0;i<39;i++){
    const a=i*.61,r=1+(i%3)*.037
    const rock=rounded(scene,['#a4a08a','#b6af92','#8e9682'][i%3],-3+4.4*r*Math.cos(a),.015,3.3*r*Math.sin(a),.22+i%3*.04,.11+i%4*.04,.17)
    rock.rotation.y=i*.47
  }
  for(let i=0;i<17;i++){
    const x=-9+(i%9)*2.16
    // Leave the foreground walk and the cottage visible from both camera positions.
    if(i>=9&&x> -3.7)continue
    const tree=parkTree(i%5===0?1:0)
    tree.position.set(x,0,i<9?-5.1-(i%3)*.85:6.7+(i%4)*.32)
    tree.scale.setScalar(.8+(i%4)*.14);scene.add(tree)
  }
  for(let i=0;i<35;i++){
    const x=i%2?1.30+(i*.73%.65):4.25+(i*.83%1.9),z=-1.55+(i*.68%6.2)
    box(scene,'#638343',x,.13,z,.018,.23,.018).rotation.z=.18
    rounded(scene,['#dfaa66','#dba6bf','#f0d98a'][i%3],x-.018,.256,z,.065,.032,.062)
  }
  for(let i=0;i<13;i++){
    const a=2.03+i*.51
    const x=-3+4.37*Math.cos(a),z=3.24*Math.sin(a)
    for(let j=0;j<3;j++)box(scene,'#647c3b',x+j*.105,.24+j*.059,z,.026,.51+j*.11,.032).rotation.z=(j-1)*.22
  }
  cabin.position.set(3.75,0,-2.7);cabin.rotation.y=-.16;scene.add(cabin)
  const path=new T.Mesh(new T.CircleGeometry(1,48),tone('#d1b18a'))
  path.position.set(2.65,.013,.76);path.rotation.x=-Math.PI/2;path.rotation.z=-.29
  path.scale.set(1.12,3.40,1);path.receiveShadow=true;scene.add(path)
  const warm=new T.PointLight('#ffc077',2.1,5,2);warm.position.set(3.45,1.53,-1.41);scene.add(warm)
  fox.scale.setScalar(.86);squirrel.scale.setScalar(.75)
  scene.add(fox,squirrel,hero.root)
  return {scene,glints,fox,squirrel,hero,waterTime}
}

const endingSub=[
  [0,'A l’altra banda del bosc, el camí baixa fins a un llac.'],
  [6,'«És casa nostra!», crida la Gla. En Roc ja li ha passat al davant.'],
  [12,'«Gràcies, Bruna. I si tornes, et guardarem un aglà. Bé... en guardarem dos!»'],
  [21,'La Bruna obre els ulls. El llibre és al llit.'],
  [28,'I, al costat del llibre, hi ha una fulla. Com hi ha arribat?'],
] as const
export function endingCaption(time:number,lakeStory=false){
  if(lakeStory&&time>=9&&time<14)return 'En Roc aixeca el test de l’entrada. La clau de casa era a sota!'
  for(let index=endingSub.length-1;index>=0;index--)if(time>=endingSub[index][0])return endingSub[index][1]
  return endingSub[0][1]
}
export const endingLength=35

export async function renderEnding(host:HTMLElement,signal:AbortSignal){
  const [cabin,fox,squirrel]=await Promise.all(['cabana','roc','gla'].map(loadModel))
  if(signal.aborted)return
  const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.18
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  const room=bedroom(newBrunaRig()?.scene??explorerModel())
  const outside=lake(cabin,fox,squirrel,new Bruna())
  const camera=new T.PerspectiveCamera(41,1,.04,72)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  host.prepend(renderer.domElement)
  let cw=0,ch=0
  const resize=()=>{
    const w=host.clientWidth,h=host.clientHeight
    if(!w||!h||(w===cw&&h===ch))return
    cw=w;ch=h;camera.aspect=w/h
    camera.updateProjectionMatrix();renderer.setSize(w,h,false)
  }
  signal.addEventListener('abort',()=>{
    for(const scene of [room.scene,outside.scene])scene.traverse(node=>{
      if(!(node instanceof T.Mesh))return
      node.geometry.dispose()
      for(const material of Array.isArray(node.material)?node.material:[node.material])material.dispose()
    })
    renderer.dispose();renderer.domElement.remove()
  },{once:true})
  let previous=0
  let cheered=false
  const render=(t:number)=>{
    resize()
    const dt=Math.min(.05,Math.max(0,t-previous));previous=t
    const narrow=camera.aspect<.85
    const set=(position:T.Vector3,target:T.Vector3)=>{
      if(narrow)position.z+=(position.z-target.z)*.30
      camera.position.copy(position);camera.lookAt(target)
    }
    if(t<21){
      outside.waterTime.value=reduced?0:t
      const travel=soft(0,5,t),dash=soft(5.8,10.6,t)
      outside.hero.root.position.set(1.10+1.27*travel,0,4.45-3.97*travel)
      outside.hero.update(dt,t<4.9,.3,-1)
      if(!cheered&&t>11.5){cheered=true;outside.hero.celebrate()}
      for(const [i,animal] of [outside.fox,outside.squirrel].entries()){
        const run=soft(6+i*.24,10.6+i*.21,t)
        animal.position.set(.45+i*.74+1.3*travel+1.13*run,reduced||isAnimatedGla(animal)?0:Math.abs(Math.sin(t*(t>6?12:8)+i))*((t<5||t>6&&t<11)?.135:.018),3.92+i*.36-3.25*travel-2.19*run)
        animal.rotation.y=t<11?2.8:Math.PI*.07
      }
      animateRoc(outside.fox,dt,t<5||t>6&&t<11,reduced,t>=11)
      animateGla(outside.squirrel,dt,t<5||t>6&&t<11,reduced,t>=11)
      outside.glints.forEach((mesh,i)=>{mesh.scale.x=.21+.09*Math.sin(t*1.1+i);mesh.position.y=-.022})
      const p=reduced?0:dash*.65
      set(V(9.5-p*2,6.6-p*1.1,11.3-p*1.8),V(.9+p*2.2,.44,-.3-p))
      renderer.render(outside.scene,camera);return
    }
    room.pose(reduced?0:t,1-soft(21.4,26,t))
    room.leaf.visible=t>25
    const f=reduced?0:soft(24,31,t)
    const pos=V(4.3,3.08,5.8).lerp(V(.31,2.33,1.84),f)
    set(pos,V(.02,1.21,-.36).lerp(V(.13,1.16,.38),f))
    renderer.render(room.scene,camera)
  }
  const explore=(onArrive:()=>void)=>{
    const player=V(2.1,0,4.6)
    const target=player.clone()
    const ray=new T.Raycaster()
    const floor=new T.Plane(V(0,1,0),0)
    let frame=0
    let last=performance.now()
    let elapsed=0
    const input=new AbortController()
    const keys=new Set<string>()
    const clampTarget=()=>{
      target.x=T.MathUtils.clamp(target.x,1.68,5.45)
      target.z=T.MathUtils.clamp(target.z,.29,5.35)
    }
    const stop=()=>{input.abort();cancelAnimationFrame(frame)}
    signal.addEventListener('abort',stop,{once:true})
    renderer.domElement.addEventListener('pointerdown',event=>{
      if(event.button!==0||!event.isPrimary)return
      const bounds=renderer.domElement.getBoundingClientRect()
      ray.setFromCamera(new T.Vector2((event.clientX-bounds.left)/bounds.width*2-1,
        1-(event.clientY-bounds.top)/bounds.height*2),camera)
      if(ray.ray.intersectPlane(floor,target))clampTarget()
    },{signal:input.signal})
    window.addEventListener('keydown',event=>{
      if(!event.key.startsWith('Arrow')||event.ctrlKey||event.metaKey||event.altKey)return
      event.preventDefault();keys.add(event.key)
    },{signal:input.signal})
    window.addEventListener('keyup',event=>keys.delete(event.key),{signal:input.signal})
    window.addEventListener('blur',()=>keys.clear(),{signal:input.signal})
    const step=(now:number)=>{
      resize()
      const dt=Math.min(.05,(now-last)/1000);last=now;elapsed+=dt
      outside.waterTime.value=reduced?0:elapsed
      if(keys.size){
        target.copy(player).add(V(Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')),0,
          Number(keys.has('ArrowDown'))-Number(keys.has('ArrowUp'))))
        clampTarget()
      }
      const delta=target.clone().sub(player)
      const distance=delta.length()
      if(distance>.024)player.addScaledVector(delta,Math.min(1,dt*2.1/distance))
      outside.hero.root.position.copy(player)
      outside.hero.update(dt,distance>.024,delta.x,delta.z)
      outside.fox.position.set(player.x-.46,0,player.z+.37)
      outside.squirrel.position.set(player.x+.53,0,player.z+.52)
      outside.fox.rotation.y=outside.squirrel.rotation.y=outside.hero.root.rotation.y
      animateRoc(outside.fox,dt,distance>.024,reduced)
      animateGla(outside.squirrel,dt,distance>.024,reduced)
      outside.glints.forEach((mesh,i)=>{mesh.scale.x=.21+.09*Math.sin(elapsed*1.1+i)})
      const focus=V(player.x-.7,.19,player.z-2.6)
      camera.position.copy(focus).add(V(5.4,5.8,camera.aspect<.85?10.3:8.7))
      camera.lookAt(focus)
      renderer.render(outside.scene,camera)
      if(player.z<1.05){stop();onArrive();return}
      frame=requestAnimationFrame(step)
    }
    frame=requestAnimationFrame(step)
    return stop
  }
  return {render,explore}
}
