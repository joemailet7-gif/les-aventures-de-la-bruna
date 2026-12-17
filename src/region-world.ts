import { RocIdleSprite, spriteReady, type SpriteImage } from './roc-idle-sprite'
import { MagiTrialSprite } from './magi-trial'
import { MapGesture } from './map-gesture'
import { drawHandLantern, handLanternAnchor, handLanternFlame } from './hand-lantern'
import { regionLights } from './path-lighting'
import { fireflyArt, StoneFireflies } from './stone-fireflies'
import { AutonomousPassageGuide, PassageGuide } from './passage-guide'
import { depthScale,illustratedFollowBlend,illustratedFollowTarget,illustratedScale } from './illustrated-camera'
import { paintPathLantern } from './path-lantern'
import { NightShade, valleyDaylight, valleyDawnSeconds } from './valley-night'
import { magicStoneImage, paintMagicStone } from './magic-stone'
import { serpentParkDoor, serpentParkEntrance, serpentParkExit, serpentParkSpawn, serpentParkStations, serpentParkFriends, serpentParkEndSigns } from './serpent-park-path'
import { serpentChildren, serpentChildArt, serpentPass, serpentPlay } from './serpent-children'
import { foregroundFor, foregroundDepth, drawForeground } from './regional-foreground'
import { paintRegionalAmbient } from './regional-ambient'
import { paintLandscapeBackdrop, softenLandscapeEdges } from './landscape-backdrop'
import { skatingForeground, skatingExtraForeground, skatingDepth, drawSkatingForeground } from './skating-foreground'
import { hockeyForeground, hockeyDepth, drawHockeyForeground } from './hockey-foreground'
import { isNewCharacter } from './character-variants'
import { BenetSprite } from './benet-model'
import { NerineSprite } from './nerine-model'
import { mountainStory, mountainWall } from './mountain-story'
import { HikerBehaviour } from './hiker-motion'
import { HikerRig } from './hiker-rig'
import { marcelMotion } from './marcel-motion'
import { RegionSigns, trailBounds, routeMarkScale, stationScale, stationVerge, type TrailMark } from './region-signs'
import { CompanionTrail, companionArt, companionScale, companionHop, type Companion } from './companions'
import { GlaSprite } from './gla-sprite'
import { companionImage, rocPortrait } from './companion-images'
import { strideDuration } from './art-motion'
import { explorerSprite } from './bruna-appearance'
import { asset } from './assets'
import { chapterSize, type NewChapter } from './chapters'
import { regions } from './regions'
import { equipmentSites, paintEquipment, ballInTree, brunaAtTree, marcAtTree, footballCamera, footballRescueFrame, paintRescueBranch, paintLadder, ladderFoot, ladderTop } from './football-scene'
import { levelArrival, levelEntrance, levelExit, levelHouse, levelHouseVisual, levelRoute, levelStation, onLevelPath, routeClick, slideAlongPath } from './level-layout'
import { readScene25D, sceneRoute, sceneScale, sceneStep, sceneWalkable, worldUV, type Layer, type Scene25D, type Scene25DId } from './scenes-25d'
import { mountSceneEditor } from './scene-editor'
import { Ambient25D } from './ambient-25d'
import { comparisonFlags } from './ambient-25d-config'
import { marketAmbient } from './market-ambient'
import { marketExitPos } from './market-mission'
import type { MarketScenery } from './market-scenery'
import { orchardExitPos } from './orchard-mission'
import type { OrchardScenery } from './orchard-scenery'
import { valleyAmbient } from './valley-ambient'
import { ValleyLanterns } from './valley-lanterns'
import { valleyStages, valleyWorld } from './valley-mission'
import type { MillRepair, MillStation } from './mill-repair'
import { MillRepairScenery } from './mill-repair-scenery'
import { millHillAmbient, millHillForeground, type MillHillScenery } from './mill-hill-scenery'
import './scene-editor.css'

type Point={x:number;y:number}
type RegionOptions={nightPassage?:boolean;passagePreview?:boolean;followFireflies?:()=>boolean;dawn?:()=>void;valleyPilot?:'play'|'edit';valleyMission?:()=>number;mill?:MillRepair;hill?:MillHillScenery;hillResume?:Point;market?:MarketScenery;marketPilot?:'edit';orchard?:OrchardScenery;onEditorSwitch?:(id:Scene25DId)=>void}
const marcScale=1.79
const artWidth=17.5
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const landscapeArt:Partial<Record<NewChapter,string>>={
  mountain:'pantalla-mountain-excursio',garden:'pantalla-garden-botiga',market:'pantalla-market-renovada',workshop:'pantalla-workshop-renovada',
  orchard:'pantalla-orchard-historia',football:'pantalla-football-renovada',tower:'pantalla-tower-renovada',
  serpent:'pantalla-serpent-redisseny',trial:'pantalla-trial-nou',skating:'pantalla-skating-rodes',hockey:'pantalla-hockey-pista',
}
const assetImage=(name:string)=>{
  const img=new Image()
  const file=name==='pantalla-skating'||name==='pantalla-trial'||name==='pantalla-serpent'?`${name}.jpg`:name==='pantalla-tower-renovada'||name==='pantalla-football-renovada'||name==='pantalla-orchard-renovada'||name==='pantalla-orchard-historia'||name==='pantalla-workshop-renovada'||name==='pantalla-market-renovada'||name==='pantalla-garden-botiga'||name==='pantalla-garden-renovada'||name==='pantalla-serpent-redisseny'||name==='pantalla-serpent-ampli'||name==='pantalla-serpent-nou'||name==='pantalla-trial-nou'||name==='pantalla-skating-nou'||name==='pantalla-hockey-pista'||name==='nerine'||name==='magi'||name==='magi-ride'||name==='magi-wheelie'?`${name}.png`:`${name}.webp`
  img.src=asset(`illustrat/${file}`)
  return img
}

const shopTiles:Partial<Record<NewChapter,number>>={words:0,caves:1,festival:2,hockey:3,space:4}
let shopAtlas:HTMLImageElement|undefined
let preloadedValley:HTMLImageElement|undefined

export class RegionWorld {
  static preloadValley(){preloadedValley??=assetImage(landscapeArt.garden!)}
  readonly canvas=document.createElement('canvas')
  private ctx=this.canvas.getContext('2d')!
  private art:HTMLImageElement
  private abril?:HTMLImageElement[]
  private aina?:HTMLImageElement
  private benet?:BenetSprite
  private nerine?:NerineSprite
  private magi?:MagiTrialSprite
  private serpentFriends?:HTMLImageElement[][]
  private marcel?:HTMLImageElement[]
  private marcelWeights=[1,0,0,0,0]
  private marcelNear=false
  private marcelGreetingUntil=0
  private frameDelta=0
  private glaSprite=new GlaSprite()
  private rocIdleSprite=new RocIdleSprite()
  private towerStages?:HTMLImageElement[]
  private marc?:HTMLImageElement[]
  private footballFrames?:HTMLImageElement[]
  private footballPoses?:HTMLImageElement[]
  private ball?:HTMLImageElement
  private mountainFriends?:{rig:HikerRig;motion:HikerBehaviour}[]
  private mountainStage=0
  private festivalFriends?:HTMLImageElement[]
  private mountainBoot?:HTMLImageElement
  private mountainShop?:HTMLImageElement
  private climbingWall?:HTMLImageElement
  private signs=new RegionSigns()
  private stonePositions:readonly (readonly [number,number])[]
  private shopTile?:number
  private paintedShop=false
  private input=new AbortController()
  private disposed=false
  private observer:ResizeObserver
  private pressed=new Set<string>()
  private joystick:Point={x:0,y:0}
  private route:Point[]=[]
  private heading=1
  private player:Point
  private companions:CompanionTrail
  private portraits:Partial<Record<Companion,HTMLImageElement>>={}
  private camera:Point={x:0,y:0}
  private paused=false
  private frame=0
  private previous=0
  private elapsed=0
  private phase=0
  private facing=4
  private joy=0
  private scale=1
  private baseScale=1
  private marcPosition={x:-1.6,y:3.26}
  private tyingSince=-10
  private carryingSince=-10
  carryMaterial(){
    this.carryingSince=this.elapsed
    this.carryOrigin={...this.player}
  }
  private carryOrigin={x:0,y:0}
  tieMaterial(){this.tyingSince=this.elapsed}
  private footballScene?:{kind:'intro'|'rescue';start:number;phase:number;report?:(phase:number)=>void;finish?:()=>void}
  private motionReduced=reduced()
  private width=0
  private height=0
  private renovatedGarden=false
  private renovatedMarket=false
  private renovatedWorkshop=false
  private renovatedOrchard=false
  private renovatedFootball=false
  private renovatedTower=false
  private renovatedSerpent=false
  private blendedArt?:CanvasImageSource
  private fireflies:StoneFireflies
  private fireflyArt=fireflyArt()
  private passageGuide?:PassageGuide
  private stoneArt=magicStoneImage()
  private night?:NightShade
  private dawnElapsed=0
  private scene25D?:Scene25D
  private ambient25D?:Ambient25D
  private valleyLanterns?:ValleyLanterns
  private editor?:ReturnType<typeof mountSceneEditor>
  private contact?:HTMLCanvasElement
  private runeLight?:HTMLCanvasElement
  private layerTiles=new WeakMap<Layer,{image:HTMLCanvasElement;x:number;y:number;width:number;height:number}>()
  private valleyOverview?:HTMLButtonElement
  private valleyOverviewOpen=false
  private millScenery?:MillRepairScenery

