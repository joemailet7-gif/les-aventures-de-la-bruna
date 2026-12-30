import { chooseBruna } from './character-variants'
import { LightwoodWorld } from './lightwood-world'
import { millArrival, millChapterEnding } from './mill-repair'
import { adventureMill, hillRounds, MillHillProgress } from './mill-hill-progress'
import { MillHillScenery } from './mill-hill-scenery'
import './mill-repair.css'
import { adventureMarket, marketAfterFruits, marketAfterVeggies, marketArrival, marketEnding, marketMissionTitle, marketScaleMatches, marketScaleOrder, marketStages, marketSteps } from './market-mission'
import { adventureOrchard, orchardAfterBed1, orchardAfterBed2, orchardArrival, orchardEnding, orchardMissionTitle, orchardStages, orchardSteps } from './orchard-mission'
import { bernatStop } from './bernat-motion'
import { MarketScenery } from './market-scenery'
import { OrchardScenery } from './orchard-scenery'
import { readScene25D } from './scenes-25d'
import { GroveWorld } from './grove-world'
import { cipherSolved, forestBookTalk, forestGate, forestGateOpen, forestRocTalk, lakeRoute } from './lake-story'
import { groveCount, groveDone, groveProgress, groveZones, isGrove, joinedFlag, meetingFlag, modernRoute, type GroveId } from './grove-def'
import './grove.css'
import './lake-story.css'
import { lightwood } from './lightwood-def'
import './lightwood.css'
import { isNewGame } from './game-library'
import { isFieldId, type FieldId } from './field-games'
import { availableField, type FieldScope } from './field-interface'
import './field-games.css'
import { defaultMusic, defaultMusicVolume, isMusicId, normalizeMusicVolume } from './music'
import { preloadExplorer } from './bruna-appearance'
import { mapGestureSeconds, type MapReader } from './map-gesture'
import { isMusicChallenge, musicPattern } from './cave-music'
import { isNewAdventure } from './new-adventures'
import { arcadeQuestion, type ArcadeRegion } from './regional-arcade'
import { arcadeMelodyLength, arcadeEntryPrice } from './arcade-difficulty'
import { arcadeCatalog, arcadeChoices, arcadeEntries, arcadeResumable, arcadeRoundFor } from './arcade-catalog'
import { assignedGame, labExistingGames, nativeExercise, portableGame, portableRound } from './game-assignments'
import { nextPracticeWord } from './word-puzzles'
import { decorItem, decorSlots, fitsDecorSlot, projectorModes, type DecorItem, type DecorSlot, type ProjectorMode } from './decor'
import { catalogFilter, catalogItems, type CatalogFilter } from './shop-catalog'
import { adventurePreview, adventurePreviewStages, mapVisitProgress, testProgress } from './test-screens'
import { arcadePuzzle, sudokuCount, sudokuPuzzle, sudokuReady, sudokuConflict, vegetables } from './sudoku'
import { companionsAt } from './companions'
import { market, paymentTotal } from './market'
import '@fontsource-variable/nunito'
import '@fontsource/fraunces/600.css'
import '@fontsource/fraunces/700.css'
import './style.css'
import './trail-map.css'
import './journal.css'
import './chapters.css'
import './answer-seal.css'
import './arcade.css'
import './decor.css'
import './regions.css'
import './game-menu.css'
import './storybook-games.css'
import './storybook-chapters.css'
import './valley-mission.css'
import './adventure-book.css'
import type { BookChapter } from './adventure-book'
import './storybook-activities.css'
import './storybook-missions.css'
import './story.css'
import './conte-illustrat.css'
import './compact-challenges.css'
import './storybook-rest-b.css'
import './mineral-potions.css'
import './bruna-rest-a.css'
import './clock-music-polish.css'
import './placement-drag.css'
import './balance-dial.css'
import { mainStoryComplete, roadsideClues, storyClues } from './story'
import { endingCaption, endingLength, renderEnding } from './story-film'
import { mountTrailer } from './story-trailer'
import { isFreshAdventure, type MenuPage } from './game-menu'
import { requestAdminAccess } from './admin-access'
import { RegionWorld } from './region-world'
import { SerpentWorld } from './serpent-world'
import { serpentShopDoor } from './serpent-terrain'
import { rescueCaptions } from './football-scene'
import { levelEntrance, levelExit, levelHouse, levelHouseVisual, levelStation, levelStop } from './level-layout'
import { adjacentStage, stageAvailable, storyStages, visibleStages, type Stage } from './interstage'
import { regionIds, unlocked } from './regions'
import { chapterMatches, chapterSize, chapterStation, workshop, type NewChapter } from './chapters'
import { sparkMatches, valleyCount, valleyExercise, valleyStage, valleyStages, valleySteps } from './valley-mission'
import { valleyArrival, valleyEnding, valleyFirstLight, type ValleyLine } from './valley-story'
import { World, type GameWorld, type WorldEvents } from './world'
import { Illustrated } from './illustrated'
import { UI, type Mode } from './ui'
import { Save, key, prizeFor, stats } from './progress'
import { basketRounds, basketsMatch, basketsReady } from './baskets'
import { forestTarget } from './journal'
import { places, type Place } from './land'
import { ForestAudio } from './audio'
import { activityAt, challengeCount, type Activity } from './math'

const root=document.querySelector<HTMLElement>('#app')!
const millPreview=root.dataset.scenePreview==='mill'
chooseBruna('current',false)
const previewStage=millPreview?'workshop':undefined
const playerSave=previewStage
  ?new Save(adventurePreview(previewStage,false,testProgress('forest',false,{variant:0,muted:true,music:'silent'})))
  :new Save()
if(previewStage)root.setAttribute('data-test-session','')
let mapVisitBase:Save|undefined
let save=playerSave
const audio=new ForestAudio(save.current.muted,save.current.music??defaultMusic,save.current.musicVolume??defaultMusicVolume)
let world:GameWorld|undefined
let regionalWorld:RegionWorld|SerpentWorld|undefined
let region:NewChapter|null=null
let mode:Mode='loading'
let groveWorld:GroveWorld|undefined
let lightWorld:LightwoodWorld|undefined
let millApproach:number|'exit'|undefined
let hillRun:{progress:MillHillProgress;scenery:MillHillScenery}|undefined
let marketApproach:number|'exit'|undefined
let marketRun:{scenery:MarketScenery}|undefined
let orchardApproach:number|'exit'|undefined
let orchardRun:{scenery:OrchardScenery}|undefined
let forestOpening=false
let mapReading:{scene:MapReader;timer?:number}|undefined
let forestDoorBeat:((dt:number)=>void)|undefined
let groveEntry=0
let groveStoryClose:(()=>void)|undefined
let returnMode:Mode='play'
let menuPage:MenuPage='main'
let adminUnlocked=false
let inAdventure=false
let restartStartsAdventure=false
let labReturnPage:MenuPage='games'
let labGameActive=false
let fieldReturnPage:MenuPage|null=null
let fieldScope:FieldScope='all'
let fieldPreview=false
let fieldBack:Mode='play'
let fieldRun:{exit:()=>void}|null=null
let menuMessage=''
let journalFromMenu=false
let journalInterior: 'cottage'|'decor-room'|null=null
let catalogFromMenu=false
let bedroomFromMenu=false
let activity:Activity|undefined
let index=save.current.solved
let right=false
let time=0
let placements:number[]=[]
let basketSubmitted=false
let basketIndex=0
let chapter:NewChapter='garden'
let chapterIndex=0
let exerciseChapter:NewChapter='garden'
let exerciseIndex=0
let orchardSudokuIndex:number|null=null
let sudokuDraft:number[]=[]
let sudokuLevel=-1
let sudokuVariant=-1
let sudokuSeed=0
let arcadeRound:number|null=null
let regionalFamily:number|null=null
let arcadeSource:NewChapter|null=null
let arcadeChoice=''
let nativeArcade:{zone:ArcadeRegion;round:number;shop:NewChapter;complete:boolean}|null=null
let regionalRound=0
let regionalComplete=false
let regionalSelected:number|null=null
let arcadeStarting=false
let catalogItem:DecorItem|null=null
let catalogShop:NewChapter|null=null
let catalogCategory:CatalogFilter='all'
let confirmingPurchase=false
let roomSlot:DecorSlot|null=null
type BenchDraft={level:number;variant:number;cells:number[];seed:number}
let benchDraft:BenchDraft|null=null
let labPreviousSave:Save|undefined
let labSudokuRound=0
let labBench:BenchDraft|null=null
let atRegionalTrial=false
let atForestTrial:Place|undefined
const bridgeIntroSeen=new WeakSet<Save>()
let skipFilm:(()=>void)|undefined
let shape=''
let angle=0
const marketSelection=new Set<number>()

const ui=new UI(root,{
  menu:menuAction,
  wallet:()=>{
    if(mode!=='cross'&&mode!=='play')return
    ui.wallet(save.current)
    setMode('wallet')
  },
  chest:()=>{audio.start();if(mode==='chest')collect();else journey('chest')},
  journal:openJournal,
  journey,
  regionAction,
  travel:travelTo,
  basketStart,
  basketMove,
  basketCheck,
  chapterInput,
  arcade:arcadeInput,
  sudokuInput,
  pause:()=>pause(),
  mute:()=>toggleMute(),
  resume:()=>resume(),
  start:()=>{if(mode==='roc-intro'){save.seeStory('roc');updateCompanions();openChapter('garden')}else if(mode==='abril-intro')openChapter('tower');else if(mode==='mountain-intro')openChapter('mountain');else if(mode==='festival-intro')openChapter('festival');else if(mode==='hockey-intro')openChapter('hockey');else if(mode==='space-intro')openChapter('space');else if(mode==='skating-intro')openChapter('skating');else if(mode==='trial-intro')openChapter('trial');else if(mode==='serpent-intro')openChapter('serpent');else startChallenge()},
  answer:(n)=>answer(n),
  skipTrial:()=>{
    if(mode==='challenge')answer(NaN,true)
    else if(mode==='baskets')basketCheck(true)
    else if(mode==='sudoku')sudokuInput('sudoku-check',-1,true)
    else if(mode==='chapter')chapterInput('chapter-check','',true)
    else if(mode==='cottage')arcadeInput('regional-check','',true)
  },
  next,
  joy:(x,y)=>{if(x||y)audio.start();(groveWorld??lightWorld??regionalWorld??world)?.setJoystick(x,y)},
})
ui.loading()
ui.progress(save.current)
setMode('loading')

function setMode(next:Mode) {
  if(next!=='journal'&&mapReading){
    window.clearTimeout(mapReading.timer)
    mapReading.scene.endMapReading()
    mapReading=undefined
  }
  mode=next
  const free=['play','cross','building'].includes(mode)
  world?.setPaused(!free||!!region||!!lightWorld||!!groveWorld)
  groveWorld?.setPaused(!free)
  lightWorld?.setPaused(!free)
  regionalWorld?.setPaused(!free)
  if(next!=='marc-intro'&&next!=='marc-rescue'&&regionalWorld instanceof RegionWorld)regionalWorld.clearFootballScene()
  if(next!=='chapter')audio.setChallengeMute(false)
  audio.setPaused(mode==='pause'||mode==='film'||(mode==='journal'&&journalFromMenu))
  audio.setScene(mode==='film'||mode==='loading'||mode==='error'
    ?'silent'
    :(mode==='pause'&&!labGameActive)||(mode==='journal'&&journalFromMenu)||(mode==='cottage'&&catalogFromMenu)||(mode==='decor-room'&&bedroomFromMenu)
      ?'menu'
      :'adventure')
  ui.mode(mode)
  if(!groveWorld&&!lightWorld)ui.objective(mode,save.current,region,regionalWorld instanceof RegionWorld&&regionalWorld.valleyMission)
}
function toggleMute() {
  save.mute(!save.current.muted)
  audio.start()
  audio.setMuted(save.current.muted)
  ui.progress(save.current)
}
function showMenu(page:MenuPage){
  if(['admin','admin-games','admin-music','questions'].includes(page)&&!adminUnlocked){
    requestAdminAccess(()=>{adminUnlocked=true;showMenu(page)})
    return
  }
  if(page==='main')adminUnlocked=false
  labGameActive=false
  menuPage=page
  ui.pause(page,save.current,region,menuMessage,save.temporary,inAdventure)
  setMode('pause')
}

function pause() {
  if(mode==='building')return
  if(forestOpening||(regionalWorld instanceof RegionWorld&&regionalWorld.valleyBusy))return
  if(!['play','cross','building'].includes(mode))return
  returnMode=mode
  menuMessage=''
  showMenu('main')
}

