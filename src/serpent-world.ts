import { animateGla, animateClassicRoc, animateRoc } from './imported-characters'
import * as T from 'three'
import { Bruna, loadModel } from './actors'
import { CompanionTrail, companionHop, type Companion } from './companions'
import { levelArrival, levelEntrance, levelExit, levelStation } from './level-layout'
import { Movement } from './movement'
import { stationScale, stationVerge, trailBounds, type TrailMark } from './region-signs'
import { regionLights } from './path-lighting'
import { createStoneSprite, FireflySprites } from './magic-stone-3d'
import { StoneFireflies } from './stone-fireflies'
import { paintSign } from './trail-signs'
import { buildSerpentPark } from './serpent-scenery'
import { parkFriends, serpentWalkable, serpentWalkPath } from './serpent-terrain'

function release(root:T.Object3D){
  const geometry=new Set<T.BufferGeometry>(), materials=new Set<T.Material>(), textures=new Set<T.Texture>()
  root.traverse(object=>{
    if(object instanceof T.Mesh){
      geometry.add(object.geometry)
      for(const material of ([] as T.Material[]).concat(object.material))materials.add(material)
    }
  })
  for(const material of materials){
    for(const value of Object.values(material))if(value instanceof T.Texture)textures.add(value)
    material.dispose()
  }
  geometry.forEach(item=>item.dispose())
  textures.forEach(item=>item.dispose())
}

const viewAngle=.23

export class SerpentWorld {
  private scene=new T.Scene()
  private camera=new T.OrthographicCamera()
  private renderer:T.WebGLRenderer
  private ray=new T.Raycaster()
  private target=new T.Vector3()
  private hero?:Bruna
  private position:T.Vector2
  private movement:Movement
  private input=new AbortController()
  private observer:ResizeObserver
  private companions:CompanionTrail
  private pets=new Map<Companion,T.Group>()
  private visitors:T.Group[]=[]
  private active:readonly Companion[]=[]
  private animatePark:(time:number)=>void
  private stones:{model:ReturnType<typeof createStoneSprite>;x:number;z:number;scale:number}[]=[]
  private fireflies:StoneFireflies
  private fireflySprites=new FireflySprites(this.scene)
  private reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  private frame=0
  private previous=0
  private elapsed=0
  private width=1
  private height=1
  private disposed=false
  private light:T.DirectionalLight