  private get usesRenovatedPath(){
    return this.renovatedMarket||this.renovatedWorkshop||this.renovatedOrchard||this.renovatedFootball||this.renovatedTower||this.renovatedSerpent
  }

  constructor(private host:HTMLElement,private region:NewChapter,arrival:'south'|'north',
    private progress:()=>number,private update:(moving:boolean,dt:number)=>void,private localAnimal:()=>Companion|undefined,private options:RegionOptions={}){
    this.renovatedSerpent=region==='serpent'
    const [x,y]=this.renovatedSerpent?serpentParkSpawn[arrival]:levelArrival(region,arrival==='north')
    if(options.nightPassage){
      const Guide=options.passagePreview?AutonomousPassageGuide:PassageGuide
      this.passageGuide=new Guide(
        [{x:levelArrival(region,false)[0],y:levelArrival(region,false)[1]},...levelRoute(region).slice(1).map(([x,y])=>({x,y}))],arrival==='north')
    }
    this.player=options.hillResume??{x,y}
    this.renovatedMarket=region==='market'
    this.renovatedWorkshop=region==='workshop'
    if(options.mill){
      this.millScenery=new MillRepairScenery(options.mill)
      this.mapGesture.prepareBook()
    }
    if(options.hill){
      this.ambient25D=new Ambient25D(millHillAmbient)
      this.mapGesture.prepareBook()
    }
    this.renovatedOrchard=region==='orchard'
    this.renovatedFootball=region==='football'
    this.renovatedTower=region==='tower'
    this.renovatedGarden=region==='garden'
    if(options.valleyMission){
      this.valleyLanterns=new ValleyLanterns(options.valleyMission)
      this.mapGesture.prepareBook()
    }
    if(this.renovatedGarden&&(options.valleyPilot||options.valleyMission)){
      this.scene25D=readScene25D('valley')
      this.ambient25D=new Ambient25D(options.valleyMission?valleyAmbient.filter(e=>e.kind!=='glass'):valleyAmbient,
        options.valleyPilot==='play'?comparisonFlags():undefined)
    }else if(this.renovatedMarket&&(options.market||options.marketPilot)){
      this.scene25D=readScene25D('market')
      this.ambient25D=new Ambient25D(marketAmbient,comparisonFlags())
      if(options.market)this.mapGesture.prepareBook()
    }else if(options.orchard){
      this.mapGesture.prepareBook()
    }
    if(this.scene25D||this.renovatedFootball){
      this.contact=document.createElement('canvas')
      this.contact.width=this.contact.height=48
      const c=this.contact.getContext('2d')!
      const shade=c.createRadialGradient(24,24,1,24,24,24)
      shade.addColorStop(0,'#29302bb0');shade.addColorStop(.4,'#29302b76');shade.addColorStop(1,'#29302b00')
      c.fillStyle=shade;c.fillRect(0,0,48,48)
      this.runeLight=document.createElement('canvas')
      this.runeLight.width=this.runeLight.height=64
      const light=this.runeLight.getContext('2d')!
      const glow=light.createRadialGradient(32,32,0,32,32,32)
      glow.addColorStop(0,'#ffdfa0a8');glow.addColorStop(1,'#ffdfa000')
      light.fillStyle=glow;light.fillRect(0,0,64,64)
    }
    const stones:(readonly [number,number])[]=[]
    for(let i=0;i<3;i++)stones.push(options.nightPassage&&i===1?[.27,-.98]:stationVerge(region,i,this.station(i),this.usesRenovatedPath,stones))
    this.stonePositions=this.renovatedFootball?equipmentSites:stones
    this.companions=new CompanionTrail(this.player,(x,y)=>this.scene25D?
      sceneWalkable(this.scene25D,x,y,this.marketBlocked):onLevelPath(region,x,y,this.usesRenovatedPath),arrival==='south'?Math.PI:0)
    this.camera={x:0,y:this.player.y*.48+.26}
    if(!options.nightPassage){
      this.shopTile=shopTiles[region]
      if(this.shopTile!==undefined)shopAtlas??=assetImage('botigues-del-cami')
    }
    this.art=options.hill?.background??(region==='garden'&&preloadedValley?preloadedValley:assetImage(landscapeArt[region]??`pantalla-${region}`))
    if(region==='mountain'){
      this.mountainFriends=(['marti','martina'] as const).map(id=>({rig:new HikerRig(id),motion:new HikerBehaviour(id)}))
      this.syncMountainStage(true)
      this.mountainBoot=assetImage('bota-muntanya')
      this.mountainShop=assetImage('botiga-muntanya-illustrada')
      this.climbingWall=assetImage('mur-escalada-muntanya')
    }
    if(region==='space')this.marcel=['marcel','marcel-saluda','marcel-telescopi','marcel-invent','marcel-mira'].map(assetImage)
    if(region==='skating')this.nerine=new NerineSprite(()=>assetImage('nerine-rodes-coreografia'),this.motionReduced)
    if(region==='trial')this.magi=new MagiTrialSprite(assetImage('magi-trial-circuit'),this.motionReduced)
    if(region==='serpent')this.serpentFriends=serpentChildren.map(child=>([0,1,2] as const).map(pose=>{
      const img=new Image()
      img.src=asset(serpentChildArt(child,pose))
      return img
    }))
    if(region==='hockey')this.benet=new BenetSprite(()=>assetImage('benet'),this.motionReduced)
    if(region==='festival')this.festivalFriends=['leo','claudia','aina','alex','jana','berta'].map(name=>assetImage(`festival-${name}`))
    if(region==='football'){
      this.mapGesture.prepareBook()
      this.marc=['marc','marc-gest'].map(assetImage)
      this.footballFrames=Array.from({length:12},(_,i)=>assetImage(`marc-juga-${String(i).padStart(2,'0')}`))
      this.ball=assetImage('pilota-marc')
      this.footballPoses=['marc-assenyala','marc-atrapa'].map(assetImage)
    }
    if(region==='tower'){
      this.abril=['abril','abril-gest'].map(assetImage)
      this.aina=assetImage('festival-aina')
      this.towerStages=Array.from({length:chapterSize.tower},(_,i)=>assetImage(`torre-${i+1}`))
    }
    this.canvas.setAttribute('aria-label',`${regions[region].name}. Toca el camí, fes servir el joystick o les fletxes.`)
    this.canvas.setAttribute('role','img')
    host.append(this.canvas)
    const signal=this.input.signal
    const stops=[this.station(0),this.station(1),this.station(2)].map(([x,y])=>({x,y}))
    const [exitX,exitY]=this.exit()
    if(this.valleyLanterns||this.renovatedFootball)stops.push({x:exitX,y:exitY})
    const paths=stops.slice(0,-1).map((from,i)=>[from,...(this.scene25D?
      sceneRoute(this.scene25D,from,stops[i+1]):routeClick(region,from,stops[i+1],this.usesRenovatedPath))])
    const orbit=this.valleyLanterns?[...valleyStages.map(s=>{
      const [x,y]=valleyWorld(s.lamps[0]);return {x,y:y+.64,height:.75}
    }),{x:exitX,y:exitY,height:1.04}]:this.renovatedFootball?[...equipmentSites.map(([x,y])=>({x,y,height:.63})),{x:exitX,y:exitY,height:1}]:stones.map(([x,y])=>({x,y}))
    this.fireflies=new StoneFireflies(orbit,paths,regionLights(this.progress()),!!this.valleyLanterns)
    if(options.nightPassage||options.dawn)this.night=new NightShade()
    const hasOverview=this.renovatedGarden||(this.renovatedMarket&&Boolean(options.market||options.marketPilot))
    if(hasOverview){
      const defaultLabel=this.renovatedMarket?'Vista del mercat':'Vista de la vall'
      const button=document.createElement('button')
      button.type='button';button.className='valley-overview';button.textContent=defaultLabel
      button.setAttribute('aria-pressed','false')
      button.addEventListener('click',()=>{
        this.valleyOverviewOpen=!this.valleyOverviewOpen
        button.setAttribute('aria-pressed',String(this.valleyOverviewOpen))
        button.textContent=this.valleyOverviewOpen?'Vista de la Bruna':defaultLabel
      },{signal})
      this.valleyOverview=button
      this.host.append(button)
    }
    if(this.scene25D&&(options.valleyPilot==='edit'||options.marketPilot==='edit')){
      this.valleyOverviewOpen=true
      this.valleyOverview?.setAttribute('aria-pressed','true')
      if(this.valleyOverview)this.valleyOverview.textContent='Vista de la Bruna'
      const config=this.scene25D
      this.editor=mountSceneEditor(host,this.canvas,config,(x,y)=>{
        const rect=this.canvas.getBoundingClientRect()
        return worldUV((x-rect.left-this.width/2)/this.scale+this.camera.x,
          (y-rect.top-this.height*.54)/this.scale+this.camera.y)
      },()=>{this.route=[]},signal,{id:this.renovatedMarket?'market':'valley',onSwitchScene:options.onEditorSwitch})
    }
    window.addEventListener('keydown',e=>{
      if(this.paused||e.altKey||e.ctrlKey||e.metaKey||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(e.key))return
      if((e.target as HTMLElement)?.matches('input,select,textarea')||
        (e.target as HTMLElement)?.matches('button')&&!e.key.startsWith('Arrow'))return
      e.preventDefault()
      this.pressed.add(e.key)
    },{signal})
    window.addEventListener('keyup',e=>this.pressed.delete(e.key),{signal})
    window.addEventListener('blur',()=>this.clear(),{signal})
    this.canvas.addEventListener('pointerdown',event=>{
      if(this.paused||!event.isPrimary)return
      if(this.editor?.pointer(event))return
      if(event.button!==0)return
      const rect=this.canvas.getBoundingClientRect()
      const target={x:(event.clientX-rect.left-this.width/2)/this.scale+this.camera.x,
        y:(event.clientY-rect.top-this.height*.54)/this.scale+this.camera.y}
      this.walkTo(target.x,target.y)
    },{signal})
    this.observer=new ResizeObserver(()=>this.resize())
    this.observer.observe(host)
    this.resize()
    this.frame=requestAnimationFrame(this.loop)
  }