function menuAction(action:string,value:string) {
  if(mode==='field-game'){
    if(action==='field-play'&&isFieldId(value))openFieldGame(value)
    if(action==='field-exit')closeField()
    return
  }
  if(action==='lightwood-enter'&&mode==='journal'){
    if(world?.bridge.ready)void enterLightwood()
    else{
      mapVisitBase??=save
      const visit=new Save(mapVisitProgress('garden',mapVisitBase.current))
      void switchSave(visit).then(()=>{if(save===visit)void enterLightwood()})
    }
    return
  }
  if(mode!=='pause')return
  if(action==='menu-adventure'&&menuPage==='main'){showMenu('adventure');return}
  if(action==='adventure-continue'&&menuPage==='adventure'){
    if(isFreshAdventure(save.current)&&!save.temporary)return
    inAdventure=true
    setMode(returnMode)
    return
  }
  if(action==='adventure-new'&&menuPage==='adventure'&&!save.temporary){
    if(isFreshAdventure(save.current)){
      inAdventure=true
      playFilm('intro',()=>{save.seeStory('intro');setMode(freeMode())},true)
    }else{
      restartStartsAdventure=true
      menuMessage=''
      showMenu('restart')
    }
    return
  }
  if(action==='menu-games'&&menuPage==='main'){showMenu('games');return}
  if(action==='menu-field-play'&&menuPage==='games'&&isFieldId(value)){
    fieldScope='all'
    fieldPreview=true
    fieldReturnPage='games'
    openFieldGame(value)
    return
  }
  if(action==='menu-field'&&((menuPage==='main'&&region)||['admin','admin-games'].includes(menuPage))){
    fieldScope='all'
    fieldPreview=menuPage!=='main'
    fieldReturnPage=null
    showFieldCatalog()
    return
  }
  if(action==='menu-options'&&menuPage==='main'){showMenu('options');return}
  if(action==='menu-catalog'&&menuPage==='main'){openCatalog(true);return}
  if(action==='menu-bedroom'&&menuPage==='main'){openBedroom(true);return}
  if(action==='menu-book'&&(menuPage==='options'||menuPage==='main')){showMenu('book');return}
  if(action==='story-intro'){playFilm('intro',()=>showMenu('main'),true);return}
  if(action==='menu-back'){
    restartStartsAdventure=false
    menuMessage=''
    showMenu('main')
  }
  if(action==='menu-admin'){showMenu('admin');return}
  if(action==='menu-admin-games'){showMenu('admin-games');return}
  if(action==='lab-new'&&(menuPage==='games'||menuPage==='admin-games')&&isNewGame(value)){
    labReturnPage=menuPage
    labGameActive=true
    audio.setScene('adventure')
    ui.gameLab(value,()=>{labGameActive=false;showMenu(labReturnPage)},menuPage)
    return
  }
  if(action==='lab-existing'&&(menuPage==='games'||menuPage==='admin-games')){
    const game=labExistingGames.find(item=>item.id===value)
    if(!game)return
    labReturnPage=menuPage
    const previous=save
    const progress=testProgress(game.chapter,false,save.current)
    progress[game.chapter]=game.index
    if(game.id==='baskets'){progress.orchard=chapterSize.orchard;progress.baskets=0}
    labPreviousSave=previous
    save=new Save(progress)
    if(game.id==='sudoku'){
      labBench={level:sudokuLevel,variant:sudokuVariant,cells:sudokuDraft,seed:sudokuSeed}
      labSudokuRound=0
      openSudokuPreview(0)
      return
    }
    if(game.id==='baskets'){setMode('squirrel');basketStart()}else openChapter(game.chapter)
    if(!['shapes','music','measure','pattern','money','share','number-series','baskets'].includes(game.id))ui.gameLabPreviewExit()
    return
  }
  if(action==='menu-admin-music'){showMenu('admin-music');return}
  if(action==='menu-music-toggle'){
    const next=(save.current.music??defaultMusic)==='silent'?'soundtrack':'silent'
    if(save.setMusic(next)){
      audio.setMusic(next)
      audio.start()
      menuMessage=next==='silent'?'Música desactivada.':save.current.muted?'El so general està silenciat. Activa’l per escoltar la música.':'Música activada.'
      showMenu('options')
    }else ui.menuStatus('No s’ha pogut desar la selecció.')
    return
  }
  if(action==='menu-music-volume-live'&&menuPage==='options'){
    const next=normalizeMusicVolume(Number(value))
    if(next>0&&(save.current.music??defaultMusic)==='silent')audio.setMusic('soundtrack')
    audio.setMusicVolume(next)
    audio.start()
    return
  }
  if((action==='menu-music-volume'||action==='menu-music-step')&&menuPage==='options'){
    const next=normalizeMusicVolume(action==='menu-music-step'?normalizeMusicVolume(save.current.musicVolume)+Number(value):Number(value))
    const enable=next>0&&(save.current.music??defaultMusic)==='silent'
    if(enable){save.setMusic('soundtrack');audio.setMusic('soundtrack')}
    save.setMusicVolume(next)
    audio.setMusicVolume(next)
    audio.start()
    ui.menuMusicVolume(next,enable?true:undefined)
    return
  }
  if(action==='menu-music'&&(menuPage==='admin'||menuPage==='admin-music')&&isMusicId(value)){
    if(save.setMusic(value)){audio.setMusic(value);audio.start();ui.menuMusic(value,save.current.muted?'El so general està silenciat. Activa’l per escoltar la música.':value==='silent'?'Música desactivada.':value==='soundtrack'?'Banda sonora activada.':'Melodia seleccionada.')}
    else ui.menuMusic(save.current.music??defaultMusic,'No s’ha pogut desar la selecció.')
    return
  }
  if(action==='test-valley'&&menuPage==='admin'&&(value==='original'||value==='play'||value==='edit')){
    mapVisitBase=undefined
    const progress=adventurePreview('garden',false,save.current)
    progress.story?.push('vall-alba')
    const pilot=new Save(progress)
    valleyPreviews.set(pilot,value)
    void switchSave(pilot)
    return
  }
  if(action==='test-market'&&menuPage==='admin'&&(value==='play'||value==='edit')){
    mapVisitBase=undefined
    const progress=adventurePreview('market',false,save.current)
    const pilot=new Save(progress)
    marketPreviews.set(pilot,value)
    void switchSave(pilot)
    return
  }
  if(action==='test-orchard'&&menuPage==='admin'){
    mapVisitBase=undefined
    const progress=adventurePreview('orchard',false,save.current)
    void switchSave(new Save(progress))
    return
  }
  if((action==='test-start'||action==='test-completed')&&menuPage==='admin'){
    const stage=adventurePreviewStages.find(candidate=>candidate===value)
    if(stage){
      mapVisitBase=undefined
      void switchSave(new Save(adventurePreview(stage,action==='test-completed',save.current)))
    }
    return
  }
  if(action==='test-exit'&&save.temporary){
    if(previewStage){location.reload();return}
    const original=mapVisitBase??playerSave
    mapVisitBase=undefined
    original.refresh()
    switchSave(original)
    return
  }
  if(action==='menu-questions')showMenu('questions')
  if(action==='menu-controls')showMenu('controls')
  if(action==='menu-mute'){
    toggleMute()
    ui.menuSound(save.current.muted)
  }
  if(action==='save'&&!save.temporary){
    const saved=save.saveNow(region)
    menuMessage=saved?'Partida desada en aquest navegador.':'El navegador no ha pogut desar la partida.'
    ui.menuStatus(menuMessage)
  }
  if(action==='restart'&&!save.temporary){
    restartStartsAdventure=false
    menuMessage=''
    showMenu('restart')
  }
  if(action==='restart-confirm'&&menuPage==='restart'&&!save.temporary){
    const launchAdventure=restartStartsAdventure
    restartStartsAdventure=false
    if(!save.restart()){
      ui.menuStatus('El navegador no ha pogut reiniciar la partida.')
      return
    }
    sudokuLevel=-1
    ui.progress(save.current)
    audio.setMuted(save.current.muted)
    audio.setMusic(save.current.music??defaultMusic)
    audio.setMusicVolume(save.current.musicVolume??defaultMusicVolume)
    ui.clearNotice()
    journalFromMenu=false
    if(launchAdventure){
      void startWorld(root.dataset.graphics==='webgl').then(()=>{
        inAdventure=true
        playFilm('intro',()=>{save.seeStory('intro');setMode(freeMode())},true)
      })
    }else void startWorld(root.dataset.graphics==='webgl').then(openStartMenu)
  }
}

async function switchSave(next:Save) {
  inAdventure=true
  clearLightwood();lightPreview=undefined
  clearGrove()
  save=next
  catalogFromMenu=false
  bedroomFromMenu=false
  root.toggleAttribute('data-test-session',save.temporary)
  sudokuLevel=-1
  arcadeRound=null
  arcadeStarting=false
  benchDraft=null
  journalFromMenu=false
  journalInterior=null
  ui.clearNotice()
  ui.progress(save.current)
  audio.setMuted(save.current.muted)
  audio.setMusic(save.current.music??defaultMusic)
  audio.setMusicVolume(save.current.musicVolume??defaultMusicVolume)
  await startWorld(root.dataset.graphics==='webgl')
}

function returnToGameLab(){
  if(!labPreviousSave)return
  save=labPreviousSave
  labPreviousSave=undefined
  if(labBench){
    sudokuLevel=labBench.level
    sudokuVariant=labBench.variant
    sudokuDraft=labBench.cells
    sudokuSeed=labBench.seed
    labBench=null
  }
  orchardSudokuIndex=null
  audio.setChallengeMute(false)
  ui.progress(save.current)
  showMenu(labReturnPage)
}
function resume() {
  if(mode==='field-game'){closeField();return}
  if(lightWorld&&mode==='chapter'){lightQuestion=-1;setMode(freeMode());return}
  if(forestOpening)return
  if(mode==='cottage'&&catalogFromMenu){catalogFromMenu=false;showMenu('main');return}
  if((nativeArcade&&mode==='chapter')||(arcadeSource&&mode==='cottage')){returnToArcade();return}
  if(labPreviousSave&&(mode==='chapter'||mode==='sudoku'||mode==='sudoku-reward'||mode==='chapter-reward'||mode==='baskets'||mode==='basket-reward')){returnToGameLab();return}
  if(mode==='pause'){
    if(labGameActive){
      const exit=root.querySelector<HTMLButtonElement>('[data-lab="exit"]')
      if(exit)exit.click()
      else{labGameActive=false;showMenu(labReturnPage)}
    }else if(menuPage==='book'){if(inAdventure)setMode(returnMode);else showMenu('options')}
    else if(menuPage==='questions')showMenu('admin')
    else if(menuPage!=='main')menuAction('menu-back','')
    else if(inAdventure)setMode(returnMode)
    return
  }
  if(mode==='challenge'&&right){next(false);return}
  if(mode==='dialogue'||mode==='challenge'){setMode(freeMode());return}
  if(mode==='decor-room'){leaveBedroom();return}
  if(mode==='marc-rescue'){if(regionalWorld instanceof RegionWorld&&regionalWorld.finishDelivery())return;footballReward();return}
  if(mode==='journal'&&journalInterior){
    const previous=journalInterior
    journalInterior=null
    if(previous==='decor-room'){ui.bedroom(save.current,true);setMode('decor-room')}
    else {ui.orchardShop(save.current,'room');setMode('cottage')}
    return
  }
  if(mode==='journal'&&journalFromMenu){
    journalFromMenu=false
    showMenu('main')
    return
  }
  if(arcadeRound!==null&&(mode==='sudoku'||mode==='sudoku-reward')){
    returnToArcade()
    return
  }
  if(['sudoku','sudoku-reward','roc-intro','marc-intro','marc-rescue','abril-intro','mountain-intro','festival-intro','hockey-intro','space-intro','skating-intro','trial-intro','serpent-intro','cottage','wallet','reward','squirrel','baskets','basket-reward','chapter','chapter-reward','journal'].includes(mode))setMode(freeMode())
}
function showFieldCatalog(){
  fieldRun=null
  save.refresh()
  ui.fieldCatalog(save.current,fieldScope,fieldPreview)
  setMode('field-game')
}
function openFieldGame(id:FieldId){
  if(fieldRun||!availableField(fieldScope,save.current,fieldPreview).includes(id))return
  if(mode!=='field-game')setMode('field-game')
  fieldRun=ui.fieldGame(id,fieldPreview,()=>save.current,entry=>{
    const coins=save.finishFieldRound(entry)
    ui.progress(save.current)
    return coins
  },()=>audio.play(id==='box'||id==='detective'?'chest':id==='glass'?'lock-open':'correct'),()=>{
    fieldRun=null
    if(fieldReturnPage){const target=fieldReturnPage;fieldReturnPage=null;showMenu(target)}
    else showFieldCatalog()
  })
}
function closeField(){
  if(fieldRun){fieldRun.exit();return}
  if(fieldReturnPage){const target=fieldReturnPage;fieldReturnPage=null;showMenu(target);return}
  if(fieldScope==='all'){showMenu(fieldPreview?'admin-games':'main');return}
  setMode(fieldBack)
}
function freeMode():Mode {
  return world?.bridge.ready?'cross':'play'
}
function openJournal(map=false) {
  if(forestOpening||mapReading?.timer!==undefined)return
  if(!['play','cross','journal','basket-reward','chapter-reward','pause','cottage','decor-room'].includes(mode))return
  if(mode==='decor-room'||mode==='cottage')journalInterior=mode
  if(mode==='pause')journalFromMenu=true
  const open=()=>{
    ui.journal(save.current,map,groveWorld?.id??region,journalFromMenu)
    setMode('journal')
  }
  const scene=groveWorld??lightWorld??regionalWorld??world
  if(!map||!scene||matchMedia('(prefers-reduced-motion: reduce)').matches||!['play','cross'].includes(mode)){open();return}
  const previous=mode
  scene.setPaused(true)
  scene.readMap()
  const activeSave=save
  mapReading={scene,timer:window.setTimeout(()=>{
    if(!mapReading)return
    mapReading.timer=undefined
    if(mode===previous&&save===activeSave)open()
    else{
      scene.endMapReading()
      mapReading=undefined
    }
  },mapGestureSeconds*1000)}
}
function meetForestRoc(){
  if(!lakeRoute(save.current)||save.current.story?.includes('roc-trobat')||mode!=='cross')return
  const current=save
  const close=()=>{
    if(groveStoryClose!==close||save!==current)return
    groveStoryClose=undefined
    save.seeStory('roc-trobat');save.seeStory('roc-company');save.seeStory('roc')
    updateCompanions()
    setMode('cross')
    ui.notify('En Roc t’acompanya. Seguiu el sender fins al cartell de la porta.')
  }
  groveStoryClose=close
  ui.comicTalk('En Roc, a l’altra riba',forestRocTalk,close)
  setMode('story')
}

function openForestDoor(){
  if(!world||forestOpening)return
  if(!hasForestLantern()){pickUpForestLantern(openForestDoor);return}
  const index=save.transformation(forestGate).completed.length
  if(index===2){beginThroughGate();return}
  if(index===1){approachForestLock();return}
  showForestDoorChallenge(0)
}

function approachForestLock(){
  const scene=world,current=save
  if(!scene)return
  let remaining=1.9
  forestOpening=true
  scene.scriptMovement(true)
  scene.walkToGate()
  const release=()=>{
    forestDoorBeat=undefined
    forestOpening=false
    scene.scriptMovement(false)
  }
  forestDoorBeat=dt=>{
    if(world!==scene||save!==current||mode!=='cross'){release();return}
    remaining-=dt
    if(!scene.isNear('garden',.25)&&remaining>0)return
    forestDoorBeat=undefined
    scene.tryGate()
    audio.play('lock-rattle')
    window.setTimeout(()=>{
      release()
      if(world===scene&&save===current&&mode==='cross')showForestDoorChallenge(1)
    },matchMedia('(prefers-reduced-motion: reduce)').matches?680:1050)
  }
}

function showForestDoorChallenge(index:0|1){
  const current=save
  ui.clearNotice()
  const finishDoor=(answer:string,skipped=false)=>{
    if(save!==current||mode!=='chapter')return false
    const objective=forestGate.objectives[index]
    const prize=save.finishTransformation(forestGate,objective.id,answer,skipped)
    if(prize===false){save.missTransformation(forestGate,objective.id);return false}
    ui.trialComplete(skipped,index===1)
    if(skipped)ui.showSkippedDoor(index)
    ui.progress(save.current,prize)
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    if(index===1){
      forestOpening=true
      window.setTimeout(()=>{if(save===current&&mode==='chapter')audio.play('lock-open')},220)
    }else audio.play('correct')
    window.setTimeout(()=>{
      if(index===1)forestOpening=false
      if(save!==current||mode!=='chapter')return
      setMode('cross')
      if(index===1&&world){
        const scene=world
        ui.comicTalk('La porta del bosc',forestBookTalk,()=>{
          revealAdventureBook(scene,'forest',()=>world===scene&&!region,()=>{
            setMode('cross')
            beginThroughGate()
          })
        })
        setMode('story')
      }
      else approachForestLock()
    },index===1&&!reduced?1220:720)
    return true
  }
  ui.doorChallenge(index,finishDoor,wheel=>audio.lockSymbol(wheel))
  ui.trialSkip(()=>finishDoor('',true))
  setMode('chapter')
}