  constructor(private host:HTMLElement,arrival:'north'|'south',private progress:()=>number,private update:(moving:boolean,dt:number)=>void,onError:()=>void){
    this.renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
    this.renderer.setClearColor(0,0)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5))
    this.renderer.shadowMap.enabled=true
    this.renderer.shadowMap.type=T.PCFShadowMap
    this.scene.fog=new T.Fog('#bbdfdd',30,54)
    this.scene.add(new T.HemisphereLight('#fff0c9','#84948d',2.0))
    this.light=new T.DirectionalLight('#ffe2b3',2.35)
    this.light.position.set(-8,16,6)
    this.light.castShadow=true
    Object.assign(this.light.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:1,far:35})
    this.light.shadow.mapSize.set(1024,1024)
    this.light.shadow.normalBias=.035
    this.scene.add(this.light)
    this.animatePark=buildSerpentPark(this.scene)
    this.animatePark(0)
    for(const asset of ['serpent-tobogan','serpent-botiga'])void loadModel(asset).then(model=>{
      if(this.disposed){release(model);return}
      this.scene.add(model)
    }).catch(()=>{if(!this.disposed)onError()})
    for(const [i,asset] of ['marc','abril','abril'].entries())void loadModel(asset).then(model=>{
      if(this.disposed){release(model);return}
      const [x,z]=parkFriends[i]; model.position.set(x,0,z)
      model.scale.setScalar(i===2?.85:.9);model.rotation.y=i===1?-.35:.2
      this.visitors[i]=model;this.scene.add(model)
    }).catch(()=>{})
    this.position=new T.Vector2(...levelArrival('serpent',arrival==='north'))
    this.movement=new Movement(this.position,()=>false,{walkable:serpentWalkable,path:serpentWalkPath,angle:viewAngle})
    this.companions=new CompanionTrail({x:this.position.x,y:this.position.y},serpentWalkable,arrival==='north'?0:Math.PI,viewAngle)
    this.target.set(this.position.x,0,this.position.y)
    this.addSign(levelEntrance('serpent'),'Entrada','leaf')
    this.addSign(levelExit('serpent'),'Final del camí','arrow')
    for(let i=0;i<3;i++)this.addStone(stationVerge('serpent',i,levelStation('serpent',i),false,this.stones.map(({x,z})=>[x,z])),stationScale(i),i)
    const stops=[0,1,2].map(i=>new T.Vector2(...levelStation('serpent',i)))
    const paths=stops.slice(0,2).map((from,i)=>[from,...serpentWalkPath(from,stops[i+1])])
    this.fireflies=new StoneFireflies(this.stones.map(({x,z})=>({x,y:z})),paths,regionLights(this.progress()))
    const canvas=this.renderer.domElement
    canvas.setAttribute('aria-label','Parc del Serpent en 3D. Toca el terra, fes servir el joystick o les fletxes.')
    canvas.setAttribute('role','img')
    host.append(canvas)
    canvas.addEventListener('webglcontextlost',()=>{if(!this.disposed)onError()},{signal:this.input.signal})
    canvas.addEventListener('pointerdown',event=>{
      if(this.movement.paused||event.button!==0||!event.isPrimary)return
      const bounds=canvas.getBoundingClientRect()
      this.ray.setFromCamera(new T.Vector2(
        (event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2,
      ),this.camera)
      const point=this.ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3())
      if(point)this.walkTo(point.x,point.z)
    },{signal:this.input.signal})
    this.observer=new ResizeObserver(()=>this.resize())
    this.observer.observe(host)
    this.resize()
    this.hero=new Bruna()
    this.hero.root.position.set(this.position.x,0,this.position.y)
    this.scene.add(this.hero.root)
    for(const pet of ['roc','gla'] as const)void loadModel(pet).then(model=>{
      if(this.disposed){release(model);return}
      model.visible=false
      model.scale.setScalar(pet==='roc'?.72:.66)
      this.pets.set(pet,model)
      this.scene.add(model)
    }).catch(()=>{})
    this.frame=requestAnimationFrame(this.loop)
  }

  private addSign([x,z]:readonly [number,number],label:string,glyph:'leaf'|'arrow'){
    const scale=glyph==='arrow'?.74:1
    const texture=new T.CanvasTexture(paintSign(label,glyph))
    texture.colorSpace=T.SRGBColorSpace
    const post=new T.Mesh(new T.CylinderGeometry(.052,.062,1.02,8),new T.MeshStandardMaterial({color:'#79523a'}))
    post.scale.setScalar(scale);post.position.set(x,.51*scale,z);post.castShadow=true;this.scene.add(post)
    const sign=new T.Mesh(new T.PlaneGeometry(1.66,.48),new T.MeshBasicMaterial({map:texture,alphaTest:.4,side:T.DoubleSide}))
    sign.scale.setScalar(scale);sign.position.set(x,1.05*scale,z+.03)
    this.scene.add(sign)
  }

  private addStone([x,z]:readonly [number,number],scale:number,index:number){
    const model=createStoneSprite(index,scale,x,z)
    this.stones.push({model,x,z,scale})
    this.scene.add(model.sprite,model.shadow)
  }

  private resize(){
    this.width=Math.max(1,this.host.clientWidth);this.height=Math.max(1,this.host.clientHeight)
    const aspect=this.width/this.height
    const view=Math.max(this.width<700?12.5:13.7,8.7/aspect)
    Object.assign(this.camera,{left:-view*aspect/2,right:view*aspect/2,top:view/2,bottom:-view/2,near:.1,far:75})
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.width,this.height)
  }

  readMap(){this.hero?.readMap(this.camera.position)}
  endMapReading(){this.hero?.endMapReading()}
  point(x:number,z:number,height=0){
    const p=new T.Vector3(x,height,z).project(this.camera)
    return {x:(p.x+1)*this.width/2,y:(1-p.y)*this.height/2}
  }
  signBounds(kind:TrailMark,x:number,z:number){
    if(kind==='stone'){
      const index=this.stones.findIndex((_,i)=>{const [sx,sz]=levelStation('serpent',i);return x===sx&&z===sz})
      if(index>=0){
        const stone=this.stones[index]
        return trailBounds('stone',this.point(stone.x,stone.z),this.height/(this.camera.top-this.camera.bottom)*stone.scale)
      }
    }
    const p=this.point(x,z,1.04)
    return {x:p.x-38,y:p.y-24,width:76,height:54}
  }
  near(x:number,z:number,radius=.94){return this.position.distanceToSquared(new T.Vector2(x,z))<radius*radius}
  walkTo(x:number,z:number){this.movement.setTarget(new T.Vector2(x,z))}
  setPaused(paused:boolean){this.movement.setPaused(paused)}
  setJoystick(x:number,y:number){this.movement.joystick.set(x,y)}
  setCompanions(active:readonly Companion[]){this.active=active;this.companions.setCompanions(active)}
  celebrate(){if(!this.reduced)this.hero?.celebrate()}
  afterLighting(reward:()=>void){this.fireflies.afterLighting(reward)}

  private loop=(now:number)=>{
    const dt=Math.min(.05,(now-(this.previous||now))/1000)
    this.previous=now
    const oldX=this.position.x,oldZ=this.position.y
    const moving=this.hero?this.movement.move(dt):false
    if(this.hero){
      this.hero.root.position.set(this.position.x,0,this.position.y)
      this.hero.update(dt,moving,this.position.x-oldX,this.position.y-oldZ,this.reduced)
    }
    this.companions.update({x:this.position.x,y:this.position.y},this.movement.paused?0:dt,this.reduced)
    for(const [id,pet] of this.pets)pet.visible=this.active.includes(id)
    for(const [id,pose] of this.companions.entries()){
      const pet=this.pets.get(id)
      if(pet){
        const idleDt=this.movement.paused?0:dt
        const imported=id==='roc'?animateRoc(pet,idleDt,pose.moving,this.reduced):animateGla(pet,idleDt,pose.moving,this.reduced)
        if(id==='roc'&&!imported)animateClassicRoc(pet,idleDt,pose.moving,this.reduced)
        pet.position.set(pose.point.x,imported||this.reduced||!pose.moving?0:companionHop(pose.distance,id),pose.point.y)
        pet.rotation.y=pose.heading
      }
    }
    if(!this.reduced){this.elapsed+=dt;this.animatePark(this.elapsed)}
    this.visitors.forEach((visitor,i)=>{
      if(!visitor)return
      const head=visitor.getObjectByName('Cap')
      if(head)head.rotation.z=this.reduced?0:.055*Math.sin(this.elapsed*.8+i*2)
    })
    const phase=regionLights(this.progress())
    if(!this.movement.paused)this.fireflies.update(phase,dt,this.reduced)
    for(const [i,{model}] of this.stones.entries())model.update(i<phase,this.fireflies.burst(i))
    this.fireflySprites.update(this.fireflies.swarm(this.reduced?0:this.elapsed))
    const follow=this.reduced?1:1-Math.exp(-dt*5)
    this.target.x+=(this.position.x*.78-this.target.x)*follow
    this.target.z+=(this.position.y*.72-this.target.z)*follow
    this.camera.position.copy(this.target).add(new T.Vector3(Math.sin(viewAngle)*19,17,Math.cos(viewAngle)*19))
    this.camera.lookAt(this.target);this.camera.updateMatrixWorld()
    this.renderer.render(this.scene,this.camera)
    if(!this.movement.paused)this.fireflies.finish()
    this.update(moving,dt)
    if(!this.disposed)this.frame=requestAnimationFrame(this.loop)
  }

  dispose(){
    this.disposed=true
    cancelAnimationFrame(this.frame)
    this.input.abort();this.movement.dispose();this.observer.disconnect()
    this.fireflySprites.dispose()
    for(const {model} of this.stones)model.dispose()
    release(this.scene);this.light.shadow.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }
}