  private clear(){this.pressed.clear();this.route=[];this.setJoystick(0,0)}
  private marketBlocked=(x:number,y:number)=>this.options.market?.blocks(x,y)??false
  setPaused(paused:boolean){
    this.paused=paused
    if(!paused)this.syncMountainStage()
    this.clear()
  }
  setCompanions(active:readonly Companion[]){this.companions.setCompanions(active)}
  celebrate(){
    this.joy=.85
    this.mountainFriends?.forEach(friend=>friend.motion.celebrate())
    this.benet?.celebrate()
  }
  afterLighting(reward:()=>void){this.fireflies.afterLighting(reward)}
  get valleyMission(){return !!this.valleyLanterns}
  get valleyBusy(){return this.valleyLanterns?.busy??false}
  get marketMission(){return !!this.options.market}
  get marketBusy(){return this.options.market?.busy??false}
  marketBounds(index:0|1|2|3){return this.options.market?.bounds(index,this.point.bind(this),this.scale)}
  get orchardMission(){return !!this.options.orchard}
  get orchardBusy(){return this.options.orchard?.busy??false}
  orchardBounds(index:0|1|2|3){return this.options.orchard?.bounds(index,this.point.bind(this),this.scale)}
  lightValleyLantern(index:number,finish:()=>void){this.clear();this.valleyLanterns?.transfer(index,finish)}
  focusFootball(){
    this.footballScene={kind:'intro',start:this.elapsed,phase:0}
  }
  rescueFootball(report:(phase:number)=>void,finish:()=>void){
    this.footballScene={kind:'rescue',start:this.elapsed,phase:0,report,finish}
  }
  clearFootballScene(){this.footballScene=undefined}
  setJoystick(x:number,y:number){this.joystick={x,y}}
  dispose(){this.disposed=true;cancelAnimationFrame(this.frame);this.input.abort();this.observer.disconnect();this.benet?.dispose();this.nerine?.dispose();this.options.market?.dispose();this.options.orchard?.dispose();this.canvas.remove();this.valleyOverview?.remove()}
  private mapGesture=new MapGesture()
  readMap(){this.mapGesture.play()}
  readAdventureBook(){this.mapGesture.play('book')}
  endMapReading(){this.mapGesture.stop()}
  point(x:number,y:number){return {x:this.width/2+(x-this.camera.x)*this.scale,y:this.height*.54+(y-this.camera.y)*this.scale}}
  private endSign(kind:'entrance'|'exit'):readonly [number,number]{
    if(this.renovatedSerpent)return serpentParkEndSigns[kind]
    if(this.renovatedGarden)return kind==='entrance'?[0,5.88]:[0,-6.15]
    return kind==='entrance'?this.entrance():this.exit()
  }
  signBounds(kind:TrailMark,x:number,y:number){
    if(kind==='entrance'||kind==='exit')[x,y]=this.endSign(kind)
    if(kind==='stone'){
      const index=this.stationIndex(x,y)
      if(index!==undefined&&this.renovatedFootball){
        const [sx,sy]=equipmentSites[index]
        const p=this.point(sx,sy)
        const width=Math.max(64,this.scale*1.35)
        return {x:p.x-width/2,y:p.y-width*.74,width,height:width}
      }
      if(index!==undefined&&this.valleyLanterns){
        const lamp=this.point(...valleyWorld(valleyStages[index].lamps[0]))
        return {x:lamp.x-24,y:lamp.y-19,width:48,height:44}
      }
      if(index!==undefined)return trailBounds(kind,this.point(...this.stonePositions[index]),this.scale*stationScale(index))
    }
    return trailBounds(kind,this.point(x,y),this.scale*routeMarkScale(this.region,kind,x,y))
  }
  private stationIndex(x:number,y:number){
    return [0,1,2].find(i=>{const [sx,sy]=this.station(i);return x===sx&&y===sy})
  }
  nearPassageFlies(){return this.passageGuide?.near(this.player)??false}
  millBounds(station:MillStation){return this.millScenery?.bounds(station,this.point.bind(this),this.scale)}
  hillBounds(index:number){return this.options.hill?.bounds(index,this.point.bind(this),this.scale)}
  startMill(){this.millScenery?.start()}
  nearTrial(x:number,y:number,radius:number){
    const index=this.stationIndex(x,y)
    return this.near(x,y,radius)||(index!==undefined&&!this.valleyLanterns&&this.near(...this.stonePositions[index],1.32))
  }
  near(x:number,y:number,radius=.94){return Math.hypot(this.player.x-x,this.player.y-y)<radius}
  station(index:number):readonly [number,number]{return this.renovatedFootball&&index===2?[-3.35,1.43]:this.valleyLanterns?valleyWorld(valleyStages[index].approach):this.renovatedSerpent?serpentParkStations[index]:this.renovatedOrchard&&index===0?[-1.65,3.3]:this.renovatedOrchard&&index===2?[1.05,-3.05]:levelStation(this.region,index)}
  entrance():readonly [number,number]{return this.renovatedSerpent?serpentParkEntrance:levelEntrance(this.region)}
  exit():readonly [number,number]{if(this.options.market)return marketExitPos;if(this.options.orchard)return orchardExitPos;const point=this.options.hill?.exit;return point?[point.x,point.y]:this.renovatedSerpent?serpentParkExit:levelExit(this.region)}
  shopDoor():readonly [number,number]{return this.renovatedSerpent?serpentParkDoor:this.renovatedGarden?[2.15,-3.75]:this.renovatedMarket?[2.5,-5.15]:this.renovatedWorkshop?[-3.2,-5.1]:this.renovatedOrchard?[3.35,-4.05]:this.renovatedFootball?[2.55,-4.5]:this.renovatedTower?[3.05,-3.8]:levelHouse(this.region)}
  shopVisual():readonly [number,number]{return this.renovatedSerpent?serpentParkDoor:this.renovatedGarden?[2.7,-4.2]:this.renovatedMarket?[3.1,-5.8]:this.renovatedWorkshop?[-3.4,-5.8]:this.renovatedOrchard?[3.5,-4.7]:this.renovatedFootball?[3,-5]:this.renovatedTower?[3.2,-4.5]:levelHouseVisual(this.region)}
  walkTo(x:number,y:number){this.route=this.scene25D?sceneRoute(this.scene25D,this.player,{x,y},this.marketBlocked):
    routeClick(this.region,this.player,{x,y},this.usesRenovatedPath)}