function pickUpForestLantern(ready?:()=>void){
  const scene=world,current=save
  if(!scene||forestOpening||hasForestLantern())return
  let left=2.1
  forestOpening=true
  scene.scriptMovement(true)
  scene.walkToLantern()
  forestDoorBeat=dt=>{
    if(world!==scene||save!==current||mode!=='cross'){
      forestOpening=false;forestDoorBeat=undefined;scene.scriptMovement(false)
      return
    }
    left-=dt
    if(!scene.nearLantern(.38)&&left>0)return
    forestDoorBeat=undefined
    scene.takeLantern()
    save.seeStory('fanalet-trobat')
    audio.play('correct')
    window.setTimeout(()=>{
      forestOpening=false
      scene.scriptMovement(false)
      if(world===scene&&save===current&&mode==='cross')ready?.()
    },matchMedia('(prefers-reduced-motion: reduce)').matches?120:550)
  }
}

function beginThroughGate(){
  if(!world||forestOpening||!forestGateOpen(save.current))return
  if(!hasForestLantern()){pickUpForestLantern(beginThroughGate);return}
  if(save.current.garden>0||save.current.story?.some(event=>event==='vall-llum'||event==='vall-alba'||event==='sender-creuat')){travelTo('garden');return}
  const current=save
  forestOpening=true
  const scene=world
  scene.scriptMovement(true)
  RegionWorld.preloadValley()
  world.walkThroughGate()
  const curtain=ui.forestOpening()
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  window.setTimeout(()=>{
    forestOpening=false
    scene.scriptMovement(false)
    curtain()
    if(save===current)travelTo('garden')
  },reduced?1050:2950)
}

function journey(place:Place) {
  if(forestOpening||place==='chest')return
  if(!Object.hasOwn(places,place) || !['play','cross','journal'].includes(mode))return
  if(mode==='journal'){
    setMode(freeMode())
    ui.notify('Guia la Bruna pel camí i toca la marca quan hi arribis.')
    return
  }
  if(groveWorld||region||place!==forestTarget(save.current))return
  if(place==='garden'){
    if(!world?.bridge.ready)return
    if(lakeRoute(save.current)&&!save.current.story?.includes('roc-trobat')){world.walkToRoc();return}
    if(lakeRoute(save.current)&&!world.forestNightReady){world.walkTo('garden');return}
  }
  if(!world?.isNear(place)){
    if(place==='bridge'||place==='garden')world?.walkTo(place)
    else ui.notify('Acosta-hi la Bruna tocant el camí o amb el joystick.')
    return
  }
  if(place==='garden'){
    if(lakeRoute(save.current)){
      openForestDoor()
      return
    }
    if(!hasForestLantern()){
      world.walkToLantern()
      ui.notify('Agafa el fanalet que hi ha vora el pont.')
      return
    }
    travelTo(modernRoute(save.current)?'roures':'garden')
  }else interactForest(place)
}

function travelTo(stage:Stage){
  if(forestOpening||mapReading?.timer!==undefined)return
  const from=groveWorld?.id??region??'forest'
  if(mode==='journal'){
    const base=mapVisitBase??save
    if(!storyStages(base.current).includes(stage))return
    if(stage===from&&!lightWorld){resume();return}
    if(mapVisitBase||!stageAvailable(stage,base.current)){
      if(stageAvailable(stage,base.current)){
        ui.travel(save.current,from,stage,()=>{
          mapVisitBase=undefined
          base.refresh()
          void switchSave(base).then(()=>{
            if(save!==base||stage===(groveWorld?.id??region??'forest')&&!lightWorld)return
            if(isGrove(stage)){void enterGrove(stage);return}
            enterRegion(stage==='forest'?null:stage,stage==='forest'?'north':'south')
          })
        })
        setMode('travel')
      }else{
        ui.travel(save.current,from,stage,()=>{
          mapVisitBase=base
          void switchSave(new Save(mapVisitProgress(stage,base.current))).then(()=>{
            if(mapVisitBase===base)ui.notify('Visita de prova. Pots tornar a la teva partida des del menú de pausa.')
          })
        })
        setMode('travel')
      }
      return
    }
  }
  const allowed=visibleStages(save.current)
  if(lightWorld&&allowed.includes(stage)){
    if(isGrove(stage)){leaveLightwood(null);travelTo(stage)}
    else leaveLightwood(stage==='forest'?null:stage)
    return
  }
  if(stage===from||!allowed.includes(stage)||!['journal','play','cross'].includes(mode)||
    !(world?.bridge.ready||previewStage&&regionalWorld))return
  journalFromMenu=false
  journalInterior=null
  world?.setVisible(true)
  const next=stage==='forest'?null:stage
  const arrival=allowed.indexOf(stage)<allowed.indexOf(from)?'north':'south'
  const arrive=()=>{
    if(isGrove(next)){void enterGrove(next);return}
    if(!next&&previewStage&&!world){save.setRegion(null);void startWorld(true);return}
    enterRegion(next,arrival)
  }
  ui.travel(save.current,from,stage,arrive)
  setMode('travel')
}

function updateCompanions(){
  const party=companionsAt(save.current)
  world?.setCompanions(party)
  regionalWorld?.setCompanions(region==='orchard'?party.filter(id=>id!=='gla'):party)
  if(groveWorld)groveWorld.setCompanions(activeGroveParty(groveWorld.id))
}

function playFilm(kind:'intro'|'ending',onClose:()=>void,autoplay=false){
  const ending=kind==='ending'
  const controls=ui.film(ending?'La caseta del llac':'Una pàgina més',
    ending?'Continua explorant':'Salta la introducció')
  setMode('film')
  world?.setVisible(false)
  const playback=new AbortController()
  let frame=0
  const close=()=>{
    if(playback.signal.aborted)return
    playback.abort()
    cancelAnimationFrame(frame)
    skipFilm=undefined
    world?.setVisible(!region&&!groveWorld)
    onClose()
  }
  skipFilm=close
  controls.skip.onclick=close
  if(kind==='intro'){
    mountTrailer(controls,save.current.muted,playback.signal,close,autoplay)
    return
  }
  controls.play.onclick=async()=>{
    controls.play.hidden=true
    audio.start()
    controls.caption.textContent='Carregant l’escena…'
    let film:Awaited<ReturnType<typeof renderEnding>>
    try{film=await renderEnding(controls.stage,playback.signal)}
    catch(error){console.warn('Cinemàtica 3D no disponible',error)}
    if(playback.signal.aborted)return
    let start=performance.now()
    let lastCue=-1
    let lastCaption=''
    const play=(now:number)=>{
      if(playback.signal.aborted)return
      const t=Math.min(endingLength,(now-start)/1000)
      try{film?.render(t)}catch(error){console.warn('Cinemàtica interrompuda',error);film=undefined}
      const cue=Math.floor(t/3.8)
      if(cue!==lastCue){lastCue=cue;audio.storyPhrase(cue)}
      const caption=endingCaption(t,lakeRoute(save.current))
      if(caption!==lastCaption){
        if(cue>0)audio.play('acorn')
        lastCaption=caption
        controls.caption.textContent=caption
      }
      if(t>=endingLength){
        controls.title.textContent='Les aventures de la Bruna'
        controls.title.classList.add('story-final-title')
        if(film){
          const finalFrame=film.render
          const observer=new ResizeObserver(()=>finalFrame(endingLength))
          observer.observe(controls.stage)
          playback.signal.addEventListener('abort',()=>observer.disconnect(),{once:true})
        }
        controls.skip.focus({preventScroll:true})
        return
      }
      controls.stage.style.opacity=String(Math.min(1,Math.abs(t-21)/.8))
      frame=requestAnimationFrame(play)
    }
    const begin=(offset=0)=>{
      controls.play.hidden=true
      start=performance.now()-offset*1000
      frame=requestAnimationFrame(play)
    }
    if(film?.explore){
      controls.caption.textContent='Toca el camí o fes servir les fletxes per acostar-te a la caseta.'
      controls.play.textContent='Veure el desenllaç'
      controls.play.hidden=false
      const stopExploring=film.explore(()=>begin(5))
      controls.play.onclick=()=>{stopExploring();begin()}
    }else begin()
  }
}


function activeGroveParty(id:GroveId){
  const party=companionsAt(save.current)
  if(save.current.story?.includes(joinedFlag[id]))return party
  return party.filter(companion=>companion!==(id==='roures'?'roc':'gla'))
}

function clearGrove(){
  groveEntry++
  groveStoryClose=undefined
  groveWorld?.dispose()
  groveWorld=undefined
}

async function enterGrove(id:GroveId){
  if(lakeRoute(save.current)||!groveProgress(save.current,id))return
  const attempt=++groveEntry,current=save
  ui.loading();setMode('loading')
  try{
    const hooks={
      objective:openGroveQuestion,
      exit:groveExit,
      frame:(moving:boolean,dt:number,near:number)=>{
        time+=dt;audio.update(time,moving)
        if(groveWorld?.id!==id||near!==0||save.current.story?.includes(meetingFlag[id])||!['cross','play'].includes(mode))return
        groveDialogue('intro')
      },
      error:()=>{
        if(!groveWorld||groveWorld.id!==id)return
        enterRegion(id==='roures'?null:'market')
        ui.notify('El navegador ha tancat l’escena 3D.')
      },
    }
    const scene=await GroveWorld.create(ui.regionHost,id,()=>groveCount(current.current,id),activeGroveParty(id),hooks)
    if(attempt!==groveEntry||save!==current){scene.dispose();return}
    regionalWorld?.dispose();regionalWorld=undefined
    groveWorld?.dispose()
    groveWorld=scene
    region=null
    save.setGrove(id)
    ui.groveScene(id);world?.setVisible(false);ui.progress(save.current)
    setMode(freeMode())
  }catch(error){
    if(attempt!==groveEntry)return
    console.warn('No s’ha pogut obrir el bosc 3D',error)
    if(!groveWorld&&!regionalWorld)enterRegion(id==='roures'?null:'market')
    else setMode(freeMode())
    ui.notify('Aquest escenari necessita WebGL 2.')
  }
}

function groveDialogue(kind:'intro'|'ending'){
  const scene=groveWorld
  if(!scene)return
  const zone=groveZones[scene.id]
  const event=kind==='intro'?meetingFlag[scene.id]:joinedFlag[scene.id]
  if(save.current.story?.includes(event))return
  scene.focus(kind)
  const close=()=>{
    if(groveStoryClose!==close||groveWorld!==scene)return
    groveStoryClose=undefined
    save.seeStory(event)
    if(kind==='ending'){
      save.seeStory(scene.id==='roures'?'roc':'reunion')
      updateCompanions()
      scene.celebrate()
    }
    scene.focus(null)
    setMode(freeMode())
    if(kind==='ending')ui.notify(scene.id==='roures'?'Has fet un nou amic! En Roc vindrà amb tu.':'Has trobat la Gla! Ara sou tres per buscar el llac.')
  }
  groveStoryClose=close
  ui.groveStory(kind==='intro'?(scene.id==='roures'?'Un amic entre els roures':'Una veu entre les branques'):
    (scene.id==='roures'?'Una pista de la Gla':'Junts una altra vegada'),kind==='intro'?zone.intro:zone.ending,close)
  setMode('story')
}

function openGroveQuestion(index:number){
  const scene=groveWorld
  if(!scene||!['cross','play'].includes(mode)||!scene.near(index)||index!==groveCount(save.current,scene.id))return
  if(!save.current.story?.includes(meetingFlag[scene.id])){groveDialogue('intro');return}
  const prize=prizeFor(save.transformation(groveZones[scene.id]).misses)
  if(scene.id==='roures'&&index===0){
    basketIndex=0;basketSubmitted=false
    placements=Array(basketRounds[0].stock).fill(-1)
    ui.baskets(0,placements,prize,false,true)
    setMode('baskets')
  }else{
    ui.groveQuestion(scene.id,index,prize,answer=>solveGrove(index,answer))
    ui.trialSkip(()=>solveGrove(index,'',true))
    setMode('chapter')
  }
  audio.start()
}

function solveGrove(index:number,answer:string,skipped=false){
  const scene=groveWorld
  if(!scene||!['baskets','chapter'].includes(mode)||groveCount(save.current,scene.id)!==index)return false
  const zone=groveZones[scene.id],quest=zone.objectives[index]
  const coins=save.finishTransformation(zone,quest.id,answer,skipped)
  if(coins===false){
    if(save.missTransformation(zone,quest.id))ui.prize(prizeFor(save.transformation(zone).misses))
    return false
  }
  ui.trialComplete(skipped)
  audio.play('correct');ui.progress(save.current,coins);scene.celebrate()
  if(mode==='baskets')ui.completeBasket(0,coinMessage(coins),true)
  const previous=mode
  window.setTimeout(()=>{
    if(groveWorld!==scene||mode!==previous)return
    setMode(freeMode())
    scene.finish(index===2&&scene.id==='branques'?()=>groveDialogue('ending'):()=>{})
  },780)
  return true
}

function groveExit(){
  const scene=groveWorld
  if(!scene||!['cross','play'].includes(mode)||!scene.near(3,2)||!groveDone(save.current,scene.id))return
  if(!save.current.story?.includes(joinedFlag[scene.id])){groveDialogue('ending');return}
  travelTo(scene.id==='roures'?'garden':'orchard')
}

let lightPreview:Save|undefined
let lightQuestion=-1
let lightEntry=0

async function enterLightwood(preview=false){
  if(lightWorld){setMode(freeMode());return}
  if(!preview&&save.current.solved!==challengeCount)return
  const token=++lightEntry,current=save
  if(preview){
    lightPreview=current
    save=new Save({...current.current,solved:challengeCount,transformations:{}})
    root.toggleAttribute('data-test-session',true)
  }
  ui.loading();setMode('loading')
  const progress=save
  try{
    const scene=await LightwoodWorld.create(ui.regionHost,()=>progress.current.transformations?.[lightwood.id]?.completed.length??0,companionsAt(progress.current),{
      challenge:openLightwoodQuestion,
      exit:()=>leaveLightwood(),
      frame:(moving,dt)=>{time+=dt;audio.update(time,moving)},
      error:()=>{leaveLightwood();ui.notify('S’ha interromput el mode 3D del Bosc de la Llum.')},
    })
    if(token!==lightEntry||save!==progress){scene.dispose();return}
    regionalWorld?.dispose();regionalWorld=undefined
    lightWorld=scene
    ui.lightwoodScene()
    world?.setVisible(false)
    ui.progress(save.current)
    setMode(freeMode())
  }catch(error){
    if(token!==lightEntry)return
    console.warn('El Bosc de la Llum necessita WebGL 2.',error)
    if(lightPreview){save=lightPreview;lightPreview=undefined}
    root.toggleAttribute('data-test-session',save.temporary)
    ui.progress(save.current)
    if(preview)showMenu('admin')
    else{ui.journal(save.current,true,region,false);setMode('journal')}
    ui.notify('Aquest navegador necessita WebGL 2 per obrir el Bosc de la Llum.')
  }
}

