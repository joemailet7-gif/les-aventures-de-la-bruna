import { RocIdleSprite, spriteReady, type SpriteImage } from './roc-idle-sprite'
import { isNewCharacter } from './character-variants'
import { MapGesture } from './map-gesture'
import { blocksForestGate, cipherFace, gateCloseup, gateCloseupSeconds, gateLantern, drawForestGate, latchSwing, rocAt } from './forest-gate'
import { beyondForestBridge, forestPickup, ForestDusk, forestDuskShouldStart, forestSkyLook, nearForestPickup } from './forest-dusk'
import { forestFireflies, forestStoneScale } from './forest-stones'
import { fireflyArt, paintFirefly } from './stone-fireflies'
import { drawBridgeCart, timber } from './bridge-cart'
import { BridgeRepair, repairPlankCount, repairPlankWidth } from './bridge-repair'
import { drawHandLantern, handLanternAnchor, handLanternFlame, lanternRestHeight, lanternRestScale } from './hand-lantern'
import { forestSigns, trailFace, signAngle, signCenter, signHeight, signWidth } from './trail-signs'
import { CompanionTrail, companionArt, companionHop, type Companion } from './companions'
import { GlaSprite } from './gla-sprite'
import { companionImage, rocPortrait } from './companion-images'
import { IllustratedDepth, loadIllustratedDepth } from './illustrated-depth'
import { strideDuration, chestGlow, eyelid } from './art-motion'
import { foamPoint, riverStones } from './river-detail'
import { asset } from './assets'
import { explorerSprite } from './bruna-appearance'
import { Vector2 } from 'three'
import { Movement } from './movement'
import { bridgeHeight, bridgeZ, walkingHeight, bridgeDeckHalfWidth, onBridge, forestCipher, forestGateSpot, forestGateApproach, forestGateExit, forestExitSign, bridgeCartSite, bridgeCartApproach, chestApproach, chestSpot, bridgeNotice, height, obstacles, river, spawn, places, walkable, type Place } from './land'
import { treeObstacles } from './scenery'
import type { GameWorld, WorldEvents } from './world'

const direction=Math.atan2(13.5,19)
const cosine=Math.cos(direction), sine=Math.sin(direction)
const tilt=Math.atan2(15.5,Math.hypot(13.5,19))
const down=Math.sin(tilt), up=Math.cos(tilt)
const focusHeight=.03
const artUrl=(name:string)=>asset(`illustrat/${name}.webp`)

function load(name:string) {
  const img=new Image()
  img.src=artUrl(name)
  return img.decode().then(()=>img)
}
function damp(current:number,target:number,speed:number,dt:number){
  return current+(target-current)*(1-Math.exp(-speed*dt))
}

export class Illustrated implements GameWorld {
  readonly bridge:BridgeRepair
  private canvas=document.createElement('canvas')
  private ctx:CanvasRenderingContext2D
  private dusk=new ForestDusk()
  private gateOpening=-1
  private gateRattle=0
  private gateFocus=0
  private scriptActive=false
  private position:Vector2
  private companions:CompanionTrail
  private movement:Movement
  private zoom=1
  private baseZoom=1
  private islandRect={left:0,top:0,width:1,height:1}
  private panX=0
  private panY=0
  private get cameraLift(){return this.h*.65*this.dusk.frame.lift*forestSkyLook}
  private w=1
  private h=1
  private dpr=1
  private overview=true
  private facing=0
  private animation=0
  private joy=0
  private opening=-1
  private lit=document.createElement('canvas')
  private litContext=this.lit.getContext('2d')
  private waystoneFlies:ReturnType<typeof forestFireflies>
  private flyArt=fireflyArt()
  private signs=Object.values(forestSigns).map(sign=>({...sign,image:trailFace(sign.title,sign.symbol)}))
  private clock=0
  private previous=0
  private visible=true
  private running=true
  private resizeObserver:ResizeObserver
  private target?:Vector2
  private targetTime=0
  private mobile=matchMedia('(pointer: coarse)').matches
  private reduced=matchMedia('(prefers-reduced-motion: reduce)').matches