  private drawSceneLayer(layer:Layer,left:number,top:number,edge:number){
    if(!this.art.complete||!this.art.naturalWidth||!layer.shapes.length)return
    let tile=this.layerTiles.get(layer)
    if(!tile){
      const points=layer.shapes.flat()
      const size=this.art.naturalWidth
      const x=Math.floor(Math.min(...points.map(p=>p[0]))*size)
      const y=Math.floor(Math.min(...points.map(p=>p[1]))*size)
      const right=Math.ceil(Math.max(...points.map(p=>p[0]))*size)
      const bottom=Math.ceil(Math.max(...points.map(p=>p[1]))*size)
      if(right<=x||bottom<=y)return
      const image=document.createElement('canvas')
      image.width=right-x;image.height=bottom-y
      drawForeground(image.getContext('2d')!,this.art,layer,-x,-y,size)
      tile={image,x:x/size,y:y/size,width:image.width/size,height:image.height/size}
      this.layerTiles.set(layer,tile)
    }
    this.ctx.drawImage(tile.image,left+tile.x*edge,top+tile.y*edge,tile.width*edge,tile.height*edge)
  }

  private resize(){
    this.width=this.host.clientWidth
    this.height=this.host.clientHeight
    const dpr=Math.min(devicePixelRatio,1.5)
    this.canvas.width=Math.round(this.width*dpr)
    this.canvas.height=Math.round(this.height*dpr)
    this.canvas.style.width=`${this.width}px`
    this.canvas.style.height=`${this.height}px`
    this.ctx.setTransform(dpr,0,0,dpr,0,0)
    this.baseScale=illustratedScale(this.width,this.height)
    this.scale=this.baseScale
  }

  private move(dt:number){
    if(this.paused||this.valleyBusy||this.marketBusy||this.orchardBusy)return false
    const held=(a:string,b:string)=>Number(this.pressed.has(a)||this.pressed.has(b))
    let x=this.joystick.x+held('ArrowRight','d')-held('ArrowLeft','a')
    let y=this.joystick.y+held('ArrowDown','s')-held('ArrowUp','w')
    const manual=Math.hypot(x,y)>.08
    if(manual)this.route=[]
    else{
      while(this.route.length&&this.near(this.route[0].x,this.route[0].y,.018))this.route.shift()
      const goal=this.route[0]
      if(!goal)return false
      x=goal.x-this.player.x
      y=goal.y-this.player.y
    }
    const distance=Math.hypot(x,y)
    if(!distance||!dt)return false
    const stride=Math.min(3.55*dt,manual?Infinity:distance)
    const dx=x/distance*stride,dy=y/distance*stride
    let next=manual?(this.scene25D?sceneStep(this.scene25D,this.player,dx,dy,this.marketBlocked):
      slideAlongPath(this.region,this.player,dx,dy,this.heading,this.usesRenovatedPath)):
      {x:this.player.x+dx,y:this.player.y+dy}
    if(!manual&&this.scene25D&&this.options.market&&
      (this.marketBlocked(next.x,next.y)||this.marketBlocked((this.player.x+next.x)/2,(this.player.y+next.y)/2))){
      next=sceneStep(this.scene25D,this.player,dx,dy,this.marketBlocked)
      if(next===this.player)this.route=[]
    }
    const stepX=next.x-this.player.x,stepY=next.y-this.player.y
    if(Math.hypot(stepX,stepY)<.001)return false
    if(Math.abs(stepY)>.003)this.heading=stepY>0?-1:1
    this.player=next
    this.facing=(8-Math.round(Math.atan2(stepX,stepY)/(Math.PI/4)))%8
    return true
  }

  private loop=(now:number)=>{
    const dt=Math.min(.05,(now-(this.previous||now))/1000)
    this.frameDelta=dt
    this.previous=now
    this.elapsed+=dt
    this.millScenery?.update(dt,this.motionReduced)
    if(this.options.hill){
      this.options.hill.update(dt,this.motionReduced)
      const description=this.options.hill.describe()
      if(this.canvas.getAttribute('aria-description')!==description)this.canvas.setAttribute('aria-description',description)
    }
    this.options.market?.update(dt,this.player,this.motionReduced)
    this.options.orchard?.update(dt,this.player,this.motionReduced)
    if(!this.marketBusy&&this.scene25D&&this.options.market?.blocks(this.player.x,this.player.y)){
      this.player=this.options.market.resolvePlayer(this.player,(x,y)=>sceneWalkable(this.scene25D!,x,y))
    }
    this.joy=Math.max(0,this.joy-dt)
    const moving=this.move(dt)
    if(this.options.dawn&&!this.paused&&this.art.complete&&this.dawnElapsed<valleyDawnSeconds){
      this.dawnElapsed=this.motionReduced?valleyDawnSeconds:Math.min(valleyDawnSeconds,this.dawnElapsed+dt)
      if(this.dawnElapsed===valleyDawnSeconds)this.options.dawn()
    }
    this.companions.update(this.player,this.paused?0:dt,this.motionReduced)
    this.phase=moving?this.phase+dt:0
    const sequence=this.footballScene
    const follow=sequence&&this.motionReduced?1:illustratedFollowBlend(dt)
    const seconds=sequence?this.elapsed-sequence.start:0
    const sceneCamera=sequence&&footballCamera(seconds,sequence.kind,this.motionReduced)
    const cameraTarget=illustratedFollowTarget(this.player,this.width)
    if(this.renovatedFootball&&this.width<700&&this.progress()<2){
      const offset=Math.max(0,4.34-this.width/(2*this.scale)+.94)
      cameraTarget.x=Math.min(cameraTarget.x,-offset)
    }
    if(sceneCamera){
      cameraTarget.x+=(sceneCamera.x-cameraTarget.x)*sceneCamera.blend
      cameraTarget.y+=(sceneCamera.y-cameraTarget.y)*sceneCamera.blend
    }
    const [exitX,exitY]=this.exit()
    if(!sceneCamera&&exitY< -2){
      const nearExit=Math.max(0,1-Math.hypot(this.player.x-exitX,this.player.y-exitY)/3.2)
      // Leave a little sky above the canopy as the north end comes into view.
      const skyFraming=this.height*.42/this.scale-artWidth*.5
      cameraTarget.y+=Math.min(0,skyFraming-cameraTarget.y)*nearExit
    }
    if(this.valleyOverviewOpen){
      cameraTarget.x=0
      cameraTarget.y=.11+(this.editor?this.height*.09/this.scale:0)
    }
    const missionFocus=this.options.hill?.camera(this.motionReduced)??this.options.market?.camera(this.motionReduced)??this.options.orchard?.camera(this.motionReduced)
    if(missionFocus){
      cameraTarget.x+=(missionFocus.x-cameraTarget.x)*missionFocus.amount
      cameraTarget.y+=(missionFocus.y-cameraTarget.y)*missionFocus.amount
    }
    this.camera.x+=(cameraTarget.x-this.camera.x)*follow
    this.camera.y+=(cameraTarget.y-this.camera.y)*follow
    if(this.options.passagePreview)this.camera.y=Math.min(this.camera.y,3.8)
    const fit=Math.min((this.width-22)/artWidth,(this.height-140)/artWidth)
    const editorView=this.editor?.view(fit,this.height)
    const nextScale=this.valleyOverviewOpen?Math.max(1,fit):this.baseScale*(sceneCamera?.zoom??1)*(1+(missionFocus?.amount??0)*.13)
    this.scale+=(nextScale-this.scale)*follow
    if(editorView){this.camera.x=editorView.x;this.camera.y=editorView.y;this.scale=editorView.scale}
    if(!this.paused){
      this.updateMountainFriends(dt)
      this.magi?.update(dt)
      this.benet?.update(dt)
      this.nerine?.update(dt)
    }
    if(!this.paused&&!this.valleyBusy&&!this.marketBusy&&!this.orchardBusy){
      if(this.passageGuide)this.passageGuide.update(this.player,dt,moving,this.options.followFireflies?.()??false)
      else if(!this.millScenery&&!this.options.hill&&!this.options.market&&!this.options.orchard)this.fireflies.update(regionLights(this.progress()),dt,this.motionReduced)
    }
    this.draw(moving)
    if(!this.paused)this.valleyLanterns?.update(dt,this.motionReduced)
    if(!this.paused)this.fireflies.finish()
    this.update(moving,dt)
    if(sequence?.kind==='rescue'){
      const frame=footballRescueFrame(seconds,this.motionReduced)
      if(sequence.phase!==frame.phase){
        sequence.phase=frame.phase
        sequence.report?.(frame.phase)
      }
      if(frame.complete)sequence.finish?.()
    }
    if(!this.disposed)this.frame=requestAnimationFrame(this.loop)
  }