function clearLightwood(){
  lightEntry++
  lightWorld?.dispose()
  lightWorld=undefined
  lightQuestion=-1
}

function leaveLightwood(next?:NewChapter|null){
  const preview=Boolean(lightPreview)
  clearLightwood()
  if(lightPreview){save=lightPreview;lightPreview=undefined}
  root.toggleAttribute('data-test-session',save.temporary)
  ui.progress(save.current)
  enterRegion(next===undefined?region:next,next===null?'north':'south')
  if(preview){returnMode=freeMode();showMenu('admin')}
}

function openLightwoodQuestion(index:number){
  if(!lightWorld||!['play','cross'].includes(mode))return
  save.refresh()
  const state=save.transformation(lightwood)
  if(index!==state.completed.length||index>=lightwood.objectives.length){setMode(freeMode());return}
  lightQuestion=index
  ui.lightwoodQuestion(index,save.current.variant,prizeFor(state.misses))
  ui.trialSkip(()=>lightwoodInput('chapter-check','',true))
  audio.start()
  setMode('chapter')
}

function lightwoodInput(action:string,answer:string,skipped=false){
  const index=lightQuestion,objective=lightwood.objectives[index]
  if(!objective||!lightWorld)return
  const continueInForest=()=>{
    if(mode!=='chapter'||lightQuestion!==index||!lightWorld)return
    lightQuestion=-1
    setMode(freeMode())
    ui.notify(objective.narration??objective.title)
    if(index===2)audio.storyPhrase(2)
    else audio.play('plank')
  }
  if(action==='chapter-next'){
    if(save.transformation(lightwood).completed.length===index+1)continueInForest()
    return
  }
  if(action!=='chapter-check'||(!answer&&!skipped))return
  const reward=save.finishTransformation(lightwood,objective.id,answer,skipped)
  if(reward===false){
    if(!save.missTransformation(lightwood,objective.id)){lightQuestion=-1;setMode(freeMode());return}
    ui.prize(prizeFor(save.transformation(lightwood).misses))
    ui.lightwoodHint(objective.hint)
    return
  }
  audio.play('correct')
  ui.progress(save.current,reward)
  ui.trialComplete(skipped)
  ui.chapterContinue(reward,'Encén el fanalet')
  window.setTimeout(continueInForest,920)
}



const valleyPreviews=new WeakMap<Save,'original'|'play'|'edit'>()
const marketPreviews=new WeakMap<Save,'play'|'edit'>()
function enterRegion(next:NewChapter|null,arrival:'north'|'south'='south',illustrated=false) {
  clearGrove()
  if(next&&!visibleStages(save.current).includes(next))return
  let serpentFallback=next==='serpent'&&illustrated
  regionalWorld?.dispose()
  regionalWorld=undefined
  region=next
  millApproach=undefined
  hillRun=undefined
  marketApproach=undefined
  marketRun=undefined
  orchardApproach=undefined
  orchardRun=undefined
  ui.millSpot(null)
  atRegionalTrial=false
  save.setRegion(next)
  ui.setRegion(next)
  if(!next&&arrival==='north'&&forestGateOpen(save.current))world?.returnToGate()
  world?.setVisible(!next)
  if(next==='serpent'&&!illustrated&&new URLSearchParams(location.search).has('serpent3d')){
    try{
      const park=new SerpentWorld(ui.regionHost,arrival,()=>save.current.serpent,regionFrame,()=>{
        if(regionalWorld!==park)return
        enterRegion('serpent',arrival,true)
      })
      regionalWorld=park
    }catch{ serpentFallback=true }
  }
  const valleyPreview=next==='garden'?valleyPreviews.get(save):undefined
  const marketPreview=next==='market'?marketPreviews.get(save):undefined
  if(next==='workshop'){
    const current=save
    const progress=new MillHillProgress({state:adventureMill(current.current.mill,current.current.workshop),save:state=>current.setMill(state)})
    hillRun={progress,scenery:new MillHillScenery(progress)}
  }
  if(next==='market'){
    const current=save
    marketRun={scenery:new MarketScenery(()=>adventureMarket(current.current.marketMission,current.current.market),readScene25D('market'))}
  }
  if(next==='orchard'){
    const current=save
    orchardRun={scenery:new OrchardScenery(()=>adventureOrchard(current.current.orchardMission,current.current.orchard,current.current.baskets))}
  }
  const hill=hillRun?.scenery
  const hillState=hillRun?.progress.state
  if(next&&!regionalWorld)regionalWorld=new RegionWorld(ui.regionHost,next,arrival,()=>save.current[next],regionFrame,()=>{
    if(next==='garden'&&save.current.garden<chapterSize.garden&&!save.current.story?.includes('roc'))return 'roc'
  },{valleyPilot:valleyPreview==='original'?undefined:valleyPreview,
    hill,hillResume:hill&&hillState&&arrival==='south'&&hillState.solved>0&&(!hillState.running||!hillState.bookUnlocked)
      ?hill.stop[Math.min(2,Math.floor(hillState.solved/3))]:undefined,
    market:marketRun?.scenery,
    marketPilot:marketPreview==='edit'?'edit':undefined,
    orchard:orchardRun?.scenery,
    onEditorSwitch:(id)=>{
      mapVisitBase=undefined
      const pilot=new Save(adventurePreview(id==='market'?'market':'garden',false,save.current))
      if(id==='market')marketPreviews.set(pilot,'edit')
      else{pilot.current.story?.push('vall-alba');valleyPreviews.set(pilot,'edit')}
      void switchSave(pilot)
    },
    valleyMission:next==='garden'&&valleyPreview!=='original'&&valleyPreview!=='edit'?()=>valleyCount(save.current.garden,save.current.story):undefined,
    dawn:next==='garden'&&save.current.garden===0&&!save.current.story?.includes('vall-alba')?()=>save.seeStory('vall-alba'):undefined})
  updateCompanions()
  setMode(freeMode())
  footballApproach=undefined
  if(next==='football'&&regionalWorld instanceof RegionWorld&&!save.current.football&&!save.current.story?.includes('marc-arriba')){
    const scene=regionalWorld
    setMode('marc-intro')
    ui.comicTalk('La pilota d’en Marc',[
      ['Marc','Bruna! Em dones un cop de mà?'],
      ['Bruna','Què ha passat?'],
      ['Marc','He xutat tan fort que la pilota ha quedat dalt del roure!'],
      ['Bruna','I si fem una escala perquè la Gla hi arribi?'],
      ['Marc','Hi ha tres trams pel camí. M’ajudes a ajuntar-los?'],
    ],()=>{save.seeStory('marc-arriba');setMode(freeMode())},index=>{
      if(index===2)scene.focusFootball()
      if(index===4)scene.clearFootballScene()
    })
  }
  if(hillRun&&regionalWorld instanceof RegionWorld){
    const scene=regionalWorld, run=hillRun
    if(!run.progress.state.welcomed){
      ui.comicTalk('El turó dels molins',millArrival,()=>{run.progress.welcome();setMode(freeMode())})
      setMode('story')
    }else if(!run.progress.state.running&&run.progress.state.solved===hillRounds.length)startHill(scene,run)
    else if(run.progress.state.running&&!run.progress.state.bookUnlocked)hillFinale(scene,run)
  }
  if(marketRun&&regionalWorld instanceof RegionWorld&&marketPreview!=='edit'){
    const scene=regionalWorld, run=marketRun
    const state=adventureMarket(save.current.marketMission,save.current.market)
    if(!state.welcomed){
      ui.comicTalk(marketMissionTitle,marketArrival,()=>{
        if(regionalWorld!==scene||marketRun!==run)return
        save.setMarketMission({...adventureMarket(save.current.marketMission,save.current.market),welcomed:true})
        setMode(freeMode())
      })
      setMode('story')
    }else if(state.solved===marketSteps&&!state.bookUnlocked)marketFinale(scene,run)
  }
  if(orchardRun&&regionalWorld instanceof RegionWorld){
    const scene=regionalWorld, run=orchardRun
    const state=adventureOrchard(save.current.orchardMission,save.current.orchard,save.current.baskets)
    if(!state.welcomed){
      ui.comicTalk(orchardMissionTitle,orchardArrival,()=>{
        if(regionalWorld!==scene||orchardRun!==run)return
        save.setOrchardMission({...adventureOrchard(save.current.orchardMission,save.current.orchard,save.current.baskets),welcomed:true})
        setMode(freeMode())
      })
      setMode('story')
    }else if(state.solved===orchardSteps&&!state.bookUnlocked)orchardFinale(scene,run)
  }
  if(regionalWorld instanceof RegionWorld&&regionalWorld.valleyMission&&valleyArrivalPending())openValleyArrival()
  if(serpentFallback)ui.notify('No s’ha pogut obrir el parc en 3D. Es mostra el parc il·lustrat.')
  else if((next==='mountain'||next==='serpent')&&companionsAt(save.current).includes('gla')){
    const clue=roadsideClues[next]
    if(!save.current.story?.includes(clue.event)){
      save.seeStory(clue.event)
      ui.notify(clue.line)
    }
  }
}

function nearMarketStage(scene:RegionWorld,stage:0|1|2){
  const pt=marketStages[stage].point
  const wait=bernatStop(stage).wait
  return scene.near(pt[0],pt[1],.95)||scene.near(wait.x,wait.y,1.28)
}

let footballApproach:RegionWorld|undefined
function regionFrame(moving:boolean,dt:number) {
  if(!region||!regionalWorld)return
  time+=dt
  audio.update(time,moving)
  const stop=regionalTrialPoint(region)
  const show=mode==='cross'||mode==='play'
  if(show&&footballApproach===regionalWorld&&stop&&regionalWorld.near(...stop,.86)){
    footballApproach=undefined
    openRegionalTrial('football')
    return
  }
  if(show&&millApproach!==undefined&&hillRun&&regionalWorld instanceof RegionWorld){
    const target=millApproach==='exit'?hillRun.scenery.exit:hillRun.scenery.stop[millApproach]
    if(regionalWorld.near(target.x,target.y,.90)){
      const exit=millApproach==='exit'
      millApproach=undefined
      if(exit)regionAction('north')
      else openHillRound(regionalWorld,hillRun)
      return
    }
  }
  if(show&&marketApproach!==undefined&&marketRun&&regionalWorld instanceof RegionWorld){
    const near=marketApproach==='exit'
      ?regionalWorld.near(...regionalExit('market'),.92)
      :nearMarketStage(regionalWorld,marketApproach as 0|1|2)
    if(near){
      const exit=marketApproach==='exit'
      marketApproach=undefined
      if(exit)regionAction('north')
      else openMarketRound(regionalWorld,marketRun)
      return
    }
  }
  if(show&&orchardApproach!==undefined&&orchardRun&&regionalWorld instanceof RegionWorld){
    const target=orchardApproach==='exit'?regionalExit('orchard'):orchardStages[orchardApproach as 0|1|2].point
    if(regionalWorld.near(target[0],target[1],1.15)){
      const exit=orchardApproach==='exit'
      orchardApproach=undefined
      if(exit)regionAction('north')
      else openRegionalTrial('orchard')
      return
    }
  }
  for(const [action,point] of [['south',regionalEntrance(region)],['stop',stop],['north',regionalExit(region)],['house',regionalShopDoor(region)]] as const){
    if(hillRun&&regionalWorld instanceof RegionWorld){
      if(action==='south'){ui.regionPosition(action,null);continue}
      if(action==='stop'||action==='north'){
        const index=action==='north'?3:activeHillStop()
        const available=index!==undefined&&(action!=='north'||hillRun.progress.state.running)
        const bounds=available?regionalWorld.hillBounds(index):undefined
        if(action==='stop')ui.millSpot(index===undefined?null:`Obre la parada ${index+1}`)
        ui.regionPosition(action,show?bounds??null:null,!!point&&regionalWorld.near(point[0],point[1],.90),true)
        continue
      }
    }
    if(marketRun&&regionalWorld instanceof RegionWorld){
      if(action==='south'){ui.regionPosition(action,null);continue}
      if(action==='stop'||action==='north'){
        const stage=marketRun.scenery.activeStage()
        const index=action==='north'?3:stage<3?stage:undefined
        const available=index!==undefined&&!regionalWorld.marketBusy&&(action!=='north'||stage===3)
        const bounds=available?regionalWorld.marketBounds(index):undefined
        const near=available&&(action==='north'
          ?!!point&&regionalWorld.near(point[0],point[1],.92)
          :stage<3&&nearMarketStage(regionalWorld,stage as 0|1|2))
        ui.regionPosition(action,show?bounds??null:null,near,true)
        continue
      }
    }
    if(orchardRun&&regionalWorld instanceof RegionWorld){
      if(action==='south'){ui.regionPosition(action,null);continue}
      if(action==='stop'||action==='north'){
        const stage=orchardRun.scenery.activeStage()
        const index=action==='north'?3:stage<3?stage:undefined
        const available=index!==undefined&&!regionalWorld.orchardBusy&&(action!=='north'||stage===3)
        const bounds=available?regionalWorld.orchardBounds(index):undefined
        const near=available&&(action==='north'
          ?!!point&&regionalWorld.near(point[0],point[1],.92)
          :!!point&&regionalWorld.near(point[0],point[1],1.15))
        ui.regionPosition(action,show?bounds??null:null,near,true)
        continue
      }
    }
    const kind=action==='south'?'entrance':action==='north'?'exit':action==='stop'?'stone':'flag'
    if(!point||!show||(regionalWorld instanceof RegionWorld&&regionalWorld.valleyBusy)){ui.regionPosition(action,null);continue}
    const [x,y]=point
    const bounds=regionalWorld.signBounds(kind,x,y)
    if(action==='house'){
      const house=regionalWorld.point(...(regionalWorld instanceof SerpentWorld?serpentShopDoor:regionalWorld.shopVisual()))
      bounds.x=house.x-bounds.width*.5
      bounds.y=house.y-bounds.height*.72
    }
    const near=action==='stop'&&save.current[region]<chapterSize[region]&&regionalWorld instanceof RegionWorld
      ?regionalWorld.nearTrial(x,y,.90):regionalWorld.near(x,y,.90)
    ui.regionPosition(action,bounds,near,region==='football'&&action==='stop')
  }

}