  static async create(host:HTMLElement,solved:number,reward:boolean,events:WorldEvents) {
    const [depth,island,fox,foxAttentive,foxBlink,chest,openChest,squirrel]=await Promise.all(
      [loadIllustratedDepth(asset('illustrat/bosc-profunditat.png')), ...['bosc','roc','roc-atent','roc-ulls','cofre','cofre-obert','gla'].map(load)] as const)
    return new Illustrated(host,solved,reward,events,depth,island,[fox,foxAttentive,foxBlink],chest,openChest,squirrel)
  }
  private constructor(host:HTMLElement,solved:number,private reward:boolean,private events:WorldEvents,
    private depth:IllustratedDepth,private island:HTMLImageElement,private fox:HTMLImageElement[],private chest:HTMLImageElement,
    private open:HTMLImageElement,private squirrel:HTMLImageElement) {
    const ctx=this.canvas.getContext('2d',{alpha:true})
    if(!ctx)throw new Error('Canvas 2D no disponible')
    this.ctx=ctx
    if(events.forestStory()){
      this.signs=this.signs.map(sign=>sign.symbol==='arrow'?{...sign,at:forestExitSign}:sign)
      this.signs.push({at:forestCipher,title:'Final del camí',symbol:'arrow',image:cipherFace()})
    }
    this.bridge=new BridgeRepair(solved)
    this.waystoneFlies=forestFireflies(this.bridge.ready?events.forestGuideStep():0)
    for(const tree of treeObstacles) if(!obstacles.includes(tree)) obstacles.push(tree)
    this.position=(this.bridge.ready?bridgeNotice.clone().add(new Vector2(.7,.34)):spawn.clone())
    this.movement=new Movement(this.position,()=>this.bridge.ready,undefined,(x,z)=>events.forestStory()&&!events.gateOpen()&&blocksForestGate(x,z))
    this.companions=new CompanionTrail(this.position,(x,y)=>walkable(x,y,this.bridge.ready),Math.PI,direction)
    this.canvas.setAttribute('aria-label','Vista il·lustrada del bosc. Toca el camí o mou-te amb les fletxes.')
    this.canvas.setAttribute('role','img')
    host.prepend(this.canvas)
    this.dusk.mount(host)
    this.resizeObserver=new ResizeObserver(()=>this.resize(host))
    this.resizeObserver.observe(host)
    this.resize(host)
    this.canvas.addEventListener('pointerdown',event=>{
      if(this.movement.paused || this.scriptActive || this.dusk.frame.staging || event.button!==0 || !event.isPrimary)return
      const rect=this.canvas.getBoundingClientRect()
      const sx=(event.clientX-rect.left-this.w*.5)/this.zoom+this.panX
      const sy=(event.clientY-rect.top-this.h*.5-this.cameraLift)/this.zoom+this.panY
      const pick=(level:number,surface:(x:number,z:number)=>number)=>{
        const at=new Vector2()
        for(let i=0;i<4;i++){
          const span=(sy+(level-focusHeight)*up)/down
          at.set(sx*cosine+span*sine,-sx*sine+span*cosine)
          level=surface(at.x,at.y)
        }
        return at
      }
      const deck=this.bridge.ready?pick(bridgeHeight(river(bridgeZ)),bridgeHeight):undefined
      this.target=this.movement.setTarget(deck&&onBridge(deck.x,deck.y)?deck:pick(.14,height))
      this.targetTime=1
    })
    requestAnimationFrame(this.loop)
  }
  setOverview(value:boolean){this.overview=value}
  setPaused(value:boolean){this.movement.setPaused(value)}
  setJoystick(x:number,y:number){if(!this.movement.paused)this.movement.joystick.set(x,y)}
  get forestNightReady(){return this.dusk.frame.shade===1&&!this.dusk.frame.staging}
  walkToRoc(){this.movement.setTarget(new Vector2(rocAt.x,rocAt.y))}
  walkTo(place:Place){this.movement.setTarget(place==='bridge'?bridgeCartApproach:place==='garden'&&this.events.forestStory()?this.events.cipherSolved()?forestGateApproach:forestCipher:place==='chest'?chestApproach:places[place])}
  isNear(place:Place,radius?:number){
    if(place==='garden'&&this.events.forestStory())return this.position.distanceTo(this.events.cipherSolved()?forestGateApproach:forestCipher)<(radius??1.32)
    if(place==='bridge'&&this.position.distanceTo(bridgeCartSite)<(radius??1.47))return true
    return this.movement.isNear(place,radius)
  }
  setCompanions(active:readonly Companion[]){this.companions.setCompanions(active)}
  celebrate(){this.joy=.95}
  repairBridge(solved:number,finish:()=>void){
    if(this.reduced){this.restoreBridge(solved);this.events.plank();finish();return}
    this.bridge.animate(solved,finish)
  }
  restoreBridge(solved:number){this.bridge.restore(solved)}
  openChest(){
    this.reward=true
    this.opening=0
    this.facing=(Math.round(Math.atan2(chestSpot.x-this.position.x,chestSpot.y-this.position.y)/(Math.PI/4))+8)%8
    this.celebrate()
  }
  private mapGesture=new MapGesture()
  private glaSprite=new GlaSprite()
  private rocIdleSprite=new RocIdleSprite()
  readMap(){this.mapGesture.play()}
  readAdventureBook(){this.mapGesture.play('book')}
  endMapReading(){this.mapGesture.stop()}
  actorScreen(place:Place){
    const p=place==='bridge'?bridgeCartSite:place==='garden'&&this.events.forestStory()?this.events.cipherSolved()?forestGateSpot:forestCipher:places[place]
    const markerHeight=p===bridgeCartSite?1.14:p===forestGateSpot?1.56:place==='garden'?signCenter:1.24
    return this.project(p.x,height(p.x,p.y)+markerHeight,p.y)
  }
  nearLantern(radius:number){return this.position.distanceTo(gateLantern)<radius}
  walkToLantern(){this.movement.setTarget(this.events.forestStory()?gateLantern:new Vector2(forestPickup.x,forestPickup.y))}
  walkThroughGate(){this.gateFocus=gateCloseupSeconds;this.movement.setTarget(forestGateExit)}
  returnToGate(){
    this.position.copy(forestGateApproach)
    this.dusk.restoreNight()
    this.companions=new CompanionTrail(this.position,(x,y)=>walkable(x,y,true),-2.2,direction)
    this.gateOpening=1
  }
  walkToGate(){this.movement.setTarget(forestGateApproach)}
  tryGate(){
    this.gateRattle=1
    this.gateFocus=gateCloseupSeconds
    this.facing=(Math.round(Math.atan2(forestGateSpot.x-this.position.x,forestGateSpot.y-this.position.y)/(Math.PI/4))+8)%8
  }
  scriptMovement(active:boolean){this.scriptActive=active;this.movement.setScripted(active)}
  takeLantern(){this.dusk.grab(this.reduced)}
  setVisible(visible:boolean){this.visible=visible;this.dusk.setVisible(visible);this.previous=0}
  private resize(host:HTMLElement){
    this.w=host.clientWidth
    this.h=host.clientHeight
    this.dpr=Math.min(window.devicePixelRatio,this.mobile?1.5:2,Math.sqrt(2000000/(this.w*this.h)))
    this.canvas.width=Math.round(this.w*this.dpr)
    this.canvas.height=Math.round(this.h*this.dpr)
    this.canvas.style.width=this.w+'px'
    this.canvas.style.height=this.h+'px'
    const aspect=this.w/this.h
    this.zoom=this.baseZoom=this.h/(aspect<.8?13.7:Math.max(15.15,24.2/aspect))
  }
  private project(x:number,y:number,z:number){
    const px=x*cosine-z*sine
    const py=(x*sine+z*cosine)*down-(y-focusHeight)*up
    return {x:this.w*.5+(px-this.panX)*this.zoom,y:this.h*.5+(py-this.panY)*this.zoom+this.cameraLift}
  }
  private drawSign(at:Vector2,image:HTMLCanvasElement,flag:boolean,scale=1){
    const c=this.ctx
    const ground=height(at.x,at.y)
    const project=(x:number,y:number,z=0)=>this.project(
      at.x+scale*(x*Math.cos(signAngle)+z*Math.sin(signAngle)),ground+scale*y,
      at.y+scale*(-x*Math.sin(signAngle)+z*Math.cos(signAngle)))
    const foot=project(0,0), top=project(0,signCenter)
    c.save()
    c.fillStyle='#36261538'
    c.beginPath();c.ellipse(foot.x+4,foot.y,9,3,0,0,Math.PI*2);c.fill()
    c.strokeStyle='#684022';c.lineWidth=this.zoom*.13;c.lineCap='round'
    c.beginPath();c.moveTo(foot.x,foot.y);c.lineTo(top.x,top.y);c.stroke()
    c.strokeStyle='#b0804c';c.lineWidth=this.zoom*.036
    c.beginPath();c.moveTo(foot.x-1.6,foot.y);c.lineTo(top.x-1.6,top.y);c.stroke()
    const width=flag?1.06:signWidth
    const left=flag?-.20:-width/2
    const a=project(left,signCenter+signHeight/2,.055)
    const b=project(left+width,signCenter+signHeight/2,.055)
    const d=project(left,signCenter-signHeight/2,.055)
    c.transform((b.x-a.x)/image.width,(b.y-a.y)/image.width,
      (d.x-a.x)/image.height,(d.y-a.y)/image.height,a.x,a.y)
    c.fillStyle='#57351c'
    if(!flag)c.fillRect(-3,-2,image.width+8,image.height+7)
    c.drawImage(image,0,0)
    c.restore()
  }
  private sprite(image:SpriteImage,p:Vector2,scale:number,vertical:number,bob=0,roll=0,ground=height(p.x,p.y),glow=0,gesture?:MapGesture){
    const foot=this.project(p.x,ground,p.y)
    const point=this.project(p.x,ground+vertical,p.y)
    const s=scale*this.zoom
    const width=s*1.14
    const footDepth=(p.x*sine+p.y*cosine)*up+(ground-focusHeight)*down
    this.depth.draw(this.ctx,point.x-width*.5,point.y-bob*this.zoom-width*.5,width,
      this.islandRect,foot.y,footDepth,down/(up*this.zoom),ctx=>{
      ctx.save()
      ctx.translate(foot.x,foot.y)
      ctx.scale(1,.39)
      const radius=s*.24
      const shade=ctx.createRadialGradient(0,0,0,0,0,radius)
      shade.addColorStop(0,`rgba(40,34,22,${.42/(1+bob*4)})`)
      shade.addColorStop(1,'transparent')
      ctx.fillStyle=shade
      ctx.fillRect(-radius,-radius,radius*2,radius*2)
      ctx.restore()
      ctx.save()
      ctx.translate(point.x,point.y-bob*this.zoom)
      ctx.rotate(roll)
      let source:CanvasImageSource=image
      if(glow>0 && this.litContext && spriteReady(image)){
        const light=this.litContext
        const size=image.width
        if(this.lit.width!==size || this.lit.height!==size) {
          this.lit.width=size
          this.lit.height=size
        }
        light.clearRect(0,0,size,size)
        light.drawImage(image,0,0)
        light.globalCompositeOperation='source-atop'
        const x=(this.actorScreen('chest').x<point.x?.39:.61)*size
        const halo=light.createRadialGradient(x,size*.40,0,x,size*.40,size*.42)
        halo.addColorStop(0,`rgba(255,211,125,${glow*.56})`)
        halo.addColorStop(1,'transparent')
        light.fillStyle=halo
        light.fillRect(0,0,size,size)
        light.globalCompositeOperation='source-over'
        source=this.lit
      }
      if(!gesture?.draw(ctx,-s*.5,-s*.5,s))ctx.drawImage(source,-s*.5,-s*.5,s,s)
      ctx.restore()
    })
  }
  private drawBridge(){
    const c=this.ctx,half=repairPlankWidth/2
    for(let i=0;i<repairPlankCount;i++){
      const pose=this.bridge.pose(i)
      if(!pose)continue
      const {x,y,z,turn}=pose
      const corners=[[-half,-bridgeDeckHalfWidth],[half,-bridgeDeckHalfWidth],[half,bridgeDeckHalfWidth],[-half,bridgeDeckHalfWidth]]
        .map(([dx,dz])=>this.project(x+dx+dz*turn,y+.064+dz*turn*.34,z+dz))
      for(const [offset,color] of [[.081,'#815936'],[0,timber[i%timber.length]]] as const) {
        c.fillStyle=color
        c.beginPath()
        corners.forEach((p,j)=>j?c.lineTo(p.x,p.y+offset*this.zoom):c.moveTo(p.x,p.y+offset*this.zoom))
        c.closePath()
        c.fill()
      }
    }
  }
  private drawRiver(){
    if(this.reduced)return
    const c=this.ctx
    for(const [i,stone] of riverStones.entries()){
      c.strokeStyle=`rgba(222,243,214,${.16+.12*Math.sin(this.clock*3+i)})`
      c.lineWidth=Math.max(1,this.zoom*.022)
      c.beginPath()
      for(let n=0;n<=5;n++){
        const at=foamPoint(stone,(n+.6)/6)
        const p=this.project(at.x,-.148,at.z+.04*Math.sin(this.clock*2+i))
        if(n)c.lineTo(p.x,p.y)
        else c.moveTo(p.x,p.y)
      }
      c.stroke()
    }
  }
  private drawChestGlow(intensity:number){
    if(intensity<=0)return
    const c=this.ctx
    const p=this.project(chestSpot.x,height(chestSpot.x,chestSpot.y)+.65,chestSpot.y)
    const radius=this.zoom*1.38
    const shine=c.createRadialGradient(p.x,p.y,0,p.x,p.y,radius)
    shine.addColorStop(0,`rgba(255,233,169,${intensity*.78})`)
    shine.addColorStop(.24,`rgba(252,188,84,${intensity*.30})`)
    shine.addColorStop(1,'transparent')
    c.fillStyle=shine
    c.fillRect(p.x-radius,p.y-radius,radius*2,radius*2)
  }
  private drawAtmosphere(){
    const c=this.ctx
    const k=this.reduced?0:this.clock
    for(let i=0;i<54;i++){
      const a=i*2.4
      const r=Math.sqrt((i+.5)/55)*.94
      const x=Math.cos(a)*9.5*r+.21*Math.sin(k+i)
      const z=Math.sin(a)*6.9*r+.24*Math.cos(k*.71+i)
      const p=this.project(x,height(x,z)+.36+(i%9)*.19,z)
      const size=.7+(i%4)*.36
      c.globalAlpha=.18+(.5+.5*Math.sin(k*1.7+i*3))*.52
      c.fillStyle=i%5?'#ffdf8c':'#fff4c8'
      c.beginPath()
      c.arc(p.x,p.y,size,0,Math.PI*2)
      c.fill()
    }
    c.globalAlpha=1
    if(this.joy>0){
      for(let i=0;i<13;i++){
        const t=1-this.joy/.95
        const a=i*2.4
        const p=this.project(this.position.x+Math.cos(a)*t*1.42,1+t*(.87+i%4*.22),this.position.y+Math.sin(a)*t*1.42)
        c.save()
        c.translate(p.x,p.y)
        c.rotate(a+t)
        c.globalAlpha=1-t
        c.fillStyle='#ffe3a0'
        c.fillRect(-1.1,-6.5,2.2,13)
        c.fillRect(-5,-1.1,10,2.2)
        c.restore()
      }
    }
  }
  private draw(moving:boolean){
    const c=this.ctx
    c.setTransform(this.dpr,0,0,this.dpr,0,0)
    c.clearRect(0,0,this.w,this.h)
    const width=25*this.zoom
    const tall=width*this.island.height/this.island.width
    this.islandRect.left=this.w*.5-width*.5-this.panX*this.zoom
    this.islandRect.top=this.h*.5-tall*.5-this.panY*this.zoom+this.cameraLift
    this.islandRect.width=width
    this.islandRect.height=tall
    c.drawImage(this.island,this.islandRect.left,this.islandRect.top,width,tall)
    this.drawRiver()
    this.drawBridge()
    if(this.target && this.targetTime>0){
      const point=this.project(this.target.x,height(this.target.x,this.target.y)+.03,this.target.y)
      c.strokeStyle=`rgba(255,235,171,${this.targetTime})`
      c.lineWidth=2
      c.beginPath()
      c.ellipse(point.x,point.y,10+(1-this.targetTime)*11,5+(1-this.targetTime)*5,0,0,Math.PI*2)
      c.stroke()
    }
    const p=this.position
    const bob=this.joy>0?.38*Math.sin((1-this.joy/.95)*Math.PI):0
    const direction=(8-this.facing)%8
    const phase=Math.sin(this.animation/strideDuration*Math.PI*2)
    const blink=!moving&&!this.reduced&&eyelid(this.clock+.8,3.7)<.67
    const explorer=explorerSprite(direction,moving&&!this.reduced?this.animation:undefined,blink)
    const foxFrame=eyelid(this.clock+1.72,4.3)<.67?2:p.distanceTo(bridgeNotice)<2.45?1:0
    const glow=chestGlow(this.opening)
    this.drawChestGlow(glow*.65)
    const ground=walkingHeight(p.x,p.y,this.bridge.ready)
    const stride=moving&&!this.reduced?this.animation/strideDuration*Math.PI*2:0
    const hand=handLanternAnchor(this.project(p.x,ground,p.y),this.zoom,direction,stride,bob,true)
    const carried=this.events.hasLantern()
    const showLamp=this.bridge.ready&&!carried
    const lamp=this.events.forestStory()?gateLantern:forestPickup
    const pickup=this.project(lamp.x,height(lamp.x,lamp.y)+lanternRestHeight,lamp.y)
    const lift=this.dusk.pickup
    const raised={x:pickup.x+(hand.x-pickup.x)*lift,y:pickup.y+(hand.y-pickup.y)*lift}
    const lanternScale=this.zoom*(carried?1+(lanternRestScale-1)*(1-lift):lanternRestScale)
    const sprites=[{p,draw:()=>{
      this.sprite(explorer,p,2.10,.86,bob,moving&&!this.reduced?.018*phase:0,ground,glow,this.mapGesture)
      if(carried)drawHandLantern(c,raised,lanternScale)
    }}]
    if(showLamp)sprites.push({p:new Vector2(lamp.x,lamp.y),draw:()=>drawHandLantern(c,pickup,lanternScale)})
    if(this.events.forestStory()){
      const at=forestGateSpot
      sprites.push({p:at,draw:()=>drawForestGate(c,this.project(at.x,height(at.x,at.y),at.y),this.zoom,Math.max(0,this.gateOpening),this.reduced?0:latchSwing(this.gateRattle))})
      if(this.bridge.ready&&this.events.rocWaiting()){
        const at=new Vector2(rocAt.x,rocAt.y)
        sprites.push({p:at,draw:()=>this.sprite(this.rocIdleSprite.image(rocPortrait(this.fox[foxFrame],true),.72,this.reduced),at,1.45,.49,0,0,height(at.x,at.y))})
      }
    }
    sprites.push({p:bridgeCartSite,draw:()=>drawBridgeCart(c,(x,y,z)=>this.project(x,y,z),this.bridge.cargo,this.zoom)})
    for(const {at,image,symbol} of this.signs){
      sprites.push({p:at,draw:()=>this.drawSign(at,image,false,at===forestCipher?1:symbol==='arrow'?.74:1)})
    }
    for(const [id,pose] of this.companions.entries()){
      const at=new Vector2(pose.point.x,pose.point.y)
      const fallback=companionImage(id,pose,id==='roc'?this.fox[foxFrame]:this.squirrel)
      const image=id==='gla'?this.glaSprite.image(fallback,pose,this.clock,this.reduced):
        pose.moving?fallback:this.rocIdleSprite.image(fallback,pose.heading,this.reduced)
      const art=companionArt[id]
      const bob=pose.moving&&!this.reduced&&!(id==='roc'&&isNewCharacter('roc'))&&!(id==='gla'&&image instanceof HTMLCanvasElement)?companionHop(pose.distance,id):0
      const level=walkingHeight(at.x,at.y,this.bridge.ready)
      sprites.push({p:at,draw:()=>this.sprite(image,at,art.size,art.height,bob,0,level)})
    }
    sprites.sort((a,b)=>(a.p.x-b.p.x)*sine+(a.p.y-b.p.y)*cosine).forEach(s=>s.draw())
    this.drawChestGlow(glow*.43)
    this.drawAtmosphere()
    const sign=this.events.forestStory()?this.project(forestExitSign.x,height(forestExitSign.x,forestExitSign.y)+.75,forestExitSign.y):this.actorScreen('garden')
    this.dusk.draw(c,this.w,this.h,sign,handLanternFlame(carried?raised:pickup,lanternScale),carried,this.zoom,showLamp,Math.max(0,this.islandRect.top+this.h*.13),
      this.events.forestStory()&&(!this.events.cipherSolved()||this.events.gateOpen()||this.zoom>this.baseZoom)?this.actorScreen('garden'):undefined)
    const flies=this.events.forestStory()||!this.bridge.ready?this.waystoneFlies.swarm(this.reduced?0:this.clock):[]
    for(const fly of flies){
      const at=this.project(fly.x,height(fly.x,fly.y)+fly.height*forestStoneScale,fly.y)
      paintFirefly(c,this.flyArt,at,this.zoom*.33,fly.glow,fly.angle)
    }
  }
  dispose(){
    this.running=false
    this.movement.dispose()
    this.resizeObserver.disconnect()
    this.dusk.dispose();this.canvas.remove()
  }
  private loop=(now:number)=>{
    if(!this.running)return
    if(!this.visible){requestAnimationFrame(this.loop);return}
    const dt=Math.min((now-(this.previous||now))*.001,.065)
    this.previous=now
    this.clock+=dt
    const moving=this.movement.move(this.dusk.frame.staging?0:dt)
    this.companions.update(this.position,this.movement.paused?0:dt,this.reduced)
    const followRoc=this.companions.entries().find(([id])=>id==='roc')?.[1]
    this.rocIdleSprite.update(this.movement.paused?0:dt,!!followRoc?.moving,this.reduced)
    if(moving){
      this.animation+=dt
      const dir=this.movement.direction
      this.facing=(Math.round(Math.atan2(dir.x,dir.y)/(Math.PI/4))+8)%8
    }
    else this.animation=0
    this.bridge.update(dt,()=>this.events.plank())
    if(this.opening>=0 && this.opening<=2.5) this.opening+=dt
    this.joy=Math.max(0,this.joy-dt)
    this.targetTime=Math.max(0,this.targetTime-dt)
    this.gateRattle=Math.max(0,this.gateRattle-dt/.62)
    this.gateFocus=Math.max(0,this.gateFocus-dt)
    const closeup=this.reduced?0:gateCloseup(this.gateFocus)
    this.zoom=this.baseZoom*(1+.43*closeup)

    const narrow=this.w/this.h<.8
    const strength=this.overview?(narrow?.66:.12):(narrow?.82:.32)
    const focus=this.events.cipherSolved()?forestGateSpot:forestCipher
    const framing=this.bridge.ready&&this.events.forestStory()?Math.max(0,Math.min(1,(3.75-this.position.distanceTo(focus))/2.35)):0
    const xAim=this.position.x*strength+(focus.x-this.position.x*strength)*framing
    const yAim=this.position.y*strength+(focus.y-this.position.y*strength)*framing
    this.panX=damp(this.panX,xAim*cosine-yAim*sine,3.1,dt)
    this.panY=damp(this.panY,(xAim*sine+yAim*cosine)*down,3.1,dt)-.63*up*closeup*(1-Math.exp(-3.1*dt))
    this.dusk.update(this.bridge.ready&&forestDuskShouldStart(this.position,this.events.forestStory(),this.events.rocWaiting()),
      this.movement.paused?0:dt,this.reduced,this.events.hasLantern())
    const {x,y}=this.position
    const open=this.events.gateOpen()
    if(this.gateOpening<0)this.gateOpening=open?1:0
    this.gateOpening=open?(this.reduced?1:Math.min(1,this.gateOpening+dt/1.45)):0
    if(!this.movement.paused&&!this.dusk.frame.staging&&this.bridge.ready&&beyondForestBridge(x)&&this.events.rocWaiting()&&Math.hypot(x-rocAt.x,y-rocAt.y)<1.18)this.events.meetRoc()
    if(!this.events.forestStory()&&!this.movement.paused&&!this.dusk.frame.staging&&this.bridge.ready&&!this.events.hasLantern()&&nearForestPickup(this.position)){
      this.dusk.grab(this.reduced)
      this.events.collectLantern()
    }
    this.waystoneFlies.update(this.bridge.ready?this.events.forestGuideStep():0,this.movement.paused?0:dt,this.reduced)
    this.draw(moving)
    this.events.frame(dt,moving)
    requestAnimationFrame(this.loop)
  }
}