  private syncMountainStage(initial=false){
    if(!this.mountainFriends)return
    const stage=mountainStory(this.progress()).stage
    if(!initial&&this.mountainStage===stage)return
    this.mountainStage=stage
    this.mountainFriends.forEach(({motion})=>motion.arrive(stage))
  }

  private updateMountainFriends(dt:number){
    const friends=this.mountainFriends
    if(!friends)return
    const stage=this.mountainStage
    const {friends:points}=mountainStory(stage*2)
    friends.forEach(({motion},i)=>{
      const dx=this.player.x-points[i].x,dy=this.player.y-points[i].y
      motion.update(dt,Math.hypot(dx,dy),dx,stage,this.motionReduced)
    })
  }

  private paintMountainProp(c:CanvasRenderingContext2D,image:HTMLImageElement,x:number,y:number,size:number){
    if(!image.complete||!image.naturalWidth)return
    const p=this.point(x,y),height=this.scale*size,width=height*image.naturalWidth/image.naturalHeight
    c.drawImage(image,p.x-width/2,p.y-height,width,height)
  }

  private paintShopIntoLandscape(){
    const canvas=this.blendedArt
    const tile=this.shopTile,atlas=shopAtlas
    if(!(canvas instanceof HTMLCanvasElement)||tile===undefined||this.paintedShop||!atlas?.complete||!atlas.naturalWidth)return
    const layer=canvas.getContext('2d')
    if(!layer)return
    const unit=canvas.width/artWidth
    const [wx,wy]=this.shopVisual()
    const x=canvas.width*.5+wx*unit,y=canvas.height*.5+wy*unit
    const size=unit*(this.region==='festival'?3.02:2.87)
    const shadow=layer.createRadialGradient(x,y,0,x,y,size*.52)
    shadow.addColorStop(0,'#16272582');shadow.addColorStop(1,'#16272500')
    layer.save()
    layer.globalCompositeOperation='source-over'
    layer.save()
    layer.translate(x,y+.02*size);layer.scale(1,.37)
    layer.fillStyle=shadow
    layer.translate(-x,-y)
    layer.fillRect(x-size,y-size,size*2,size*2)
    layer.restore()
    const tw=atlas.naturalWidth/3,th=atlas.naturalHeight/2
    layer.drawImage(atlas,(tile%3)*tw,Math.floor(tile/3)*th,tw,th,x-size*.48,y-size*.91,size,size)
    layer.restore()
    this.paintedShop=true
  }