function regionalShopDoor(zone:NewChapter){return regionalWorld instanceof SerpentWorld?serpentShopDoor:regionalWorld instanceof RegionWorld?regionalWorld.shopDoor():levelHouse(zone)}
function regionalExit(zone:NewChapter){return regionalWorld instanceof RegionWorld?regionalWorld.exit():levelExit(zone)}
function regionalEntrance(zone:NewChapter){return regionalWorld instanceof RegionWorld?regionalWorld.entrance():levelEntrance(zone)}

function regionAction(action:'stop'|'north'|'south'|'house') {
  if(regionalWorld instanceof RegionWorld&&(regionalWorld.valleyBusy||regionalWorld.marketBusy||regionalWorld.orchardBusy))return
  if(!region||!regionalWorld|| !['play','cross'].includes(mode))return
  if(action==='stop'&&hillRun&&regionalWorld instanceof RegionWorld){
    const station=activeHillStop()
    if(station===undefined)return
    const point=hillRun.scenery.stop[station]
    if(regionalWorld.near(point.x,point.y,.90))openHillRound(regionalWorld,hillRun)
    else {millApproach=station;regionalWorld.walkTo(point.x,point.y)}
    return
  }
  if(action==='stop'&&marketRun&&regionalWorld instanceof RegionWorld){
    const stage=marketRun.scenery.activeStage()
    if(stage>=3)return
    const point=marketStages[stage].point
    if(nearMarketStage(regionalWorld,stage as 0|1|2))openMarketRound(regionalWorld,marketRun)
    else {marketApproach=stage;regionalWorld.walkTo(point[0],point[1])}
    return
  }
  if(action==='stop'&&orchardRun&&regionalWorld instanceof RegionWorld){
    const stage=orchardRun.scenery.activeStage()
    if(stage>=3)return
    const point=orchardStages[stage].point
    if(regionalWorld.near(point[0],point[1],1.15))openRegionalTrial('orchard')
    else {orchardApproach=stage;regionalWorld.walkTo(point[0],point[1])}
    return
  }
  const i=save.current[region]
  const point=action==='house'?regionalShopDoor(region):action==='north'?regionalExit(region):action==='south'?regionalEntrance(region):
    regionalTrialPoint(region)
  if(!point)return
  const near=action==='stop'&&i<chapterSize[region]&&regionalWorld instanceof RegionWorld
    ?regionalWorld.nearTrial(...point,.94):regionalWorld.near(...point)
  if(!near){
    if(action==='stop'&&region==='football'&&regionalWorld instanceof RegionWorld)footballApproach=regionalWorld
    if(action==='north'&&hillRun&&hillRun.progress.state.running)millApproach='exit'
    if(action==='north'&&marketRun&&marketRun.scenery.activeStage()===3)marketApproach='exit'
    if(action==='north'&&orchardRun&&orchardRun.scenery.activeStage()===3)orchardApproach='exit'
    regionalWorld.walkTo(...point)
    return
  }
  if(action==='stop'){atRegionalTrial=true;openRegionalTrial(region);return}
  if(action==='house'){openCottage(true);return}
  if(action==='south'){travelTo(adjacentStage(save.current,region,-1)??'forest');return}
  if(i<chapterSize[region]){ui.notify('Acaba tots els reptes per obrir aquest camí.');return}
  const next=adjacentStage(save.current,region,1)
  if(!next&&mainStoryComplete(save.current)&&!save.current.story?.includes('ending')){
    playFilm('ending',()=>{save.seeStory('ending');setMode(freeMode());travelTo('forest')})
    return
  }
  if(next&&!visibleStages(save.current).includes(next)){ui.notify('Prepara els cistells de la Gla per obrir aquest camí.');return}
  travelTo(next??'forest')
}

type MarketRun=NonNullable<typeof marketRun>
function openMarketRound(scene:RegionWorld,run:MarketRun,continuing=false){
  const currentSave=save
  const state=adventureMarket(currentSave.current.marketMission,currentSave.current.market)
  const step=state.solved
  if(step>=marketSteps||scene.marketBusy)return
  chapter='market';chapterIndex=currentSave.current.market
  const order=marketScaleOrder(step,currentSave.current.variant)
  let committed=false
  ui.marketScale(step,currentSave.current.variant,(picks,skipped=false)=>{
    if(committed||mode!=='chapter'||save!==currentSave||regionalWorld!==scene||marketRun!==run)return false
    if(!skipped&&!marketScaleMatches(order,picks)){
      currentSave.miss('market',chapterIndex)
      ui.progress(currentSave.current)
      return false
    }
    const awarded=currentSave.finishMarketStep(step,picks,skipped)
    if(awarded===false)return false
    committed=true
    audio.play('correct')
    ui.progress(currentSave.current,awarded)
    window.setTimeout(()=>{
      if(save!==currentSave||regionalWorld!==scene||marketRun!==run||mode!=='chapter')return
      if(step%3!==2){
        openMarketRound(scene,run,true)
        return
      }
      const completedStage=Math.floor(step/3) as 0|1|2
      setMode('valley-book-prelude')
      run.scenery.revealLoad(completedStage,()=>{
        if(save!==currentSave||regionalWorld!==scene||marketRun!==run)return
        if(completedStage===0){
          ui.comicTalk(marketMissionTitle,marketAfterFruits,()=>setMode(freeMode()))
          setMode('story')
        }else if(completedStage===1){
          ui.comicTalk(marketMissionTitle,marketAfterVeggies,()=>setMode(freeMode()))
          setMode('story')
        }else{
          scene.celebrate()
          audio.play('correct')
          marketFinale(scene,run)
        }
      })
    },skipped?320:880)
    return true
  },()=>setMode(freeMode()),continuing)
  if(!continuing)setMode('chapter')
}
function marketFinale(scene:RegionWorld,run:MarketRun){
  const current=()=>regionalWorld===scene&&marketRun===run
  const finish=()=>{
    const state=adventureMarket(save.current.marketMission,save.current.market)
    save.setMarketMission({...state,welcomed:true,clueSeen:true,bookUnlocked:true})
    ui.progress(save.current)
    revealAdventureBook(scene,'market',current,()=>setMode(freeMode()))
  }
  const state=adventureMarket(save.current.marketMission,save.current.market)
  if(state.clueSeen){finish();return}
  ui.comicTalk(marketMissionTitle,marketEnding,finish)
  setMode('story')
}

type OrchardRun=NonNullable<typeof orchardRun>
function orchardFinale(scene:RegionWorld,run:OrchardRun){
  const current=()=>regionalWorld===scene&&orchardRun===run
  const finish=()=>{
    const state=adventureOrchard(save.current.orchardMission,save.current.orchard,save.current.baskets)
    save.setOrchardMission({...state,welcomed:true,clueSeen:true,bookUnlocked:true})
    updateCompanions()
    ui.progress(save.current)
    revealAdventureBook(scene,'orchard',current,()=>setMode(freeMode()))
  }
  const state=adventureOrchard(save.current.orchardMission,save.current.orchard,save.current.baskets)
  if(state.clueSeen){finish();return}
  ui.comicTalk(orchardMissionTitle,orchardEnding,finish)
  setMode('story')
}

type HillRun=NonNullable<typeof hillRun>
function activeHillStop(){
  return !hillRun||hillRun.progress.state.solved===hillRounds.length?undefined:Math.floor(hillRun.progress.state.solved/3)
}
function openHillRound(scene:RegionWorld,run:HillRun){
  if(run.progress.state.running||run.progress.state.solved>=hillRounds.length)return
  const current=()=>regionalWorld===scene&&hillRun===run
  ui.millHillPuzzle(run.progress,()=>setMode(freeMode()),()=>{
    if(!current()||mode!=='chapter')return
    ui.progress(save.current)
    if(run.progress.state.solved%3!==0){openHillRound(scene,run);return}
    setMode('valley-book-prelude')
    run.scenery.reveal(()=>{
      if(!current())return
      if(run.progress.state.solved===hillRounds.length)startHill(scene,run)
      else setMode(freeMode())
    })
  },save.current.muted)
  setMode('chapter')
}
function startHill(scene:RegionWorld,run:HillRun){
  if(!run.progress.start())return
  ui.progress(save.current)
  setMode('valley-book-prelude')
  window.setTimeout(()=>{
    if(regionalWorld===scene&&hillRun===run)hillFinale(scene,run)
  },matchMedia('(prefers-reduced-motion: reduce)').matches?320:1350)
}
function hillFinale(scene:RegionWorld,run:HillRun){
  const current=()=>regionalWorld===scene&&hillRun===run
  const book=()=>{
    run.progress.readClue()
    run.progress.unlockBook()
    revealAdventureBook(scene,'mill',current,()=>setMode(freeMode()))
  }
  if(run.progress.state.clueSeen){book();return}
  ui.comicTalk('El turó dels molins',[['Bruna','Ja està arreglat! Mira com gira!'],...millChapterEnding.slice(1)],book)
  setMode('story')
}

function openSudoku() {
  orchardSudokuIndex=null
  leaveArcade()
  save.refresh()
  if(save.current.sudoku>=sudokuCount){
    ui.sudokuReward(sudokuCount-1,save.current.variant,true)
    setMode('sudoku-reward')
    return
  }
  if(sudokuLevel!==save.current.sudoku||sudokuVariant!==save.current.variant){
    sudokuLevel=save.current.sudoku
    sudokuVariant=save.current.variant
    sudokuDraft=sudokuPuzzle(sudokuLevel,sudokuVariant).givens
    sudokuSeed=0
  }
  ui.sudoku(sudokuPuzzle(sudokuLevel,sudokuVariant),sudokuDraft,sudokuSeed)
  setMode('sudoku')
}

function openSudokuPreview(level:number){
  leaveArcade()
  orchardSudokuIndex=null
  sudokuLevel=level
  sudokuSeed=0
  const puzzle=arcadePuzzle(level,labSudokuRound)
  sudokuDraft=[...puzzle.givens]
  ui.sudoku(puzzle,sudokuDraft,sudokuSeed,false,undefined,true,labSudokuRound)
  setMode('sudoku')
}

function sudokuInput(action:string,index:number,skipped=false) {
  if(action==='sudoku-next'&&mode==='sudoku-reward'){if(labPreviousSave)returnToGameLab();else openSudoku();return}
  if(mode!=='sudoku')return
  const round=arcadeRound
  const mission=orchardSudokuIndex
  const practice=Boolean(labPreviousSave&&round===null&&mission===null)
  if(practice&&action==='sudoku-mode'&&(index===0||index===1)){openSudokuPreview(index);return}
  if(practice&&action==='sudoku-repeat'){labSudokuRound++;openSudokuPreview(sudokuLevel);return}
  const puzzle=practice?arcadePuzzle(sudokuLevel,labSudokuRound):mission!==null?arcadePuzzle(sudokuLevel,mission+save.current.variant*6):round===null?sudokuPuzzle(sudokuLevel,sudokuVariant):arcadePuzzle(sudokuLevel,round)
  const {size,givens,solution}=puzzle
  if(action==='sudoku-seed'){
    sudokuSeed=index
    ui.selectSudokuSeed(index)
    return
  }
  if(action==='sudoku-cell'){
    if(givens[index]!==-1)return
    if(round===null)sudokuDraft[index]=sudokuSeed
    else {
      const updated=save.plantArcade(sudokuLevel,round,index,sudokuSeed)
      if(!updated){openCottage();return}
      sudokuDraft=updated
    }
  }
  if(action==='sudoku-reset'){
    const draft=round===null?[...givens]:save.resetArcadeDraft(sudokuLevel,round)
    if(draft)sudokuDraft=draft
  }
  let feedback='', hint=-1
  if(action==='sudoku-hint'){
    hint=sudokuDraft.findIndex((n,i)=>n!==solution[i])
    if(hint>=0)feedback=`A la casella marcada hi va: ${vegetables[solution[hint]].name.toLowerCase()}.`
    else feedback='Tot és al seu lloc!'
  }
  if(action==='sudoku-check'){
    if(!skipped&&!sudokuReady(sudokuDraft))return
    if(practice&&(skipped||solution.every((value,i)=>sudokuDraft[i]===value))){
      ui.trialComplete(skipped);audio.play('correct');ui.completeSudoku(puzzle,sudokuDraft,sudokuSeed,false,undefined,true,skipped);ui.focusSudokuResult();return
    }
    if(!practice&&mission===null&&round===null&&(save.current.sudoku!==sudokuLevel||save.current.variant!==sudokuVariant)){openSudoku();return}
    const finished=practice?false:mission!==null?save.finishOrchardSudoku(mission,sudokuDraft,skipped):round===null?save.finishSudoku(sudokuLevel,sudokuDraft,skipped):save.finishArcade(sudokuLevel,round,sudokuDraft,skipped)
    if(finished!==false){
      ui.trialComplete(skipped)
      audio.play('correct')
      regionalWorld?.celebrate()
      ui.progress(save.current,round!==null?0:mission!==null?Number(finished):skipped?0:3)
      ui.completeSudoku(puzzle,sudokuDraft,sudokuSeed,round!==null,mission!==null?Number(finished):undefined,false,skipped)
      setMode('sudoku-reward')
      ui.focusSudokuResult()
      if(round!==null&&typeof finished==='object'){
        const level=sudokuLevel
        continueArcade('orchard',level,round,finished.coins,()=>mode==='sudoku-reward'&&arcadeRound===round&&sudokuLevel===level)
        return
      }
      window.setTimeout(()=>{
        if(mode!=='sudoku-reward'||orchardSudokuIndex!==mission||arcadeRound!==round)return
        if(labPreviousSave){returnToGameLab();return}
        if(mission!==null){
          orchardSudokuIndex=null
          if(orchardRun&&regionalWorld instanceof RegionWorld){
            const scene=regionalWorld, run=orchardRun
            if(mission%2===0){
              openChapter('orchard')
              return
            }
            const completedStage=Math.floor(mission/2) as 0|1|2
            const [px,py]=orchardStages[completedStage].point
            setMode('valley-book-prelude')
            run.scenery.revealStage(completedStage,{x:px,y:py},()=>{
              if(regionalWorld!==scene||orchardRun!==run)return
              if(completedStage===0){
                ui.comicTalk(orchardMissionTitle,orchardAfterBed1,()=>setMode(freeMode()))
                setMode('story')
              }else if(completedStage===1){
                ui.comicTalk(orchardMissionTitle,orchardAfterBed2,()=>setMode(freeMode()))
                setMode('story')
              }else{
                scene.celebrate()
                audio.play('correct')
                orchardFinale(scene,run)
              }
            })
            return
          }
          chapter='orchard';chapterIndex=mission;setMode('chapter');chapterInput('chapter-next','')
        }
        else if(save.current.sudoku<sudokuCount)openSudoku()
        else setMode(freeMode())
      },skipped?450:1800)
      return
    }
    if(!practice&&mission===null&&round===null&&(save.current.sudoku!==sudokuLevel||save.current.variant!==sudokuVariant)){openSudoku();return}
    if(round!==null&&round!==(save.current.arcadeRounds?.[sudokuLevel]??0)){openCottage();return}
    if(round!==null&&solution.every((value,i)=>sudokuDraft[i]===value)){
      ui.updateSudoku(puzzle,sudokuDraft,sudokuSeed,'No s’ha pogut desar el premi. Torna-ho a provar.',-1,action,index,true)
      return
    }
    if(round!==null)recordArcadeMistake('orchard',sudokuLevel,round)
    if(mission!==null&&save.miss('orchard',mission))ui.prize(prizeFor(save.current.misses.orchard??0))
    const clash=sudokuDraft.findIndex((n,i)=>givens[i]<0&&n>=0&&sudokuConflict(size,sudokuDraft,i))
    hint=clash
    feedback=clash>=0?'Quasi! Revisa la verdura repetida a la casella marcada.':'Quasi! Mira si hi ha una verdura de cada tipus.'
  }
  ui.updateSudoku(puzzle,sudokuDraft,sudokuSeed,feedback,hint,action,index,round!==null,practice)
}

function regionalTrialPoint(place:NewChapter){
  if(place==='workshop'&&hillRun){
    const index=activeHillStop()
    if(index===undefined)return null
    const point=hillRun.scenery.stop[index]
    return [point.x,point.y] as const
  }
  if(place==='market'&&marketRun){
    const stage=marketRun.scenery.activeStage()
    if(stage>=3)return null
    return marketStages[stage].point
  }
  if(place==='orchard'&&orchardRun){
    const stage=orchardRun.scenery.activeStage()
    if(stage>=3)return null
    return orchardStages[stage].point
  }
  const step=save.current[place]
  if(step<chapterSize[place])return regionalWorld instanceof RegionWorld?regionalWorld.station(chapterStation(step)):levelStop(place,step)
  if(place==='orchard'&&save.current.baskets<basketRounds.length)return regionalWorld instanceof RegionWorld?regionalWorld.station(2):levelStation(place,2)
  return null
}

function valleyArrivalPending(){return save.current.garden===0&&!save.current.story?.includes('vall-llum')}
function openValleyTalk(lines:readonly ValleyLine[],finish:()=>void){
  ui.comicTalk('La Vall dels Fanalets',lines,finish)
  setMode('story')
}
function openValleyArrival(){
  openValleyTalk(valleyArrival,()=>{
    save.seeStory('vall-llum')
    save.seeStory('roc')
    updateCompanions()
    setMode(freeMode())
  })
}
function revealAdventureBook(scene:GameWorld|RegionWorld,chapter:BookChapter,current:()=>boolean,leave:()=>void){
  const run=save
  const open=()=>{
    if(!current()||save!==run)return
    ui.adventureBook(chapter,()=>{
      scene.endMapReading()
      leave()
    })
    setMode('story')
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){open();return}
  setMode('valley-book-prelude')
  scene.readAdventureBook()
  window.setTimeout(open,mapGestureSeconds*1000)
}
function openRegionalTrial(place:NewChapter){
  if(place==='garden'&&regionalWorld instanceof RegionWorld&&regionalWorld.valleyMission){
    if(valleyArrivalPending())openValleyArrival()
    else openValleySpark(regionalWorld)
    return
  }
  if(place==='market'&&marketRun&&regionalWorld instanceof RegionWorld){
    openMarketRound(regionalWorld,marketRun)
    return
  }
  if((place==='workshop'||place==='market')&&save.current[place]===0&&!save.current.story?.includes(place)){
    const clue=storyClues[place]
    ui.storyClue(clue.title,clue.speaker,clue.lines,()=>{save.seeStory(place);openChapter(place)})
    setMode('story')
    return
  }
  if(place==='orchard'&&save.current.orchard===chapterSize.orchard){
    if(orchardRun&&regionalWorld instanceof RegionWorld){
      orchardFinale(regionalWorld,orchardRun)
      return
    }
    ui.squirrel(save.current.baskets)
    setMode('squirrel')
  }else if(place==='garden'&&save.current.garden===0&&!save.current.story?.includes('roc')){
    ui.rocIntro()
    setMode('roc-intro')
  }else if(place==='football'&&save.current.football%2===0){
    footballApproach=undefined
    const stage=save.current.football/2
    const clues=[
      'Fem els primers graons. Cada parella ha de sumar deu!',
      'Ai, he barrejat dues fustes! M’ajudes a posar-les bé?',
      'Ens falta la part de dalt. Mira el número de cada graó!',
    ]
    ui.comicTalk('La pilota d’en Marc',[['Marc',clues[stage]]],()=>openChapter(place))
    setMode('story')
  }else if(place==='tower'&&save.current.tower===0){
    ui.abrilIntro()
    setMode('abril-intro')
  }else if(place==='mountain'&&save.current.mountain===0){
    ui.clearNotice()
    ui.mountainIntro()
    setMode('mountain-intro')
  }else if(place==='serpent'&&save.current.serpent===0){
    ui.serpentIntro()
    setMode('serpent-intro')
  }else if(place==='trial'&&save.current.trial===0){
    ui.trialIntro()
    setMode('trial-intro')
  }else if(place==='skating'&&save.current.skating===0){
    ui.skatingIntro()
    setMode('skating-intro')
  }else if(place==='space'&&save.current.space===0){
    ui.spaceIntro()
    setMode('space-intro')
  }else if(place==='hockey'&&save.current.hockey===0){
    ui.hockeyIntro()
    setMode('hockey-intro')
  }else if(place==='festival'&&save.current.festival===0){
    ui.festivalIntro()
    setMode('festival-intro')
  }else openChapter(place)
}
function openValleySpark(scene:RegionWorld,continuing=false){
  const run=save
  const step=valleyCount(run.current.garden,run.current.story)
  if(step>=valleySteps||scene.valleyBusy)return
  chapter='garden';chapterIndex=run.current.garden
  const task=valleyExercise(step,run.current.variant)
  let committed=false
  ui.valleySparks(step,run.current.variant,(value,skipped=false)=>{
    if(committed||mode!=='chapter'||save!==run||regionalWorld!==scene)return false
    if(!skipped&&!sparkMatches(task,value)){
      if(step%3!==1)run.miss('garden',chapterIndex)
      ui.progress(run.current)
      return false
    }
    const awarded=run.finishValleySpark(step,value,skipped)
    if(awarded===false)return false
    committed=true
    audio.play('correct');ui.progress(run.current,awarded)
    window.setTimeout(()=>{
      if(save!==run||regionalWorld!==scene||mode!=='chapter')return
      if(step%3!==2){
        openValleySpark(scene,true)
        return
      }
      scene.lightValleyLantern(step,()=>{
        if(save!==run||regionalWorld!==scene)return
        if(step===valleySteps-1){
          scene.celebrate();audio.play('correct')
          openValleyTalk(valleyEnding,()=>revealAdventureBook(scene,'valley',()=>regionalWorld===scene,()=>setMode(freeMode())))
        }else if(step===2){
          openValleyTalk(valleyFirstLight,()=>setMode(freeMode()))
        }else{
          ui.notify(valleyStages[valleyStage(step)].line)
        }
      })
      setMode(freeMode())
    },skipped?380:1060)
    return true
  },()=>setMode(freeMode()),continuing)
  if(!continuing)setMode('chapter')
}

function coinMessage(coins:number){
  return coins?` +${coins} ${coins===1?'moneda':'monedes'}`:''
}

let basketReunionPending=false
function basketStart() {
  if(mode!=='squirrel'&&mode!=='baskets'&&mode!=='basket-reward')return
  if(mode==='basket-reward'&&basketIndex+1===basketRounds.length){
    if(basketReunionPending){basketReunionPending=false;ui.basketReward(save.current)}
    else setMode(freeMode())
    return
  }
  save.refresh()
  basketIndex=save.current.baskets
  if(basketIndex===basketRounds.length){setMode(freeMode());return}
  basketSubmitted=false
  placements=Array(basketRounds[basketIndex].stock).fill(-1)
  ui.baskets(basketIndex,placements,prizeFor(save.current.misses.baskets??0),Boolean(labPreviousSave))
  setMode('baskets')
}
function basketMove(id:number,to:number) {
  if(mode!=='baskets' || !Number.isInteger(id) || id<0 || id>=placements.length ||
    !Number.isInteger(to) || to< -1 || to>=basketRounds[basketIndex].targets.length ||
    placements[id]===to)return
  placements[id]=to
  basketSubmitted=false
  audio.play(to<0?'step':'acorn')
  ui.updateBaskets(basketIndex,placements,id)
}
function basketCheck(skipped=false) {
  if(mode!=='baskets'||(!skipped&&(basketSubmitted||!basketsReady(basketIndex,placements))))return
  basketSubmitted=true
  if(groveWorld?.id==='roures'){
    if(!solveGrove(0,placements.join(','),skipped))ui.basketHint(0)
    return
  }
  if(!skipped&&!basketsMatch(basketIndex,placements)){
    if(save.miss('baskets',basketIndex)){
      ui.prize(prizeFor(save.current.misses.baskets??0))
      ui.basketHint(basketIndex)
    }else basketStart()
    return
  }
  const awarded=save.finishBasket(basketIndex,placements,skipped)
  ui.progress(save.current,awarded===false?0:awarded)
  if(awarded===false){basketStart();return}
  ui.trialComplete(skipped)
  audio.play('correct')
  regionalWorld?.celebrate()
  if(!labPreviousSave&&save.current.baskets===basketRounds.length){
    basketReunionPending=!save.current.story?.includes('reunion')&&!save.current.story?.includes(joinedFlag.branques)
    save.seeStory('reunion')
    save.seeStory(joinedFlag.branques)
    updateCompanions()
  }
  ui.completeBasket(basketIndex,coinMessage(awarded))
  setMode('basket-reward')
  ui.focusBasketResult()
  const completed=basketIndex
  window.setTimeout(()=>{if(mode==='basket-reward'&&basketIndex===completed){if(labPreviousSave)returnToGameLab();else basketStart()}},1800)
}
function openChapter(place:NewChapter) {
  if(!unlocked(place,save.current)||save.current[place]>=chapterSize[place])return
  if(place==='orchard'){
    leaveArcade()
    orchardSudokuIndex=save.current.orchard
    sudokuLevel=orchardSudokuIndex<3?0:1
    sudokuVariant=save.current.variant
    sudokuSeed=0
    const puzzle=arcadePuzzle(sudokuLevel,orchardSudokuIndex+sudokuVariant*6)
    sudokuDraft=[...puzzle.givens]
    ui.sudoku(puzzle,sudokuDraft,sudokuSeed,false,prizeFor(save.current.misses.orchard??0))
    setMode('sudoku')
    return
  }
  orchardSudokuIndex=null
  chapter=place
  marketSelection.clear()
  shape=''
  angle=0
  chapterIndex=save.current[chapter]
  const portable=labPreviousSave?undefined:portableGame(chapter)
  if(portable){
    const stage=chapter, current=chapterIndex
    ui.specialChapter(stage,portable,prizeFor(save.current.misses[stage]??0),{
      round:current,
      onCorrect:(answer,skipped)=>{
        if(mode!=='chapter'||chapter!==stage||chapterIndex!==current)return false
        const awarded=save.finishSpecialChapter(stage,current,answer,skipped)
        if(awarded===false)return false
        audio.play('correct');regionalWorld?.celebrate();ui.progress(save.current,awarded)
        if(save.current[stage]===chapterSize[stage])updateCompanions()
        window.setTimeout(()=>{if(mode==='chapter'&&chapter===stage&&chapterIndex===current)chapterInput('chapter-next','')},1800)
        return true
      },
      onWrong:()=>{if(mode==='chapter'&&save.miss(stage,current))ui.prize(prizeFor(save.current.misses[stage]??0))},
    },()=>setMode(freeMode()))
    setMode('chapter')
    return
  }
  const exercise=labPreviousSave?null:nativeExercise(assignedGame(chapter),chapterIndex)
  exerciseChapter=exercise?.chapter??chapter
  exerciseIndex=(labPreviousSave&&chapter==='words')?nextPracticeWord():exercise?.index??chapterIndex
  if(chapter==='football'&&exerciseChapter==='football'&&!labPreviousSave)ui.ladder(exerciseIndex,prizeFor(save.current.misses.football??0),()=>audio.play('plank'))
  else ui.chapter(exerciseChapter,exerciseIndex,prizeFor(save.current.misses[chapter]??0),save.current.variant,undefined,undefined,4,Boolean(labPreviousSave))
  if(labPreviousSave&&chapter==='workshop'){
    shape=workshop[chapterIndex].shape
    angle=workshop[chapterIndex].angle+45
    ui.shapePreview(shape,angle)
  }
  audio.setChallengeMute(isMusicChallenge(exerciseChapter,exerciseIndex))
  setMode('chapter')
}