  private draw(moving:boolean){
    const c=this.ctx
    const center=this.point(0,0)
    const w=this.width,h=this.height
    c.clearRect(0,0,w,h)
    const edge=artWidth*this.scale
    const artLeft=center.x-edge/2,artTop=center.y-edge/2
    const valleyShade=this.valleyLanterns?(bounds:readonly [number,number,number,number])=>
      this.valleyLanterns!.backdrop(c,this.art,artLeft,artTop,edge,this.elapsed,this.motionReduced,bounds):undefined
    const [exitX,exitY]=this.exit()
    const daylight=this.valleyLanterns?.daylight??(this.options.nightPassage?0:this.options.dawn?valleyDaylight(this.dawnElapsed):1)
    const [beforeX,beforeY]=levelArrival(this.region,true)
    const direction=Math.hypot(exitX-beforeX,exitY-beforeY)||1
    paintLandscapeBackdrop(c,this.region,w,h,center.x,center.y,edge,{
      ...this.point(exitX,exitY),dx:(exitX-beforeX)/direction,dy:(exitY-beforeY)/direction,
    },this.renovatedSerpent,daylight,this.options.nightPassage,this.options.passagePreview)
    if(this.art.complete&&this.art.naturalWidth){
      this.blendedArt??=softenLandscapeEdges(this.art,this.region==='space')
      this.paintShopIntoLandscape()
      c.drawImage(this.blendedArt,center.x-edge/2,center.y-edge/2,edge,edge)
      valleyShade?.([0,0,w,h])
      if(this.ambient25D)this.ambient25D.update(this.scene25D?.ambient,this.art)
      else paintRegionalAmbient(c,this.region,center.x-edge/2,center.y-edge/2,edge,this.elapsed,this.motionReduced,this.renovatedGarden,this.renovatedMarket,this.renovatedWorkshop,this.renovatedOrchard,this.renovatedFootball,this.renovatedTower,this.renovatedSerpent)
    }
    const step=this.progress()
    const tower=this.towerStages?.[step-1]
    if(tower?.complete&&tower.naturalWidth){
      const p=this.point(-2.23,1.07)
      const size=1.48*this.scale
      c.drawImage(tower,p.x-size/2,p.y-size*.91,size,size)
    }
    const sequence=this.footballScene
    const seconds=sequence?this.elapsed-sequence.start:0
    const rescue=sequence?.kind==='rescue'?footballRescueFrame(seconds,this.motionReduced):undefined
    if(this.renovatedFootball)paintRescueBranch(c,this.point.bind(this),this.scale,rescue?rescue.sway:0)
    if(this.ball?.complete&&this.ball.naturalWidth&&!rescue&&step<chapterSize.football){
      const p=this.point(ballInTree.x,ballInTree.y)
      const s=this.scale*(sequence?.kind==='intro'?.44:.38)
      if(sequence?.kind==='intro'){
        c.strokeStyle='#ffe8a5'
        c.lineWidth=2
        c.beginPath();c.arc(p.x,p.y,s*.66,0,Math.PI*2);c.stroke()
      }
      c.drawImage(this.ball,p.x-s/2,p.y-s/2,s,s)
    }
    const localCandidate=this.localAnimal()
    const local=this.scene25D&&this.companions.entries().some(([id])=>id===localCandidate)?undefined:localCandidate
    const sector=regionLights(step)
    const waystones=Array.from({length:3},(_,i)=>{
      const [x,y]=this.stonePositions[i]
      return {y,at:this.point(x,y),scale:this.scale*stationScale(i),
        index:i,lit:i<sector}
    })
    const trailObjects=this.options.hill||this.options.market||this.options.orchard?[]:[
      {at:this.endSign('entrance'),kind:'entrance',state:'active'},
      {at:this.endSign('exit'),kind:'exit',state:step>=chapterSize[this.region]?'active':'waiting'},
    ] as const
    const blink=!moving&&this.elapsed%4.7>4.56
    const carry=this.motionReduced?1:Math.min(1,(this.elapsed-this.carryingSince)/1.8)
    const carrying=carry<1&&this.paused
    const lift=carrying?Math.sin(Math.PI*carry):0
    const img=carrying?explorerSprite(6,carry*1.8):sequence?explorerSprite(6):explorerSprite(this.facing,moving&&!this.motionReduced?this.phase:undefined,blink&&!this.motionReduced)
    const jump=this.motionReduced?0:Math.sin(Math.PI*this.joy/.85)*.35
    const actors:{at:{x:number;y:number};img:SpriteImage;size:number;anchor:number;jump:number;shadow:number}[]=[{at:carrying?{
      x:this.carryOrigin.x+(-2.04-this.carryOrigin.x)*lift,
      y:this.carryOrigin.y+(2.75-this.carryOrigin.y)*lift,
    }:rescue?brunaAtTree:this.player,img,size:2.13,anchor:.86,jump:sequence?0:jump,shadow:1}]
    const carrier=actors[0]
    const stride=this.motionReduced?0:this.phase/strideDuration*Math.PI*2
    const hand=handLanternAnchor(this.point(carrier.at.x,carrier.at.y),this.scale,sequence?6:this.facing,stride,carrier.jump,true)
    if(this.abril){
      const pose=!this.motionReduced&&this.elapsed%4.5>4.19?1:0
      const at=step>=4?{x:-2.82,y:-.55}:{x:3.12,y:2.47}
      actors.push({at,img:this.abril[pose],size:1.53,anchor:.94,jump:0,shadow:.68})
      if(this.aina){
        const jump=this.motionReduced?0:Math.max(0,Math.sin(this.elapsed*1.1+1))*.018
        actors.push({at:{x:at.x+.72,y:at.y+.24},img:this.aina,size:1.52,anchor:.97,jump,shadow:.66})
      }
    }
    let marcelLayer:{at:Point;jump:number;flip:boolean}|undefined
    if(this.marcel){
      const base=marcelMotion(step,this.elapsed,Infinity,this.motionReduced)
      const distance=Math.hypot(this.player.x-base.at.x,this.player.y-base.at.y)
      const close=distance<2.6
      if(close&&!this.marcelNear)this.marcelGreetingUntil=this.elapsed+1.8
      this.marcelNear=close
      const motion=marcelMotion(step,this.elapsed,distance,this.motionReduced,this.elapsed<this.marcelGreetingUntil)
      const target=this.marcel[motion.pose]?.complete&&this.marcel[motion.pose]?.naturalWidth?motion.pose:0
      const blend=this.motionReduced?1:1-Math.exp(-this.frameDelta*8)
      this.marcelWeights=this.marcelWeights.map((w,i)=>w+((i===target?1:0)-w)*blend)
      marcelLayer={at:motion.at,jump:motion.jump,flip:this.player.x<motion.at.x}
    }
    const benetAt=this.benet?.pose.at
    const nerineAt=this.nerine?.pose.at
    // Amb una única imatge de pedaleig, mantenim la bicicleta recolzada.
    const magiAt=this.magi?.pose
    const parkKids=this.serpentFriends?.map((frames,i)=>{
      const [x,y]=serpentParkFriends[i]
      const motion=serpentPlay(serpentChildren[i],this.elapsed,this.motionReduced)
      const frame=frames[motion.pose]
      const img=frame.complete&&frame.naturalWidth?frame:frames[0]
      return {img,at:{x:x+motion.x,y:y+motion.y},size:[1.27,1.21,1.25][i],motion}
    })??[]
    const ballPass=this.serpentFriends?serpentPass(this.elapsed,this.motionReduced):undefined
    const parkBall=ballPass?{
      x:serpentParkFriends[ballPass.from][0]*(1-ballPass.travel)+serpentParkFriends[ballPass.to][0]*ballPass.travel,
      y:serpentParkFriends[ballPass.from][1]*(1-ballPass.travel)+serpentParkFriends[ballPass.to][1]*ballPass.travel+.16,
      lift:ballPass.lift,
    }:undefined
    const mountainPoints=mountainStory(this.mountainStage*2).friends
    if(this.festivalFriends){
      const friends=this.festivalFriends
      const places=step<2?[{x:-2.35,y:2.0},{x:2.4,y:1.0}]:step<4?[{x:-2.4,y:.35},{x:2.5,y:-.15}]:[{x:-2.3,y:-2.0},{x:2.35,y:-2.25}]
      const children=step<2?[]:step<4?[2,3]:[4,5]
      ;[0,1,...children].forEach((id,i)=>{
        const at=i<2?places[i]:{x:places[i-2].x+(i===2?.7:-.7),y:places[i-2].y+.38}
        const jump=this.motionReduced?0:Math.max(0,Math.sin(this.elapsed*1.1+i*1.3))*.018
        actors.push({at,img:friends[id],size:id<2?1.9:1.55,anchor:.97,jump,shadow:id<2?.75:.58})
      })
    }
    let rollingBall:Point|undefined
    if(this.marc&&this.footballFrames){
      const playing=step>=chapterSize.football&&!rescue
      const t=this.motionReduced?0:(this.elapsed%4.2)/4.2
      const run=Math.min(1,t/.40)
      const returnRun=Math.max(0,(t-.70)/.30)
      const x=2.56+.27*(run-returnRun)
      const y=-.43-.52*(run-returnRun)
      const kick=Math.max(0,(t-.40)/.60)
      const arc=kick<.58?kick/.58:(1-kick)/.42
      if(playing&&!sequence)rollingBall={
        x:kick>0?x+.26+(2.83-x-.26)*arc:x+.26,
        y:kick>0?y-.27+(-2.30-y+.27)*arc:y-.27,
      }
      const frame=t<.53?Math.min(11,Math.floor(t/.53*12)):t<.70?0:Math.floor((t-.70)*30)%8
      const tying=!this.motionReduced&&this.elapsed-this.tyingSince<1.6
      const target=sequence||(step===0&&this.paused)?{x:this.player.x-.99,y:this.player.y-.42}
        :step<2||carrying?{x:-2.95,y:2.86}
        :step<4||tying?{x:-2.57,y:-.39}
        :{x:-1.52,y:2.34}
      const dx=target.x-this.marcPosition.x,dy=target.y-this.marcPosition.y
      const distance=Math.hypot(dx,dy)
      const blend=this.paused&&!sequence&&!tying&&step!==0?0:this.motionReduced?1:Math.min(1,this.frameDelta*2.35/Math.max(.001,distance))
      this.marcPosition.x+=dx*blend
      this.marcPosition.y+=dy*blend
      const walking=blend>0&&distance>.08&&!this.motionReduced
      if(carrying)this.marcPosition={x:carrier.at.x+.95,y:carrier.at.y-.22}
      const at=rescue?rescue.marc:playing?{x,y}:this.marcPosition
      const pose=!this.motionReduced&&this.elapsed%4.4>3.96?1:0
      const [pointing,catching]=this.footballPoses??this.marc
      const rescuePose=rescue?.touch?this.footballFrames[8+Math.floor((rescue.touch%1)*4)]:
        rescue&&rescue.phase>=2?catching:pointing
      const walk=this.footballFrames[Math.floor(this.elapsed*10)%8]
      const idle=this.elapsed%7.3>5.9?pointing:this.marc[pose]
      const action=rescue?.goal?catching
        :rescue?.shot?this.footballFrames[11]
        :rescue&&seconds>2.8&&seconds<3.35?walk:rescuePose
      const sprite=rescue?action:tying?catching:carrying?walk:
        playing?this.footballFrames[frame]:walking?walk:sequence?pointing:idle
      const cheer=rescue?.goal&&!this.motionReduced?.26*Math.abs(Math.sin(seconds*6)):0
      actors.push({at,img:sprite,size:marcScale,anchor:.976,jump:cheer,shadow:1})
    }
    const followRoc=this.companions.entries().find(([id])=>id==='roc')?.[1]
    this.rocIdleSprite.update(this.paused?0:this.frameDelta,!!followRoc?.moving,this.motionReduced)
    if(local){
      const [x,y]=this.station(local==='roc'?0:2)
      const art=companionArt[local]
      const portrait=this.portraits[local]??=assetImage(local)
      const img=local==='roc'?this.rocIdleSprite.image(rocPortrait(portrait,true),0,this.motionReduced):
        this.glaSprite.image(portrait,{heading:0,moving:false,distance:0},this.elapsed,this.motionReduced)
      actors.push({at:{x:x-.64,y:y-.43},img,size:art.size,anchor:.845,jump:0,shadow:.57})
    }
    for(const [id,pose] of this.companions.entries()){
      if(rescue&&id==='gla')continue
      const fallback=this.portraits[id]??=assetImage(id)
      const art=companionArt[id]
      const frame=companionImage(id,pose,fallback)
      const image=id==='gla'?this.glaSprite.image(frame,pose,this.elapsed,this.motionReduced):
        pose.moving?frame:this.rocIdleSprite.image(frame,pose.heading,this.motionReduced)
      const victory=rescue?.goal&&!this.motionReduced?.19*Math.abs(Math.sin(6*this.elapsed)):id==='roc'&&this.valleyLanterns&&this.joy>0&&!this.motionReduced?jump*.79:0
      const at=rescue&&id==='roc'?{x:-2.42,y:1.75}:pose.point
      actors.push({at,img:image,size:art.size,anchor:.845,
        jump:pose.moving&&!this.motionReduced&&!(id==='roc'&&isNewCharacter('roc'))&&!(id==='gla'&&image instanceof HTMLCanvasElement)?companionHop(pose.distance,id):victory,
        shadow:.76*companionScale[id]})
    }
    const boot=this.mountainBoot
    const mountainShop=this.mountainShop
    const climbingWall=this.climbingWall
    const [shopX,shopY]=this.shopVisual()
    const byDepth=[
      ...(this.renovatedFootball?equipmentSites.map(([,y],index)=>({
        y:y+(index===1?.59:index===0?.8:.1),
        draw:()=>{if(!(index===2&&(rescue||carrying)))paintEquipment(c,this.scale,this.point.bind(this),step,this.motionReduced?0:this.elapsed,index)},
      })):[]),
      ...(this.ambient25D?.entries(c,center.x-edge/2,center.y-edge/2,edge,this.elapsed,this.motionReduced||this.editor?.ambientPreview()===false,w,h)
        .map(entry=>({y:(entry.depth-.5)*artWidth,draw:entry.draw}))??[]),
      ...(this.options.hill?millHillForeground:this.scene25D&&this.renovatedMarket?[]:foregroundFor(this.region,this.renovatedGarden,this.renovatedMarket,this.renovatedWorkshop,this.renovatedOrchard,this.renovatedFootball,this.renovatedTower,this.renovatedSerpent)).map(piece=>({y:foregroundDepth(piece,artWidth),draw:()=>{
        const edge=artWidth*this.scale
        drawForeground(c,this.art,piece,center.x-edge/2,center.y-edge/2,edge,valleyShade)
      }})),
      ...(this.scene25D?.layers.filter(layer=>layer.enabled).map(layer=>({y:foregroundDepth(layer,artWidth),
        draw:()=>valleyShade?drawForeground(c,this.art,layer,artLeft,artTop,edge,valleyShade):this.drawSceneLayer(layer,artLeft,artTop,edge)}))??[]),
      ...(this.region==='skating'?[...skatingForeground,...skatingExtraForeground].map(piece=>({y:skatingDepth(piece.depth,artWidth),draw:()=>{
        const edge=artWidth*this.scale
        drawSkatingForeground(c,this.art,piece,center.x-edge/2,center.y-edge/2,edge)
      }})):[]),
      ...(this.region==='hockey'?hockeyForeground.map(piece=>({y:hockeyDepth(piece.depth,artWidth),draw:()=>{
        const edge=artWidth*this.scale
        drawHockeyForeground(c,this.art,piece,center.x-edge/2,center.y-edge/2,edge)
      }})):[]),
      ...(benetAt?[{y:benetAt.y,draw:()=>{
        const p=this.point(benetAt.x,benetAt.y)
        this.benet?.draw(c,p.x,p.y,this.scale)
      }}]:[]),
      ...(nerineAt?[{y:nerineAt.y,draw:()=>{
        const p=this.point(nerineAt.x,nerineAt.y)
        this.nerine?.draw(c,p.x,p.y,this.scale)
      }}]:[]),
      ...(magiAt?[{y:magiAt.y,draw:()=>{
        const p=this.point(magiAt.x,magiAt.y)
        this.magi?.draw(c,p.x,p.y,this.scale)
      }}]:[]),
      ...parkKids.map(kid=>({y:kid.at.y,draw:()=>{
        if(!kid.img.complete||!kid.img.naturalWidth)return
        const p=this.point(kid.at.x,kid.at.y), size=this.scale*kid.size
        const {lift,bend,lean,flip}=kid.motion
        c.fillStyle=`rgba(35,44,29,${.27-.45*lift})`
        c.beginPath();c.ellipse(p.x,p.y,this.scale*.16,this.scale*.055,0,0,7);c.fill()
        c.save()
        c.translate(p.x,p.y-lift*this.scale)
        c.transform(flip?-1:1,0,lean,1-bend,0,0)
        c.drawImage(kid.img,-size*.60,-size,size*1.2,size)
        c.restore()
      }})),
      ...(parkBall?[{y:parkBall.y,draw:()=>{
        const p=this.point(parkBall.x,parkBall.y),d=this.scale*.113
        c.fillStyle='#41351e60';c.beginPath();c.ellipse(p.x,p.y,d,d*.34,0,0,7);c.fill()
        const y=p.y-d-parkBall.lift*this.scale
        const light=c.createRadialGradient(p.x-d*.35,y-d*.42,d*.12,p.x,y,d*1.08)
        light.addColorStop(0,'#fff5b6');light.addColorStop(.46,'#ffd07a');light.addColorStop(1,'#b35536')
        c.fillStyle=light;c.beginPath();c.arc(p.x,y,d,0,7);c.fill()
        c.strokeStyle='#a255413d';c.lineWidth=Math.max(1,d*.12)
        c.beginPath();c.ellipse(p.x,y,d*.35,d*.94,.65,0,7);c.stroke()
      }}]:[]),
      ...(marcelLayer&&this.marcel?[{y:marcelLayer.at.y,draw:()=>{
        if(!marcelLayer||!this.marcel)return
        const p=this.point(marcelLayer.at.x,marcelLayer.at.y),size=this.scale*1.95
        c.fillStyle='#152e3580';c.beginPath();c.ellipse(p.x,p.y,this.scale*.18,this.scale*.057,0,0,7);c.fill()
        this.marcel.forEach((img,i)=>{
          const alpha=this.marcelWeights[i]
          if(alpha<.005||!img.complete||!img.naturalWidth)return
          c.save();c.globalAlpha=alpha;c.translate(p.x,p.y-size*.97-marcelLayer!.jump*this.scale)
          if(i===4&&marcelLayer!.flip)c.scale(-1,1)
          c.drawImage(img,-size/2,0,size,size);c.restore()
        })
      }}]:[]),
      ...(mountainShop&&climbingWall?[
        {y:shopY,draw:()=>this.paintMountainProp(c,mountainShop,shopX,shopY,3.65)},
        {y:mountainWall.y,draw:()=>this.paintMountainProp(c,climbingWall,mountainWall.x,mountainWall.y,3.35)},
      ]:[]),
      ...(this.mountainFriends??[]).map(({rig,motion},i)=>({y:mountainPoints[i].y,draw:()=>{
        const at=mountainPoints[i]
        const p=this.point(at.x,at.y)
        rig.draw(c,p.x,p.y,this.scale*(i===0?1.61:1.65),motion.pose(this.motionReduced))
      }})),
      ...(boot&&mountainStory(step).bootVisible?[{y:.5,draw:()=>{
        if(!boot.complete||!boot.naturalWidth)return
        const p=this.point(-.55,.5),size=this.scale*.8
        c.fillStyle='#152e3555';c.beginPath();c.ellipse(p.x,p.y,size*.22,size*.06,0,0,7);c.fill()
        c.drawImage(boot,p.x-size/2,p.y-size*.78,size,size)
      }}]:[]),
      ...(this.millScenery?.layers(c,this.point.bind(this),this.scale,this.elapsed,this.motionReduced)??[]),
      ...(this.options.hill?.layers(c,this.point.bind(this),this.scale,this.motionReduced)??[]),
      ...(this.options.market?.layers(c,this.point.bind(this),this.scale,this.motionReduced,this.scene25D)??[]),
      ...(this.options.orchard?.layers(c,this.point.bind(this),this.scale,this.motionReduced)??[]),
      ...(!this.valleyLanterns&&!this.options.nightPassage&&!this.millScenery&&!this.options.hill&&!this.options.market&&!this.options.orchard&&!this.renovatedFootball?waystones:[]).map(({y,at,scale,index,lit})=>({y,draw:()=>{
        if(lit&&this.runeLight)c.drawImage(this.runeLight,at.x-scale*1.12,at.y-scale*.46,scale*2.24,scale*.84)
        paintMagicStone(c,this.stoneArt,at,scale,index,lit,this.fireflies.burst(index))
      }})),
      ...(this.options.nightPassage?[[-.64,-.64],[.56,-.52]].map(([dx,dy])=>({y:exitY+dy,draw:()=>{
        paintPathLantern(c,this.point(exitX+dx,exitY+dy),this.scale*.79,0,false,false)
      }})):[]),
      ...trailObjects.map(({at,kind,state})=>({y:at[1],draw:()=>{
        const openExit=kind==='exit'&&state==='active'
        this.signs.draw(c,kind,this.point(at[0],at[1]),this.scale*routeMarkScale(this.region,kind,at[0],at[1]),state,
          state==='active'&&this.near(...(kind==='entrance'?this.entrance():this.exit()),1),
          openExit&&this.valleyMission,openExit&&this.options.mill?.state.bookUnlocked)
      }})),
      ...actors.map(actor=>({y:rescue&&actor.at===rescue.marc&&seconds<3.86?5:actor.at.y,draw:()=>{
        const p=this.point(actor.at.x,actor.at.y)
        const localScale=this.scale*(this.scene25D?sceneScale(this.scene25D,actor.at.y):this.options.hill||this.renovatedFootball?depthScale(actor.at.y/artWidth+.5):1)
        if(this.contact){
          const radius=localScale*.35*actor.shadow
          c.drawImage(this.contact,p.x-radius,p.y-radius*.34,radius*2,radius*.68)
        }else{
          c.fillStyle='#152e3580'
          c.beginPath();c.ellipse(p.x,p.y,this.scale*.24*actor.shadow,this.scale*.076*actor.shadow,0,0,7);c.fill()
        }
        if(spriteReady(actor.img)){
          const size=localScale*actor.size
          const x=p.x-size/2,y=p.y-size*actor.anchor-actor.jump*localScale
          const reading=actor===carrier&&this.mapGesture.draw(c,x,y,size)
          if(!reading)c.drawImage(actor.img,x,y,size,size)
          if(actor===carrier&&!reading&&!sequence&&(daylight<.93||this.valleyLanterns||this.options.market))drawHandLantern(c,hand,this.scale)
        }
      }})),
    ]
    byDepth.sort((a,b)=>a.y-b.y).forEach(item=>item.draw())
    if(!this.motionReduced&&this.elapsed-this.tyingSince<1.6){
      const amount=(this.elapsed-this.tyingSince)/1.6
      const p=this.point(-2.51,-1.03)
      paintLadder(c,p,this.point(-1.59,-1.56),3,this.scale)
      for(let i=0;i<5;i++){
        const angle=amount*9+i*1.257
        const radius=this.scale*(1-amount)*.5
        c.drawImage(this.fireflyArt,p.x+this.scale*.46+Math.cos(angle)*radius-10,p.y-this.scale*.27+Math.sin(angle)*radius-10,20,20)
      }
    }
    if(carrying){
      const p=carrier.at
      paintLadder(c,this.point(p.x-.18,p.y-.72),this.point(p.x+1.32,p.y-.98-carry*.32),3,this.scale)
    }
    if(rescue){
      const [sx,sy]=equipmentSites[2]
      const lift=rescue.lift
      const foot=this.point(sx+(ladderFoot.x-sx)*lift,sy+.06+(ladderFoot.y-sy-.06)*lift)
      const top=this.point(sx+.38+(ladderTop.x-sx-.38)*lift+rescue.sway*.35,sy-1.56+(ladderTop.y-sy+1.56)*lift)
      paintLadder(c,foot,top,6,this.scale)
      const climb=rescue.climb
      const squirrel=this.glaSprite.image(this.portraits.gla??=assetImage('gla'),
        {heading:climb>.98?1.57:seconds<2?2.75:-.4,moving:climb>0&&climb<1,distance:climb*2.35},
        this.elapsed,this.motionReduced)
      if(spriteReady(squirrel)){
        const size=this.scale*(1.12-.19*climb)
        const hop=Math.sin(climb*6*Math.PI)**2*.065*this.scale
        const reach=climb*rescue.sway*this.scale
        c.drawImage(squirrel,foot.x+(top.x-foot.x)*climb+reach-size*.50-.47*this.scale*climb*(1-climb),
          foot.y+(top.y-foot.y)*climb-size*.74-hop,size,size)
      }
      if(this.ball?.complete&&this.ball.naturalWidth){
        const p=this.point(rescue.ball.x,rescue.ball.y)
        const s=this.scale*(.41-rescue.shot*.11)
        if(seconds>2.65&&!rescue.goal){
          const ground=this.point(rescue.ball.x,rescue.marc.y-3.08*rescue.shot)
          c.fillStyle='#35362277'
          c.beginPath()
          c.ellipse(ground.x,ground.y,s*.43,s*.12,0,0,Math.PI*2)
          c.fill()
        }
        c.drawImage(this.ball,p.x-s/2,p.y-s/2,s,s)
      }
    }
    if(rollingBall&&this.ball?.complete&&this.ball.naturalWidth){
      const p=this.point(rollingBall.x,rollingBall.y)
      const size=this.scale*.31
      c.fillStyle='#263f3770'
      c.beginPath();c.ellipse(p.x,p.y+size*.26,size*.32,size*.12,0,0,7);c.fill()
      c.drawImage(this.ball,p.x-size/2,p.y-size*.76,size,size)
    }
    if(this.region==='garden'&&!this.ambient25D&&!this.motionReduced){
      for(let i=0;i<24;i++){
        const t=this.elapsed
        const pt=this.point(Math.sin(i*64.17)*5.7+Math.cos(t*.38+i)*.32,Math.sin(i*27.4)*5.5+Math.sin(t*.48+i)*.32)
        const alpha=.29+.24*Math.sin(t*2+i)
        c.globalAlpha=alpha
        c.shadowBlur=8;c.shadowColor='#ffe394';c.fillStyle='#ffe394'
        c.beginPath();c.arc(pt.x,pt.y,1.65,0,7);c.fill()
      }
      c.shadowBlur=0;c.globalAlpha=1
    }
    if(this.valleyLanterns){
      const flame=handLanternFlame(hand,this.scale)
      this.valleyLanterns.lightLandscape(c,flame,artLeft,artTop,edge,w,h,this.blendedArt)
      if(!this.valleyBusy&&this.options.valleyMission?.()===0&&this.near(...this.station(0),1.45)){
        this.valleyLanterns.halo(c,flame,this.scale*.32,this.motionReduced?.56:.4+.25*Math.sin(this.elapsed*4))
      }
      this.valleyLanterns.sparks(c,flame,center.x-edge/2,center.y-edge/2,edge,this.motionReduced)
    }else this.night?.paint(c,w,h,handLanternFlame(hand,this.scale),this.scale,daylight)
    const size=this.scale*.33
    this.options.hill?.swarm(c,this.point.bind(this),this.scale,this.motionReduced?0:this.elapsed)
    this.options.market?.swarm(c,this.point.bind(this),this.scale,this.motionReduced?0:this.elapsed)
    this.options.orchard?.swarm(c,this.point.bind(this),this.scale,this.motionReduced?0:this.elapsed)
    const swarm=this.millScenery||this.options.hill||this.options.market||this.options.orchard?[]:this.passageGuide?.swarm(this.motionReduced)??this.fireflies.swarm(this.motionReduced?0:this.elapsed,this.valleyLanterns?.discovery)
    if(rescue?.goal){
      for(let i=0;i<16;i++){
        const angle=i*2.4+seconds*4
        const radius=.48+i*.043
        const p=this.point(2.94+radius*Math.cos(angle),-3.35+.55*radius*Math.sin(angle))
        c.drawImage(this.fireflyArt,p.x-size/2,p.y-size/2,size,size)
      }
    }
    for(const bug of rescue?[]:swarm){
      const p=this.point(bug.x,bug.y)
      const y=p.y-bug.height*this.scale
      if(p.x< -size||p.x>w+size||y< -size||y>h+size)continue
      c.save()
      c.globalAlpha=bug.glow
      c.translate(p.x,y)
      c.rotate(bug.angle)
      c.drawImage(this.fireflyArt,-size/2,-size/2,size,size)
      c.restore()
    }
    this.editor?.draw(c,center.x-edge/2,center.y-edge/2,edge)
  }
}