function chapterInput(action:string,value:string,skipped=false) {
  if(mode!=='chapter')return
  if(lightWorld){lightwoodInput(action,value,skipped);return}
  if(groveWorld)return
  const index=chapterIndex
  if(action==='lab-repeat'&&labPreviousSave&&chapter==='workshop'){
    save.current.workshop=(index+1)%chapterSize.workshop
    delete save.current.misses.workshop
    openChapter(chapter)
    return
  }
  const melodyLength=nativeArcade&&exerciseChapter==='festival'?arcadeMelodyLength(nativeArcade.round):4
  if(action==='chapter-next'){
    if(nativeArcade){
      returnToArcade()
      return
    }
    if(labPreviousSave){returnToGameLab();return}
    if(save.current[chapter]!==index+1)return
    if(chapter==='football'&&region==='football'&&regionalWorld instanceof RegionWorld&&index%2===1){
      const scene=regionalWorld,part=Math.floor(index/2)
      ui.marcRescue(['Portem el primer tram al roure!','Cap al roure amb el segon tram!','Ja tenim l’últim tram!'][part])
      setMode('marc-rescue')
      scene.deliverLadder(part,()=>{
        audio.play('plank')
        ui.marcRescueCaption(['El deixem a terra.','Lliguem els dos trams!','Fem l’últim nus!'][part])
      },()=>{
        if(mode!=='marc-rescue'||regionalWorld!==scene)return
        if(part===2){
          ui.marcRescueCaption(rescueCaptions[0])
          scene.rescueFootball(phase=>ui.marcRescueCaption(rescueCaptions[phase]),footballReward)
        }else{
          setMode('story')
          ui.comicTalk('La pilota d’en Marc',part===0?
            [['Bruna','Ja tenim el primer tram!'],['Marc','Seguim les cuques. Ens en falten dos!']]:
            [['Marc','Ben lligats!'],['Bruna','Només ens en falta un!']],()=>setMode(freeMode()))
        }
      })
      return
    }
    if(save.current[chapter]===chapterSize[chapter]){
      const completed=chapter
      const showReward=()=>{
        ui.chapterReward(completed,save.current)
        setMode('chapter-reward')
      }
      if(regionalWorld&&region===completed){
        setMode(freeMode())
        regionalWorld.afterLighting(showReward)
      }else showReward()
    }else if(chapterStation(index)===chapterStation(save.current[chapter])){
      openChapter(chapter)
    }else setMode(freeMode())
    return
  }
  if(!nativeArcade&&(index!==save.current[chapter]||index>=chapterSize[chapter]))return
  const game=exerciseChapter,exercise=exerciseIndex
  if(action==='music-play'&&isMusicChallenge(game,exercise)){audio.playMelody(musicPattern(save.current.variant+(game==='festival'?exercise:0),melodyLength));return}
  if(action==='music-note'&&isMusicChallenge(game,exercise)){const note=Number(value);if(Number.isInteger(note)&&note>=0&&note<3)audio.playMelody([note]);return}
  if(action==='shape'){
    shape=value
    angle=0
    ui.shapePreview(shape,angle)
    return
  }
  if(action==='shape-hint'&&game==='workshop'){ui.showShapeHint();return}
  if(action==='turn'||action==='turn-back'){
    if(shape){angle+=action==='turn-back'?-45:45;ui.shapePreview(shape,angle);audio.play('step')}
    return
  }
  if(action==='coin' && game==='market'){
    const id=Number(value)
    if(!Number.isInteger(id)||id<0||id>=market[exercise].wallet.length)return
    if(!marketSelection.delete(id))marketSelection.add(id)
    ui.marketSelection(exercise,marketSelection,id)
    audio.play('acorn')
    return
  }
  if(action!=='chapter-check')return
  const answer=(game==='football'&&value.startsWith('escala:'))||game==='words'||game==='hockey'||game==='festival'||(game==='serpent'&&(exercise===1||exercise===2||exercise===4))||(game==='trial'&&(exercise===2||exercise===3))||(game==='skating'&&(exercise===1||exercise===2||exercise===4))||(game==='space'&&exercise===4)||(game==='garden'&&(exercise===1||exercise===2))||(game==='caves'&&(exercise===1||exercise===3||exercise===4))?value:
    (isNewAdventure(game)||game==='garden'||game==='orchard'||game==='football'||game==='tower')?Number(value):game==='market'?
    paymentTotal(exercise,marketSelection):shape
  if(!skipped&&!chapterMatches(game,exercise,answer,angle,save.current.variant,melodyLength)){
    if(nativeArcade){
      recordArcadeMistake(nativeArcade.zone,0,nativeArcade.round)
      ui.chapterHint(game,exercise,Number(answer),save.current.variant)
      return
    }
    if(save.miss(chapter,index)){
      ui.prize(prizeFor(save.current.misses[chapter]??0))
      ui.chapterHint(game,exercise,Number(answer),save.current.variant,save.current.misses[chapter]??1)
    }else setMode(freeMode())
    return
  }
  if(nativeArcade){
    const run=nativeArcade
    if(run.complete)return
    const reward=save.finishNativeArcade(run.zone,run.round,answer,angle,skipped)
    if(!reward)return
    ui.trialComplete(skipped)
    run.complete=true;audio.play('correct');ui.progress(save.current)
    ui.chapterContinue(reward.coins,null)
    continueArcade(run.zone,0,run.round,reward.coins,()=>mode==='chapter'&&nativeArcade===run)
    return
  }
  if(labPreviousSave&&chapter==='words'){
    const practiceSave=save,practiceIndex=exerciseIndex
    audio.play('correct');ui.trialComplete(skipped);ui.chapterContinue(0,null)
    window.setTimeout(()=>{if(mode==='chapter'&&chapter==='words'&&save===practiceSave&&labPreviousSave&&exerciseIndex===practiceIndex)returnToGameLab()},1800)
    return
  }
  const awarded=labPreviousSave?save.finishChapter(chapter,index,answer,angle,skipped):save.finishAssignedChapter(chapter,index,answer,angle,skipped)
  if(awarded===false){
    if(save.current[chapter]!==index)setMode(freeMode())
    return
  }
  audio.play('correct')
  regionalWorld?.celebrate()
  ui.progress(save.current,awarded)
  ui.trialComplete(skipped)
  const finished=save.current[chapter]===chapterSize[chapter]
  if(finished)updateCompanions()
  const label=finished?(chapter==='football'?'Rescata la pilota':'Veure la recompensa'):
    chapterStation(index)===chapterStation(save.current[chapter])?'Següent repte':'Torna al camí'
  ui.chapterContinue(awarded,label,chapter==='tower'?save.current.tower:undefined)
  if(!(labPreviousSave&&(chapter==='workshop'||chapter==='caves')))window.setTimeout(()=>{if(mode==='chapter'&&chapterIndex===index&&save.current[chapter]===index+1)chapterInput('chapter-next','')},1800)
}
function footballReward(){
  if(mode!=='marc-rescue')return
  audio.play('correct')
  const scene=regionalWorld
  if(!(scene instanceof RegionWorld))return
  scene.celebrate()
  setMode('story')
  ui.comicTalk('La pilota d’en Marc',[
    ['Marc','Ja la tinc! Gràcies, Bruna! Gràcies, Gla!'],
    ['Bruna','Mira les cuques! Van cap a la placeta de l’Abril.'],
  ],()=>revealAdventureBook(scene,'football',()=>regionalWorld===scene,()=>setMode(freeMode())))
}

function showBridgeIntro(start=false) {
  const scene=world,run=save
  if(mode!=='play'||!scene)return
  bridgeIntroSeen.add(run)
  audio.play('talk')
  scene.setOverview(false)
  ui.comicTalk('El pont trencat',[
    ['Bruna','Oh! El riu s’ha endut uns taulons.'],
    ['Bruna','Mira, aquí n’hi ha! Amb aquests podem arreglar el pont.'],
  ],()=>{
    if(world!==scene||save!==run)return
    setMode('play')
    if(start)startChallenge(true)
  })
  setMode('story')
}
function startChallenge(afterLight=false) {
  if(mode!=='dialogue'&&mode!=='challenge'&&!(afterLight&&mode==='play'))return
  index=save.current.solved
  if(index>=challengeCount){
    world?.restoreBridge(index)
    setMode('cross')
    return
  }
  right=false
  activity=activityAt(index,save.current.help>0,save.current.variant)
  ui.challenge(activity,index,prizeFor(save.current.misses.bridge??0))
  setMode('challenge')
}
function answer(value:number,skipped=false) {
  if(mode!=='challenge' || !activity || right || (!skipped&&!activity.options.includes(value)))return
  if(!skipped&&value!==activity.answer){
    if(!save.miss('bridge',index)){ui.progress(save.current);startChallenge();return}
    const prize=prizeFor(save.current.misses.bridge??0)
    ui.prize(prize)
    ui.wrong(value,prize,activity.answer)
    return
  }
  const awarded=save.correct(index,(save.current.misses.bridge??0)>=2,skipped)
  if(awarded===false) {
    ui.progress(save.current)
    startChallenge()
    return
  }
  right=true
  ui.trialComplete(skipped)
  ui.correct(value,awarded,skipped)
  ui.progress(save.current,awarded)
  audio.play('correct')
  const run=save,answered=index
  window.setTimeout(()=>{if(save===run&&mode==='challenge'&&right&&answered===index)next()},650)
}
function next(continueChallenge=true) {
  if(mode!=='challenge' || !right)return
  const scene=world,run=save
  if(!scene)return
  right=false
  setMode('building')
  scene.setPaused(true)
  scene.repairBridge(run.current.solved,()=>window.setTimeout(()=>{
    if(world!==scene||save!==run||mode!=='building')return
    if(scene.bridge.ready){
      audio.play('bridge')
      setMode('cross')
      ui.notify('Pont reconstruït! Travessa’l per continuar. +30 XP')
    }else{
      setMode('play')
      if(continueChallenge)startChallenge(true)
    }
  },750))
}
function collect() {
  if(mode!=='chest' || !save.collect()) return
  if(region==='garden')regionalWorld?.celebrate()
  updateCompanions()
  audio.play('chest')
  ui.progress(save.current)
  ui.reward(save.current)
  setMode('reward')
}

document.addEventListener('pointerdown',()=>audio.start(),{capture:true})
document.addEventListener('keydown',event=>{
  if(!event.altKey && !event.ctrlKey && !event.metaKey)audio.start()
  if(event.key!=='Escape'||document.fullscreenElement||forestOpening)return
  if(mode==='field-game'){event.preventDefault();closeField();return}
  if(mode==='film'){event.preventDefault();skipFilm?.();return}
  if(mode==='valley-book-prelude')return
  if(mode==='story'){event.preventDefault();if(ui.advanceComicStory())return;if(groveStoryClose)groveStoryClose();else setMode(freeMode());return}
  if(mode==='pause')resume()
  else if(mode==='dialogue' || mode==='challenge'){
    resume()
  }
  else if(mode==='chest')setMode('cross')
  else if(mode==='cottage'&&catalogItem){event.preventDefault();catalogAction('decor-back','')}
  else if(['decor-room','sudoku','sudoku-reward','roc-intro','marc-intro','marc-rescue','abril-intro','mountain-intro','festival-intro','hockey-intro','space-intro','skating-intro','trial-intro','serpent-intro','cottage','wallet','reward','journal','squirrel','baskets','basket-reward','chapter','chapter-reward'].includes(mode))resume()
  else pause()
})
window.addEventListener('storage',event=>{
  if(event.key!==key||save.temporary)return
  const previous=save.current
  save.refresh()
  if(save.current.solved<previous.solved||save.current.baskets<previous.baskets||save.current.garden<previous.garden||save.current.workshop<previous.workshop||save.current.market<previous.market||save.current.orchard<previous.orchard||save.current.football<previous.football||save.current.tower<previous.tower||save.current.sudoku<previous.sudoku||(!save.current.reward&&previous.reward)){
    location.reload()
    return
  }
  ui.progress(save.current)
  audio.setMuted(save.current.muted)
  if(save.current.solved>previous.solved){
    world?.restoreBridge(save.current.solved)
    if(!region&&(mode==='play'||mode==='challenge'))setMode(freeMode())
  }
  if(save.current.reward && !previous.reward && mode!=='reward')world?.openChest()
  updateCompanions()
  if(mode==='play'||mode==='cross')ui.objective(mode,save.current,region,regionalWorld instanceof RegionWorld&&regionalWorld.valleyMission)
})

function leaveArcade(){
  if(arcadeRound===null)return
  arcadeRound=null
  sudokuLevel=benchDraft?.level??-1
  sudokuVariant=benchDraft?.variant??-1
  sudokuDraft=benchDraft?.cells??[]
  sudokuSeed=benchDraft?.seed??0
  benchDraft=null
}

function openCottage(entering=false){
  catalogItem=null
  leaveArcade()
  arcadeStarting=false
  arcadeSource=null
  nativeArcade=null
  ui.orchardShop(save.current,'room',entering)
  setMode('cottage')
}

function openBedroom(fromMenu=false){
  bedroomFromMenu=fromMenu
  save.refresh()
  roomSlot=null
  ui.bedroom(save.current)
  world?.setVisible(false)
  setMode('decor-room')
}

function leaveBedroom(){
  world?.setVisible(!region&&!groveWorld)
  if(bedroomFromMenu){bedroomFromMenu=false;showMenu('main');return}
  setMode(freeMode())
}

function openCatalog(fromMenu=false){
  catalogFromMenu=fromMenu
  save.refresh()
  catalogItem=null
  catalogShop=fromMenu?null:region??'garden'
  catalogCategory='all'
  confirmingPurchase=false
  drawCatalog()
  setMode('cottage')
}

function drawCatalog(message='',focus=''){
  ui.shopDecor(save.current,catalogShop,catalogItem,catalogCategory,confirmingPurchase,message,focus,catalogFromMenu)
}

function bedroomAction(action:string,value:string){
  if(action==='room-leave'){leaveBedroom();return}
  if(action==='room-select'&&Object.hasOwn(decorSlots,value))roomSlot=value as DecorSlot
  if(action==='room-place'){
    const item=decorItem(value)
    if(item){
      const slots=(Object.keys(decorSlots) as DecorSlot[]).filter(slot=>fitsDecorSlot(item,slot))
      const placed=save.current.decoration?.placed
      const already=slots.find(slot=>placed?.[slot]===item.id)
      const slot=roomSlot??already??item.mount??slots.find(s=>!placed?.[s])??slots[0]
      if(slot&&save.placeDecor(slot,already===slot?null:value))roomSlot=slot
    }
  }
  if(action==='room-light'&&(value==='off'||Object.hasOwn(projectorModes,value)))
    save.useProjector(value==='off'?null:value as ProjectorMode)
  ui.updateBedroom(save.current,roomSlot)
}

function catalogAction(action:string,value:string){
  if(action==='decor-shop'&&catalogFromMenu){
    const shop=regionIds.find(id=>id===value)
    if(!shop||!stageAvailable(shop,save.current))return
    catalogShop=shop
    catalogCategory='all'
    drawCatalog('','[data-action="decor-category"][data-value="all"]')
    return
  }
  if(action==='decor-directory'&&catalogFromMenu){
    const previous=catalogShop
    catalogShop=null;catalogItem=null;confirmingPurchase=false
    drawCatalog('',`[data-action="decor-shop"][data-value="${previous}"]`)
    return
  }
  if(action==='decor-category'&&catalogShop&&catalogFilter(value)&&catalogItems(catalogShop,value).length){
    catalogCategory=value
    catalogItem=null
    confirmingPurchase=false
    drawCatalog('',`[data-action="decor-category"][data-value="${value}"]`)
    return
  }
  if(action==='decor-item'){
    const item=decorItem(value)
    if(!item||item===catalogItem||item.shop!==catalogShop||!catalogItems(catalogShop,catalogCategory).includes(item))return
    catalogItem=item
    confirmingPurchase=false
    drawCatalog('','#decor-item-title')
    return
  }
  const item=catalogItem
  if(!item)return
  if((action==='decor-next'||action==='decor-prev')&&catalogShop){
    const products=catalogItems(catalogShop,catalogCategory)
    const delta=action==='decor-next'?1:-1
    catalogItem=products[(products.indexOf(item)+delta+products.length)%products.length]
    confirmingPurchase=false
    drawCatalog('',`[data-action="${action}"]`)
  }else if(action==='decor-back'){
    catalogItem=null
    confirmingPurchase=false
    drawCatalog('',`[data-action="decor-item"][data-value="${item.id}"]`)
  }else if(action==='decor-buy'&&value===item.id){
    confirmingPurchase=true
    drawCatalog(`Vols gastar ${item.price} monedes?`,'[data-action="decor-confirm"]')
  }else if(action==='decor-cancel'){
    confirmingPurchase=false
    drawCatalog('','[data-action="decor-buy"]')
  }else if(action==='decor-confirm'&&value===item.id&&confirmingPurchase){
    confirmingPurchase=false
    const bought=save.buyDecor(item.id)
    if(bought){audio.play('correct');ui.progress(save.current)}
    drawCatalog(bought?'Ja és teu! El trobaràs a l’inventari de l’habitació.':'La compra no s’ha pogut completar.','#decor-item-title')
  }
}

function arcadeInput(action:string,value:string,skipped=false){
  if(mode==='decor-room'&&action.startsWith('room-')){bedroomAction(action,value);return}
  if(mode==='cottage'&&action.startsWith('decor-')){catalogAction(action,value);return}
  if(action==='shop-exit'&&mode==='cottage'){resume();return}
  if(action==='arcade-room'&&['cottage','sudoku','sudoku-reward'].includes(mode)){
    if(catalogFromMenu){resume();return}
    openCottage()
    return
  }
  if(action==='shop-catalog'&&mode==='cottage'){
    openCatalog()
    return
  }
  if((action==='arcade-machine'||action==='arcade-library')&&mode==='cottage'&&region){
    arcadeStarting=false
    arcadeSource=null
    regionalFamily=null
    if(action==='arcade-machine')arcadeChoice=''
    save.refresh()
    ui.arcadeLibrary(region,save.current,'',arcadeChoice)
    return
  }
  if(action==='arcade-select'&&mode==='cottage'&&region){
    if(arcadeStarting)return
    save.refresh()
    if(!arcadeChoices(region,save.current).some(game=>game.key===value))return
    arcadeChoice=value
    ui.arcadeLibrary(region,save.current,'',arcadeChoice,true)
    return
  }
  if(action==='arcade-zone'&&mode==='cottage'&&region){
    if(arcadeStarting)return
    save.refresh()
    const [zone,entry]=value.split(':')
    const selected=zone as NewChapter
    if(!arcadeCatalog(region,save.current).includes(selected))return
    const family=arcadeEntries(selected).find(game=>String(game.family)===entry)?.family
    const button=root.querySelector<HTMLButtonElement>(`[data-action="arcade-zone"][data-value="${selected}:${family}"]`)
    if(!button||family===undefined)return
    startArcadeRound(selected,family,button)
    return
  }
  if(region&&arcadeSource&&arcadeSource!=='orchard'&&mode==='cottage'&&action.startsWith('regional-')){
    const zone:ArcadeRegion=arcadeSource
    if(!arcadeCatalog(region,save.current).includes(zone))return
    if(action==='regional-answer'&&regionalFamily!==null&&!regionalComplete){
      const choice=Number(value), task=arcadeQuestion(zone,regionalFamily,regionalRound)
      if(!task.options.includes(choice))return
      regionalSelected=choice
      ui.regionalArcade(zone,regionalFamily,regionalRound,'',choice)
      ui.arcadePrize(save.arcadePrize(zone,regionalFamily))
    }else if(action==='regional-check'&&regionalFamily!==null&&!regionalComplete&&(skipped||regionalSelected!==null)){
      const task=arcadeQuestion(zone,regionalFamily,regionalRound), choice=regionalSelected
      if(!skipped&&choice!==task.answer){
        regionalSelected=null
        ui.regionalArcade(zone,regionalFamily,regionalRound,`Quasi! ${task.hint}`)
        ui.arcadePrize(save.arcadePrize(zone,regionalFamily))
        recordArcadeMistake(zone,regionalFamily,regionalRound)
      }else{
        const reward=save.finishRegionalArcade(zone,regionalFamily,regionalRound,choice??NaN,skipped)
        if(!reward){
          ui.regionalArcade(zone,regionalFamily,regionalRound,'No s’ha pogut desar la recompensa. Torna-ho a provar.',choice)
          ui.arcadePrize(save.arcadePrize(zone,regionalFamily))
          return
        }
        regionalComplete=true
        ui.progress(save.current)
        audio.play('correct')
        ui.regionalArcade(zone,regionalFamily,regionalRound,skipped?'saltat':'correcte',choice)
        const family=regionalFamily,round=regionalRound
        continueArcade(zone,family,round,reward.coins,()=>mode==='cottage'&&regionalFamily===family&&regionalRound===round)
      }
    }else if(action==='regional-next'){
      if(regionalComplete&&regionalFamily!==null){
        regionalComplete=false
        regionalSelected=null
        regionalFamily=null
        arcadeInput('arcade-library','')
      }else arcadeInput('arcade-library','')
    }
    return
  }
}

function returnToArcade(message=''){
  if(!region)return
  leaveArcade()
  nativeArcade=null
  arcadeStarting=false
  arcadeSource=null
  regionalFamily=null
  setMode('cottage')
  save.refresh()
  ui.arcadeLibrary(region,save.current,message,arcadeChoice)
}

function recordArcadeMistake(zone:NewChapter,family:number,round:number){
  const remaining=save.missArcade(zone,family,round)
  if(remaining!==false)ui.arcadePrize(remaining)
}

function continueArcade(zone:NewChapter,family:number,round:number,earned:number,isPlaying:()=>boolean){
  const shop=region,gameSave=save
  const nextFamily=zone==='orchard'&&family===0&&round>=1?1:family
  const current=()=>save===gameSave&&region===shop&&arcadeSource===zone&&isPlaying()
  const nextRound=arcadeRoundFor(save.current,zone,nextFamily)
  const resumed=arcadeResumable(save.current,zone,nextFamily)
  const price=resumed?0:arcadeEntryPrice(zone,nextFamily,save.current)
  ui.arcadeRoundAdvance({
    balance:stats(save.current).coins,
    label:nextFamily!==family?'Sudoku de 4 × 4':'Ronda '+(nextRound+1),
    earned,price,resumed,prize:save.arcadePrize(zone,nextFamily),
    next:button=>{
      if(!current())return
      save.refresh()
      if(arcadeRoundFor(save.current,zone,nextFamily)!==nextRound||
        resumed!==arcadeResumable(save.current,zone,nextFamily)){
        returnToArcade('La partida s’ha actualitzat. Revisa la ronda abans de jugar.')
        return
      }
      startArcadeRound(zone,nextFamily,button,current)
    },
    stop:()=>{if(current())returnToArcade()},
  })
}

function startArcadeRound(zone:NewChapter,family:number,anchor:HTMLElement,current:()=>boolean=()=>mode==='cottage'){
  const shop=region,gameSave=save
  if(!shop||arcadeStarting||!current()||!anchor.isConnected)return
  save.refresh()
  if(!arcadeCatalog(shop,save.current).includes(zone))return
  const round=arcadeRoundFor(save.current,zone,family)
  const resumed=arcadeResumable(save.current,zone,family)
  const before=stats(save.current).coins
  arcadeChoice=zone+':'+family
  if(!save.beginArcade(zone,family,round)){
    const price=arcadeEntryPrice(zone,family,save.current)
    returnToArcade(before<price?'No tens prou monedes per a aquesta ronda.':'No s’ha pogut desar la ronda. Torna-ho a provar.')
    return
  }
  arcadeSource=zone
  arcadeStarting=true
  if(anchor instanceof HTMLButtonElement)anchor.disabled=true
  audio.play('acorn')
  const updateBalance=()=>{if(save===gameSave)ui.progress(save.current)}
  void ui.arcadeCoinEffect(resumed,before,stats(save.current).coins,updateBalance).then(()=>{
    if(!anchor.isConnected||save!==gameSave||region!==shop||arcadeSource!==zone||!arcadeStarting||!current())return
    updateBalance()
    arcadeStarting=false
    nativeArcade=null
    regionalFamily=null
    const prize=save.arcadePrize(zone,family)
    const game=assignedGame(zone),native=nativeExercise(game,round,true),portable=portableGame(zone)
    if(zone==='orchard'){
      orchardSudokuIndex=null
      if(arcadeRound===null)benchDraft={level:sudokuLevel,variant:sudokuVariant,cells:sudokuDraft,seed:sudokuSeed}
      sudokuLevel=family
      arcadeRound=round
      const puzzle=arcadePuzzle(family,round)
      sudokuDraft=[...(save.current.arcadeDrafts?.[family]??puzzle.givens)]
      sudokuSeed=0
      ui.sudoku(puzzle,sudokuDraft,sudokuSeed,true,prize,false,round)
      setMode('sudoku')
    }else if(native){
      nativeArcade={zone,round,shop,complete:false}
      chapter=zone
      chapterIndex=exerciseIndex=native.index
      exerciseChapter=native.chapter
      shape='';angle=0;marketSelection.clear()
      ui.chapter(exerciseChapter,exerciseIndex,prize,save.current.variant,arcadeEntries(zone)[0].name,round,exerciseChapter==='festival'?arcadeMelodyLength(round):4)
      audio.setChallengeMute(isMusicChallenge(exerciseChapter,exerciseIndex))
      setMode('chapter')
    }else if(portable){
      setMode('cottage')
      const playing=()=>mode==='cottage'&&region===shop&&arcadeSource===zone&&save===gameSave
      ui.assignedArcadeGame(zone,portable,{round:portableRound(zone,round),arcadeRound:round,kind:'arcade',
        onCorrect:(answer,skipped)=>{
          if(!playing())return false
          const reward=save.finishAssignedArcade(zone,round,answer,skipped)
          if(!reward)return false
          ui.progress(save.current);audio.play('correct')
          queueMicrotask(()=>{if(playing())continueArcade(zone,family,round,reward.coins,playing)})
          return true
        },onWrong:()=>{if(playing())recordArcadeMistake(zone,family,round)},
      },()=>returnToArcade())
      ui.arcadePrize(prize)
    }else{
      setMode('cottage')
      regionalFamily=family
      regionalRound=round
      regionalComplete=false
      regionalSelected=null
      ui.regionalArcade(zone,family,round)
      ui.arcadePrize(prize)
    }
  })
}

function interactForest(place:Place) {
    if(place==='bridge'){
      atForestTrial=place
      if(!save.current.solved&&!bridgeIntroSeen.has(save))showBridgeIntro(true)
      else startChallenge(true)
    }
    if(place==='chest' && mode==='cross' && !save.current.reward){
      audio.play('talk')
      ui.chest()
      setMode('chest')
    }
}

const hasForestLantern=()=>save.current.story?.includes('fanalet-trobat')===true
const events:WorldEvents={
  forestStory:()=>lakeRoute(save.current),
  forestGuideStep:()=>save.current.solved<challengeCount?0:lakeRoute(save.current)?1+save.transformation(forestGate).completed.length:3,
  gateOpen:()=>forestGateOpen(save.current),
  cipherSolved:()=>cipherSolved(save.current),
  rocWaiting:()=>lakeRoute(save.current)&&!save.current.story?.includes('roc-trobat'),
  meetRoc:meetForestRoc,
  hasLantern:hasForestLantern,
  collectLantern:()=>{
    save.seeStory('fanalet-trobat')
    ui.objective(mode,save.current,region)
    audio.play('correct')
    ui.notify('Has trobat un fanalet! Segueix la llum fins al final del camí.')
  },
  plank:()=>audio.play('plank'),
  frame:(dt,moving)=>{
    if(!world||region||groveWorld||lightWorld)return
    time+=dt
    audio.update(time,moving)
    forestDoorBeat?.(dt)
    if(mode==='cross'&&lakeRoute(save.current)&&save.current.story?.includes('roc-trobat')&&
      world.forestNightReady&&world.nearLantern(1.45)&&!hasForestLantern())pickUpForestLantern()
    const place=forestTarget(save.current)
    const gateLabel=place==='garden'&&lakeRoute(save.current)?forestGateOpen(save.current)?'Comença l’aventura':events.cipherSolved()?'Prova d’obrir la porta':'Llegeix el cartell xifrat':undefined
    const show=place!=='garden'||(world.bridge.ready&&(!lakeRoute(save.current)||world.forestNightReady))
    ui.position(place,world.actorScreen(place),!forestOpening&&show,world.isNear(place),gateLabel)
    ui.position('chest',world.actorScreen('chest'),false,false)
    if(mode!=='play'&&mode!=='cross')return
    if(mode==='play'&&!save.current.solved&&!bridgeIntroSeen.has(save)&&world.isNear('bridge'))showBridgeIntro()
    if(atForestTrial&&!world.isNear(atForestTrial))atForestTrial=undefined

  },
  error:()=>{
    if(root.dataset.graphics==='webgl') void startWorld(false)
  },
}

async function startWorld(try3D:boolean) {
  clearLightwood();lightPreview=undefined
  clearGrove()
  world?.dispose()
  atForestTrial=undefined
  world=undefined
  regionalWorld?.dispose()
  regionalWorld=undefined
  region=null
  ui.setRegion(null)
  root.dataset.graphics='loading'
  ui.loading()
  setMode('loading')
  if(millPreview&&save.current.region==='workshop'){
    root.dataset.graphics='illustrat'
    enterRegion('workshop')
    return
  }
  preloadExplorer()
  const solved=save.current.solved
  if(try3D) {
    try {
      const canvas=document.createElement('canvas')
      const context=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'})
      if(context) {
        world=await World.create(ui.host,solved,save.current.reward,events,canvas,context)
        root.dataset.graphics='webgl'
      }
    } catch(error) {
      console.warn('El motor 3D no s’ha pogut iniciar. S’obre el mode il·lustrat.',error)
    }
  }
  if(!world) {
    try {
      world=await Illustrated.create(ui.host,solved,save.current.reward,events)
      root.dataset.graphics='illustrat'
    } catch(error) {
      console.error(error)
      ui.error()
      setMode('error')
      return
    }
  }
  updateCompanions()
  if(save.current.grove)await enterGrove(save.current.grove)
  else if(save.current.region)enterRegion(save.current.region)
  else{
    if(forestGateOpen(save.current)){world.returnToGate();updateCompanions()}
    setMode(save.current.solved===challengeCount?'cross':'play')
  }
  if(!save.available&&!save.temporary)ui.notify('El progrés es conservarà mentre tinguis el joc obert.')
}

function openStartMenu(){
  if(previewStage){inAdventure=true;return}
  inAdventure=false
  returnMode=freeMode()
  menuMessage=''
  showMenu('main')
}

void startWorld(true).then(openStartMenu)
