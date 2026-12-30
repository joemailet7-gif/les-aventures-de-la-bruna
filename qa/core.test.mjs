import { placeUnique } from '../src/placement-drag'
import { RocIdleClock, rocIdlePose } from '../src/roc-idle'
import { dealField, detectiveSolutions, fieldIds, fieldLevels, jumpDistance, paneFits, readFieldLearning, shoppingValid, suggestedFieldLevel } from '../src/field-games'
import { factoryBoard } from '../src/field-play'
import { surveyBoard } from '../src/field-play-more'
import { catalogFilter, catalogItems } from '../src/shop-catalog'
import { compassDirections, compassLayout, compassMove as lakeCompassMove, forestGate, glaZone, checkCompass, compassVariants, finalLockClues, lockCombination, lockSymbols, startingLockSymbols } from '../src/lake-story'
import { passageStoneSites, passageStation, passageTrialCount, passageZone } from '../src/night-passage-trials'
import { gateLantern } from '../src/forest-gate'
import { valleyDaylight, valleyDawnSeconds } from '../src/valley-night'
import { beyondForestBridge, forestDuskFrame, forestDuskShouldStart, forestPickup, nearForestPickup } from '../src/forest-dusk'
import { HikerBehaviour, hikerActions, hikerPose, hikers } from '../src/hiker-motion'
import { fireflyCount, StoneFireflies } from '../src/stone-fireflies'
import { lightFrontDepth, PathLighting, regionLights } from '../src/path-lighting'
import { groveZones } from '../src/grove-def'
import { grovePath, groveSurface } from '../src/grove-terrain'
import { lightwood, lightwoodCount, lightwoodSeries } from '../src/lightwood-def'
import { lightwoodPath, lightwoodWalkable, passageExit, terrainGeometry, start as lightwoodStart } from '../src/lightwood-terrain'
import { AutonomousPassageGuide, PassageGuide } from '../src/passage-guide'
import { senderParallax } from '../src/sender-parallax'
import { advanceMillRepair, readMillRepair } from '../src/mill-repair'
import { adventureMill,hillRounds,MillHillProgress,readHillProgress } from '../src/mill-hill-progress'
import { hillMatches } from '../src/mill-hill-figures'
import { hillFrame,hillTrail } from '../src/mill-hill-layout'
import { depthScale } from '../src/illustrated-camera'
import { TransformationSequence } from '../src/transformations'
import { assignedGame, editableScreens, labExistingGames, moveGame, nativeExercise, passageGame, readGameAssignments, saveGameAssignments } from '../src/game-assignments'
import { gameMenu, isFreshAdventure } from '../src/game-menu'
import { memoryDeck, trivialRound } from '../src/game-table'
import { arcadeChallenge, arcadeMelodyLength, arcadeEntryPrice } from '../src/arcade-difficulty.ts'
import { serpentShopDoor, serpentWalkable, serpentWalkPath, parkObjects } from '../src/serpent-terrain'
import { serpentPathCones } from '../src/serpent-path-cones'
import { foregroundFor, foregroundDepth } from '../src/regional-foreground'
import { paintRegionalAmbient } from '../src/regional-ambient'
import { mineBoards, mineNeighbors, mineBoard, mineVisibleClues, mineSolutions, mineDeduction } from '../src/game-special'
import { boards, compassAnswer, compassMove, compassScreenIndex, compassStart, compassSteps } from '../src/compass-game'
import { scaleAnswer, scalePuzzles } from '../src/scale-game'
import { specialAnswer } from '../src/game-special'
import { skatingForeground, skatingDepth, drawSkatingForeground } from '../src/skating-foreground'
import { hockeyForeground, hockeyDepth, drawHockeyForeground } from '../src/hockey-foreground'
import { existingGames, newGames } from '../src/game-library'
import { liquidStart, mountGameLab } from '../src/game-lab'
import { liquidAnswer, liquidPour, liquidPuzzle, liquidSolved } from '../src/liquid-game'
import { skatingMotion, skatingRoutine, skatingSeconds } from '../src/skating-motion'
import { hockeyBounds, hockeyMotion, hockeyRoutine, hockeySeconds } from '../src/hockey-motion'
import { mountainStory } from '../src/mountain-story'
import { marcelMotion } from '../src/marcel-motion'
import { ribbonSequence, ribbonAnswer } from '../src/festival-ribbons'
import { coneSequence, coneAnswer } from '../src/hockey-cones'
import { ForestAudio } from '../src/audio'
import { adventureTracks, defaultMusic, defaultMusicVolume, menuTrack, musicGain, musicTracks } from '../src/music'
import { shareCount, shareCounts, shareMatches } from '../src/cave-share'
import { gardenPattern, patternAnswer } from '../src/garden-pattern'
import { musicNotes, musicPattern, musicAnswer, musicPage } from '../src/cave-music'
import { mazeRows, mazeStart, mazeGoal, mazeStep, mazeLayouts, mazeLayout, mazeNext } from '../src/cave-maze'
import { wordPuzzles, wordLetters, wordValue, practiceWordIndex, nextPracticeWord, arcadeWordIndex } from '../src/word-puzzles'
import { skatingWord, skatingWordLetters, skatingWordValue, skatingDanceAnswer } from '../src/skating-puzzles'
import { customWords, customWordLetters, customWordValue, trialPatternAnswer } from '../src/trial-serpent-puzzles'
import { newAdventures } from "../src/new-adventures"
import { readFileSync } from 'node:fs'
import { roomCameraTarget } from '../src/room-camera'
import { answerSeal } from '../src/answer-seal'
import { arcadeQuestion } from '../src/regional-arcade'
import { arcadeCatalog, arcadeEntries, arcadeResumable } from '../src/arcade-catalog'
import { serpentChildren, serpentPass, serpentPlay } from '../src/serpent-children'
import { adventureSpecial, nativeArcadeGames } from '../src/adventure-special'
import { CompanionTrail, companionsAt } from '../src/companions'
import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector2 } from 'three'
import { activityAt, challengeCount, variantCount } from '../src/math'
import { bridgeDeckHalfLength, bridgeDeckHalfWidth, bridgeZ, onBridge, walkingHeight, waterHeight, chestApproach, chestSpot, bridgeNotice, places, spawn, river, walkable, forestCipher, forestGateApproach, forestGateSpot, forestGateExit, bridgeCartSite } from '../src/land'
import { blocksForestGate } from '../src/forest-gate'
import { findPath } from '../src/navigation'
import { forestFireflies } from '../src/forest-stones'
import { trailDistance } from '../src/terrain'
import { makeScenery } from '../src/scenery'
import { Save, key, stats } from '../src/progress'
import { Bridge } from '../src/bridge'
import { chapterMatches, chapterSize, chapterStation, garden, workshop } from '../src/chapters'
import { basketRounds } from '../src/baskets'
import { market, marketPrice, marketTarget, paymentTotal, marketHint, marketPayment } from '../src/market'
import { adventureMarket, marketCartPos, marketEntrancePos, marketExitPos, marketScaleAnswer, marketScaleMatches, marketScaleOrder, marketStages, marketSteps, scaleEmptyLabel } from '../src/market-mission'
import { bernatLegPoints, bernatPoseBlocks, bernatRevealDuration, bernatStop, loadLandAt, marketStallSources, resolveBernatOverlap, sampleBernatIdle, sampleBernatReveal } from '../src/bernat-motion'
import { marketBookClue } from '../src/market-trail-emblem'
import { adventureOrchard, orchardStages, orchardSteps } from '../src/orchard-mission'
import { orchardBookClue } from '../src/orchard-trail-emblem'
import { marketAmbient } from '../src/market-ambient'
import { bookChapterPlacement, bookSpreads, unlockedBookChapters } from '../src/adventure-book'
import { ladderRound, ladderMatches } from '../src/ladder'
import { footballRound, measureLimit, measureStep } from "../src/football"
import { deliveryFrame, joint, equipmentSites, ballInTree, catchPoint, footballCamera, footballRescueFrame, rescueDuration } from "../src/football-scene"
import { towerRound } from "../src/tower"
import { questionBank } from "../src/question-bank"
import { arcadePuzzle, sudokuConflict, sudokuCount, sudokuPuzzle, sudokuStop } from "../src/sudoku"
import { adventurePreview, adventurePreviewStages, mapVisitProgress, testProgress, testStages } from "../src/test-screens"
import { flagState, trailBounds, routeMarkScale, stationVerge } from "../src/region-signs"
import { regionIds, routeFor, unlocked } from '../src/regions'
import { decorItems, decorItem, fitsDecorSlot, shopItems } from '../src/decor'
import { newDecorItems } from '../src/decor-shop-items'
import { levelHouse, levelHouseVisual, shopVisualSize, routeClick, slideAlongPath, levelArrival, levelEntrance, levelExit, levelRoute, levelStop, levelStation, onLevelPath } from '../src/level-layout'
import { market25D, parseScene25D, sceneRoute, sceneScale, sceneStep, sceneWalkable, valley25D } from '../src/scenes-25d'
import { sparkMatches, valleyCount, valleyExercise, valleyStages, valleySteps, valleyWorld } from '../src/valley-mission'
import { valleyDaylightFor, valleyShadeAlpha } from '../src/valley-lanterns'
import { ambientFlags, resolveAmbient } from '../src/ambient-25d-config'
import { valleyAmbient } from '../src/valley-ambient'

test('el repte de suma amb un sumand tapat valida el grup preparat',()=>{
  const task=valleyExercise(1,0)
  assert.equal(task.equation,'5 + ? = 9')
  assert.equal(task.start,5)
  assert.equal(task.limit,7)
  assert.ok(sparkMatches(task,4))
  assert.equal(sparkMatches(task,9),false)
  assert.equal(sparkMatches(task,3),false)
})

test('la missió de la Vall encén nou fanalets i conserva el progrés anterior',()=>{
  const scene=valley25D
  for(const stage of valleyStages){
    const [x,y]=valleyWorld(stage.approach)
    assert.ok(sceneWalkable(scene,x,y),stage.title)
  }
  for(let garden=0;garden<=6;garden++)assert.equal(valleyCount(garden),garden+Math.floor(garden/2))
  for(let variant=0;variant<9;variant++){
    const run=new Save({...testProgress('garden',false,{variant,muted:true}),variant})
    for(let i=0;i<9;i++){
      const {garden,story}=run.current
      assert.equal(valleyCount(garden,story),i)
      const task=valleyExercise(i,run.current.variant)
      const solution=task.kind==='share'?[task.answer,task.answer]:task.answer
      if(task.kind==='share'){
        assert.equal(sparkMatches(task,task.answer),false)
        assert.equal(sparkMatches(task,[task.answer+1,task.answer-1]),false)
        assert.equal(sparkMatches(task,[task.answer,0]),false)
      }
      assert.ok(sparkMatches(task,solution))
      assert.equal(run.finishValleySpark(i,-1),false)
      assert.equal(run.finishValleySpark(i,solution),i%3===1?0:3)
      assert.equal(run.finishValleySpark(i,solution),false)
    }
    assert.equal(run.current.garden,6)
    assert.equal(valleyCount(run.current.garden,run.current.story),9)
  }
})

test('la configuració ambiental conserva les dades de la Vall i valida els ajustos',()=>{
  const original=parseScene25D(JSON.stringify(valley25D))
  assert.equal(original.ambient,undefined)
  assert.deepEqual(resolveAmbient(valleyAmbient,original.ambient),valleyAmbient)
  assert.equal(valleyAmbient.filter(e=>e.kind==='flower'&&e.group==='plants').length,7)
  for(const kind of ['water','glass','smoke','grass','leaf','glint','butterfly','pollen','light']){
    assert.ok(valleyAmbient.some(e=>e.kind===kind),kind)
  }
  const defaults=valleyAmbient[0]
  const scene={...original,ambient:{flags:{...ambientFlags(),water:false},elements:{
    [defaults.id]:{x:defaults.x,y:defaults.y,depth:defaults.depth,scale:1.2,speed:.65,
      strength:.8,path:defaults.path,anchor:defaults.anchor},
  }}}
  const restored=parseScene25D(JSON.stringify(scene))
  assert.deepEqual(restored,scene)
  assert.deepEqual(restored.obstacles,original.obstacles)
  const effect=resolveAmbient(valleyAmbient,restored.ambient)[0]
  assert.equal(effect.speed,.65)
  assert.equal(effect.kind,'water')
  scene.ambient.elements[defaults.id].scale=0
  assert.throws(()=>parseScene25D(JSON.stringify(scene)),/ambiental/)
})

test('la Vall 2.5D connecta la clariana, el pont i tots els accessos com a zona transitable',()=>{
  const scene=parseScene25D(JSON.stringify(valley25D))
  const point=(x,y)=>({x:(x/850-.5)*17.5,y:(y/850-.5)*17.5})
  const p=point(240,442)
  assert.ok(sceneWalkable(scene,p.x,p.y))
  assert.ok(!onLevelPath('garden',p.x,p.y))
  for(const [x,y] of [[460,510],[557,212],[325,648]]){
    const blocked=point(x,y)
    assert.ok(!sceneWalkable(scene,blocked.x,blocked.y))
  }
  const [x,y]=levelArrival('garden',false)
  const destinations=[...Array.from({length:3},(_,i)=>levelStation('garden',i)),levelExit('garden'),[2.15,-3.75],[p.x,p.y]]
  for(const [tx,ty] of destinations){
    const route=sceneRoute(scene,{x,y},{x:tx,y:ty})
    const end=route.at(-1)
    assert.ok(end&&Math.hypot(tx-end.x,ty-end.y)<.8,JSON.stringify({tx,ty,end}))
    for(const [i,to] of route.entries()){
      const from=route[i-1]??{x,y}
      for(let step=1;step<=20;step++){
        const t=step/20
        assert.ok(sceneWalkable(scene,from.x+(to.x-from.x)*t,from.y+(to.y-from.y)*t))
      }
    }
  }
  assert.ok(sceneScale(scene,-4)<sceneScale(scene,4))
  assert.throws(()=>parseScene25D(JSON.stringify({...scene,walk:[]})))
})
import { mapLayout, mapScrollTop, mapTravelPoint, mapTravelStops } from '../src/map-layout'
import { adjacentStage, sampleJourney, stageAvailable, stagePath, stagePoint, storyStages, visibleStages } from '../src/interstage'
import { Movement } from '../src/movement'
import { BridgeRepair, repairPlankCount, cartPlank, repairX } from '../src/bridge-repair'
import { mainStoryComplete } from '../src/story'

const memory = new Map()
globalThis.localStorage = {
  getItem:k=>memory.get(k) ?? null,
  setItem:(k,v)=>memory.set(k,v),
}
test('el desenllaç requereix totes les etapes principals i els cistells',()=>{
  const settings={variant:0,muted:true}
  assert.equal(mainStoryComplete(testProgress('orchard',true,settings)),false)
  assert.equal(mainStoryComplete(testProgress('serpent',false,settings)),false)
  const complete=testProgress('serpent',true,settings)
  assert.equal(mainStoryComplete({...complete,baskets:0}),false)
  assert.equal(mainStoryComplete(complete),true)
})
test('reobrir una partida conserva les pistes i el retrobament sense tornar a donar premis',()=>{
  memory.clear()
  const initial=testProgress('orchard',true,{variant:0,muted:true})
  memory.set(key,JSON.stringify(initial))
  const first=new Save()
  const before=stats(first.current)
  first.seeStory('roc')
  first.seeStory('market')
  first.seeStory('market')
  first.seeStory('reunion')
  const restored=new Save()
  assert.deepEqual(restored.current.story,['roc','market','reunion'])
  assert.deepEqual(stats(restored.current),before)
  assert.deepEqual(companionsAt(restored.current),['roc','gla'])
  assert.deepEqual(companionsAt({...restored.current,story:['ending']}),[])
  memory.clear()
})
test('els reptes i les pistes tenen una única resposta correcta',()=>{
  for(const guided of [false,true]) for(let i=0;i<challengeCount;i++){
    const a=activityAt(i,guided)
    assert.equal(a.answer,a.model.from+(a.model.operation==='+'?1:-1)*a.model.change)
    assert.equal(a.options.filter(o=>o===a.answer).length,1)
    assert.equal(new Set(a.options).size,a.options.length)
  }
})
test('el progrés es recupera i cada recompensa es concedeix un sol cop',()=>{
  memory.set(key,JSON.stringify({version:2,solved:0}))
  const save=new Save()
  assert.equal(save.collect(),false)
  assert.equal(save.correct(0,true),3)
  assert.equal(stats(save.current).coins,3)
  assert.equal(save.correct(0,true),false)
  assert.equal(stats(save.current).coins,3)
  assert.equal(save.current.help,2)
  const other=new Save()
  assert.equal(other.correct(1,false),3)
  assert.equal(save.correct(1,false),false)
  for(let i=2;i<challengeCount;i++)assert.equal(save.correct(i,false),3)
  assert.equal(save.collect(),true)
  assert.equal(other.collect(),false)
  const restored=new Save()
  assert.deepEqual(stats(restored.current),{xp:100,level:2,coins:41})
  memory.set(key,'{')
  assert.equal(new Save().current.solved,0)
})
test('la navegació bloqueja el riu i passa pel pont completat',()=>{
  makeScenery()
  const toFox=bridgeNotice.clone().add(new Vector2(.72,.47))
  const farBank=places.garden.clone()
  const first=findPath(spawn,toFox,false)
  assert.ok(first.at(-1).distanceTo(toFox)<.1)
  assert.ok(findPath(spawn,farBank,false).at(-1).distanceTo(farBank)>2)
  const open=findPath(toFox,farBank,true)
  assert.ok(open.at(-1).distanceTo(farBank)<.1)
  for(const [i,b] of open.entries()){
    const a=i?open[i-1]:toFox
    for(let f=0;f<=1;f+=.015) {
      const at=a.clone().lerp(b,f)
      assert.ok(walkable(at.x,at.y,true))
    }
  }
  assert.equal(walkable(river(bridgeZ),bridgeZ,false),false)
  assert.equal(walkable(river(bridgeZ),bridgeZ,true),true)
})
test('cada encert col·loca un tauló i el desament reprodueix els encaixos',()=>{
  const bridge=new Bridge(0),repair=bridge.repair
  let landed=0,finished=0
  repair.animate(1,()=>finished++)
  const from=cartPlank(repairPlankCount-1)
  assert.deepEqual(repair.pose(0),{...from,turn:0})
  assert.equal(repair.cargo,repairPlankCount-1)
  repair.update(.39,()=>landed++)
  assert.ok(repair.pose(0).y>from.y)
  assert.equal(repair.pose(1),undefined)
  assert.equal(bridge.ready,false)
  repair.update(.4,()=>landed++)
  assert.equal(repair.pose(0).x,repairX(0))
  assert.equal(landed,1)
  assert.equal(finished,1)
  repair.animate(1,()=>finished++)
  repair.update(1,()=>landed++)
  assert.equal(landed,1)
  assert.equal(finished,2)

  const restored=new BridgeRepair(3)
  assert.equal(restored.cargo,repairPlankCount-3)
  assert.equal(restored.pose(2).x,repairX(2))
  assert.equal(restored.pose(3),undefined)
  assert.equal(restored.ready,false)
  for(let solved=4;solved<=repairPlankCount;solved++){
    restored.animate(solved,()=>{})
    assert.equal(restored.ready,false)
    restored.update(1,()=>{})
  }
  assert.equal(restored.ready,true)
  assert.equal(restored.cargo,0)
  assert.ok(Array.from({length:repairPlankCount},(_,i)=>restored.pose(i)).every(p=>p.z===bridgeZ&&p.turn===0))
  assert.equal(new Bridge(repairPlankCount).ready,true)
})

test('les dues files del cadenat tenen un sol símbol en comú',()=>{
  assert.ok(finalLockClues.every(row=>row.length>1&&new Set(row).size===row.length))
  const [first,second]=finalLockClues
  assert.deepEqual(first.filter(symbol=>second.includes(symbol)),[lockCombination[3]])
})


test('el moviment creua el pont a diferents cadències de renderització',()=>{
  globalThis.window={addEventListener(){}}
  for(const dt of [.016,.027,.041,.065]){
    const move=new Movement(bridgeNotice.clone().add(new Vector2(.7,.34)),()=>true)
    assert.equal(move.move(dt),false)
    move.setTarget(places.garden)
    for(let i=0;i<900 && !move.isNear('garden');i++) move.move(dt)
    assert.ok(move.isNear('garden'))
  }
})
test('si el navegador denega l’escriptura, la partida continua en memòria',()=>{
  const storage=globalThis.localStorage
  memory.set(key,JSON.stringify({version:2,solved:0}))
  globalThis.localStorage={getItem:storage.getItem,setItem:()=>{throw new Error('quota')}}
  const save=new Save()
  assert.equal(save.correct(0,false),3)
  assert.equal(save.available,false)
  assert.equal(save.correct(1,false),3)
  for(let i=2;i<challengeCount;i++)assert.equal(save.correct(i,false),3)
  assert.equal(save.collect(),true)
  assert.equal(stats(save.current).coins,41)
  globalThis.localStorage=storage
})

test('el desament de la v0.2 obre els cistells i cada repte es premia una vegada',()=>{
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,muted:true,help:0}))
  const save=new Save()
  assert.equal(save.current.baskets,0)
  assert.deepEqual(stats(save.current),{xp:60,level:2,coins:20})
  const count=[0,0,0,0,0,0,-1,-1]
  const compare=[0,0,0,1,1,1,1,1]
  const share=[0,1,0,1,0,1,0,1]
  assert.equal(save.finishBasket(1,compare),false)
  assert.equal(save.finishBasket(0,[0,0,0,0,0,0,0,-1]),false)
  assert.equal(save.finishBasket(0,count),false)
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,baskets:0,garden:3,workshop:3,market:3}))
  const before=stats(new Save().current)
  assert.equal(save.finishBasket(0,count),3)
  assert.equal(new Save().finishBasket(0,count),false)
  assert.equal(new Save().finishBasket(1,compare),3)
  assert.equal(save.finishBasket(2,share),3)
  assert.equal(save.finishBasket(2,share),false)
  for(let i=3;i<basketRounds.length;i++){
    const round=basketRounds[i]
    const placements=round.targets.flatMap((target,j)=>Array(target).fill(j))
    while(placements.length<round.stock)placements.push(-1)
    assert.ok(save.finishBasket(i,placements))
  }
  assert.equal(stats(new Save().current).xp,before.xp+90)
  assert.equal(stats(new Save().current).coins,before.coins+33)
})

test('des del pont hi ha pas fins al cartell i al candau de la porta',()=>{
  const position=chestApproach.clone()
  const move=new Movement(position,()=>true,undefined,blocksForestGate)
  for(const goal of [forestCipher,forestGateApproach]){
    move.setTarget(goal)
    for(let i=0;i<600 && position.distanceTo(goal)>.05;i++)move.move(.03)
    assert.ok(position.distanceTo(goal)<.08)
  }
  move.dispose()
})

test('el jardí i el taller es desbloquegen en ordre i no dupliquen recompenses',()=>{
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,baskets:3,help:0}))
  const save=new Save()
  assert.equal(save.current.garden,0)
  assert.equal(save.finishChapter('workshop',0,'triangle'),false)
  assert.equal(save.finishChapter('garden',0,1),false)
  for(const [i,choice] of garden.map(round=>round.answer).entries()) assert.equal(save.finishChapter('garden',i,(i===1||i===2)?patternAnswer(i,save.current.variant):choice),3)
  assert.equal(save.finishChapter('garden',2,0),false)
  assert.equal(save.finishChapter('workshop',0,'triangle',45),3)
  assert.equal(save.finishChapter('workshop',1,'square',0),false)
  assert.equal(save.finishChapter('workshop',1,'square',135),3)
  assert.equal(save.finishChapter('workshop',2,'triangle',180),false)
  assert.equal(save.finishChapter('workshop',2,'triangle',90),3)
  for(let i=3;i<workshop.length;i++)assert.ok(save.finishChapter('workshop',i,workshop[i].shape,workshop[i].angle))
  assert.deepEqual(stats(new Save().current),{xp:300,level:6,coins:101})
})

test('el mercat recupera una partida de la v0.4 i valida l’import exacte de cada compra',()=>{
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,baskets:3,garden:3,workshop:2}))
  assert.equal(new Save().finishChapter('market',0,4),false)
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,baskets:3,garden:3,workshop:3}))
  const save=new Save()
  assert.equal(save.current.market,0)
  assert.equal(save.finishChapter('market',0,3),false)
  assert.equal(save.finishChapter('market',0,5),false)
  assert.equal(save.finishChapter('market',0,4),false)
  assert.equal(save.finishChapter('market',0,4.5),3)
  assert.equal(new Save().finishChapter('market',1,7),3)
  assert.equal(save.finishChapter('market',2,10),3)
  assert.equal(save.finishChapter('market',2,10),false)
  for(let i=3;i<chapterSize.market;i++)assert.ok(save.finishChapter('market',i,marketTarget(i)))
  assert.deepEqual(stats(new Save().current),{xp:330,level:6,coins:98})
})


test('el mapa desbloqueja pantalles en ordre i conserva la regió de la partida antiga',()=>{
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,baskets:3,region:'garden',trailPosition:[-2,-32]}))
  const save=new Save()
  assert.equal(save.current.region,'garden')
  assert.deepEqual(visibleStages(save.current),['forest','roures','garden'])
  save.setRegion('workshop')
  assert.equal(save.current.region,'garden')
  for(const [i,answer] of garden.map(round=>round.answer).entries()) assert.ok(save.finishChapter('garden',i,(i===1||i===2)?patternAnswer(i,save.current.variant):answer))
  assert.deepEqual(visibleStages(save.current),['forest','roures','garden','workshop'])
  save.setRegion('workshop')
  assert.equal(new Save().current.region,'workshop')
})

test('la caminada del mapa arriba als destins i funciona en els dos sentits',()=>{
  const path=stagePath('forest','market')
  assert.deepEqual(sampleJourney(path,0),stagePoint('forest'))
  assert.deepEqual(sampleJourney(path,1),stagePoint('market'))
  assert.notDeepEqual(sampleJourney(path,.5),stagePoint('forest'))
  const reverse=stagePath('market','forest')
  assert.deepEqual(reverse,[...path].reverse())
  assert.deepEqual(sampleJourney(reverse,1),stagePoint('forest'))
})

test('el mapa desplega les parades de sud a nord amb espai constant',()=>{
  for(const story of [[],['fil-del-llac']]){
    const route=storyStages({story})
    const {stops,height}=mapLayout(route)
    assert.deepEqual(stops.map(stop=>stop.id),route)
    assert.ok(height>1200)
    assert.ok(stops[0].y>stops.at(-1).y)
    for(let i=1;i<stops.length;i++){
      assert.equal(stops[i-1].y-stops[i].y,76)
      assert.notEqual(stops[i-1].side,stops[i].side)
    }
    const viewport=468
    const offset=mapScrollTop(stops[7].y,viewport,height)
    assert.equal(stops.filter(({y})=>y>=offset&&y<=offset+viewport).length,6)
    assert.equal(mapScrollTop(stops[0].y,420,height),height-420)
    assert.equal(mapScrollTop(stops.at(-1).y,420,height),0)
  }
})

test('el viatge il·lustrat arriba exactament a la parada triada en tots dos sentits',()=>{
  const {stops}=mapLayout(storyStages({story:[]}))
  const there=mapTravelStops(stops,'garden','tower'),back=mapTravelStops(stops,'tower','garden')
  assert.deepEqual(back,[...there].reverse())
  assert.deepEqual(mapTravelPoint(there,0),[there[0].x,there[0].y])
  assert.deepEqual(mapTravelPoint(there,1),[back[0].x,back[0].y])
  for(let i=0;i<=20;i++){
    const p=mapTravelPoint(there,i/20),q=mapTravelPoint(back,1-i/20)
    assert.ok(Math.hypot(p[0]-q[0],p[1]-q[1])<1e-7)
  }
  assert.deepEqual(mapTravelStops(stops,'invalid','forest'),[])
})

test('cada excursionista té activitats pròpies i totes les poses tornen suaument al repòs',()=>{
  for(const [id,character] of Object.entries(hikers)){
    assert.equal(character.actions.length,5)
    for(const action of ['look','greet','cheer',...character.actions]){
      const t=hikerActions[action].seconds
      const neutral=hikerPose(id,'idle',0,13)
      const before=hikerPose(id,action,0,13)
      const after=hikerPose(id,action,t,13)
      for(const key of ['head','left','right','lift','body','turn','leftElbow','rightElbow']){
        assert.ok(Math.abs(before[key]-neutral[key])<1e-9,id+' '+action+' entrada')
        assert.ok(Math.abs(after[key]-neutral[key])<1e-9,id+' '+action+' sortida')
      }
      const middle=hikerPose(id,action,t/2,13)
      assert.ok(middle.weight>.95)
    }
  }
})

test('els excursionistes saluden en apropar-se i celebren quan es reprèn l’escena',()=>{
  const hiker=new HikerBehaviour('marti')
  hiker.update(.1,2,-.9,0,false)
  assert.equal(hiker.action,'greet')
  const before=hiker.update(.6,2.5,-.9,0,false)
  assert.ok(before.turn<0)
  hiker.celebrate()
  assert.equal(hiker.action,'greet')
  assert.ok(hiker.celebrating)
  const transition=hiker.update(.001,2.5,-.9,0,false)
  assert.equal(hiker.action,'cheer')
  assert.ok(Math.abs(transition.right-before.right)<.01)
  assert.ok(hiker.update(.45,2.5,-.9,0,false).lift>.04)
  hiker.update(2,2.5,0,0,false)
  assert.equal(hiker.action,'idle')
  hiker.update(.5,2.5,0,0,false)
  assert.equal(hiker.action,'idle')
  hiker.update(.1,3.1,0,0,false)
  hiker.update(.1,2.2,1,0,false)
  assert.equal(hiker.action,'greet')
})

test('els excursionistes apareixen ocupats a la parada nova sense endur-se la celebració',()=>{
  const marti=new HikerBehaviour('marti'),martina=new HikerBehaviour('martina')
  marti.arrive(0);martina.arrive(0)
  assert.equal(marti.pose(false).prop,'map')
  assert.equal(martina.pose(false).prop,'rope')
  for(const hiker of [marti,martina]){
    hiker.celebrate()
    hiker.arrive(1)
    assert.equal(hiker.action,'search')
    assert.equal(hiker.celebrating,false)
    assert.ok(hiker.pose(false).down>.8)
    hiker.arrive(2)
    assert.equal(hiker.pose(false).prop,'rope')
  }
})

test('els gestos autònoms són variats i el moviment reduït evita els salts',()=>{
  for(const id of ['marti','martina']){
    const hiker=new HikerBehaviour(id)
    const seen=new Set()
    for(let i=0;i<1500;i++){
      const pose=hiker.update(.1,5,0,Math.floor(i/500),false)
      assert.ok(Number.isFinite(pose.head))
      if(hiker.action!=='idle')seen.add(hiker.action)
    }
    assert.equal(seen.size,6)
    const reduced=hikerPose(id,'cheer',.35,18,0,true)
    assert.equal(reduced.lift,0)
    assert.equal(reduced.blink,0)
  }
})

const fireflyStones=[{x:0,y:0},{x:4,y:0},{x:4,y:-5}]
const makeSwarm=(progress=0)=>new StoneFireflies(fireflyStones,[[{x:2,y:1}],[{x:5,y:-3}]],progress)

test('les cuques volten només la pedra del repte pendent',()=>{
  assert.equal(fireflyCount,12)
  for(let i=0;i<fireflyStones.length;i++){
    const swarm=makeSwarm(i)
    const near=swarm.swarm(0)
    assert.equal(near.length,fireflyCount)
    assert.notDeepEqual(near,swarm.swarm(.5))
    for(const bug of near){
      assert.ok(Math.hypot(bug.x-fireflyStones[i].x,bug.y-fireflyStones[i].y)<.75)
      assert.ok(bug.height>1.25)
    }
  }
})

test('en activar la pedra, les cuques agafen el revolt del camí i arriben a la següent',()=>{
  const swarm=makeSwarm()
  const first=swarm.swarm(0)
  swarm.update(1,0,false)
  assert.deepEqual(swarm.swarm(0),first)
  swarm.update(1,2.8,false)
  const flying=swarm.swarm(2.8)
  assert.ok(flying.every(bug=>bug.x>.55&&bug.x<3.65&&bug.y>0&&bug.height>1.25))
  assert.equal(swarm.burst(0),1)
  swarm.update(1,2.8,false)
  assert.deepEqual(swarm.swarm(5.6),makeSwarm(1).swarm(5.6))
})

test('les cuques dels molins i les missions amb sortida no acceleren l’última travessa',()=>{
  const stones=[...fireflyStones,{x:10,y:-5}]
  const paths=[[{x:2,y:1}],[{x:5,y:-3}],[{x:7,y:-7}]]
  const make=(progress=2,discovery=false)=>new StoneFireflies(stones,paths,progress,discovery)
  for(const discovery of [false,true]){
    const swarm=make(2,discovery)
    const duration=5.6 // six-unit route, with the old third-leg regression at 1.25 s
    const before=swarm.swarm(0)
    swarm.update(3,0,false)
    assert.deepEqual(swarm.swarm(0),before)
    swarm.update(3,1.25,false)
    assert.ok(swarm.swarm(1.25).every(bug=>bug.x<7),'third leg still travelling after the old timeout')
    swarm.update(3,1.55,false)
    assert.ok(swarm.swarm(2.8).every(bug=>bug.x>4.5&&bug.x<9),'third leg along the authored route')
    swarm.update(3,duration-2.8,false)
    assert.deepEqual(swarm.swarm(duration),make(3,discovery).swarm(duration))
    const reduced=make(2,discovery)
    reduced.update(3,0,true)
    assert.deepEqual(reduced.swarm(0),make(3,discovery).swarm(0))
  }
  const long=[{x:0,y:0},{x:1,y:0},{x:2,y:0},{x:22,y:0}]
  const swarm=new StoneFireflies(long,[[],[],[]],2)
  swarm.update(3,5.6,false)
  assert.ok(swarm.swarm(5.6).every(bug=>bug.x<15),'longer routes get longer time rather than faster speed')
})

test('el moviment reduït col·loca les cuques a la nova pedra immediatament',()=>{
  const swarm=makeSwarm(1)
  swarm.update(2,0,true)
  assert.deepEqual(swarm.swarm(0),makeSwarm(2).swarm(0))
})

test('les pedres desades segueixen enceses i la recompensa espera el comiat de les cuques',()=>{
  const swarm=makeSwarm(2)
  assert.equal(swarm.burst(0),1)
  assert.equal(swarm.burst(1),1)
  let rewards=0
  swarm.afterLighting(()=>rewards++)
  swarm.update(3,.1,false)
  assert.ok(swarm.burst(2)<1)
  assert.equal(swarm.swarm(.1).length,fireflyCount)
  swarm.finish()
  assert.equal(rewards,0)
  swarm.update(3,2,false)
  assert.equal(swarm.swarm(2).length,0)
  swarm.finish()
  swarm.finish()
  assert.equal(rewards,1)
})


test('els reptes de cada diorama són accessibles pel seu recorregut',()=>{
  for(const region of regionIds){
    const route=levelRoute(region)
    assert.ok(onLevelPath(region,...levelEntrance(region)))
    assert.ok(onLevelPath(region,...levelExit(region)))
    for(let i=0;i<chapterSize[region];i++)assert.ok(onLevelPath(region,...levelStop(region,i)))
    for(const north of [false,true]){
      const [x,y]=levelArrival(region,north)
      const [mx,my]=north?levelExit(region):levelEntrance(region)
      assert.ok(onLevelPath(region,x,y))
      assert.ok(Math.hypot(x-mx,y-my)>1.15)
    }
    for(let i=1;i<route.length;i++){
      const [x,y]=route[i-1], [nx,ny]=route[i]
      for(let j=0;j<20;j++)assert.ok(onLevelPath(region,x+(nx-x)*j/20,y+(ny-y)*j/20))
    }
    assert.equal(onLevelPath(region,10,10),false)
  }
})

test('desar i reiniciar mantenen els ajustos i la partida anterior si falla el desament',()=>{
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,baskets:3,garden:2,region:'garden',muted:true}))
  const save=new Save()
  assert.equal(save.saveNow(),true)
  assert.equal(new Save().current.garden,2)
  const storage=globalThis.localStorage
  try {
    globalThis.localStorage={getItem:storage.getItem,setItem:()=>{throw new Error('quota')}}
    assert.equal(save.saveNow(),false)
    assert.equal(save.restart(),false)
    assert.equal(save.current.garden,2)
    assert.equal(save.current.region,'garden')
  } finally {
    globalThis.localStorage=storage
  }
  assert.equal(save.restart(),true)
  const restored=new Save().current
  assert.equal(restored.muted,true)
  assert.equal(restored.region,null)
  assert.equal(restored.garden,0)
  assert.equal(restored.solved,0)
  assert.ok(restored.story.includes('fil-del-llac'))
  assert.deepEqual(stats(restored),{level:1,xp:0,coins:0})
})


test('la migració conserva els desbloquejos i el total de recompenses',()=>{
  memory.set(key,JSON.stringify({version:1,solved:3,reward:true,baskets:3,garden:3,workshop:3,market:3,region:'market'}))
  const save=new Save()
  assert.equal(save.current.region,'market')
  assert.equal(save.current.solved,challengeCount)
  assert.equal(save.current.market,chapterSize.market)
  assert.deepEqual(stats(save.current),{xp:300,level:6,coins:80})
  assert.ok(save.saveNow())
  assert.deepEqual(stats(new Save().current),{xp:300,level:6,coins:80})
})

test('l’hort es desbloqueja després del mercat i desa les sis collites sense duplicar premis',()=>{
  memory.set(key,JSON.stringify({version:2,solved:7,reward:true,baskets:6,garden:6,workshop:6,market:5}))
  const save=new Save()
  assert.equal(save.finishChapter('orchard',0,8),false)
  assert.ok(save.finishChapter('market',5,marketTarget(5)))
  const before=stats(save.current)
  assert.ok(visibleStages(save.current).includes('orchard'))
  save.setRegion('orchard')
  for(const [i,answer] of [23,14,7,4,29,6].entries()){
    assert.equal(save.finishChapter('orchard',i,0),false)
    assert.ok(save.finishChapter('orchard',i,answer))
    assert.equal(save.finishChapter('orchard',i,answer),false)
  }
  const restored=new Save().current
  assert.equal(restored.region,'orchard')
  assert.equal(restored.orchard,6)
  assert.equal(stats(restored).xp,before.xp+90)
  assert.equal(stats(restored).coins,before.coins+33)
  assert.deepEqual(sampleJourney(stagePath('market','orchard'),1),stagePoint('orchard'))
})

test('els companys es recuperen del progrés i segueixen la Bruna pel pont',()=>{
  const start=places.garden.clone()
  const trail=new CompanionTrail(start,(x,y)=>walkable(x,y,true),Math.PI)
  assert.deepEqual(companionsAt({garden:0,orchard:0,baskets:0}),[])
  assert.deepEqual(companionsAt({garden:chapterSize.garden,orchard:0,baskets:0}),['roc'])
  const party=companionsAt({garden:chapterSize.garden,orchard:chapterSize.orchard,baskets:basketRounds.length})
  assert.deepEqual(party,['roc','gla'])
  trail.setCompanions(party)
  trail.update(start)
  const move=new Movement(start,()=>true)
  move.setTarget(spawn)
  for(let i=0;i<450;i++){
    move.move(.02)
    trail.update(start,.02)
    for(const [,pose] of trail.entries()){
      assert.ok(walkable(pose.point.x,pose.point.y,true))
    }
  }
  const [roc,gla]=trail.entries().map(([,pose])=>pose)
  assert.ok(roc.point.x>2&&gla.point.x>2)
  assert.ok(Math.hypot(roc.point.x-gla.point.x,roc.point.y-gla.point.y)>.7)
  assert.ok(!roc.moving&&!gla.moving)
})

test('en aturar-se la Bruna, els companys caminen fins als seus costats i reprenen el camí',()=>{
  const valid=(x,y)=>Math.abs(x)<1.2
  const p={x:0,y:0}
  const trail=new CompanionTrail(p,valid)
  trail.setCompanions(['roc','gla'])
  trail.update(p)
  const tick=()=>{
    const before=trail.entries()
    trail.update(p,.02,true)
    for(const [i,[,pose]] of trail.entries().entries()){
      assert.ok(valid(pose.point.x,pose.point.y))
      const from=before[i][1].point
      assert.ok(Math.hypot(pose.point.x-from.x,pose.point.y-from.y)<=.091)
    }
  }
  for(let i=0;i<80;i++){p.y+=.07;tick()}
  for(let i=0;i<4;i++)tick()
  assert.ok(trail.entries().every(([,pose])=>pose.point.x===0))
  for(let i=0;i<65;i++)tick()
  const [roc,gla]=trail.entries().map(([,pose])=>pose)
  assert.ok(roc.point.x<-.45&&gla.point.x>.40)
  assert.ok([roc,gla].every(pose=>!pose.moving&&Math.hypot(pose.point.x,pose.point.y-p.y)<.63))
  for(let i=0;i<100;i++){p.y+=.07;tick()}
  assert.ok(trail.entries().every(([,pose])=>pose.moving&&Math.abs(pose.point.x)<.001))
})

test('en un pas estret, els companys s’acosten sense sortir del camí ni trepitjar-se',()=>{
  const valid=x=>Math.abs(x)<.41
  const p={x:0,y:0}
  const trail=new CompanionTrail(p,valid)
  trail.setCompanions(['roc','gla'])
  trail.update(p)
  for(let i=0;i<80;i++){p.y+=.07;trail.update(p,.02)}
  for(let i=0;i<70;i++){
    trail.update(p,.02)
    const [roc,gla]=trail.entries().map(([,pose])=>pose)
    assert.ok(valid(roc.point.x)&&valid(gla.point.x))
    assert.ok(roc.point.y-gla.point.y>.59)
  }
  const [roc,gla]=trail.entries().map(([,pose])=>pose)
  assert.ok(!roc.moving&&!gla.moving&&p.y-roc.point.y<.63&&p.y-gla.point.y<1.26)
})

test('el grup s’atura a esquerra i dreta de la càmera encara que vingui de costat',()=>{
  const view=.58,cos=Math.cos(view),sin=Math.sin(view)
  const p={x:0,y:0}
  const trail=new CompanionTrail(p,()=>true,Math.PI/2+view,view)
  trail.setCompanions(['roc','gla'])
  trail.update(p)
  for(let i=0;i<85;i++){p.x+=cos*.07;p.y-=sin*.07;trail.update(p,.02)}
  for(let i=0;i<80;i++){
    trail.update(p,.02)
    for(const [,pose] of trail.entries())assert.ok(Math.hypot(pose.point.x-p.x,pose.point.y-p.y)>.33)
  }
  const [[,roc],[,gla]]=trail.entries()
  assert.ok(!roc.moving&&!gla.moving)
  const offset=pose=>({right:(pose.point.x-p.x)*cos-(pose.point.y-p.y)*sin,depth:(pose.point.x-p.x)*sin+(pose.point.y-p.y)*cos})
  assert.ok(offset(roc).right<-.45&&offset(gla).right>.40)
  assert.ok([roc,gla].every(pose=>Math.abs(offset(pose).depth)<.08))
})

test('Administració obre totes les pantalles publicades pendents o completades',()=>{
  const base=testProgress('forest',false,{variant:1,muted:true})
  const before=JSON.stringify(base)
  assert.equal(adventurePreviewStages.length,16)
  assert.deepEqual(adventurePreviewStages.slice(0,7),['forest','garden','workshop','market','orchard','football','tower'])
  for(const stage of adventurePreviewStages){
    const pending=adventurePreview(stage,false,base),done=adventurePreview(stage,true,base)
    assert.ok(stageAvailable(stage,pending)&&stageAvailable(stage,done),stage)
    if(stage==='forest'){
      assert.equal(pending.solved,0)
      assert.equal(done.transformations[forestGate.id].completed.length,2)
    }else{
      assert.equal(pending[stage],0)
      assert.equal(done[stage],chapterSize[stage])
    }
  }
  assert.equal(JSON.stringify(base),before)
})

test('els companys comencen i es queden al recorregut en entrar a un diorama',()=>{
  for(const region of regionIds)for(const north of [false,true]){
    const [x,y]=levelArrival(region,north)
    const valid=(px,py)=>onLevelPath(region,px,py)
    const trail=new CompanionTrail({x,y},valid,north?0:Math.PI)
    trail.setCompanions(['roc','gla'])
    trail.update({x,y})
    const [roc,gla]=trail.entries().map(([,pose])=>pose)
    assert.ok(valid(roc.point.x,roc.point.y)&&valid(gla.point.x,gla.point.y))
    assert.ok(Math.hypot(roc.point.x-gla.point.x,roc.point.y-gla.point.y)>.4)
  }
})

test('el pont manté un marge als costats i les ribes transitables són sobre l’aigua',()=>{
  const center=river(bridgeZ)
  for(const side of [-1,1]){
    assert.ok(onBridge(center,bridgeZ+side*.55))
    assert.equal(walkable(center,bridgeZ+side*.65,true),false)
    assert.equal(walkable(center,bridgeZ+side*bridgeDeckHalfWidth,true),false)
    assert.equal(onBridge(center+side*(bridgeDeckHalfLength+.01),bridgeZ),false)
  }
  for(let z=-7;z<=7;z+=.1){
    for(let x=river(z)-2.6;x<=river(z)+2.6;x+=.1){
      if(walkable(x,z,true))assert.ok(walkingHeight(x,z,true)>waterHeight)
    }
  }
  const walker=new Movement(new Vector2(center,bridgeZ),()=>true)
  walker.joystick.set(-Math.sin(Math.atan2(13.5,19)),Math.cos(Math.atan2(13.5,19)))
  for(let i=0;i<40;i++)walker.move(.04)
  assert.ok(onBridge(walker.position.x,walker.position.y))
  assert.ok(walker.position.y>bridgeZ+.3)
  walker.dispose()
})

test('els intents i les monedes es conserven en reprendre una partida',()=>{
  memory.set(key,JSON.stringify({version:2,solved:1,challengeCoins:1}))
  const save=new Save()
  assert.equal(stats(save.current).coins,1)
  assert.equal(save.correct(1,false),3)
  assert.equal(save.miss('bridge',2),true)
  assert.equal(new Save().correct(2,false),2)
  assert.equal(save.miss('bridge',2),false)
  assert.equal(save.miss('bridge',3),true)
  assert.equal(save.miss('bridge',3),true)
  assert.equal(save.correct(3,true),1)
  for(let i=0;i<4;i++)assert.equal(save.miss('bridge',4),true)
  assert.equal(new Save().correct(4,true),0)
  assert.equal(save.correct(4,true),false)
  assert.equal(stats(save.current).coins,7)
  assert.equal(save.current.solved,5)
  assert.equal(new Save().current.misses.bridge,0)
})

test('les proves manipulables també descompten els errors abans del premi',()=>{
  memory.set(key,JSON.stringify({version:2,solved:7,reward:true,baskets:6}))
  const save=new Save()
  assert.equal(save.miss('workshop',0),false)
  assert.equal(save.miss('garden',0),true)
  assert.equal(save.finishChapter('garden',0,garden[0].answer),2)
  assert.equal(save.finishChapter('garden',1,patternAnswer(1,save.current.variant)),3)
  assert.equal(stats(new Save().current).coins,40)
  assert.ok(save.restart())
  assert.equal(new Save().current.misses.garden??0,0)
})

test('en reiniciar canvien els problemes del pont i en reprendre es mantenen',()=>{
  memory.clear()
  const save=new Save()
  for(let i=0;i<12;i++){
    const previous=save.current.variant
    assert.equal(new Save().current.variant,previous)
    assert.ok(save.restart())
    assert.notEqual(save.current.variant,previous)
    assert.notEqual(activityAt(0,false,save.current.variant).prompt,activityAt(0,false,previous).prompt)
  }
  for(let variant=0;variant<variantCount;variant++)for(const guided of [true,false]){
    for(let i=0;i<challengeCount;i++){
      const round=activityAt(i,guided,variant)
      assert.equal(round.kind,activityAt(i,guided).kind)
      assert.equal(round.options.length,3)
      assert.equal(new Set(round.options).size,3)
      assert.equal(round.answer,round.model.from+(round.model.operation==='+'?1:-1)*round.model.change)
      assert.ok(round.options.includes(round.answer))
    }
  }
})

test('un toc segueix els revolts i la Bruna llisca quan topa amb una vora',()=>{
  for(const id of regionIds){
    const [x,y]=levelArrival(id,false)
    const [hx,hy]=levelHouse(id)
    const route=routeClick(id,{x,y},{x:hx,y:hy})
    assert.ok(route.length>0)
    assert.ok(Math.hypot(route.at(-1).x-hx,route.at(-1).y-hy)<.001)
    for(let i=1;i<route.length;i++)for(let f=0;f<=1;f+=.1){
      const a=route[i-1],b=route[i]
      assert.ok(onLevelPath(id,a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f))
    }
    const point=slideAlongPath('garden',{x:-4.12,y:2},-.14,0,1)
    assert.ok(point.y<2)
    assert.ok(onLevelPath('garden',point.x,point.y))
    assert.ok(Math.hypot(point.x+4.12,point.y-2)<=.141)
  }
})

test('un toc lateral al camí no obliga a tornar al centre a les sis primeres aventures',()=>{
  for(const id of ['garden','workshop','market','orchard','football','tower']){
    const [x,y]=levelArrival(id,false)
    const from={x,y},to={x:x+.2,y:y+.15}
    assert.ok(onLevelPath(id,to.x,to.y),id)
    assert.deepEqual(routeClick(id,from,to),[to],id)
  }
})

test('la porta del prototip de la vall és dins el camí i es pot assolir',()=>{
  const from=levelArrival('garden',false),to={x:2.15,y:-3.75}
  assert.ok(onLevelPath('garden',to.x,to.y))
  const route=routeClick('garden',{x:from[0],y:from[1]},to)
  assert.ok(route.length>0)
  assert.ok(Math.hypot(route.at(-1).x-to.x,route.at(-1).y-to.y)<.01)
})

test('la porta de la plaça renovada és accessible des de les parades',()=>{
 const target={x:2.5,y:-5.15}
 assert.ok(onLevelPath('market',target.x,target.y,true))
 for(const [x,y] of [levelArrival('market',false),...[0,1,2].map(i=>levelStation('market',i))]){
  const route=routeClick('market',{x,y},target,true)
  assert.ok(route.length>0)
  assert.ok(Math.hypot(route.at(-1).x-target.x,route.at(-1).y-target.y)<.01)
 }
})

test('el camí del turó renovat connecta les parades, la botiga i la sortida',()=>{
 const targets=[...[0,1,2].map(i=>levelStation('workshop',i)),[-3.2,-5.1],levelExit('workshop')]
 let [x,y]=levelArrival('workshop',false)
 for(const [tx,ty] of targets){
  assert.ok(onLevelPath('workshop',tx,ty,true),JSON.stringify({tx,ty}))
  const route=routeClick('workshop',{x,y},{x:tx,y:ty},true)
  assert.ok(route.length>0)
  assert.ok(Math.hypot(route.at(-1).x-tx,route.at(-1).y-ty)<.01)
  for(const point of route){
   const steps=Math.max(1,Math.ceil(Math.hypot(point.x-x,point.y-y)/.01))
   for(let i=0;i<=steps;i++)assert.ok(onLevelPath('workshop',x+(point.x-x)*i/steps,y+(point.y-y)*i/steps,true))
   x=point.x;y=point.y
  }
 }
})

test('l’hort renovat conserva l’accés a les parades, al sudoku i a la botiga',()=>{
 const targets=[[-1.65,3.3],levelStation('orchard',1),[1.05,-3.05],sudokuStop,[3.35,-4.05],levelExit('orchard')]
 let [x,y]=levelArrival('orchard',false)
 for(const [tx,ty] of targets){
  assert.ok(onLevelPath('orchard',tx,ty,true),JSON.stringify({tx,ty}))
  const route=routeClick('orchard',{x,y},{x:tx,y:ty},true)
  assert.ok(route.length>0)
  assert.ok(Math.hypot(route.at(-1).x-tx,route.at(-1).y-ty)<.01)
  for(const point of route){
   const steps=Math.max(1,Math.ceil(Math.hypot(point.x-x,point.y-y)/.01))
   for(let i=0;i<=steps;i++)assert.ok(onLevelPath('orchard',x+(point.x-x)*i/steps,y+(point.y-y)*i/steps,true))
   x=point.x;y=point.y
  }
 }
})

test('la clariana renovada connecta les parades, la botiga i la sortida',()=>{
 const targets=[...[0,1,2].map(i=>levelStation('football',i)),[2.55,-4.5],levelExit('football')]
 let [x,y]=levelArrival('football',false)
 for(const [tx,ty] of targets){
  assert.ok(onLevelPath('football',tx,ty,true),JSON.stringify({tx,ty}))
  const route=routeClick('football',{x,y},{x:tx,y:ty},true)
  assert.ok(route.length>0)
  assert.ok(Math.hypot(route.at(-1).x-tx,route.at(-1).y-ty)<.01)
  for(const point of route){
   const steps=Math.max(1,Math.ceil(Math.hypot(point.x-x,point.y-y)/.01))
   for(let i=0;i<=steps;i++)assert.ok(onLevelPath('football',x+(point.x-x)*i/steps,y+(point.y-y)*i/steps,true))
   x=point.x;y=point.y
  }
 }
})

test('la placeta renovada connecta les parades, la botiga i la sortida',()=>{
 const targets=[...[0,1,2].map(i=>levelStation('tower',i)),[3.05,-3.8],levelExit('tower')]
 let [x,y]=levelArrival('tower',false)
 for(const [tx,ty] of targets){
  assert.ok(onLevelPath('tower',tx,ty,true),JSON.stringify({tx,ty}))
  const route=routeClick('tower',{x,y},{x:tx,y:ty},true)
  assert.ok(route.length>0)
  assert.ok(Math.hypot(route.at(-1).x-tx,route.at(-1).y-ty)<.01)
  for(const point of route){
   const steps=Math.max(1,Math.ceil(Math.hypot(point.x-x,point.y-y)/.01))
   for(let i=0;i<=steps;i++)assert.ok(onLevelPath('tower',x+(point.x-x)*i/steps,y+(point.y-y)*i/steps,true))
   x=point.x;y=point.y
  }
 }
})

test('a la plaça renovada les bases de les parades són obstacles i la zona de l’antic banc queda lliure',()=>{
 const world=(px,py)=>({x:(px/1254-.5)*17.5,y:(py/1254-.5)*17.5})
 for(const [px,py] of [[920,608],[850,620],[920,402]]){
  const p=world(px,py)
  assert.equal(onLevelPath('market',p.x,p.y,true),false)
 }
 const freed=world(720,610)
 assert.equal(onLevelPath('market',freed.x,freed.y,true),true)
 assert.equal(sceneWalkable(market25D,freed.x,freed.y),true)
 const from=levelArrival('market',false),to={x:2.5,y:-5.15}
 const path=routeClick('market',{x:from[0],y:from[1]},to,true)
 assert.ok(path.length)
 let previous={x:from[0],y:from[1]}
 for(const point of path){
  for(let i=0;i<=30;i++)assert.ok(onLevelPath('market',previous.x+(point.x-previous.x)*i/30,previous.y+(point.y-previous.y)*i/30,true),JSON.stringify({previous,point,i}))
  previous=point
 }
})

test('les recompenses del cofre ja recollides es conserven a les partides antigues',()=>{
  memory.clear()
  memory.set(key,JSON.stringify({...testProgress('garden',false,{variant:0,muted:true}),reward:true}))
  const save=new Save(), coins=stats(save.current).coins
  assert.equal(save.current.reward,true)
  assert.equal(save.collect(),false)
  assert.equal(stats(new Save().current).coins,coins)
})

test('les parades avancen per parelles i totes les peces demanen un gir',()=>{
  assert.deepEqual(Array.from({length:6},(_,i)=>chapterStation(i)),[0,0,1,1,2,2])
  workshop.forEach((round,i)=>{
    assert.equal(chapterMatches('workshop',i,round.shape,0),false)
    assert.ok(chapterMatches('workshop',i,round.shape,round.angle))
  })
})

test('la pilota es desbloqueja amb el berenar i desa cada premi una vegada',()=>{
  const previous={version:2,solved:challengeCount,reward:true,garden:6,workshop:6,market:6,orchard:6,baskets:basketRounds.length-1,variant:1}
  memory.set(key,JSON.stringify(previous))
  const save=new Save()
  assert.equal(save.current.football,0)
  assert.equal(save.finishChapter('football',0,230),false)
  assert.ok(!visibleStages(save.current).includes('football'))
  memory.set(key,JSON.stringify({...previous,baskets:basketRounds.length}))
  save.refresh()
  assert.ok(visibleStages(save.current).includes('football'))
  const before=stats(save.current)
  save.setRegion('football')
  assert.equal(save.finishChapter('football',0,220),false)
  assert.equal(save.miss('football',0),true)
  const answers=Array.from({length:6},(_,i)=>footballRound(i,save.current.variant).answer)
  for(const [index,answer] of answers.entries()){
    assert.equal(new Save().finishChapter('football',index,answer),index===0?2:3)
    assert.equal(new Save().finishChapter('football',index,answer),false)
  }
  save.refresh()
  assert.equal(save.current.region,'football')
  assert.equal(save.current.football,6)
  assert.equal(stats(save.current).coins-before.coins,32)
  assert.equal(stats(save.current).xp-before.xp,90)
})

test('cada variant canvia les mesures i conserva una única resposta per pregunta',()=>{
  const heights=new Set()
  for(let variant=0;variant<variantCount;variant++){
    heights.add(footballRound(0,variant).answer)
    for(let i=0;i<6;i++){
      const round=footballRound(i,variant)
      if(round.measure){
        const known=round.measure.known.reduce((sum,value)=>sum+value,0)
        assert.equal(known+round.answer,round.measure.goal)
        assert.equal(round.answer%measureStep,0)
        assert.ok(round.answer>0&&round.answer<=measureLimit)
        assert.equal(round.options.length,0)
        continue
      }
      assert.equal(new Set(round.options).size,3)
      assert.equal(round.options.filter(answer=>chapterMatches('football',i,answer,0,variant)).length,1)
    }
  }
  assert.equal(heights.size,variantCount)
})


test('escala: 3.000 taulers resolubles, peces fixes, intercanvi i intruses',()=>{
  for(let i=0;i<6;i++)for(let seed=0;seed<500;seed++){
    const {initial,solution,stock,targets,fixed}=ladderRound(i,seed)
    assert.equal(targets.length,i===5?4:3)
    assert.equal(stock.length,[3,6,0,8,6,5][i])
    assert.equal(new Set([...stock,...initial.filter(Boolean)]).size,i===3?8:solution.length)
    assert.ok(ladderMatches(i,'escala:'+seed+':'+solution.join('')))
    assert.ok(!ladderMatches(i,'escala:'+seed+':'+initial.join('')))
    assert.ok(!ladderMatches(i,'escala:'+seed+':'+solution.map(()=>5).join('')))
    if(i===2)assert.equal(initial.filter((v,j)=>v!==solution[j]).length,2)
    if(i===1||i===3)assert.ok(ladderMatches(i,'escala:'+seed+':'+[...solution].reverse().join('')))
    if(fixed.some(Boolean)){
      const reversed=solution.map((_,j)=>solution[j^1])
      assert.ok(!ladderMatches(i,'escala:'+seed+':'+reversed.join('')))
    }
  }
})

test('escala: reprèn el progrés anterior i només premia un cop cada encert',()=>{
  memory.set(key,JSON.stringify({version:2,solved:challengeCount,reward:true,garden:6,workshop:6,market:6,orchard:6,baskets:basketRounds.length,variant:1,football:2,region:'football'}))
  for(let i=2;i<6;i++){
    const answer='escala:81:'+ladderRound(i,81).solution.join('')
    assert.equal(new Save().finishAssignedChapter('football',i,'escala:81:111111'),false)
    assert.equal(new Save().finishAssignedChapter('football',i,answer),3)
    assert.equal(new Save().finishAssignedChapter('football',i,answer),false)
    assert.equal(new Save().current.football,i+1)
  }
})

test('el rescat segueix la branca, la caiguda i el rebot abans de la recompensa',()=>{
  const start=footballRescueFrame(0)
  const branch=footballRescueFrame(3.71)
  const falling=footballRescueFrame(4.53)
  const caught=footballRescueFrame(5.6)
  assert.deepEqual(start.ball,ballInTree)
  assert.equal(branch.climb,1)
  assert.notEqual(branch.sway,0)
  assert.equal(falling.phase,4)
  assert.ok(falling.ball.y>ballInTree.y&&falling.ball.y<catchPoint.y)
  assert.ok(Math.hypot(caught.ball.x-catchPoint.x,caught.ball.y-catchPoint.y)<1e-9)
  assert.equal(caught.complete,false)
  assert.equal(footballRescueFrame(rescueDuration).caught,true)
  assert.equal(footballRescueFrame(rescueDuration).complete,true)
  assert.equal(footballRescueFrame(.65,true).complete,true)
  assert.ok(Math.abs(footballRescueFrame(.65,true).ball.y-catchPoint.y)<1e-9)
  assert.equal(footballCamera(0,'intro').blend,0)
  assert.ok(footballCamera(1,'intro').zoom>footballCamera(3,'intro').zoom)
})

test('la torre es desbloqueja amb en Marc i conserva els blocs i els premis',()=>{
  const earlier={version:2,solved:challengeCount,reward:true,garden:6,workshop:6,market:6,orchard:6,baskets:basketRounds.length,football:5,variant:4,region:'football'}
  memory.set(key,JSON.stringify({...earlier,tower:6}))
  let save=new Save()
  assert.equal(save.current.tower,0)
  assert.equal(save.finishChapter('tower',0,0),false)
  assert.ok(!visibleStages(save.current).includes('tower'))

  memory.set(key,JSON.stringify({...earlier,football:6}))
  save=new Save()
  const before=stats(save.current)
  assert.deepEqual(visibleStages(save.current).slice(-2),['football','tower'])
  save.setRegion('tower')
  assert.equal(save.finishChapter('tower',0,1),false)
  assert.equal(save.miss('tower',0),true)
  for(const [i,answer] of [0,1,17,8,4,5].entries()){
    assert.equal(new Save().finishChapter('tower',i,answer),i===0?2:3)
    assert.equal(new Save().finishChapter('tower',i,answer),false)
  }
  const restored=new Save().current
  assert.equal(restored.region,'tower')
  assert.equal(restored.tower,6)
  assert.equal(stats(restored).coins-before.coins,32)
  assert.equal(stats(restored).xp-before.xp,90)
})

test('les variants de la torre tenen tres opcions i una solució',()=>{
  for(let variant=0;variant<variantCount;variant++)for(let i=0;i<chapterSize.tower;i++){
    const round=towerRound(i,variant)
    assert.equal(new Set(round.options).size,3)
    assert.deepEqual(round.options.filter(answer=>chapterMatches('tower',i,answer,0,variant)),[round.answer])
  }
})

test('el banc recull totes les activitats i identifica les variants de la partida',()=>{
  const sections=questionBank(3)
  assert.equal(sections.length,33)
  assert.equal(sections.reduce((n,section)=>n+section.questions.length,0),
    challengeCount+basketRounds.length+sudokuCount+168+27+Object.values(chapterSize).reduce((n,count)=>n+count,0)+wordPuzzles.length-chapterSize.words)
  for(const section of sections)for(const question of section.questions){
    if(question.entries){
      assert.match(question.entries[0].label,/Variant 4 \(partida actual\)/)
      for(const entry of question.entries)assert.ok(entry.prompt&&entry.answer)
    }else assert.ok(question.prompt&&question.answer)
  }
  const bridge=sections[0].questions[0]
  assert.equal(bridge.entries.length,variantCount*2)
  assert.equal(bridge.entries[0].answer,String(activityAt(0,false,3).answer))
})

test('els bancals tenen una única solució en totes les variants',()=>{
  assert.ok(onLevelPath('orchard',...sudokuStop))
  for(let level=0;level<sudokuCount;level++)for(let variant=0;variant<variantCount;variant++){
    const {size,givens,solution}=sudokuPuzzle(level,variant)
    const board=[...givens]
    let solved=0
    function visit(i){
      if(i===board.length){solved++;assert.deepEqual(board,solution);return}
      if(board[i]>=0){visit(i+1);return}
      for(let n=0;n<size;n++){
        board[i]=n
        if(!sudokuConflict(size,board,i))visit(i+1)
      }
      board[i]=-1
    }
    visit(0)
    assert.equal(solved,1)
  }
})

test('el sudoku conserva les partides existents i premia cada bancal un sol cop',()=>{
  const previous={version:2,solved:challengeCount,reward:true,garden:6,workshop:6,market:6,orchard:6,baskets:basketRounds.length,football:6,tower:6,variant:3}
  memory.set(key,JSON.stringify(previous))
  const save=new Save()
  const before=stats(save.current)
  const first=sudokuPuzzle(0,3),next=sudokuPuzzle(1,3)
  assert.equal(save.current.sudoku,0)
  assert.equal(save.finishSudoku(1,next.solution),false)
  assert.equal(save.finishSudoku(0,first.givens),false)
  assert.equal(save.finishSudoku(0,first.solution),true)
  assert.equal(new Save().finishSudoku(0,first.solution),false)
  assert.equal(new Save().finishSudoku(1,next.solution),true)
  const after=new Save().current
  assert.equal(after.tower,6)
  assert.equal(after.sudoku,2)
  assert.equal(stats(after).coins-before.coins,6)
  assert.equal(stats(after).xp-before.xp,20)
})

test('administració permet provar qualsevol pantalla i manté intacte el desament habitual',()=>{
  memory.set(key,JSON.stringify({version:2,solved:1,reward:false,variant:2,muted:true}))
  const previous=memory.get(key)
  const player=new Save()
  for(const stage of testStages){
    const start=new Save(testProgress(stage,false,player.current))
    const end=new Save(testProgress(stage,true,player.current))
    for(const session of [start,end]){
      assert.equal(session.temporary,true)
      assert.equal(session.current.region,stage==='forest'?null:stage)
      assert.ok(visibleStages(session.current).includes(stage))
      assert.equal(session.current.challengeCoins,0)
      assert.equal(session.current.muted,true)
      assert.equal(session.current.variant,2)
      session.saveNow()
      session.mute(false)
      session.restart()
      assert.equal(memory.get(key),previous)
    }
    const setup=testProgress(stage,false,player.current)
    const completed=testProgress(stage,true,player.current)
    assert.equal(stage==='forest'?setup.solved:setup[stage],0)
    assert.equal(stage==='forest'?completed.solved:completed[stage],stage==='forest'?challengeCount:chapterSize[stage])
  }
  const own=new Save()
  assert.equal(own.current.solved,1)
  assert.equal(own.current.muted,true)
})

test('els senyals segueixen el desplaçament de la càmera sense variar de mida',()=>{
  for(const kind of ['entrance','exit','flag']){
    const first=trailBounds(kind,{x:73,y:160},57)
    const shifted=trailBounds(kind,{x:-9,y:48},57)
    assert.ok(Math.abs(first.x-shifted.x-82)<1e-9)
    assert.equal(first.y-shifted.y,112)
    assert.equal(first.width,shifted.width)
    assert.equal(first.height,shifted.height)
    assert.ok(shifted.x<0&&shifted.x+shifted.width>0)
  }
  assert.deepEqual([0,1,2].map(i=>flagState(0,i,false)),['active','waiting','waiting'])
  assert.deepEqual([0,1,2].map(i=>flagState(3,i,false)),['done','active','waiting'])
  assert.equal(flagState(6,2,true),'active')
  assert.equal(flagState(6,2,false),'done')
})

test('el pont obre la cruïlla i el cofre continua sent un premi opcional',()=>{
  memory.set(key,JSON.stringify({version:2,solved:challengeCount,story:['camins-nous']}))
  const save=new Save()
  assert.deepEqual(visibleStages(save.current),['forest','roures'])
  save.setRegion('garden')
  assert.equal(save.current.region,null)
  assert.equal(save.finishTransformation(groveZones.roures,'aglans','0,0,0,0,0,0,-1,-1'),3)
  assert.equal(save.finishTransformation(groveZones.roures,'cruilla','roure'),3)
  assert.equal(save.finishTransformation(groveZones.roures,'rierol','0,1,2,3'),3)
  save.seeStory('roc-company')
  assert.deepEqual(visibleStages(save.current),['forest','roures','garden'])
  save.setRegion('garden')
  assert.notEqual(save.finishChapter('garden',0,garden[0].answer),false)
  const restored=new Save()
  assert.equal(restored.current.region,'garden')
  assert.equal(restored.current.garden,1)
  assert.equal(restored.current.reward,false)
  const coins=stats(restored.current).coins
  assert.equal(restored.collect(),true)
  assert.equal(new Save().collect(),false)
  assert.equal(stats(new Save().current).coins,coins+20)
})

test('la recreativa desa els taulers per separat i premia cada ronda una vegada',()=>{
  const previous={version:2,solved:challengeCount,reward:false,garden:6,workshop:6,market:6,orchard:0,variant:3}
  memory.set(key,JSON.stringify(previous))
  const save=new Save()
  const balance=stats(save.current).coins
  const playable=arcadePuzzle(0,0)
  const cell=playable.givens.indexOf(-1)
  assert.equal(save.finishArcade(0,0,playable.givens),false)
  assert.equal(save.beginArcade('orchard',0,0),true)
  assert.equal(stats(save.current).coins,balance-1)
  assert.equal(save.plantArcade(0,0,playable.givens.findIndex(v=>v>=0),1),null)
  assert.equal(save.plantArcade(0,0,cell,playable.solution[cell])[cell],playable.solution[cell])
  const reopened=new Save()
  assert.equal(reopened.current.arcadeDrafts[0][cell],playable.solution[cell])
  assert.equal(stats(reopened.current).coins,balance-1)
  assert.equal(reopened.beginArcade('orchard',0,0),true)
  assert.equal(stats(reopened.current).coins,balance-1)
  assert.deepEqual(reopened.resetArcadeDraft(0,0),playable.givens)
  assert.equal(new Save().current.arcadeDrafts[0],null)
  assert.equal(new Save().current.arcadeTickets['orchard:0'],0)
  assert.equal(stats(new Save().current).coins,balance-1)
  assert.equal(reopened.finishArcade(0,0,playable.solution)?.coins,3)
  assert.equal(save.finishArcade(0,0,playable.solution),false)
  assert.notDeepEqual(arcadePuzzle(0,1).givens,playable.givens)
  const second=new Save()
  assert.equal(second.current.arcadeDrafts[0],null)
  assert.equal(second.beginArcade('orchard',1,0),true)
  assert.equal(second.finishArcade(1,0,arcadePuzzle(1,0).solution)?.coins,3)
  const final=new Save()
  assert.equal(stats(final.current).coins,balance+5)
  assert.equal(final.current.sudoku,0)
  assert.equal(final.current.orchard,0)
  assert.equal(final.current.baskets,0)
  const testSave=new Save(testProgress('orchard',false,final.current))
  assert.equal(testSave.beginArcade('orchard',0,0),true)
  assert.equal(testSave.finishArcade(0,0,playable.solution)?.coins,3)
  assert.deepEqual(new Save().current.arcadeRounds,[1,1])
})


test('la decoració conserva el cost de compra, els marcs i el projector',()=>{
  const trial=testProgress('orchard',false,{variant:0,muted:true})
  memory.set(key,JSON.stringify({...trial,arcadeRounds:[90,0]}))
  let save=new Save()
  const start=stats(save.current).coins
  assert.equal(save.placeDecor('wall-left','huntrx'),false)
  assert.equal(save.buyDecor('huntrx'),true)
  assert.equal(save.buyDecor('huntrx'),false)
  assert.equal(save.buyDecor('barca-shirt'),true)
  assert.equal(save.buyDecor('projector'),true)
  assert.equal(stats(save.current).coins,start-12-24-38)
  assert.equal(save.placeDecor('desk','huntrx'),false)
  assert.equal(save.placeDecor('wall-left','huntrx'),true)
  assert.equal(save.placeDecor('wall-middle','huntrx'),true)
  assert.equal(save.current.decoration.placed['wall-left'],undefined)
  assert.equal(save.placeDecor('wall-left','barca-shirt'),true)
  assert.equal(save.useProjector('galaxy'),false)
  assert.equal(save.placeDecor('desk','projector'),true)
  assert.equal(save.useProjector('galaxy'),true)
  save=new Save()
  assert.equal(save.current.decoration.projector,'galaxy')
  assert.equal(save.current.decoration.placed.desk,'projector')
  assert.equal(save.placeDecor('shelf','projector'),true)
  assert.equal(save.placeDecor('shelf',null),true)
  assert.equal(save.current.decoration.projector,null)
  assert.equal(Object.hasOwn(save.current.decoration.owned,'projector'),true)
  assert.equal(stats(save.current).coins,start-74)
})

test('els mobles comprats apareixen només quan es col·loquen al seu lloc',()=>{
  const trial=testProgress('orchard',false,{variant:0,muted:true})
  memory.set(key,JSON.stringify({...trial,arcadeRounds:[90,0]}))
  let save=new Save()
  assert.equal(save.placeDecor('bed','bed'),false)
  assert.equal(save.buyDecor('bed'),true)
  assert.deepEqual(save.current.decoration.placed,{})
  assert.equal(save.placeDecor('rug','bed'),false)
  assert.equal(save.placeDecor('bed','bed'),true)
  assert.equal(save.buyDecor('table'),true)
  assert.equal(save.placeDecor('table','table'),true)
  save=new Save()
  assert.deepEqual(save.current.decoration.placed,{bed:'bed',table:'table'})
  assert.equal(save.placeDecor('table',null),true)
  assert.equal(new Save().current.decoration.owned.table,10)
})

test('comprar sense saldo o amb error en desar no modifica l’inventari',()=>{
  const trial=testProgress('forest',false,{variant:0,muted:true})
  memory.set(key,JSON.stringify(trial))
  assert.equal(new Save().buyDecor('huntrx'),false)
  memory.set(key,JSON.stringify(testProgress('orchard',false,{variant:0,muted:true})))
  const save=new Save()
  const original=localStorage.setItem
  const before=stats(save.current).coins
  localStorage.setItem=()=>{throw Error('quota')}
  try {
    assert.equal(save.buyDecor('huntrx'),false)
    assert.equal(stats(save.current).coins,before)
    assert.equal(Object.hasOwn(save.current.decoration.owned,'huntrx'),false)
  } finally {localStorage.setItem=original}
})

test('els articles de la col·lecció tenen una única botiga i un lloc compatible',()=>{
  const assorted=regionIds.flatMap(shop=>shopItems(shop))
  assert.equal(newDecorItems.length,65)
  assert.equal(assorted.length,decorItems.length)
  assert.equal(new Set(assorted.map(item=>item.id)).size,assorted.length)
  for(const [index,shop] of regionIds.entries()){
    assert.equal(newDecorItems.filter(item=>item.shop===shop).length,index<5?5:4)
  }
  for(const item of newDecorItems){
    assert.ok(['2D','2.5D'].includes(item.representation))
    if(item.mount)assert.ok(fitsDecorSlot(item,item.mount),item.id)
    else assert.ok(fitsDecorSlot(item,'wall-left'),item.id)
  }
})

test('les joguines i els articles d’exposició es poden comprar i col·locar, i el projector il·lustrat conserva la llum',()=>{
  const p=testProgress('space',true,{variant:0,muted:true})
  const original={owned:{bed:12,projector:38,'barca-shirt':24,'mobil-planetes':17},
    placed:{bed:'bed',desk:'projector','wall-left':'barca-shirt',ceiling:'mobil-planetes'},projector:'galaxy'}
  memory.set(key,JSON.stringify({...p,decoration:original}))
  const save=new Save()
  assert.deepEqual(save.current.decoration,original)
  assert.ok(decorItems.every(item=>['2D','2.5D'].includes(item.representation)))
  for(const id of ['tren-fusta','cushion','llum-lluna','linen-lamp','light-house'])assert.equal(save.buyDecor(id),true)
  assert.equal(save.placeDecor('pillow','cushion'),true)
  assert.equal(save.placeDecor('shelf','tren-fusta'),true)
  assert.equal(save.placeDecor('wall-middle','llum-lluna'),true)
  const loaded=new Save().current.decoration
  assert.equal(loaded.projector,'galaxy')
  assert.equal(loaded.placed.ceiling,'mobil-planetes')
  assert.equal(loaded.placed.pillow,'cushion')
  assert.equal(loaded.placed.shelf,'tren-fusta')
  assert.equal(loaded.placed['wall-middle'],'llum-lluna')
})

test('canviar de llit conserva variants, saldo i teixits comprats en recarregar',()=>{
  const trial=testProgress('serpent',true,{variant:0,muted:true})
  const decoration={owned:{bed:12,'barca-shirt':24},placed:{bed:'bed'},projector:null}
  memory.set(key,JSON.stringify({...trial,decoration}))
  const save=new Save()
  const start=stats(save.current).coins
  const ids=['llit-moli','llit-coet','cobrellit-floral','coixi-conill']
  for(const id of ids)assert.equal(save.buyDecor(id),true)
  assert.equal(save.buyDecor('llit-coet'),false)
  assert.equal(save.placeDecor('cover','cobrellit-floral'),true)
  assert.equal(save.placeDecor('pillow','coixi-conill'),true)
  assert.equal(save.placeDecor('bed','llit-moli'),true)
  assert.equal(save.placeDecor('bed','llit-coet'),true)
  const reloaded=new Save()
  assert.deepEqual(reloaded.current.decoration.placed,{bed:'llit-coet',cover:'cobrellit-floral',pillow:'coixi-conill'})
  assert.equal(reloaded.placeDecor('bed',null),true)
  assert.deepEqual(reloaded.current.decoration.placed,{})
  assert.equal(reloaded.placeDecor('cover','cobrellit-floral'),false)
  assert.equal(reloaded.placeDecor('bed','bed'),true)
  assert.equal(reloaded.placeDecor('bed','llit-moli'),true)
  assert.deepEqual(reloaded.current.decoration.owned,{...decoration.owned,...Object.fromEntries(ids.map(id=>[id,decorItem(id).price]))})
  assert.equal(stats(reloaded.current).coins,start-ids.reduce((total,id)=>total+decorItem(id).price,0))
})


test('les recreatives regionals varien i desen cada premi una sola vegada',()=>{
  for(const region of ['garden','workshop','market','football','tower']) for(const family of [0,1]){
    const questions=new Set()
    for(let round=0;round<48;round++){
      const q=arcadeQuestion(region,family,round)
      assert.equal(new Set(q.options).size,3)
      assert.equal(q.options.filter(x=>x===q.answer).length,1)
      questions.add(q.question)
    }
    assert.ok(questions.size>=4)
  }
  memory.clear()
  memory.set(key,JSON.stringify({version:2,solved:challengeCount,reward:true,garden:6,workshop:6,market:6,orchard:6,football:6,tower:6,variant:3}))
  const save=new Save(), before=stats(save.current).coins
  const q=arcadeQuestion('garden',0,0)
  assert.equal(save.beginArcade('garden',0,0),true)
  assert.equal(stats(save.current).coins,before-1)
  assert.equal(save.finishRegionalArcade('garden',0,0,q.answer+99),false)
  assert.equal(save.finishRegionalArcade('garden',0,0,q.answer)?.coins,3)
  assert.equal(save.finishRegionalArcade('garden',0,0,q.answer),false)
  const reloaded=new Save()
  assert.equal(reloaded.current.regionalArcade.garden[0],1)
  assert.equal(stats(reloaded.current).coins,before+2)
})

test('les activitats noves fan servir mesures i euros amb respostes coherents',()=>{
  const price=arcadeQuestion('market',0,0)
  assert.match(price.question,/poma.*2 €.*pera.*1 €/)
  assert.equal(price.answer,3)
  assert.equal(price.unit,'€')
  const length=arcadeQuestion('football',1,0)
  assert.match(length.question,/50 cm.*20 cm/)
  assert.equal(length.answer,70)
  assert.equal(length.unit,'cm')
  const division=arcadeQuestion('tower',1,2)
  assert.match(division.question,/entre 3 amics/)
  assert.ok(division.answer>0)
})


test('el segell de la recreativa espera una selecció i es bloqueja després de validar',()=>{
  assert.match(answerSeal('regional-check','waiting'),/disabled/)
  assert.doesNotMatch(answerSeal('regional-check','ready'),/disabled/)
  assert.match(answerSeal('regional-check','stamped'),/disabled/)
  assert.match(answerSeal('regional-check','stamped'),/Ben fet!/)
})


test('les sis parades de l’hort accepten sudokus diferents i conserven el progrés',()=>{
  memory.clear()
  memory.set(key,JSON.stringify({version:2,solved:challengeCount,garden:6,workshop:6,market:6,orchard:0,variant:3}))
  const save=new Save()
  for(let i=0;i<6;i++){
    const p=arcadePuzzle(i<3?0:1,i+save.current.variant*6)
    assert.equal(save.finishOrchardSudoku(i,p.givens),false)
    assert.notEqual(save.finishOrchardSudoku(i,p.solution),false)
    assert.equal(save.finishOrchardSudoku(i,p.solution),false)
    assert.equal(new Save().current.orchard,i+1)
  }
})


test('les botigues i els cartells finals tenen accessos separats',()=>{
  for(const region of regionIds){
    const house=levelHouse(region), exit=levelExit(region), arrival=levelArrival(region,true)
    assert.ok(onLevelPath(region,...house))
    assert.ok(Math.hypot(house[0]-exit[0],house[1]-exit[1])>1.4)
    assert.ok(Math.hypot(house[0]-arrival[0],house[1]-arrival[1])>.75)
    const visual=levelHouseVisual(region)
    assert.ok(Math.abs(visual[0]-exit[0])>shopVisualSize/2+.89+.05 || Math.abs(visual[1]-exit[1])>shopVisualSize+.89,`${region}: la façana tapa el cartell`)
  }
})


test('la càmera de l’habitació s’acosta i segueix la Bruna sense sortir del decorat',()=>{
  for(const [width,height] of [[390,844],[844,390],[1024,768]]){
    const wide=roomCameraTarget(width,height,true,0,0,0)
    const near=roomCameraTarget(width,height,false,2,2,1)
    assert.ok(near.span<wide.span)
    assert.ok(Number.isFinite(near.x)&&Number.isFinite(near.y))
    assert.ok(Math.abs(near.x)<=Math.max(0,(9.19-near.viewWidth)/2)+1e-8)
    assert.ok(Math.abs(near.y)<=Math.max(0,(9.19-near.span)/2)+1e-8)
    assert.equal(wide.y,0)
  }
})

test('els nous espais de paret desen les peces i mantenen les compres anteriors',()=>{
  memory.set(key,JSON.stringify({...testProgress('orchard',false,{variant:0,muted:true}),arcadeRounds:[90,0]}))
  let save=new Save()
  assert.equal(save.buyDecor('huntrx'),true)
  assert.equal(save.buyDecor('barca-shirt'),true)
  assert.equal(save.placeDecor('wall-side-a','huntrx'),true)
  assert.equal(save.placeDecor('wall-side-b','barca-shirt'),true)
  save=new Save()
  assert.equal(save.current.decoration.placed['wall-side-a'],'huntrx')
  assert.equal(save.current.decoration.placed['wall-side-b'],'barca-shirt')
  assert.equal(save.placeDecor('wall-left','huntrx'),true)
  assert.equal(save.current.decoration.placed['wall-side-a'],undefined)
})


test('el recorregut de la vall travessa el tauler del pont',()=>{
  const bridge=JSON.parse(readFileSync('art/garden-bridge.json','utf8'))
  const [cx,cy]=bridge.center, c=Math.cos(bridge.angle), sn=Math.sin(bridge.angle)
  const route=levelRoute('garden')
  let samples=0
  for(let i=1;i<route.length;i++)for(let j=0;j<=100;j++){
    const t=j/100, x=route[i-1][0]*(1-t)+route[i][0]*t-cx
    const y=-(route[i-1][1]*(1-t)+route[i][1]*t)/.76-cy
    const u=x*c+y*sn, v=-x*sn+y*c
    if(Math.abs(u)<bridge.length/2-.12){samples++;assert.ok(Math.abs(v)<bridge.width/2-.10)}
  }
  assert.ok(samples>30)
})


test('la recreativa no cobra sense saldo ni cobra dos cops en reprendre i desfà errors de desament',()=>{
  memory.clear()
  memory.set(key,JSON.stringify({...testProgress('garden',false,{variant:0,muted:true}),challengeCoins:0,reward:false}))
  const save=new Save()
  assert.equal(stats(save.current).coins,0)
  assert.equal(save.beginArcade('garden',0,0),false)
  const short=new Save({...testProgress('garden',false,{variant:0,muted:true}),challengeCoins:0,reward:false,regionalArcade:{garden:[2,0]}})
  assert.equal(stats(short.current).coins,2)
  assert.equal(short.beginArcade('garden',0,2),true)
  assert.equal(stats(short.current).coins,2)
  memory.set(key,JSON.stringify({...testProgress('garden',false,{variant:0,muted:true}),challengeCoins:3}))
  const funded=new Save(), before=stats(funded.current).coins
  const original=localStorage.setItem
  localStorage.setItem=()=>{throw Error('quota')}
  try {assert.equal(funded.beginArcade('garden',0,0),false);assert.equal(stats(funded.current).coins,before)}
  finally {localStorage.setItem=original}
  assert.equal(funded.beginArcade('garden',0,0),true)
  assert.equal(funded.beginArcade('garden',0,0),true)
  assert.equal(stats(funded.current).coins,before-1)
  const resumed=new Save()
  assert.equal(resumed.beginArcade('garden',0,0),true)
  assert.equal(stats(resumed.current).coins,before-1)
  const q=arcadeQuestion('garden',0,0)
  assert.equal(resumed.finishRegionalArcade('garden',0,0,q.answer)?.coins,3)
  assert.equal(stats(new Save().current).coins,before+2)
})

test('la recompensa del sudoku no es perd ni es duplica si falla el desament',()=>{
  memory.clear()
  memory.set(key,JSON.stringify(testProgress('orchard',false,{variant:0,muted:true})))
  const save=new Save(),before=stats(save.current).coins
  assert.equal(save.beginArcade('orchard',0,0),true)
  const board=arcadePuzzle(0,0).solution
  const original=localStorage.setItem
  localStorage.setItem=()=>{throw Error('quota')}
  try {
    assert.equal(save.finishArcade(0,0,board),false)
    assert.equal(stats(save.current).coins,before-1)
    assert.equal(save.current.arcadeTickets['orchard:0'],0)
  } finally {localStorage.setItem=original}
  assert.equal(save.finishArcade(0,0,board)?.coins,3)
  assert.equal(save.finishArcade(0,0,board),false)
  assert.equal(stats(new Save().current).coins,before+2)
})

test('les tres noves aventures es desbloquegen en ordre i desen els premis una sola vegada',()=>{
  memory.clear()
  const start=testProgress('mountain',false,{variant:0,muted:false})
  memory.set(key,JSON.stringify(start))
  const save=new Save()
  for(const region of ['mountain','words','caves']) {
    for(let i=0;i<chapterSize[region];i++) {
      const answer=region==='words'?wordPuzzles[i].word:region==='caves'&&i===1?'arribat':region==='caves'&&i===4?musicAnswer(save.current.variant):region==='caves'&&i===3?'1'.repeat(shareCount(save.current.variant)/2)+'2'.repeat(shareCount(save.current.variant)/2):newAdventures[region][i].answer
      const wrong=typeof answer==='string'?'INCORRECTE':(answer+1)%3
      assert.equal(save.finishChapter(region,i,wrong),false)
      assert.ok(save.finishChapter(region,i,answer))
      assert.equal(save.finishChapter(region,i,answer),false)
    }
    assert.equal(new Save().current[region],chapterSize[region])
  }
})

test('la muntanya i el bosc connecten pels costats i els dos extrems són transitables',()=>{
  const exit=levelExit('mountain'),entrance=levelEntrance('words')
  assert.ok(exit[0]>5 && entrance[0]<-5)
  assert.ok(Math.abs(exit[1])<4 && Math.abs(entrance[1])<4)
  for(const region of ['mountain','words']){
    for(const reverse of [false,true]){
      const from=levelArrival(region,reverse), to=reverse?levelEntrance(region):levelExit(region)
      assert.ok(onLevelPath(region,...from))
      const route=routeClick(region,{x:from[0],y:from[1]},{x:to[0],y:to[1]})
      for(const point of route)assert.ok(onLevelPath(region,point.x,point.y))
      const last=route.at(-1)
      assert.ok(Math.hypot(last.x-to[0],last.y-to[1])<.01)
    }
  }
  assert.deepEqual(routeFor('mountain').at(-1),routeFor('words')[0])
})

test('els nous reptes de muntanya proposen solucions diferents i coherents',()=>{
  assert.deepEqual(newAdventures.mountain.map(q=>q.options[q.answer]),['5 espais','5 marques','El de 8 m','3 pedres','13 m','2 m'])
  for(const round of newAdventures.mountain){
    assert.equal(new Set(round.options).size,3)
    assert.ok(round.hint.length>20)
  }
})


test('les fitxes de paraules conserven les lletres repetides i validen una sola resposta',()=>{
  for(let i=0;i<wordPuzzles.length;i++){
    const letters=wordLetters(i),target=wordPuzzles[i].word
    const tokens=wordPuzzles[i].parts?[...wordPuzzles[i].parts]:[...target]
    assert.deepEqual([...letters].sort(),[...tokens].sort())
    const used=new Set()
    const picks=tokens.map(letter=>{const id=letters.findIndex((item,n)=>item===letter&&!used.has(n));used.add(id);return id})
    assert.equal(wordValue(i,picks),target)
    assert.ok(chapterMatches('words',i,wordValue(i,picks)))
    assert.equal(chapterMatches('words',i,target+'A'),false)
    assert.equal(wordValue(i,[0,0]),'')
  }
})


test('el bosc de les paraules i les coves connecten pels costats en ambdós sentits',()=>{
  assert.ok(levelExit('words')[0]>5)
  assert.ok(levelEntrance('caves')[0]<-5)
  assert.deepEqual(routeFor('words').at(-1),routeFor('caves')[0])
  for(const region of ['words','caves'])for(const reverse of [false,true]){
    const from=levelArrival(region,reverse),to=reverse?levelEntrance(region):levelExit(region)
    const route=routeClick(region,{x:from[0],y:from[1]},{x:to[0],y:to[1]})
    assert.ok(route.every(p=>onLevelPath(region,p.x,p.y)))
    assert.ok(Math.hypot(route.at(-1).x-to[0],route.at(-1).y-to[1])<.01)
  }
})


test('el laberint impedeix travessar roques i només valida en arribar',()=>{
  assert.equal(mazeStep(mazeStart,5),mazeStart)
  assert.equal(mazeStep(mazeStart,2),mazeStart)
  let pos=mazeStart
  for(const next of [1,2,3,8,13,12,11,16,21,22,23])pos=mazeStep(pos,next)
  assert.equal(pos,mazeGoal)
  assert.equal(mazeRows[4][3],'G')
  assert.equal(chapterMatches('caves',1,'arribat'),true)
  assert.equal(chapterMatches('caves',1,'no'),false)
})

test('els nous problemes de mercat tenen combinacions disponibles',()=>{
  assert.equal(marketPrice(3),9.5)
  assert.deepEqual(marketPayment(3,new Set([1,4])),{total:6,breakdown:'1 € + 5 €'})
  assert.deepEqual(marketPayment(3,new Set([0,2,3,5])),{total:9.5,breakdown:'50 c + 2 € + 2 € + 5 €'})
  assert.equal(marketTarget(4),3.2)
  assert.equal(marketTarget(5),3.5)
  for(const [index,{wallet}] of market.entries()){
    assert.ok(Array.from({length:1<<wallet.length},(_,mask)=>paymentTotal(index,new Set(wallet.map((_,i)=>i).filter(i=>mask&(1<<i))))) .some(mu=>mu===marketTarget(index)))
  }
})


test('la majoria de reptes de llengua ordenen lletres i l’estrella es construeix lletra a lletra',()=>{
  assert.equal(wordPuzzles.slice(0,6).filter(p=>!p.parts).length,5)
  assert.equal(wordPuzzles[5].word,'ESTRELLA')
  assert.equal(wordLetters(5).length,8)
  assert.deepEqual([...wordLetters(5)].sort(),[...'ESTRELLA'].sort())
})


test('les melodies varien amb la partida i només accepten la seqüència correcta',()=>{
  assert.equal(new Set(Array.from({length:5},(_,i)=>musicAnswer(i))).size,5)
  for(let variant=0;variant<5;variant++){
    const sequence=musicPattern(variant)
    assert.equal(sequence.length,4)
    assert.ok(sequence.every(n=>n>=0&&n<musicNotes.length))
    assert.ok(chapterMatches('caves',4,musicAnswer(variant),0,variant))
    assert.equal(chapterMatches('caves',4,musicAnswer(variant)+'0',0,variant),false)
    assert.equal(chapterMatches('caves',4,musicAnswer((variant+1)%5),0,variant),false)
  }
})

test('la melodia no mostra la resposta abans de jugar',()=>{
 for(let variant=0;variant<6;variant++){
  const page=musicPage(variant)
  assert.doesNotMatch(page,/music-guide|Pista visual|pista de dalt/i)
  assert.match(page,/data-action="music-play"/)
  const area=page.match(/<div class="music-answer"[^>]*>(.*?)<\/div>/)?.[1]
  assert.equal((area?.match(/<span>·<\/span>/g)??[]).length,4)
 }
})


test('la recreativa de paraules ofereix més varietat i compta bé les lletres',()=>{
  const seen=new Set()
  for(let i=0;i<18;i++){
    const q=arcadeQuestion('words',1,i),word=q.question.match(/«([^»]+)»/)[1]
    assert.equal(q.answer,[...word].length)
    seen.add(word)
  }
  assert.equal(seen.size,18)
})


test('tots els laberints tenen un camí i la pista indica un pas adjacent vàlid',()=>{
  assert.equal(new Set(mazeLayouts.map(rows=>rows.join(''))).size,3)
  for(let variant=0;variant<mazeLayouts.length;variant++){
    let pos=mazeStart
    const visited=new Set()
    while(pos!==mazeGoal){
      assert.equal(visited.has(pos),false)
      visited.add(pos)
      const next=mazeNext(pos,variant)
      assert.notEqual(next,null)
      assert.equal(mazeStep(pos,next,variant),next)
      assert.notEqual(mazeLayout(variant)[Math.floor(next/5)][next%5],'#')
      pos=next
    }
    assert.equal(mazeNext(mazeGoal,variant),null)
  }
})

test('les pistes del mercat progressen sense donar immediatament la solució',()=>{
  const first=marketHint(4,1,1),second=marketHint(4,1,2)
  assert.match(first,/Primer suma/)
  assert.doesNotMatch(first,/13 − 10 = 3/)
  assert.match(second,/13/)
  assert.notEqual(first,second)
  assert.match(marketHint(5,1,1),/20/)
})


test('la recreativa només ofereix pantalles actuals o anteriors desbloquejades',()=>{
 const later=testProgress('serpent',false,{variant:0,muted:true})
 assert.deepEqual(arcadeCatalog('workshop',later),['garden','workshop'])
 const orchard=testProgress('orchard',false,{variant:0,muted:true})
 assert.deepEqual(arcadeCatalog('orchard',orchard),['garden','workshop','market','orchard'])
 const entries=arcadeCatalog('orchard',orchard).flatMap(arcadeEntries)
 assert.deepEqual(entries.map(({name})=>name),['La clariana de les cuques','Formes i girs','La bàscula','Sudoku de verdures · 3 × 3','Sudoku de verdures · 4 × 4'])
 assert.equal(arcadeResumable({...orchard,arcadeTickets:{'orchard:1':0}},'orchard',1),true)
 assert.equal(arcadeResumable({...orchard,arcadeTickets:{'orchard:1':0}},'orchard',0),false)
 const early=testProgress('garden',false,{variant:0,muted:true})
 assert.deepEqual(arcadeCatalog('serpent',early),['garden'])
})

test('els tres infants del Serpent es passen la pilota i s’aturen amb moviment reduït',()=>{
 assert.deepEqual(serpentChildren,['jana','berta','jan'])
 assert.deepEqual([.6,2.2,4,5.9].map(t=>serpentPass(t,false).from),[0,1,2,0])
 assert.ok(serpentPass(.6,false).lift>0)
 assert.equal(serpentPass(1.2,false).travel,1)
 for(const child of serpentChildren){
  const frames=Array.from({length:68},(_,i)=>serpentPlay(child,i/12,false))
  assert.deepEqual([...new Set(frames.map(frame=>frame.pose))].sort(),[0,1,2])
  assert.ok(frames.some(frame=>frame.x!==0))
  assert.deepEqual(serpentPlay(child,1,true),serpentPlay(child,3,true))
 }
})

test('cada aventura té una única mecànica assignada i una recreativa corresponent',()=>{
 const names={...adventureSpecial,...nativeArcadeGames,orchard:'sudoku'}
 assert.deepEqual(Object.keys(names).sort(),[...regionIds].sort())
 assert.equal(new Set(Object.values(names)).size,regionIds.length)
})

test('les sis proves de cuques i de torre validen el resultat i desen una sola vegada',()=>{
 const configurations=[[12,3],[15,3],[16,4],[18,3],[20,4],[21,3]]
 for(const stage of ['garden','tower']){
  const save=new Save(testProgress(stage,false,{variant:0,muted:true}))
  for(let i=0;i<6;i++){
   const [count,lamps]=configurations[i]
   const proof=stage==='garden'?`${Array.from({length:count},(_,j)=>j%lamps).join(',')}|${count/lamps}`:'0,1,2,3'
   const id=stage==='garden'?'count':'blocks'
   assert.equal(specialAnswer(id,i,proof),true)
   assert.equal(save.finishSpecialChapter(stage,i,'incorrecte'),false)
   assert.equal(save.finishSpecialChapter(stage,i,proof),3)
   assert.equal(save.finishSpecialChapter(stage,i,proof),false)
  }
 }
})

test('els jocs assignats de cada aventura validen sis reptes i mantenen els premis',()=>{
 const flags=['1,6,12','2,7,8','3,4,9','2,5,15','1,4,11','0,7,10']
 const solutions={
  festival:['NNENEE','ENENNE','NNEENNEEOSSSSE','NENNOEEEESNOOSSS','NNNNSEESSNNNEESSOSSE','EESSOOSSNNEENEEOOSSESE'],
  space:['1,4,5','3,4,5','4,5','2,3,4,5','2,5','1,3,4,5'],
  trial:Array(6).fill('0,1,2,3'),serpent:flags,
  market:['1,3,7','1,5,8','1,4,6,8','2,5,6,9','2,7,9','2,6,8,9'],
  caves:[0,1,2,3,4,5].map(i=>{
   const {capacity,tubes}=liquidPuzzle(i),colors=[...new Set(tubes.flat())]
   return JSON.stringify([...colors.map(color=>Array(capacity).fill(color)),...Array.from({length:tubes.length-colors.length},()=>[])])
  }),
  mountain:['3|0','7|30','10|15','4|45','9|0','11|30'],
 }
 for(const [stage,answers] of Object.entries(solutions)){
  const save=new Save(testProgress(stage,false,{variant:0,muted:true}))
  answers.forEach((answer,i)=>{
   assert.equal(save.finishSpecialChapter(stage,i,'no vàlid'),false,`${stage} ${i} incorrecte`)
   assert.equal(save.finishSpecialChapter(stage,i,answer),3,`${stage} ${i} correcte`)
   assert.equal(save.finishSpecialChapter(stage,i,answer),false,`${stage} ${i} repetit`)
  })
 }
})

test('les sis brúixoles tenen una ruta que visita les parades dins del límit de passes',()=>{
 for(const [round,board] of boards.entries()){
  const start=compassStart(board),queue=[[start,'']],seen=new Set([JSON.stringify(start)])
  let solution=''
  for(let i=0;i<queue.length;i++){
   const [point,route]=queue[i]
   if(point.pos===board.goal){solution=route;break}
   for(const direction of Object.keys(compassSteps)){
    const next=compassMove(board,point,direction)
    if(!next)continue
    const token=JSON.stringify(next)
    if(!seen.has(token)){seen.add(token);queue.push([next,route+direction])}
   }
  }
  assert.ok(solution&&solution.length<board.limit,`Ronda ${round+1}`)
  assert.equal(compassAnswer(round,solution),true)
  assert.equal(compassAnswer(round,solution.slice(0,-1)),false)
  assert.equal(compassAnswer(round,`1|${board.goal}`),false)
  assert.equal(new Set(Array.from({length:board.size**2},(_,i)=>compassScreenIndex(i,board))).size,board.size**2)
 }
})

test('les sis bàscules admeten una combinació amb el nombre exacte de peces',()=>{
 for(const [index,{target,count,stock}] of scalePuzzles.entries()){
  let solution=[]
  for(let mask=1; mask<2**stock.length; mask++){
   const weights=stock.filter((_,i)=>mask&(1<<i))
   if(weights.length===count&&weights.reduce((a,b)=>a+b,0)===target)solution=weights
  }
  assert.equal(scaleAnswer(index,solution.join(',')),true)
  assert.equal(scaleAnswer(index,solution.slice(1).join(',')),false)
 }
 assert.equal(scaleAnswer(0,'3,3,5'),false)
})

function solveLiquid(start,capacity){
 const nodes=[{tubes:start,parent:-1,move:null}],seen=new Set([JSON.stringify(start)])
 for(let k=0;k<nodes.length;k++){
  const tubes=nodes[k].tubes
  if(liquidSolved(tubes,capacity)){
   const moves=[]
   for(let at=k;nodes[at].parent>=0;at=nodes[at].parent)moves.unshift(nodes[at].move)
   return moves
  }
  for(let a=0;a<tubes.length;a++)for(let b=0;b<tubes.length;b++){
   const from=tubes[a],to=tubes[b]
   // Aquesta restricció opcional redueix la cerca; tots aquests moviments també són legals al joc.
   if(to.length&&from.length&&to.at(-1)!==from.at(-1))continue
   const result=liquidPour(tubes,a,b,capacity)
   if(!result)continue
   const token=JSON.stringify(result.tubes)
   if(!seen.has(token)){seen.add(token);nodes.push({tubes:result.tubes,parent:k,move:[a,b]})}
  }
 }
 return null
}
test('les disposicions d’ampolles canvien de mida i colors i es poden ordenar',()=>{
 const signatures=new Set(),capacities=new Set(),colors=new Set()
 for(let round=0;round<6;round++){
  const {tubes,capacity}=liquidPuzzle(round),solution=solveLiquid(tubes,capacity)
  assert.ok(solution,`ampolles ${round}`)
  signatures.add(JSON.stringify(tubes));capacities.add(capacity);colors.add(new Set(tubes.flat()).size)
  let current=tubes
  for(const [from,to] of solution)current=liquidPour(current,from,to,capacity).tubes
  assert.equal(liquidAnswer(round,JSON.stringify(current)),true)
 }
 assert.equal(signatures.size,6);assert.deepEqual([...capacities].sort(),[3,4]);assert.deepEqual([...colors].sort(),[2,3,4])
 assert.notDeepEqual(liquidStart(0),liquidStart(6))
 const later=liquidPuzzle(6),solution=solveLiquid(later.tubes,later.capacity)
 let result=later.tubes
 for(const [from,to] of solution)result=liquidPour(result,from,to,later.capacity).tubes
 assert.equal(liquidAnswer(6,JSON.stringify(result)),true)
 assert.equal(liquidAnswer(0,JSON.stringify(result)),false)
})

test('es pot abocar sobre un color diferent si hi ha espai',()=>{
 const initial=[[0,1],[2],[]],result=liquidPour(initial,0,1,3)
 assert.deepEqual(result.tubes,[[0],[2,1],[]])
 assert.deepEqual(initial,[[0,1],[2],[]])
 assert.equal(liquidPour([[0],[1,2,0]],0,1,3),null)
 assert.equal(liquidPour([[0],[]],0,0,3),null)
})

test('la recreativa del joc assignat paga una vegada i valida abans de premiar',()=>{
 const save=new Save(testProgress('garden',false,{variant:0,muted:true})),before=stats(save.current).coins
 assert.equal(save.beginArcade('garden',0,0),true)
 assert.equal(stats(save.current).coins,before-1)
 assert.equal(save.finishAssignedArcade('garden',0,'no vàlid'),false)
 const proof=`${Array.from({length:12},(_,i)=>i%3).join(',')}|4`
 assert.equal(save.finishAssignedArcade('garden',0,proof)?.coins,3)
 assert.equal(save.finishAssignedArcade('garden',0,proof),false)
 assert.equal(stats(save.current).coins,before+2)
})

test('les recreatives del metre, les paraules, les formes i els cons no avancen l’aventura',()=>{
 for(const stage of ['workshop','football','words','skating','hockey']){
  const save=new Save(testProgress(stage,false,{variant:0,muted:true})),before=stats(save.current).coins
  const answers={workshop:['triangle',45],football:[footballRound(0,0).answer,0],words:[wordPuzzles[arcadeChallenge('words',0)].word,0],skating:[musicAnswer(0),0],hockey:[coneAnswer(0,0),0]}
  const [answer,angle]=answers[stage]
  assert.equal(save.beginArcade(stage,0,0),true)
  assert.equal(save.finishNativeArcade(stage,0,'invàlid'),false)
  assert.equal(save.finishNativeArcade(stage,0,answer,angle)?.coins,3)
  assert.equal(save.finishNativeArcade(stage,0,answer,angle),false)
  assert.equal(save.current[stage],0)
  assert.equal(stats(save.current).coins,before+2)
 }
})

test('els fanalets repeteixen patrons coherents i exigeixen les dues peces',()=>{
  for(const index of [1,2])for(let variant=0;variant<6;variant++){
    const line=gardenPattern(index,variant),answer=patternAnswer(index,variant)
    assert.deepEqual(line.slice(0,3),line.slice(3,6))
    assert.equal(answer.length,2)
    assert.ok(chapterMatches('garden',index,answer,0,variant))
    assert.equal(chapterMatches('garden',index,answer.slice(0,1),0,variant),false)
    assert.equal(chapterMatches('garden',index,'99',0,variant),false)
  }
})


test('la recreativa de fanalets inclou sèries creixents i decreixents coherents',()=>{
  for(let round=0;round<15;round++){
    const q=arcadeQuestion('garden',1,round)
    const nums=q.question.match(/\d+/g).map(Number)
    const step=nums[1]-nums[0]
    assert.equal(nums[2]-nums[1],step)
    assert.equal(q.answer,nums[2]+step)
    assert.ok(q.options.includes(q.answer))
  }
  const down=arcadeQuestion('garden',1,2)
  assert.match(down.hint,/baixem/)
})


test('les cuques es poden repartir en qualsevol ordre i calen dos grups iguals',()=>{
  for(let v=0;v<6;v++){
    const count=shareCount(v),equal='12'.repeat(count/2)
    assert.ok(shareMatches(equal,v))
    assert.ok(shareMatches('2'.repeat(count/2)+'1'.repeat(count/2),v))
    assert.equal(shareMatches('1'.repeat(count),v),false)
    assert.equal(shareMatches(equal.slice(1),v),false)
    assert.equal(shareMatches('0'+equal.slice(1),v),false)
    assert.ok(chapterMatches('caves',3,equal,0,v))
    assert.deepEqual(shareCounts([...equal].map(Number)),{blue:count/2,pink:count/2,free:0})
  }
})

test('els desaments anteriors adopten la nova banda sonora i es conserva la partida',()=>{
  memory.clear()
  const save=new Save(),before=stats(save.current)
  memory.set(key,JSON.stringify({...save.current,music:'forest',muted:true}))
  const old=new Save()
  assert.equal(old.current.music,'soundtrack');assert.equal(old.current.muted,true)
  assert.deepEqual(stats(old.current),before)
})

test('el catàleg presenta una sola entrada per joc i els originals són accessibles',()=>{
  const games=[...existingGames,...newGames]
  assert.equal(new Set(games.map(g=>g.id)).size,games.length)
  for(const g of existingGames){
    const p=testProgress(g.chapter,false,{variant:0,muted:true,music:'off'})
    p[g.chapter]=g.index
    assert.equal(unlocked(g.chapter,p),true,g.id)
    assert.ok(g.index<chapterSize[g.chapter],g.id)
  }
})

test('els jocs nous reaccionen i validen sense modificar la partida',()=>{
  const oldWindow=globalThis.window,oldDocument=globalThis.document,oldStorage=memory.get(key)
  globalThis.window={setTimeout:()=>1}
  globalThis.document={baseURI:'https://bruna.test/'}
  const host={innerHTML:'',onclick:null,isConnected:true,querySelector:()=>null,closest:()=>null,addEventListener:()=>{}}
  const click=(action,value='')=>host.onclick({target:{closest:()=>({dataset:{lab:action,special:action,value}})}})
  try{
    mountGameLab(host,'clock',()=>{});assert.deepEqual([...host.innerHTML.matchAll(/class="clock-num"[^>]*>(\d+)<\/span>/g)].map(m=>Number(m[1])),[1,2,3,4,5,6,7,8,9,10,11,12]);for(let i=0;i<3;i++)click('hour','1');click('check');assert.match(host.innerHTML,/Molt bé/)
    mountGameLab(host,'scale',()=>{});assert.match(host.innerHTML,/--tilt-after:-12deg/);click('weight','7');assert.match(host.innerHTML,/--tilt-after:-8deg/);click('weight','3');click('weight','1');assert.match(host.innerHTML,/--tilt-after:0deg/);click('weight','1');assert.match(host.innerHTML,/2\/3 peces/);click('weight','1');click('check');assert.match(host.innerHTML,/Molt bé/)
    mountGameLab(host,'trivial',()=>{});
    const questions=trivialRound(0)
    assert.deepEqual(questions.map(q=>q.category),['seasons','months','animals','seasons','months','animals'])
    for(const [index,question] of questions.entries()){
      assert.ok(host.innerHTML.includes('src="https://bruna.test/illustrat/trivial-'+question.image+'.jpg"'))
      const answer=index===0?question.choices.find(x=>x!==question.answer):question.answer
      click('choose',answer);click('check')
      assert.match(host.innerHTML,index===0?/Resposta correcta: Tardor/:/Molt bé/)
      click('next')
    }
    assert.match(host.innerHTML,/5 \/ 6/)
    assert.notEqual(trivialRound(1)[0].prompt,questions[0].prompt)
    const allQuestions=Array.from({length:9},(_,round)=>trivialRound(round)).flat()
    assert.equal(new Set(allQuestions.map(q=>q.image)).size,27)
    assert.ok(allQuestions.every(q=>q.choices.filter(choice=>choice===q.answer).length===1))
    mountGameLab(host,'memory',()=>{});assert.equal((host.innerHTML.match(/data-lab="card"/g)??[]).length,8)
    click('card','0');assert.match(host.innerHTML,/<img class="memory-face-art" src="https:\/\/bruna\.test\/illustrat\/memory-[a-z]+\.png"/)
    const decks=[0,1,2].map(round=>memoryDeck(round,()=>.35))
    assert.deepEqual(decks.map(deck=>deck.length),[8,12,16])
    for(const deck of decks)for(const face of new Set(deck))assert.equal(deck.filter(card=>card===face).length,2)
    mountGameLab(host,'directions',()=>{});click('move','O');assert.match(host.innerHTML,/no es pot passar/);for(const d of 'NNEN')click('move',d);assert.match(host.innerHTML,/Parada feta/);click('undo-move');assert.match(host.innerHTML,/class="current"><span>🔑/);for(const d of 'NEE')click('move',d);click('check');assert.match(host.innerHTML,/Molt bé/);click('next');assert.match(host.innerHTML,/el nord és a la dreta/);for(const d of 'ENENNE')click('move',d);click('check');assert.match(host.innerHTML,/Molt bé/);click('next');for(const d of 'NNEENNEEOSSSSE')click('move',d);click('check');assert.match(host.innerHTML,/Molt bé/)
    mountGameLab(host,'maze',()=>{});for(const n of [1,6,12])click('mine-cell',String(n));click('check');assert.match(host.innerHTML,/Molt bé/);click('next');for(const n of [2,7,8])click('mine-cell',String(n));click('check');assert.match(host.innerHTML,/Molt bé/);click('next');for(const n of [3,4,9])click('mine-cell',String(n));click('check');assert.match(host.innerHTML,/Molt bé/)
    mountGameLab(host,'count',()=>{});assert.match(host.innerHTML,/class="firefly"/);for(let group=0;group<3;group++){click('select-lamp',String(group));for(let i=group*4;i<group*4+4;i++)click('mark-bug',String(i))}for(let i=0;i<4;i++)click('guess','1');click('check');assert.match(host.innerHTML,/Molt bé/)
    mountGameLab(host,'blocks',()=>{});for(let i=0;i<4;i++){click('step-card',String(i));click('step-slot',String(i))}click('step-slot','0');click('step-slot','2');click('check');assert.match(host.innerHTML,/Gairebé/);click('step-slot','2');click('step-slot','0');click('step-slot','1');click('step-return');assert.match(host.innerHTML,/aria-label="Pis 3: buit"/);click('step-card','1');click('step-slot','1');click('check');assert.match(host.innerHTML,/Molt bé/)
    mountGameLab(host,'number-train',()=>{});for(const n of [2,3,5])click('train-add',String(n));click('train-remove','1');assert.ok(host.innerHTML.includes('Vagons: <strong>2 / 3'));click('train-add','3');click('check');assert.match(host.innerHTML,/Molt bé/);click('next');for(const n of [3,4,5])click('train-add',String(n));click('check');assert.match(host.innerHTML,/Molt bé/);click('next');for(const n of [4,5])click('train-add',String(n));click('check');assert.match(host.innerHTML,/Molt bé/);click('next');for(const n of [2,3,4,5])click('train-add',String(n));click('check');assert.match(host.innerHTML,/Molt bé/);
    mountGameLab(host,'rescue-plan',()=>{});assert.doesNotMatch(host.innerHTML,/Deixa-hi un pas/);host.ondrop({target:{closest:()=>({dataset:{value:'0'}})},dataTransfer:{getData:()=>'0'},preventDefault:()=>{}});for(let i=1;i<4;i++){click('step-card',String(i));click('step-slot',String(i))}click('step-slot','0');click('step-slot','1');click('check');assert.match(host.innerHTML,/Gairebé/);click('step-slot','0');click('step-slot','1');host.ondrop({target:{closest:()=>({dataset:{value:'2'}})},dataTransfer:{getData:()=>'0'},preventDefault:()=>{}});click('check');assert.match(host.innerHTML,/Gairebé/);host.ondrop({target:{closest:()=>({dataset:{value:'0'}})},dataTransfer:{getData:()=>'0'},preventDefault:()=>{}});click('check');assert.match(host.innerHTML,/Molt bé/)
    mountGameLab(host,'liquid',()=>{});click('check');assert.match(host.innerHTML,/Gairebé/)
    for(const [a,b] of [[0,2],[0,3],[0,2],[1,3],[1,2],[1,3]]){click('tube',String(a));click('tube',String(b));assert.match(host.innerHTML,/potion-layer [a-z]+ departing/);assert.match(host.innerHTML,/potion-layer [a-z]+ arriving/)}
    click('check');assert.match(host.innerHTML,/Molt bé/)
    click('next');click('next')
    for(const [a,b] of solveLiquid(liquidStart(2),liquidPuzzle(2).capacity)){click('tube',String(a));click('tube',String(b))}
    click('check');assert.match(host.innerHTML,/Molt bé/)
    assert.equal(memory.get(key),oldStorage)
  }finally{globalThis.window=oldWindow;globalThis.document=oldDocument}
})

test('els amics avancen per l’excursió i la bota apareix mentre la busquen',()=>{
  assert.equal(mountainStory(0).friends.length,2)
  assert.equal(mountainStory(0).bootVisible,false)
  assert.equal(mountainStory(2).bootVisible,true)
  assert.equal(mountainStory(3).bootVisible,true)
  assert.equal(mountainStory(4).bootVisible,false)
  assert.notDeepEqual(mountainStory(0).friends,mountainStory(2).friends)
  assert.notDeepEqual(mountainStory(2).friends,mountainStory(4).friends)
})

test('el festival conserva la partida anterior i premia cada repte una sola vegada',()=>{
  memory.clear()
  const previous=testProgress('festival',false,{variant:1,muted:false})
  delete previous.festival
  memory.set(key,JSON.stringify(previous))
  const save=new Save()
  assert.equal(save.current.caves,chapterSize.caves)
  assert.equal(save.current.festival,0)
  for(let i=0;i<chapterSize.festival;i++){
    const answer=musicAnswer(save.current.variant+i)
    assert.ok(save.finishChapter('festival',i,answer))
    assert.equal(save.finishChapter('festival',i,answer),false)
  }
  assert.equal(new Save().current.festival,chapterSize.festival)
})

test('les cintes demanen les dues peces que completen el patró',()=>{
  for(let v=0;v<6;v++){
    const seq=ribbonSequence(v),answer=ribbonAnswer(v)
    assert.equal(seq[0],seq[2]);assert.equal(seq[1],seq[3])
    assert.equal(answer,seq.slice(4).join(''))
  }
})

test('la porta frena la Bruna mentre és tancada i deixa passar quan s’obre',()=>{
  const position=forestGateApproach.clone()
  let open=false
  const move=new Movement(position,()=>true,undefined,(x,y)=>!open&&blocksForestGate(x,y))
  move.setTarget(forestGateExit)
  for(let i=0;i<120;i++)move.move(.03)
  assert.ok(position.distanceTo(forestGateSpot)<.4)
  assert.ok(position.distanceTo(forestGateExit)>.8)
  open=true
  move.setTarget(forestGateExit)
  for(let i=0;i<120;i++)move.move(.03)
  assert.ok(position.distanceTo(forestGateExit)<.05)
  move.dispose()
})

test('el circuit d’hoquei recupera una partida anterior i desa cada premi una sola vegada',()=>{
  memory.clear()
  const previous=testProgress('hockey',false,{variant:1,muted:false})
  delete previous.hockey
  memory.set(key,JSON.stringify(previous))
  const save=new Save()
  assert.equal(save.current.festival,chapterSize.festival)
  assert.equal(save.current.hockey,0)
  for(let i=0;i<chapterSize.hockey;i++){
    const answer=coneAnswer(save.current.variant,i)
    assert.equal(save.finishChapter('hockey',i,'99'),false)
    assert.ok(save.finishChapter('hockey',i,answer))
    assert.equal(save.finishChapter('hockey',i,answer),false)
  }
  assert.equal(new Save().current.hockey,chapterSize.hockey)
  assert.ok(levelExit('festival')[1]<0&&levelEntrance('hockey')[1]>0)
  assert.ok(levelExit('hockey')[0]>5)
})

test('el circuit de cons valida els dos colors en l’ordre de la partida',()=>{
  for(let v=0;v<6;v++)for(let i=0;i<6;i++){
    const seq=coneSequence(v,i),answer=coneAnswer(v,i)
    assert.equal(answer,seq.slice(4).join(''))
    assert.equal(chapterMatches('hockey',i,answer,0,v),true)
    assert.equal(chapterMatches('hockey',i,answer.slice(0,1),0,v),false)
    assert.equal(chapterMatches('hockey',i,'99',0,v),false)
  }
})

test('la missió espacial connecta amb l’hoquei i desa cada resposta un sol cop',()=>{
  memory.clear()
  const previous=testProgress('space',false,{variant:0,muted:false})
  delete previous.space
  memory.set(key,JSON.stringify(previous))
  const save=new Save()
  assert.equal(save.current.hockey,chapterSize.hockey)
  assert.equal(save.current.space,0)
  for(let i=0;i<chapterSize.space;i++){
    const answer=i===4?musicAnswer(save.current.variant):newAdventures.space[i].answer
    assert.equal(save.finishChapter('space',i,i===4?'9999':(answer+1)%3),false)
    assert.ok(save.finishChapter('space',i,answer))
    assert.equal(save.finishChapter('space',i,answer),false)
  }
  assert.equal(new Save().current.space,chapterSize.space)
  assert.ok(levelExit('hockey')[0]>5&&levelEntrance('space')[0]<-5)
})

test('en Marcel saluda de prop i observa els estels amb moviment reduït opcional',()=>{
  assert.equal(marcelMotion(0,1,1,false,true).pose,1)
  assert.equal(marcelMotion(0,1,1).pose,4)
  assert.equal(marcelMotion(0,6,5).pose,2)
  assert.equal(marcelMotion(0,11,5).pose,3)
  assert.equal(marcelMotion(0,2,5).pose,0)
  assert.notDeepEqual(marcelMotion(0,1,5).at,marcelMotion(0,2,5).at)
  assert.deepEqual(marcelMotion(3,6,1,true),{at:{x:.6,y:.9},pose:0,jump:0})
  assert.notDeepEqual(marcelMotion(0,0,5).at,marcelMotion(4,0,5).at)
})

test('la pista de patinatge de la Nerine connecta amb l’espai i desa cada prova un sol cop',()=>{
  memory.clear()
  const previous=testProgress('skating',false,{variant:1,muted:false})
  delete previous.skating
  memory.set(key,JSON.stringify(previous))
  const save=new Save()
  assert.equal(save.current.space,chapterSize.space)
  assert.equal(save.current.skating,0)
  for(let i=0;i<chapterSize.skating;i++){
    const answer=i===1?musicAnswer(save.current.variant):i===2?skatingWord.word:i===4?skatingDanceAnswer(save.current.variant):newAdventures.skating[i].answer
    const wrong=i===1?'9999':i===2?'PATIN':i===4?'99':(Number(answer)+1)%3
    assert.equal(save.finishChapter('skating',i,wrong),false)
    assert.ok(save.finishChapter('skating',i,answer))
    assert.equal(save.finishChapter('skating',i,answer),false)
  }
  assert.equal(new Save().current.skating,chapterSize.skating)
  assert.ok(levelExit('space')[1]<0&&levelEntrance('skating')[1]>0)
  assert.ok(levelExit('skating')[0]>5)
  const letters=skatingWordLetters()
  const picks=[...'PATINS'].map(ch=>letters.indexOf(ch))
  assert.equal(skatingWordValue(picks),'PATINS')
})

test('el circuit de trial d’en Magí i el parc del Serpent connecten i desen cada prova un sol cop',()=>{
  memory.clear()
  const prevTrial=testProgress('trial',false,{variant:0,muted:false})
  delete prevTrial.trial; delete prevTrial.serpent
  memory.set(key,JSON.stringify(prevTrial))
  let save=new Save()
  assert.equal(save.current.skating,chapterSize.skating)
  assert.equal(save.current.trial,0)
  for(let i=0;i<chapterSize.trial;i++){
    const answer=i===2?customWords[-2].word:i===3?trialPatternAnswer(save.current.variant):newAdventures.trial[i].answer
    const wrong=i===2?'PEDAL':i===3?'99':(Number(answer)+1)%3
    assert.equal(save.finishChapter('trial',i,wrong),false)
    assert.ok(save.finishChapter('trial',i,answer))
    assert.equal(save.finishChapter('trial',i,answer),false)
  }
  assert.equal(new Save().current.trial,chapterSize.trial)
  assert.ok(levelExit('skating')[0]>5&&levelEntrance('trial')[0]<-5)
  assert.ok(levelExit('trial')[1]<0&&levelEntrance('serpent')[1]>0)

  save=new Save()
  for(let i=0;i<chapterSize.serpent;i++){
    const answer=i===1?customWords[-3].word:i===2?'arribat':i===4?musicAnswer(save.current.variant):newAdventures.serpent[i].answer
    const wrong=i===1?'DIAMAN':i===2?'perdut':i===4?'9999':(Number(answer)+1)%3
    assert.equal(save.finishChapter('serpent',i,wrong),false)
    assert.ok(save.finishChapter('serpent',i,answer))
    assert.equal(save.finishChapter('serpent',i,answer),false)
  }
  assert.equal(new Save().current.serpent,chapterSize.serpent)
  const pLetters=customWordLetters(-2),dLetters=customWordLetters(-3)
  assert.equal(customWordValue(-2,[]),'')
  assert.equal(customWordValue(-2,[...'PEDALS'].map(c=>pLetters.indexOf(c))),'PEDALS')
  const used=new Set(),dPicks=[...'DIAMANT'].map(c=>{const i=dLetters.findIndex((ch,idx)=>ch===c&&!used.has(idx));used.add(i);return i})
  assert.equal(customWordValue(-3,dPicks),'DIAMANT')
})


test('la Nerine encadena els cinc moviments dins la pista i respecta el moviment reduït',()=>{
  assert.deepEqual([...new Set(skatingRoutine.map(({clip})=>clip))],['lliscament','pirueta','angel','salt','salutacio'])
  let previous=skatingMotion(0)
  for(let t=.02;t<=2*skatingSeconds;t+=.02){
    const current=skatingMotion(t)
    assert.ok(Math.hypot(current.at.x-previous.at.x,current.at.y-previous.at.y)<.06)
    assert.ok(current.at.x>=-1.95&&current.at.x<=1.26&&current.at.y>=-.29&&current.at.y<=1.45)
    previous=current
  }
  assert.deepEqual(skatingMotion(4).at,skatingMotion(6).at)
  assert.ok(skatingMotion(11.22).air>.9)
  assert.deepEqual(skatingMotion(0),skatingMotion(skatingSeconds))
  assert.deepEqual(skatingMotion(0,true),skatingMotion(100,true))
})


test('en Benet encadena els cinc moviments dins la pista d’hoquei i respecta el moviment reduït',()=>{
  assert.deepEqual([...new Set(hockeyRoutine.map(({clip})=>clip))],['patinar','regat','tocs','xut','celebrar'])
  let previous=hockeyMotion(0)
  for(let t=.02;t<=2*hockeySeconds;t+=.02){
    const current=hockeyMotion(t)
    assert.ok(Math.hypot(current.at.x-previous.at.x,current.at.y-previous.at.y)<.08)
    assert.ok(current.at.x>=hockeyBounds.minX&&current.at.x<=hockeyBounds.maxX&&current.at.y>=hockeyBounds.minY&&current.at.y<=hockeyBounds.maxY)
    previous=current
  }
  assert.deepEqual(hockeyMotion(14.2).at,hockeyMotion(17.0).at)
  assert.ok(hockeyMotion(18.2).air>.9)
  assert.deepEqual(hockeyMotion(0).at,hockeyMotion(hockeySeconds).at)
  assert.deepEqual(hockeyMotion(0,true),hockeyMotion(100,true))
})


test('les capes frontals de la pista d’hoquei segueixen la profunditat i el decorat',()=>{
  assert.deepEqual(hockeyForeground.map(p=>p.id),['tanca-esquerra','tanca-centre','tanca-centre-dreta','tanca-dreta'])
  assert.ok(hockeyDepth(518)<hockeyDepth(543) && hockeyDepth(568)>hockeyDepth(543))
  for(const piece of hockeyForeground){
    assert.ok(piece.depth>0&&piece.depth<1254)
    for(const polygon of piece.shapes){assert.ok(polygon.length>=3);for(const [x,y] of polygon)assert.ok(x>=0&&x<=1254&&y>=0&&y<=1254)}
  }
  const calls=[],ctx={save:()=>calls.push('save'),beginPath:()=>{},moveTo:()=>{},lineTo:()=>{},closePath:()=>{},clip:()=>calls.push('clip'),drawImage:(...args)=>calls.push(args),restore:()=>calls.push('restore')}
  drawHockeyForeground(ctx,{complete:true,naturalWidth:1254},hockeyForeground[0],10,20,1254)
  assert.equal(calls[0],'save');assert.equal(calls[1],'clip');assert.equal(calls[2].length,9);assert.equal(calls[3],'restore')
})


test('les capes de la pista segueixen la profunditat i el decorat',()=>{
  assert.deepEqual(skatingForeground.map(p=>p.id),['farola','banc','barana-esquerra','barana-centre','barana-dreta'])
  assert.ok(skatingDepth(700)<skatingDepth(844) && skatingDepth(900)>skatingDepth(844))
  for(const piece of skatingForeground){
    assert.ok(piece.depth>0&&piece.depth<1254)
    for(const polygon of piece.shapes){assert.ok(polygon.length>=3);for(const [x,y] of polygon)assert.ok(x>=0&&x<=1254&&y>=0&&y<=1254)}
  }
  const calls=[],ctx={save:()=>calls.push('save'),beginPath:()=>{},moveTo:()=>{},lineTo:()=>{},closePath:()=>{},clip:()=>calls.push('clip'),drawImage:(...args)=>calls.push(args),restore:()=>calls.push('restore')}
  drawSkatingForeground(ctx,{complete:true,naturalWidth:1254},skatingForeground[0],10,20,1254)
  assert.equal(calls[0],'save');assert.equal(calls[1],'clip');assert.equal(calls[2].length,9);assert.equal(calls[3],'restore')
})


test('les pistes del jardí determinen una única solució',()=>{
 const candidates=[]
 for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)candidates.push([a,b,c])
 for(const board of mineBoards){
  const count=(i,stones)=>mineNeighbors(i).filter(n=>stones.includes(n)).length
  const valid=candidates.filter(stones=>board.clues.every(i=>!stones.includes(i)&&count(i,stones)===count(i,board.mines)))
  assert.deepEqual(valid,[board.mines])
 }
})


test('les capes regionals tenen coordenades vàlides i moviment reduït',()=>{
 for(const region of regionIds){
  const pieces=foregroundFor(region)
  if(region!=='skating'&&region!=='hockey')assert.ok(pieces.length>0,region)
  if(region==='hockey')assert.equal(pieces.length,0)
  for(const p of pieces){assert.ok(p.depth>0&&p.depth<1);assert.ok(Number.isFinite(foregroundDepth(p,17.5)));for(const shape of p.shapes)for(const [x,y] of shape)assert.ok(x>=0&&x<=1&&y>=0&&y<=1)}
 }
 let calls=0;paintRegionalAmbient({save(){calls++}},'garden',0,0,100,0,true);assert.equal(calls,0)
})


test('els cons del Serpent indiquen els límits sense col·locar-se dins el camí ni a la porta',()=>{
 const cones=serpentPathCones(), [x,y]=levelHouse('serpent')
 assert.ok(cones.length>=6)
 for(const cone of cones){assert.equal(onLevelPath('serpent',cone.x,cone.y),false);assert.ok(Math.hypot(cone.x-x,cone.y-y)>=1.45)}
})


test('el Serpent permet moure’s lateralment i tocar un punt proper sense tornar a l’eix',()=>{
 const from={x:-5.6,y:3},to={x:-4.65,y:2.55}
 assert.equal(onLevelPath('serpent',from.x,from.y),true)
 assert.equal(onLevelPath('serpent',to.x,to.y),true)
 assert.deepEqual(routeClick('serpent',from,to),[to])
 assert.equal(onLevelPath('serpent',-4,2.5),false)
 assert.equal(onLevelPath('serpent',1.65,6.3),true)
 const start={x:-5.6,y:3},goal={x:4,y:3},around=routeClick('serpent',start,goal)
 assert.ok(around.length>0)
 assert.ok(Math.hypot(around.at(-1).x-goal.x,around.at(-1).y-goal.y)<.01)
 let previous=start
 for(const point of around){
  for(let i=0;i<=20;i++)assert.ok(onLevelPath('serpent',previous.x+(point.x-previous.x)*i/20,previous.y+(point.y-previous.y)*i/20))
  previous=point
 }
})

test('els efectes del Serpent dibuixen aigua, plantes, fulles i papallones sense alterar el moviment reduït',()=>{
 let paths=0;const ctx=new Proxy({}, {get(_target,key){if(key==='beginPath')return ()=>{paths++};return ()=>{}},set(){return true}})
 paintRegionalAmbient(ctx,'serpent',0,0,600,4,false)
 assert.ok(paths>=15)
 paths=0;paintRegionalAmbient(ctx,'serpent',0,0,600,4,true);assert.equal(paths,0)
})

test('la vall renovada anima els efectes i respecta el moviment reduït',()=>{
 const capture=time=>{
  const calls=[]
  const ctx=new Proxy({}, {get(_target,key){return (...args)=>{if(['ellipse','arc','quadraticCurveTo','translate'].includes(key))calls.push([key,...args])}},set(){return true}})
  paintRegionalAmbient(ctx,'garden',0,0,600,time,false,true)
  return calls
 }
 const first=capture(1),second=capture(3)
 assert.ok(first.length>25)
 assert.notDeepEqual(first,second)
 let drawn=0
 const ctx=new Proxy({}, {get(){return ()=>{drawn++}},set(){return true}})
 paintRegionalAmbient(ctx,'garden',0,0,600,1,true,true)
 assert.equal(drawn,0)
})

test('el fanalet del bosc és accessible passada la riba del pont',()=>{
 assert.equal(beyondForestBridge(0),false)
 assert.equal(nearForestPickup({x:-2.55,y:forestPickup.y}),false)
 assert.equal(nearForestPickup(forestPickup),true)
 assert.equal(walkable(forestPickup.x,forestPickup.y,true),true)
})

test('el candau barreja les rodes i obliga a buscar més enllà dels veïns visibles',()=>{
 const setups=Array.from({length:21},(_,i)=>{
   let seed=43+i*971
   return startingLockSymbols(()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296})
 })
 assert.ok(new Set(setups.map(setup=>setup.join())).size>15)
 for(const setup of setups){
   const distances=setup.map((value,i)=>(value-lockSymbols.indexOf(lockCombination[i])+lockSymbols.length)%lockSymbols.length)
   assert.ok(distances.every(distance=>distance>0))
   assert.equal(lockSymbols.length,12)
   assert.ok(distances.filter(distance=>Math.min(distance,lockSymbols.length-distance)>=3).length>=3)
 }
})

test('el fanalet de mà es pot recollir al costat del cartell',()=>{
 assert.ok(gateLantern.distanceTo(forestCipher)<.8)
 assert.equal(walkable(gateLantern.x,gateLantern.y,true),true)
})

test('el progrés històric de les pedres del sender es conserva i migra a la Vall',()=>{
 assert.equal(passageGame,'trivial')
 assert.deepEqual(Array.from({length:7},(_,i)=>passageStation(i)),[0,0,1,1,2,2,3])
 assert.ok(passageStoneSites.every(([x,z])=>lightwoodWalkable(x,z,true)))

 const completed=passageZone.objectives.map(({id})=>id)
 memory.set(key,JSON.stringify({version:2,solved:challengeCount,variant:0,challengeCoins:27,
   atNightPassage:true,
   story:['camins-nous','fil-del-llac','roc-trobat','roc-company','fanalet-trobat'],
   transformations:{porta:{completed:['cartell','candau'],misses:0},'night-passage':{completed,misses:0}}}))
 const restored=new Save()
 assert.equal(restored.transformation(passageZone).completed.length,passageTrialCount)
 assert.equal(restored.current.atNightPassage,undefined)
 assert.equal(restored.current.region,'garden')
 assert.equal(stageAvailable('garden',restored.current),true)
 assert.equal(stats(restored.current).coins,27)
 assert.ok(stats(restored.current).xp>=passageTrialCount*10+30)
 assert.equal(restored.finishTransformation(passageZone,'repte-1','',true),false)
})

test('el sender nocturn és transitable i la vall passa gradualment de nit a dia',()=>{
 assert.equal(lightwoodWalkable(...passageExit),true)
 assert.ok(lightwoodPath(new Vector2(...lightwoodStart),new Vector2(...passageExit))?.length>2)
 assert.ok(lightwoodPath(new Vector2(...lightwoodStart),new Vector2(...passageExit),true)?.length>2)
 assert.equal(valleyDaylight(0),0)
 assert.ok(valleyDaylight(3)>0&&valleyDaylight(3)<valleyDaylight(6))
 assert.equal(valleyDaylight(valleyDawnSeconds/2),.5)
 assert.equal(valleyDaylight(valleyDawnSeconds),1)
})

test('les cuques es queden voleiant quan la Bruna s’atura i la troben quan torna a avançar',()=>{
 const guide=new PassageGuide([{x:0,y:0},{x:0,y:-4},{x:4,y:-4}])
 const initial=guide.progress
 guide.update({x:0,y:-2},.2,true,false)
 assert.equal(guide.progress,initial)
 guide.update({x:0,y:-2},.2,true,true)
 const waiting=guide.progress
 assert.ok(waiting>initial)
 const swarm=guide.swarm()
 guide.update({x:0,y:-2},.6,false,true)
 assert.equal(guide.progress,waiting)
 assert.notDeepEqual(guide.swarm(),swarm)
 assert.equal(guide.swarm().length,3)
 guide.update({x:0,y:-3},.2,true,true)
 assert.ok(guide.progress>waiting)
})

test('el sòl visible del sender continua cap al sud i a l’esquerra sense obrir la zona de pas',()=>{
 const terrain=terrainGeometry(true)
 terrain.computeBoundingBox()
 assert.ok(terrain.boundingBox.min.x< -24&&terrain.boundingBox.max.z>30)
 assert.equal(lightwoodWalkable(-20,5,true),false)
 assert.equal(lightwoodWalkable(-2,20,true),false)
 terrain.dispose()
})

test('el molí exigeix els tres passos, conserva el gir i només arrenca una vegada',()=>{
 let state=readMillRepair(null)
 assert.equal(advanceMillRepair(state,'book'),state)
 assert.equal(advanceMillRepair(state,'start'),state)
 assert.equal(advanceMillRepair(state,'fit','cog'),state)
 state=advanceMillRepair(state,'fit','key')
 assert.equal(advanceMillRepair(state,'fit','key'),state)
 assert.equal(advanceMillRepair(state,'pattern','key'),state)
 state=advanceMillRepair(state,'rotate')
 assert.deepEqual([state.step,state.turn],[1,0])
 state=readMillRepair(JSON.stringify(state))
 state=advanceMillRepair(state,'rotate')
 assert.deepEqual([state.step,state.turn],[2,1])
 assert.equal(advanceMillRepair(state,'pattern','plate'),state)
 assert.equal(advanceMillRepair(state,'start'),state)
 state=advanceMillRepair(state,'pattern','key')
 assert.equal(readMillRepair(JSON.stringify(state)).step,3)
 state=advanceMillRepair(state,'start')
 assert.equal(readMillRepair(JSON.stringify(state)).step,4)
 assert.equal(advanceMillRepair(state,'start'),state)
 assert.equal(advanceMillRepair(state,'book'),state)
 state=advanceMillRepair(state,'clue')
 assert.equal(readMillRepair(JSON.stringify(state)).clueSeen,true)
 assert.equal(readMillRepair(JSON.stringify(state)).bookUnlocked,false)
 state=advanceMillRepair(state,'book')
 assert.equal(readMillRepair(JSON.stringify(state)).bookUnlocked,true)
 assert.equal(advanceMillRepair(state,'book'),state)
 assert.equal(readMillRepair('{"step":4,"clueSeen":true}').bookUnlocked,false)
 assert.equal(readMillRepair('{"step":20}').step,0)
 assert.equal(readMillRepair('{"step":1,"turn":1,"clueSeen":true}').clueSeen,false)
})

test('el vol autònom espera quan la Bruna recula i reprèn el recorregut gradualment',()=>{
 const guide=new AutonomousPassageGuide([{x:0,y:0},{x:0,y:-4},{x:4,y:-4}])
 guide.update({x:0,y:-1},.05,false,true)
 const initial=guide.progress
 guide.update({x:0,y:-1.1},.05,true,true)
 assert.ok(guide.progress>initial&&guide.progress-initial<.1)
 const stop=guide.progress
 const swarm=guide.swarm()
 for(const y of [-1.12,-1,-.8,-.4,0])guide.update({x:0,y},.05,y!==-1.12,true)
 const waiting=guide.progress
 assert.equal(waiting,stop)
 assert.notDeepEqual(guide.swarm(),swarm)
 guide.update({x:0,y:-.04},.05,true,true)
 assert.ok(guide.progress>waiting&&guide.progress-waiting<.1)
 for(let i=0;i<60;i++)guide.update({x:0,y:-.04},.05,false,true)
 assert.ok(guide.progress-waiting<.1)
})

const millSolutions=[[[1,1]],[[0,3]],[[2,2]],[[0,0],[1,2]],[[0,0],[1,0,2,0]],[[0,0],[1,0,2,1]],[[1,3]],[[0,2]],[[1,3]]]
const millMoves=solution=>solution.map(([piece,turn,x=0,y=0])=>({piece,turn,x,y}))

test('el Turó desa les peces i exigeix nou encerts abans d’engegar',()=>{
 const progress=new MillHillProgress()
 for(let i=0;i<hillRounds.length;i++){
  assert.equal(progress.start(),false)
  const moves=millMoves(millSolutions[i])
  for(const move of moves)assert.equal(progress.place(move),true)
  progress.state=readHillProgress(JSON.stringify(progress.state),null)
  assert.deepEqual(progress.state.moves,moves)
  assert.equal(progress.check(i),true)
  assert.equal(progress.check(i),false)
 }
 assert.equal(progress.start(),true)
 assert.equal(progress.start(),false)
 progress.readClue()
 assert.equal(progress.unlockBook(),true)
 assert.equal(progress.unlockBook(),false)
 const old=readHillProgress(null,'{"step":4,"bookUnlocked":true,"clueSeen":true}')
 assert.equal(old.solved,9)
 assert.equal(old.bookUnlocked,true)
 const halfway=readHillProgress(null,'{"step":2,"welcomed":true}')
 assert.equal(halfway.solved,6)
 assert.equal(halfway.running,false)
 const draft=readHillProgress('{"solved":4,"shape":"rectangle","angle":90}',null)
 assert.equal(draft.solved,4)
 assert.deepEqual(draft.moves,[])
})

test('el taller distingeix reflectir de girar i accepta encaixos equivalents sense solapaments',()=>{
 for(const [index,round] of hillRounds.entries()){
  if(round.kind==='build')continue
  const valid=round.pieces.flatMap((_,piece)=>[0,1,2,3].map(turn=>({piece,turn,x:0,y:0}))).filter(move=>hillMatches(round,[move]))
  assert.equal(valid.length,1,`repte ${index+1}`)
 }
 const square=hillRounds[3]
 assert.equal(hillMatches(square,millMoves([[0,2],[1,0]])),true)
 assert.equal(hillMatches(square,millMoves([[0,1],[1,3]])),true)
 assert.equal(hillMatches(square,millMoves([[0,0],[1,0]])),false)
 assert.equal(hillMatches(square,millMoves([[0,0],[0,2]])),false)
 assert.equal(hillMatches(hillRounds[4],millMoves([[0,0],[1,0,3,0]])),false)
})

test('el Turó integra les peces al desament de l’aventura i conserva els premis i les pantalles obertes',()=>{
 const seed=testProgress('workshop',false,{variant:0,muted:true,music:'off'})
 const save=new Save({...seed,workshop:2,challengeCoins:17})
 const run=new MillHillProgress({state:adventureMill(save.current.mill,save.current.workshop),save:state=>save.setMill(state)})
 assert.equal(run.state.solved,3)
 assert.equal(save.current.challengeCoins,17)
 for(let i=3;i<9;i++){
  for(const move of millMoves(millSolutions[i]))assert.equal(run.place(move),true)
  assert.equal(run.check(i),true)
 }
 assert.equal(save.current.workshop,5)
 assert.equal(run.start(),true)
 assert.equal(save.current.workshop,6)
 assert.equal(save.current.challengeCoins,29)
 assert.equal(run.start(),false)
 assert.equal(save.current.challengeCoins,29)
 run.readClue();run.unlockBook()
 assert.equal(save.current.mill.bookUnlocked,true)
 assert.equal(adventureMill(undefined,6).bookUnlocked,true)
})

test('la càmera del Turó segueix la Bruna amb una escala fixa i profunditat suau',()=>{
 for(const [w,h] of [[320,568],[390,740],[1280,800]]){
  const first=hillFrame(w,h,hillTrail[0])
  const last=hillFrame(w,h,hillTrail.at(-1))
  assert.ok(last.y>first.y)
  for(const hero of hillTrail){
   const {x,y,scale}=hillFrame(w,h,hero)
   assert.equal(scale,first.scale)
   assert.ok(x+hero.x*scale>0&&x+hero.x*scale<w)
   assert.ok(y+hero.y*scale>0&&y+hero.y*scale<h)
  }
 }
 let previous=depthScale(0)
 for(let i=1;i<=200;i++){
  const size=depthScale(i/200)
  assert.ok(size>=previous&&size-previous<.003)
  previous=size
 }
})

test('les cuques s’avancen en trams i la Bruna les pot retrobar al mateix punt',()=>{
 const guide=new AutonomousPassageGuide([{x:0,y:0},{x:0,y:-30}])
 let walked=0,peak=0
 for(let i=0;i<55;i++){
  walked+=.11
  guide.update({x:0,y:-walked},.031,true,true)
  peak=Math.max(peak,guide.progress-walked)
 }
 assert.ok(peak>3.5&&peak<=5.35)
 const hold=guide.progress
 guide.update({x:0,y:-walked},.4,false,true)
 guide.update({x:0,y:-walked+1.1},.4,true,true)
 assert.equal(guide.progress,hold)
 for(let i=0;i<30;i++){
  walked+=.11
  guide.update({x:0,y:-walked},.031,true,true)
 }
 assert.ok(guide.progress>hold)
})

test('el cel del Sender separa el moviment de les estrelles, la lluna i les dues carenes',()=>{
 for(const aspect of [390/740,1280/800]){
  const first=senderParallax(-2,3.55,aspect),last=senderParallax(1.59,-9.28,aspect)
  const delta=['stars','moon','far','near'].map(layer=>Math.hypot(
   last[layer][0]-first[layer][0],last[layer][1]-first[layer][1]))
  assert.ok(delta[0]<delta[1]&&delta[1]<delta[2])
  assert.ok(delta[3]>delta[2]*2)
 }
})

test('el carretó del pont és al voral i les cuques volen cap al cartell i per damunt de la porta',()=>{
 const {x,y}=bridgeCartSite
 assert.equal(onBridge(x,y),false)
 assert.equal(walkable(x,y,true),false)
 assert.equal(walkable(x,y,false),false)
 assert.equal(walkable(3.38,.16,false),true)
 assert.ok(trailDistance(x,y)>.82)
 const swarm=forestFireflies(0)
 const near=(site,time)=>swarm.swarm(time).every(fly=>Math.hypot(fly.x-site.x,fly.y-site.y)<.65)
 assert.equal(near(bridgeCartSite,1),true)
 swarm.update(1,5.6,false)
 assert.equal(near(forestCipher,6.6),true)
 swarm.update(2,5.6,false)
 assert.equal(near(forestGateSpot,12.2),true)
 assert.ok(swarm.swarm(12.2).every(fly=>fly.height>3.6))
 swarm.update(3,1.25,false)
 assert.deepEqual(swarm.swarm(14),[])
})

test('el bosc de la porta es fa fosc només després de conèixer en Roc i acostar-se al cartell',()=>{
 const riba={x:-2.85,y:.05},roc={x:-3.42,y:.45},cartell={x:-4.98,y:.68}
 assert.equal(forestDuskShouldStart(riba,true,true),false)
 assert.equal(forestDuskShouldStart(cartell,true,true),false)
 assert.equal(forestDuskShouldStart(roc,true,false),false)
 assert.equal(forestDuskShouldStart(cartell,true,false),true)
 assert.equal(forestDuskShouldStart(riba,false,false),true)
})

test('el capvespre puja la càmera i acaba abans de recollir el fanalet',()=>{
 assert.deepEqual(forestDuskFrame(0),{shade:0,lift:0,staging:false})
 const lookingUp=forestDuskFrame(2.5)
 assert.equal(lookingUp.lift,1)
 assert.ok(lookingUp.shade>0&&lookingUp.shade<1&&lookingUp.staging)
 assert.deepEqual(forestDuskFrame(5.35),{shade:1,lift:0,staging:false})
})

test('els fanals de les proves queden al voral i la Bruna pot arribar a les parades',()=>{
 for(const region of regionIds){
  const positions=[]
  for(const i of [0,1,2]){
   const station=region==='serpent'?serpentParkStations[i]:region==='orchard'&&i===0?[-1.65,3.3]:region==='orchard'&&i===2?[1.05,-3.05]:levelStation(region,i)
   const lamp=stationVerge(region,i,station,true,positions)
   assert.equal(onLevelPath(region,...lamp,true),false,region+' '+lamp)
   for(const [x,y] of positions)assert.ok(Math.hypot(x-lamp[0],y-lamp[1])>=2.65,region+' '+lamp)
   positions.push(lamp)
   assert.equal(onLevelPath(region,...station,true),true,region+' '+station)
  }
 }
})

test('els cartells i les banderes disminueixen al llarg de cada aventura',()=>{
 for(const region of regionIds){
  const scales=[routeMarkScale(region,'entrance',...levelEntrance(region)),
   ...[0,1,2].map(i=>routeMarkScale(region,'flag',...levelStation(region,i))),
   routeMarkScale(region,'exit',...levelExit(region))]
  assert.ok(scales.every((value,i)=>i===0||value<scales[i-1]),region)
  for(const scale of scales)assert.ok(trailBounds('flag',{x:0,y:0},30*scale).width>=44)
 }
})

test('el Serpent 3D permet travessar la gespa i vorejar els obstacles',()=>{
  const spawn=new Vector2(...levelArrival('serpent',false))
  const grass=new Vector2(6.5,4)
  assert.equal(onLevelPath('serpent',grass.x,grass.y),false)
  for(const obstacle of Object.values(parkObjects))assert.equal(serpentWalkable(obstacle.x,obstacle.z),false)
  assert.equal(serpentWalkable(0,-6),false)
  assert.equal(serpentWalkable(5.8,-6),true)
  const targets=[grass,new Vector2(...serpentShopDoor),new Vector2(...levelExit('serpent')),
    ...[0,1,2].map(i=>new Vector2(...levelStop('serpent',i*2))),new Vector2(5.8,-8)]
  for(const target of targets){
    const path=serpentWalkPath(spawn,target)
    assert.ok(path.at(-1)?.distanceTo(target)<.01,'Destí inaccessible '+target.toArray())
    let from=spawn
    for(const point of path){
      const steps=Math.max(1,Math.ceil(from.distanceTo(point)/.035))
      for(let i=0;i<=steps;i++){
        const sample=from.clone().lerp(point,i/steps)
        assert.equal(serpentWalkable(sample.x,sample.y),true)
      }
      from=point
    }
  }
})
import { serpentParkDoor, serpentParkEntrance, serpentParkExit, serpentParkSpawn, serpentParkStations } from '../src/serpent-park-path'

test('el nou Serpent té camí entre les dues entrades, les tres parades i la botiga',()=>{
  const [x,y]=serpentParkSpawn.south
  const start={x,y}
  const targets=[serpentParkEntrance,serpentParkDoor,serpentParkExit,serpentParkSpawn.north,...serpentParkStations]
  assert.equal(onLevelPath('serpent',-4,0,true),false)
  assert.equal(onLevelPath('serpent',6,0,true),false)
  for(const [x,y] of targets){
    assert.ok(onLevelPath('serpent',x,y,true),`Fora del camí: ${x},${y}`)
    const route=routeClick('serpent',start,{x,y},true)
    const arrival=route.at(-1)
    assert.deepEqual([arrival?.x,arrival?.y],[x,y])
    let previous=start
    for(const point of route){
      for(let i=0;i<=30;i++)assert.ok(onLevelPath('serpent',previous.x+(point.x-previous.x)*i/30,previous.y+(point.y-previous.y)*i/30,true))
      previous=point
    }
  }
})

test('la recreativa cobra l’entrada una vegada i descompta cada error del premi',()=>{
 const save=new Save(testProgress('skating',false,{variant:0,muted:true}))
 const before=stats(save.current).coins
 let expected=before
 for(let round=0;round<8;round++){
  const index=nativeExercise('music',round,true).index
  const answer=musicAnswer(index,arcadeMelodyLength(round))
  const price=round===0?1:0
  const misses=Math.min(round,4)
  assert.equal(arcadeEntryPrice('skating',0,save.current),price)
  assert.equal(answer.length,Math.min(4+round,7))
  assert.equal(save.beginArcade('skating',0,round),true)
  assert.equal(save.beginArcade('skating',0,round),true)
  assert.equal(save.arcadePrize('skating',0),3)
  assert.equal(stats(save.current).coins,expected-price)
  for(let attempt=1;attempt<=misses;attempt++){
   assert.equal(save.finishNativeArcade('skating',round,answer.slice(1)),false)
   assert.equal(save.missArcade('skating',0,round),Math.max(0,3-attempt))
   assert.equal(stats(save.current).coins,expected-price)
  }
  const prize=Math.max(0,3-misses)
  assert.deepEqual(save.finishNativeArcade('skating',round,answer),{coins:prize})
  assert.equal(save.missArcade('skating',0,round),false)
  expected+=prize-price
  assert.equal(stats(save.current).coins,expected)
 }
 assert.equal(save.current.skating,0)
 assert.equal(stats(save.current).coins,before+5)
 assert.deepEqual(Array.from({length:8},(_,n)=>arcadeChallenge('space',n)),[0,4,2,1,5,3,5,3])
 assert.equal(arcadeChallenge('caves',7)%6,5)
})

test('un error de recreativa es conserva en tancar i reobrir la partida',()=>{
 memory.set(key,JSON.stringify(testProgress('garden',false,{variant:0,muted:true})))
 const save=new Save(),before=stats(save.current).coins
 assert.equal(save.beginArcade('garden',0,0),true)
 assert.equal(save.missArcade('garden',0,0),2)
 const reopened=new Save()
 assert.equal(reopened.beginArcade('garden',0,0),true)
 assert.equal(reopened.arcadePrize('garden',0),2)
 assert.equal(stats(reopened.current).coins,before-1)
 const proof=Array.from({length:12},(_,i)=>i%3).join(',')+'|4'
 assert.deepEqual(reopened.finishAssignedArcade('garden',0,proof),{coins:2})
 assert.equal(stats(new Save().current).coins,before+1)
})


test('rellotge a la muntanya, música al patinatge i brúixola al festival; migració única',()=>{
 const key='aventures-bruna-jocs-v1',rev='aventures-bruna-jocs-revisio-v2'
 const before=memory.get(key),priorRevision=memory.get(rev)
 try{
  memory.delete(key);memory.delete(rev)
  const fresh=readGameAssignments()
  assert.equal(fresh.mountain,'clock');assert.equal(fresh.skating,'music');assert.equal(fresh.festival,'directions')
  const old={...fresh,mountain:'directions',skating:'clock',festival:'music'}
  memory.set(key,JSON.stringify(old));assert.deepEqual(readGameAssignments(),fresh)
  assert.equal(memory.get(rev),'1')
  // An intentional later reassignment must not be remapped.
  assert.equal(saveGameAssignments(old),true);assert.deepEqual(readGameAssignments(),old)
  const custom=moveGame(old,'clock','garden');memory.delete(rev);memory.set(key,JSON.stringify(custom))
  assert.deepEqual(readGameAssignments(),custom)
  memory.delete(key);memory.delete(rev)
  const run=new Save(testProgress('skating',false,{variant:0,muted:true}))
  assert.equal(run.finishAssignedChapter('skating',0,musicAnswer(0)),3)
 }finally{
  if(before===undefined)memory.delete(key);else memory.set(key,before)
  if(priorRevision===undefined)memory.delete(rev);else memory.set(rev,priorRevision)
 }
})

test('les assignacions intercanvien jocs, es desen i s’apliquen a les parades i a la recreativa',()=>{
  const config='aventures-bruna-jocs-v1'
  const prior=memory.get(config)
  try{
    const initial=readGameAssignments()
    assert.equal(new Set(Object.values(initial)).size,editableScreens.length)
    const swapped=moveGame(initial,'shapes','garden')
    assert.equal(swapped.garden,'shapes')
    assert.equal(swapped.workshop,'count')
    const selected=moveGame(swapped,'trivial','market')
    assert.equal(selected.market,'trivial')
    assert.ok(!Object.values(selected).includes('scale'))
    assert.equal(moveGame(selected,'sudoku','garden'),selected)
    assert.equal(saveGameAssignments(selected),true)
    assert.deepEqual(readGameAssignments(),selected)
    assert.equal(assignedGame('orchard'),'sudoku')
    assert.deepEqual(nativeExercise(assignedGame('garden'),0),{chapter:'workshop',index:0})
    assert.equal(arcadeEntries('garden')[0].name,'Formes i girs')
    assert.equal(arcadeEntries('market')[0].name,'Trivial')
    const run=new Save(testProgress('garden',false,{variant:0,muted:true}))
    assert.equal(run.finishAssignedChapter('garden',0,'circle',45),false)
    assert.equal(run.finishAssignedChapter('garden',0,'triangle',45),3)
    assert.equal(run.current.garden,1)
    assert.equal(run.current.workshop,0)
    const marketRun=new Save(testProgress('market',false,{variant:0,muted:true}))
    assert.equal(marketRun.finishSpecialChapter('market',0,'Primavera'),false)
    assert.equal(marketRun.finishSpecialChapter('market',0,'Tardor'),3)
    assert.equal(marketRun.current.market,1)
    const arcade=new Save({...testProgress('market',false,{variant:0,muted:true}),legacyCredit:10})
    assert.equal(arcade.beginArcade('market',0,0),true)
    assert.equal(arcade.finishAssignedArcade('market',0,'Primavera'),false)
    assert.ok(arcade.finishAssignedArcade('market',0,'Tardor'))
    assert.equal(arcade.finishAssignedArcade('market',0,'Tardor'),false)
  }finally{
    if(prior===undefined)memory.delete(config)
    else memory.set(config,prior)
  }
})


test('els tres fanalets es desen per ordre i el premi només es concedeix una vegada',()=>{
  memory.set(key,JSON.stringify({version:2,solved:challengeCount,reward:true,variant:0,muted:true,decoration:{}}))
  const first=new Save()
  assert.equal(first.finishTransformation(lightwood,'rierol','11'),false)
  assert.equal(first.finishTransformation(lightwood,'camí','99'),false)
  assert.equal(first.missTransformation(lightwood,'camí'),true)
  assert.equal(first.finishTransformation(lightwood,'camí',String(lightwoodCount(0))),2)
  assert.equal(first.finishTransformation(lightwood,'camí',String(lightwoodCount(0))),false)
  const partial=new Save()
  assert.deepEqual(partial.transformation(lightwood),{completed:['camí'],misses:0})
  assert.equal(partial.finishTransformation(lightwood,'rierol',String(lightwoodSeries(0)[3])),3)
  assert.equal(partial.finishTransformation(lightwood,'clariana','111122'),false)
  assert.equal(partial.finishTransformation(lightwood,'clariana','111222'),3)
  const complete=new Save()
  assert.deepEqual(complete.transformation(lightwood).completed,lightwood.objectives.map(item=>item.id))
  assert.equal(complete.current.challengeCoins,8)
  assert.equal(complete.current.reward,true)
})

test('l’efecte restaurat reapareix encès i el moviment reduït activa el sector sense animar',()=>{
  const phases=new TransformationSequence(lightwood.objectives,1)
  assert.deepEqual(phases.amounts,[1,0,0])
  assert.equal(phases.update(2,1.3,false).id,'rierol')
  assert.deepEqual(phases.amounts,[1,.5,0])
  assert.equal(phases.update(2,1.3,false),undefined)
  assert.equal(phases.update(3,0,true).id,'clariana')
  assert.deepEqual(phases.amounts,[1,1,1])
})

test('el camí del Bosc de la Llum arriba als tres fanalets pel pont',()=>{
  const targets=[[-2.42,5],[1.93,.32],[.15,-7.7]].map(([x,z])=>new Vector2(x,z))
  let origin=new Vector2(...lightwoodStart)
  for(const target of targets){
    const route=lightwoodPath(origin,target)
    assert.ok(route.length)
    assert.ok(route.at(-1).distanceTo(target)<.4)
    assert.ok(route.every(p=>lightwoodWalkable(p.x,p.y)))
    origin=target
  }
  assert.equal(lightwoodWalkable(-4,-2.15),false)
})


test('el progrés de les aventures determina els tres sectors encesos',()=>{
  assert.deepEqual([0,1,2,3,4,5,6].map(regionLights),[0,0,1,1,2,2,3])
  assert.equal(regionLights(8),3)
  assert.ok(lightFrontDepth(18,18,100,24)>lightFrontDepth(58,18,100,24))
  assert.equal(lightFrontDepth(-22,18,100,24),lightFrontDepth(58,18,100,24))
})

test('la pausa del pont acaba en completar el sector intermedi, i la recompensa espera el tercer',()=>{
  const previousDocument=globalThis.document
  globalThis.document={createElement:()=>({getContext:()=>({})})}
  try{
    const path=new PathLighting(0)
    const completed=[]
    for(const phase of [1,2,3]){
      path.afterLighting(()=>completed.push(phase),phase)
      path.update(phase,1,false)
      path.finish()
      assert.equal(completed.length,phase-1)
      path.update(phase,2,false)
      path.finish()
      path.finish()
      assert.equal(completed.length,phase)
    }
    assert.deepEqual(completed,[1,2,3])
    assert.equal(path.reveal,0)
    assert.equal(new PathLighting(2).reveal,.352)
  }finally{globalThis.document=previousDocument}
})

test('els passos passen de bloquejats a transitables segons els reptes completats',()=>{
  for(const [id,zone] of Object.entries(groveZones)){
    let start=new Vector2(...zone.start)
    const destinations=[...zone.objectives.map(quest=>quest.point),zone.exit]
    for(const [phase,position] of destinations.entries()){
      const target=new Vector2(...position)
      const route=grovePath(id,start,target,phase)
      assert.ok(route.at(-1)?.distanceTo(target)<.13, id+' '+phase)
      assert.ok(route.every(p=>groveSurface(id,p.x,p.y,phase)!==null))
      start=target
    }
  }
  assert.equal(groveSurface('roures',1,-2.8,2),null)
  assert.equal(groveSurface('branques',-2,3.8,0),null)
  assert.equal(groveSurface('branques',-2,-1.65,1),null)
  assert.equal(groveSurface('branques',.8,-4.3,3),null)
})

test('la porta i el mapa del llac es desbloquegen en ordre i es desaran',()=>{
  memory.clear()
  const save=new Save()
  assert.equal(save.current.solved,0)
  assert.ok(save.current.story.includes('fil-del-llac'))
  assert.deepEqual(stats(save.current),{xp:0,level:1,coins:0})
  assert.equal(save.finishTransformation(forestGate,'cartell','',true),false)
  for(let i=0;i<challengeCount;i++)assert.notEqual(save.correct(i,false),false)
  assert.deepEqual(visibleStages(save.current),['forest'])
  assert.equal(save.finishTransformation(forestGate,'cartell','0,1,2,3,4'),false)
  save.seeStory('roc-trobat');save.seeStory('roc-company')
  assert.equal(save.finishTransformation(forestGate,'candau',lockCombination.join(',')),false)
  assert.equal(save.finishTransformation(forestGate,'cartell','0,1,2,3,4'),3)
  assert.equal(save.finishTransformation(forestGate,'candau','star,moon,lantern,firefly'),false)
  assert.equal(save.finishTransformation(forestGate,'candau',lockCombination.join(',')),3)
  assert.deepEqual(visibleStages(new Save().current),['forest'])
  save.seeStory('fanalet-trobat')
  assert.deepEqual(visibleStages(save.current),['forest','garden'])
  assert.equal(adjacentStage(save.current,'forest',1),'garden')
  assert.equal(adjacentStage(save.current,'garden',-1),'forest')
  save.setRegion('garden')
  assert.equal(new Save().current.region,'garden')
  memory.set(key,JSON.stringify({...save.current,garden:6,workshop:6,market:6}))
  const marketSave=new Save()
  assert.deepEqual(visibleStages(marketSave.current),['forest','garden','workshop','market','orchard'])
  assert.equal(adjacentStage(marketSave.current,'market',1),'orchard')
  assert.equal(adjacentStage(marketSave.current,'orchard',-1),'market')
  assert.deepEqual(companionsAt(marketSave.current),['roc'])
  for(let i=0;i<6;i++)assert.notEqual(marketSave.finishOrchardSudoku(i,[],true),false)
  for(let i=0;i<basketRounds.length;i++)assert.notEqual(marketSave.finishBasket(i,[],true),false)
  assert.deepEqual(companionsAt(marketSave.current),['roc','gla'])
  assert.ok(visibleStages(marketSave.current).includes('football'))

  memory.set(key,JSON.stringify({...marketSave.current,grove:'branques',region:null,
    challengeCoins:12,transformations:{...marketSave.current.transformations,'clariana-gla':{completed:['aglans-gla','mapa-gla'],misses:0}}}))
  const migrated=new Save()
  assert.equal(migrated.current.grove,undefined)
  assert.equal(migrated.current.region,'orchard')
  assert.equal(migrated.current.challengeCoins,12)
  assert.ok(stats(migrated.current).xp>=2*10+30)
  assert.equal(migrated.finishTransformation(glaZone,'aglans-gla','',true),false)
})

test('recupera les proves del pont quan encara no s’ha començat l’inici de la 0.94.0',()=>{
 const previous={version:2,solved:challengeCount,story:['camins-nous','fil-del-llac','entrada-porta','intro'],variant:3,muted:true}
 memory.set(key,JSON.stringify(previous))
 const fresh=new Save()
 assert.equal(fresh.current.solved,0)
 assert.ok(!fresh.current.story.includes('entrada-porta'))
 assert.equal(fresh.current.variant,3)
 assert.equal(fresh.current.muted,true)
 assert.equal(fresh.correct(0,false),3)
 memory.set(key,JSON.stringify({...previous,story:[...previous.story,'roc-trobat','roc-company']}))
 assert.equal(new Save().current.solved,challengeCount)
 assert.ok(new Save().current.story.includes('roc-trobat'))
})

test('la primera pantalla i la porta avancen quan saltes proves sense premi per repte',()=>{
  memory.set(key,JSON.stringify({version:2,solved:2,story:[]}))
  const save=new Save()
  assert.ok(save.current.story.includes('fil-del-llac'))
  const before=save.current.challengeCoins
  for(let i=2;i<challengeCount;i++)assert.equal(save.correct(i,false,true),0)
  assert.equal(save.current.challengeCoins,before)
  assert.equal(save.finishTransformation(forestGate,'cartell','',true),false)
  save.seeStory('roc-trobat');save.seeStory('roc-company')
  assert.equal(save.finishTransformation(forestGate,'candau','',true),false)
  assert.equal(save.finishTransformation(forestGate,'cartell','',true),0)
  assert.equal(save.finishTransformation(forestGate,'cartell','',true),false)
  assert.equal(save.finishTransformation(forestGate,'candau','',true),0)
  const resumed=new Save()
  resumed.seeStory('fanalet-trobat')
  assert.deepEqual(visibleStages(resumed.current),['forest','garden'])
  assert.equal(resumed.finishSpecialChapter('garden',0,'',true),0)
  assert.equal(new Save().current.garden,1)
  assert.equal(resumed.current.challengeCoins,before)
})

test('saltar una ronda de recreativa la tanca sense pagar el premi',()=>{
  memory.set(key,JSON.stringify({version:2,solved:challengeCount,garden:6,workshop:6,market:6,orchard:6}))
  const save=new Save()
  const before=stats(save.current).coins
  assert.equal(save.finishArcade(0,0,[],true),false)
  assert.equal(save.beginArcade('orchard',0,0),true)
  assert.deepEqual(save.finishArcade(0,0,[],true),{coins:0})
  assert.equal(save.finishArcade(0,0,[],true),false)
  const resumed=new Save()
  assert.equal(resumed.current.arcadeRounds[0],1)
  assert.equal(stats(resumed.current).coins,before-1)
})

test('una partida saltada es desa sense comptar com a domini educatiu',()=>{
  memory.set(key,JSON.stringify(testProgress('workshop',false,{variant:0,muted:true})))
  const save=new Save()
  const entry={game:'factory',concept:'Unitats i desenes',level:1,solved:true,skipped:true,attempts:0,hints:0,date:'2026-11-22'}
  for(let serial=0;serial<3;serial++)assert.equal(save.finishFieldRound({...entry,serial}),0)
  const resumed=new Save()
  assert.equal(resumed.current.fieldLearning.next.factory,3)
  assert.ok(resumed.current.fieldLearning.history.every(row=>row.solved&&row.skipped))
  assert.equal(suggestedFieldLevel(resumed.current.fieldLearning.history,'factory'),1)
})

test('les vuit variants de la brúixola tenen un recorregut vàlid i exigeixen totes les fites',()=>{
  const variants=[]
  for(let variant=0;variant<compassVariants;variant++){
    const {route,links}=compassLayout(variant)
    const moves=route.slice(1).map((to,i)=>compassDirections.find(d=>lakeCompassMove(route[i],d.id,links)===to)?.id)
    assert.ok(moves.every(Boolean))
    assert.equal(checkCompass([variant,...moves].join(',')),true)
    assert.equal(checkCompass([variant,...moves.slice(0,-1)].join(',')),false)
    variants.push(route.join(','))
  }
  assert.equal(new Set(variants).size,compassVariants)
})

test('les dues trobades es conserven amb les recompenses i la regió anterior queda compatible',()=>{
  memory.set(key,JSON.stringify({version:2,solved:challengeCount,garden:6,workshop:6,market:6,legacyCredit:9,story:['camins-nous']}))
  const save=new Save()
  assert.equal(save.finishTransformation(groveZones.branques,'escala','0,1,2,3'),false)
  assert.deepEqual(companionsAt(save.current),[])
  save.setGrove('roures')
  assert.equal(new Save().current.grove,'roures')
  save.seeStory('roc-trobat')
  const answers=['0,0,0,0,0,0,-1,-1','roure','0,1,2,3']
  for(const [i,quest] of groveZones.roures.objectives.entries()){
    assert.equal(save.finishTransformation(groveZones.roures,quest.id,answers[i]),3)
    assert.equal(save.finishTransformation(groveZones.roures,quest.id,answers[i]),false)
  }
  save.seeStory('roc-company')
  save.setGrove('branques')
  save.seeStory('gla-trobada')
  assert.deepEqual(companionsAt(new Save().current),['roc'])
  assert.equal(save.finishTransformation(groveZones.branques,'escala','3,2,1,0'),false)
  assert.equal(save.finishTransformation(groveZones.branques,'escala','0,1,2,3'),3)
  assert.equal(save.finishTransformation(groveZones.branques,'pont-alt','0,2'),3)
  assert.equal(save.finishTransformation(groveZones.branques,'retrobament','0,1,0'),3)
  save.seeStory('gla-company')
  const after=new Save().current
  assert.equal(after.grove,'branques')
  assert.equal(after.challengeCoins,18)
  assert.equal(after.legacyCredit,9)
  assert.equal(after.market,6)
  assert.deepEqual(companionsAt(after),['roc','gla'])
})

test('els vuit jocs generen partides consecutives diferents i resolubles als tres nivells',()=>{
  for(const level of fieldLevels){
    for(const id of fieldIds){
      let previous=''
      for(let serial=0;serial<120;serial++){
        const round=dealField(id,level,serial,Math.floor(serial/40))
        const unique=JSON.stringify(round)
        assert.notEqual(unique,previous,id+' nivell '+level+' ronda '+serial)
        previous=unique
        switch(round.id){
          case 'factory':{
            assert.ok(round.total>0&&round.total<=[0,20,50,100][level])
            break
          }
          case 'jumps':{
            assert.ok(jumpDistance(round)<=round.limit)
            if(level===3)assert.ok(round.start>round.target)
            break
          }
          case 'box':{
            const [start,change,end]=round.values
            assert.equal(end,start+(round.inward?change:-change)+round.second)
            assert.ok(Math.min(...round.values)>0)
            break
          }
          case 'detective':{
            assert.equal(round.prompts.length,3)
            assert.equal(detectiveSolutions(round).length,1)
            assert.equal(new Set(round.candidates.map(x=>x.name)).size,round.candidates.length)
            break
          }
          case 'glass':{
            const canFill=(slot,left)=>slot===round.slots.length||left.some((piece,i)=>[0,1,2,3].some(turn=>
              paneFits(round,{...piece,turn},round.slots[slot]))&&canFill(slot+1,left.filter((_,j)=>j!==i)))
            assert.ok(canFill(0,round.pieces))
            const sample=round.slots[0]
            assert.equal(paneFits(round,{...sample,turn:(sample.turn+1)%4},sample),false)
            break
          }
          case 'marketList':{
            const cheap=round.list.map(line=>round.products.map((p,i)=>({p,i})).filter(({p})=>p.name===line||p.category===line).sort((a,b)=>a.p.price-b.p.price)[0].i)
            assert.ok(shoppingValid(round,cheap))
            assert.equal(shoppingValid(round,[...cheap,cheap[0]]),false)
            assert.ok(level===3||round.products.every(p=>p.price%100===0))
            break
          }
          case 'robot':{
            if(round.method==='add')assert.equal(round.answer,round.a+round.b)
            if(round.method==='subtract')assert.equal(round.answer,round.a-round.b)
            if(round.method==='compare')assert.equal(round.answer,Math.sign(round.a-round.b))
            if(round.method==='group')assert.equal(round.answer,round.a*10+round.b)
            if(round.method==='series')assert.deepEqual(round.items.map((v,i)=>i===2?round.answer:v),Array.from({length:5},(_,i)=>round.a+i*round.b))
            assert.notEqual(round.wrong,round.answer)
            break
          }
          case 'survey':{
            const counts=round.foods.map((_,i)=>round.votes.filter(n=>n===i).length)
            assert.equal(new Set(counts).size,counts.length)
            assert.ok(counts.every(n=>n>0))
            break
          }
        }
      }
    }
  }
})

test('les accions manipulables donen informació i permeten rectificar',()=>{
  const order={id:'factory',start:15,total:19,order:'Prepara 19 peces'}
  const factory=factoryBoard(order)
  for(let i=0;i<5;i++)factory.act('add',1)
  assert.equal(factory.valid(),false)
  factory.act('add',-1)
  assert.equal(factory.valid(),true)
  factory.act('unpack',0)
  assert.equal(factory.valid(),false)
  factory.act('pack',0)
  assert.equal(factory.valid(),true)

  const round=dealField('survey',3,6)
  const survey=surveyBoard(round,3)
  assert.match(survey.act('bar',(round.votes[0]+1)%3),/Mira/)
  assert.equal(survey.ready(),false)
  for(const answer of round.votes)survey.act('bar',answer)
  const counts=round.foods.map((_,i)=>round.votes.filter(n=>n===i).length)
  survey.act('bar',counts.indexOf(Math.max(...counts)))
  assert.equal(survey.step(),true)
  survey.act('bar',counts.indexOf(Math.min(...counts)))
  assert.equal(survey.step(),true)
  const [a,b]=round.comparison
  for(let i=0;i<counts[a]-counts[b];i++)survey.act('difference',1)
  assert.equal(survey.valid(),true)
})

test('el seguiment educatiu i els premis s’acumulen sense repetir-se ni alterar compres',()=>{
  const p=testProgress('workshop',false,{variant:0,muted:true})
  p.decoration={owned:{bed:12},placed:{bed:'bed'},projector:null}
  memory.set(key,JSON.stringify(p))
  const save=new Save(),start=stats(save.current).coins
  const entry={game:'factory',concept:'Unitats i desenes',level:1,serial:0,solved:true,attempts:1,hints:0,date:'2026-11-21'}
  assert.equal(save.finishFieldRound(entry),1)
  assert.equal(save.finishFieldRound(entry),null)
  assert.equal(save.finishFieldRound({...entry,serial:1}),0)
  assert.equal(save.finishFieldRound({...entry,serial:2,solved:false,level:2,hints:1}),0)
  assert.equal(save.finishFieldRound({...entry,serial:3,level:2}),2)
  assert.equal(save.finishFieldRound({...entry,game:'glass',serial:0}),null)
  const reopened=new Save()
  assert.equal(stats(reopened.current).coins,start+3)
  assert.deepEqual(reopened.current.decoration,p.decoration)
  assert.equal(reopened.current.fieldLearning.earned.factory,3)
  assert.equal(reopened.current.fieldLearning.next.factory,4)
  assert.equal(reopened.current.fieldLearning.history.length,4)
  assert.equal(suggestedFieldLevel(reopened.current.fieldLearning.history,'factory'),2)
  assert.deepEqual(readFieldLearning({next:{factory:-1},earned:{factory:45},history:[{...entry,attempts:-1}]}),{next:{},earned:{},history:[]})
})

test('el filtre de catàleg manté la selecció dins de la botiga i «Tots» recupera l’aparador sencer',()=>{
  assert.equal(catalogFilter('fabricat'),false)
  assert.equal(catalogFilter('all'),true)
  for(const shop of regionIds){
    const products=shopItems(shop)
    assert.deepEqual(catalogItems(shop,'all'),products)
    const types=new Set(products.map(product=>product.collection))
    for(const type of types)assert.deepEqual(catalogItems(shop,type),products.filter(product=>product.collection===type))
  }
})

test('el mapa pot previsualitzar tots els destins publicats sense obrir-los a la partida real',()=>{
  const original=new Save(testProgress('forest',false,{variant:2,muted:true})).current
  const modernRouteStages=storyStages({story:['camins-nous','fil-del-llac']})
  assert.ok(!modernRouteStages.includes('night-passage')&&!modernRouteStages.includes('branques'))
  for(const story of [['camins-nous','fil-del-llac'],['intro']]){
    original.story=story
    for(const stage of storyStages(original).filter(stage=>stage!=='forest')){
      const preview=mapVisitProgress(stage,original)
      assert.ok(stageAvailable(stage,preview),stage)
      assert.equal(stageAvailable(stage,original),false,stage)
      assert.equal(preview.variant,original.variant)
      const temporary=new Save(preview)
      assert.equal(temporary.temporary,true)
    }
  }
  assert.equal(original.solved,0)
  assert.equal(original.region,null)
})

test('en Roc alterna l’espera amb ensumar i reprèn el repòs quan s’atura',()=>{
  const clock=new RocIdleClock()
  assert.equal(clock.update(1).bow,0)
  assert.ok(clock.update(1.4).bow>.9)
  assert.equal(clock.update(1.8).bow,0)
  assert.ok(clock.update(3.6).bow>.9)
  assert.notEqual(rocIdlePose(.4).tail,rocIdlePose(1.5).tail)
  assert.equal(clock.update(.1,true).bow,0)
  assert.equal(clock.update(1.2).bow,0)
  assert.equal(clock.update(5,false,true).tail,0)
})

test('a les restes de les Espurnes es valida el nombre que queda al fanalet', () => {
  for (let variant=0; variant<3;variant++){
    for (const step of [2,8]){
      const task=valleyExercise(step,variant)
      const [start,removed]=task.equation.split(/ − | = /).map(Number)
      assert.match(task.equation,/ = \?$/)
      assert.ok(sparkMatches(task,start-removed))
      assert.equal(sparkMatches(task,removed),false)
    }
  }
})

test('el menú principal separa l’aventura i les partides de jocs', () => {
  const oldWindow=globalThis.window,oldDocument=globalThis.document
  globalThis.window={}
  globalThis.document={baseURI:'https://bruna.test/'}
  try{
    const fresh=testProgress('forest',false,{variant:0,muted:false,music:'off'})
    assert.equal(isFreshAdventure(fresh),true)
    const freshMain=gameMenu('main',fresh,'El bosc dels nombres','',false,false)
    assert.match(freshMain,/data-action="menu-adventure"[^>]*>.*<span>Aventura<\/span>/)
    assert.match(freshMain,/data-action="menu-games"[^>]*>.*<span>Jocs<\/span>/)
    assert.doesNotMatch(freshMain,/data-action="resume"/)

    const freshAdv=gameMenu('adventure',fresh,'El bosc dels nombres','',false,false)
    assert.match(freshAdv,/data-action="adventure-continue" disabled/)
    assert.match(freshAdv,/data-action="adventure-new"[^>]*>.*Comença l’aventura/)

    const started={...fresh,solved:1}
    assert.equal(isFreshAdventure(started),false)
    const startedMain=gameMenu('main',started,'El bosc dels nombres','',false,true)
    assert.match(startedMain,/data-action="resume"/)

    const startedAdv=gameMenu('adventure',started,'El bosc dels nombres','',false,false)
    assert.doesNotMatch(startedAdv,/data-action="adventure-continue" disabled/)
    assert.match(startedAdv,/Continua l’aventura/)
    assert.match(startedAdv,/Comença una aventura nova/)

    const games=gameMenu('games',fresh,'El bosc dels nombres','',false,false)
    assert.match(games,/<h2 id="panel-title">Jocs<\/h2>/)
    for(const game of newGames)assert.ok(games.includes(`data-action="lab-new" data-value="${game.id}"`),game.id)
    for(const game of labExistingGames)assert.ok(games.includes(`data-action="lab-existing" data-value="${game.id}"`),game.id)
    for(const id of fieldIds)assert.ok(games.includes(`data-action="menu-field-play" data-value="${id}"`),id)
  }finally{globalThis.window=oldWindow;globalThis.document=oldDocument}
})

test('la música de fons combina el tema del menú amb les quatre melodies d’aventura',()=>{
  assert.equal(defaultMusic,'soundtrack')
  assert.equal(menuTrack.file,'media/musica-menu.mp3')
  assert.deepEqual(adventureTracks.map(t=>t.file),['media/musica-aventura-3.mp3','media/musica-aventura-1.mp3','media/musica-aventura-2.mp3','media/musica-aventura-4.mp3'])

  const player=new ForestAudio(false,'soundtrack')
  assert.equal(defaultMusicVolume,20)
  assert.equal(player.musicGain(),musicGain(20))
  assert.ok(player.musicGain()<.12)
  assert.equal(player.currentMusicFile(),null)
  player.setScene('menu')
  assert.equal(player.musicGain(),musicGain(20,'menu'))
  assert.equal(player.musicGain(),musicGain(15))
  assert.equal(player.currentMusicFile(),'media/musica-menu.mp3')
  player.setMusicVolume(0)
  assert.equal(player.currentMusicFile(),null)
  player.setMusicVolume(50)
  assert.equal(player.musicGain(),musicGain(50,'menu'))
  assert.equal(player.currentMusicFile(),'media/musica-menu.mp3')
  player.setScene('adventure')
  assert.equal(player.musicGain(),musicGain(50))
  assert.equal(player.currentMusicFile(),'media/musica-aventura-3.mp3')
  player.setChallengeMute(true)
  assert.equal(player.currentMusicFile(),null)
  player.setChallengeMute(false)
  assert.equal(player.currentMusicFile(),'media/musica-aventura-3.mp3')
  player.setMuted(true)
  assert.equal(player.currentMusicFile(),null)
  player.setMuted(false)
  player.setScene('silent')
  assert.equal(player.currentMusicFile(),null)
  player.setScene('menu')
  player.setMusic('silent')
  assert.equal(player.currentMusicFile(),null)

  const oldWindow=globalThis.window,oldDocument=globalThis.document
  globalThis.window={}
  globalThis.document={baseURI:'https://bruna.test/'}
  try{
    const options=gameMenu('options',{...testProgress('forest',false,{variant:0,muted:false,music:'soundtrack'}),musicVolume:30},'El bosc dels nombres','',false,false)
    assert.match(options,/data-music-volume/)
    assert.match(options,/data-action="menu-music-step"/)
    assert.match(options,/30%/)
  }finally{globalThis.window=oldWindow;globalThis.document=oldDocument}

  const prev=memory.get(key)
  try{
    memory.set(key,JSON.stringify({...testProgress('forest',false,{variant:0,muted:false,music:'off'}),music:'off'}))
    assert.equal(new Save().current.music,'soundtrack')
    assert.equal(new Save().current.musicVolume,defaultMusicVolume)
    const volSave=new Save()
    assert.equal(volSave.setMusicVolume(45),true)
    assert.equal(new Save().current.musicVolume,45)
    assert.equal(volSave.restart(),true)
    assert.equal(new Save().current.musicVolume,45)
    memory.set(key,JSON.stringify({...testProgress('forest',false,{variant:0,muted:false,music:'silent'}),music:'silent'}))
    assert.equal(new Save().current.music,'silent')
  }finally{
    if(prev===undefined)memory.delete(key)
    else memory.set(key,prev)
  }
})

test('la missió del mercat valida totes 27 comandes de bàscules, rutes 2.5D, progrés i llibre',()=>{
  assert.equal(scaleEmptyLabel(1),'Afegeix 1 pes')
  assert.equal(scaleEmptyLabel(2),'Afegeix 2 pesos')
  assert.equal(scaleEmptyLabel(3),'Afegeix 3 pesos')
  assert.equal(scaleEmptyLabel(4),'Afegeix 4 pesos')
  for(let step=0;step<marketSteps;step++){
    for(let variant=0;variant<3;variant++){
      const order=marketScaleOrder(step,variant)
      assert.ok(order.product.name&&order.product.art.endsWith('.png'),`step=${step} té producte únic`)
      assert.ok(Number.isInteger(order.target)&&[2,3,4].includes(order.count),`step=${step} té pes sencer`)
      assert.equal(scaleEmptyLabel(order.count),`Afegeix ${order.count} pesos`)
      const answer=marketScaleAnswer(order)
      assert.equal(answer.length,order.count,`step=${step} variant=${variant} necessita ${order.count} peses`)
      assert.ok(marketScaleMatches(order,answer),`step=${step} variant=${variant} ha de validar-se`)
      assert.equal(marketScaleMatches(order,[answer[0],answer[0]]),false)
      assert.equal(marketScaleMatches(order,[answer[0]]),false)
      assert.equal(marketScaleMatches(order,[...answer,99]),false)
      assert.equal(marketScaleMatches(order,answer.map((w,i)=>i===0?w+1:w)),false)
    }
  }

  const parsed=parseScene25D(JSON.stringify(market25D))
  assert.equal(parsed.markers?.length,3)
  assert.equal(parsed.fireflyPath?.length,3)
  assert.ok(sceneWalkable(market25D,marketEntrancePos[0],marketEntrancePos[1]))
  assert.ok(sceneWalkable(market25D,marketExitPos[0],marketExitPos[1]))
  assert.ok(sceneWalkable(market25D,2.5,-5.15),'la porta de la botiga del mercat és transitable')
  assert.equal(sceneWalkable(market25D,marketCartPos[0],marketCartPos[1]),false,'el carro no es travessa')

  const [s0,s1,s2]=marketStages.map(stage=>({x:stage.point[0],y:stage.point[1]}))
  for(const spot of [s0,s1,s2]){
    assert.ok(sceneWalkable(market25D,spot.x,spot.y),`punt de parada ${spot.x},${spot.y} transitable`)
  }
  assert.ok(sceneRoute(market25D,{x:marketEntrancePos[0],y:marketEntrancePos[1]},s0).length>0)
  assert.ok(sceneRoute(market25D,s0,s1).length>0)
  assert.ok(sceneRoute(market25D,s1,s2).length>0)
  assert.ok(sceneRoute(market25D,s2,{x:marketExitPos[0],y:marketExitPos[1]}).length>0)
  assert.ok(marketAmbient.length>0)

  const prev=memory.get(key)
  try{
    const base=adventurePreview('market',false,{variant:0,muted:true,music:'silent'})
    memory.set(key,JSON.stringify(base))
    const run=new Save()
    assert.equal(run.current.marketMission?.cartStage,0)
    for(let step=0;step<marketSteps;step++){
      const order=marketScaleOrder(step,run.current.variant)
      const awarded=run.finishMarketStep(step,marketScaleAnswer(order),false)
      assert.equal(awarded,3)
    }
    assert.equal(run.current.marketMission?.solved,marketSteps)
    assert.equal(run.current.marketMission?.cartStage,3)
    assert.equal(run.current.market,6)
    run.setMarketMission({...run.current.marketMission,clueSeen:true,bookUnlocked:true})
    const reloaded=new Save()
    assert.equal(reloaded.current.challengeCoins,27)
    assert.ok(unlockedBookChapters(reloaded.current).includes('market'))

    const legacy=adventureMarket(undefined,6)
    assert.equal(legacy.solved,marketSteps)
    assert.equal(legacy.cartStage,3)
    assert.equal(legacy.bookUnlocked,true)

    assert.ok(scaleAnswer(0,'1,3,7'))
    assert.equal(market.length,6)
  }finally{
    if(prev===undefined)memory.delete(key)
    else memory.set(key,prev)
  }
})

test('en Bernat i el carro progressiu avancen en tres fases pel camí del mercat',()=>{
  const stops=[0,1,2,3].map(i=>bernatStop(i))
  assert.ok(stops[0].cart.y>stops[1].cart.y&&stops[1].cart.y>stops[2].cart.y&&stops[2].cart.y>stops[3].cart.y,'el carro avança de sud a nord')
  assert.equal(stops[3].cart.x,marketCartPos[0])
  assert.equal(stops[3].cart.y,marketCartPos[1])

  for(let stage=0;stage<3;stage++){
    const leg=bernatLegPoints(stage)
    assert.ok(leg.length>=3,`tram ${stage} té punts de recorregut`)
    for(let i=0;i<leg.length;i++){
      const pt=leg[i]
      const isFinalCart=stage===2&&i===leg.length-1
      if(!isFinalCart){
        assert.ok(sceneWalkable(market25D,pt.x,pt.y),`waypoint tram ${stage} [${i}] (${pt.x.toFixed(2)},${pt.y.toFixed(2)}) transitable`)
      }
    }
  }

  for(let stage=0;stage<=3;stage++){
    const far=sampleBernatIdle(stage,1.0,{x:0,y:6},false,false)
    const distBetween=Math.hypot(far.bernat.x-far.cart.x,far.bernat.y-far.cart.y)
    assert.ok(distBetween>0.6,`en Bernat queda separat del carro a la parada ${stage} (${distBetween.toFixed(2)})`)
    assert.equal(far.cart.cargoStage,stage)
    assert.equal(far.cart.lift,0)

    const near=sampleBernatIdle(stage,1.0,{x:far.bernat.x+0.4,y:far.bernat.y+0.8},false,false)
    assert.equal(near.bernat.action,'wave',`en Bernat saluda la Bruna quan s’hi acosta a la parada ${stage}`)
    assert.ok(near.bernat.yaw>0&&near.bernat.yaw<Math.PI/2,'gira cap a la Bruna')
  }

  for(let stage=0;stage<3;stage++){
    const total=bernatRevealDuration(stage,false)
    assert.ok(total>=9.0,`la marxa amb carro de la fase ${stage} té un ritme pausat (${total.toFixed(2)}s)`)
    const startPose=sampleBernatReveal(stage,0.1,{x:0,y:5},false)
    assert.equal(startPose.bernat.action,'load')
    assert.equal(startPose.cart.cargoStage,stage)

    const popPose=sampleBernatReveal(stage,loadLandAt+0.15,{x:0,y:5},false)
    assert.equal(popPose.cart.cargoStage,stage+1)
    assert.ok(popPose.cart.cargoPop>0&&popPose.cart.cargoPop<1,'la càrrega nova fa efecte pop en entrar al carro')

    const midPose=sampleBernatReveal(stage,total*0.55,{x:0,y:5},false)
    assert.equal(midPose.bernat.action,'push')
    assert.equal(midPose.cart.cargoStage,stage+1)
    assert.ok(midPose.cart.lift>0.9,'el carro s’aixeca mentre s’empeny')
    assert.ok(midPose.cart.wheelAngle>startPose.cart.wheelAngle,'les rodes giren en avançar')

    const endPose=sampleBernatReveal(stage,total,{x:0,y:5},false)
    assert.equal(endPose.cart.x,stops[stage+1].cart.x)
    assert.equal(endPose.cart.y,stops[stage+1].cart.y)
    assert.equal(endPose.bernat.x,stops[stage+1].wait.x)
    assert.equal(endPose.bernat.y,stops[stage+1].wait.y)
    assert.equal(endPose.cart.lift,0)
    assert.equal(endPose.cart.cargoPop,1)

    assert.equal(bernatRevealDuration(stage,true),0.35)
    const reducedEnd=sampleBernatReveal(stage,0.35,{x:0,y:5},true)
    assert.equal(reducedEnd.cart.cargoStage,stage+1)
    assert.equal(reducedEnd.cart.x,stops[stage+1].cart.x)

    const stallSrc=marketStallSources[stage]
    const stallDist=Math.hypot(stops[stage].cart.x-stallSrc[0],stops[stage].cart.y-stallSrc[1])
    assert.ok(stallDist<3.5,`el carro de la fase ${stage} queda a prop de la seva parada (${stallDist.toFixed(2)})`)
  }

  for(let stage=0;stage<=3;stage++){
    const idlePose=sampleBernatIdle(stage,1.0,{x:0,y:6},false,false)
    const blocked=(x,y)=>bernatPoseBlocks(idlePose,x,y)
    assert.ok(blocked(idlePose.cart.x,idlePose.cart.y),`el centre del carro bloqueja el pas a la parada ${stage}`)
    assert.ok(blocked(idlePose.bernat.x,idlePose.bernat.y),`en Josep bloqueja el pas a la parada ${stage}`)
    assert.equal(blocked(marketEntrancePos[0],marketEntrancePos[1]),false,`entrada lliure a la parada ${stage}`)
    assert.equal(blocked(marketExitPos[0],marketExitPos[1]),false,`sortida lliure a la parada ${stage}`)
    assert.equal(blocked(2.5,-5.15),false,`porta de la botiga lliure a la parada ${stage}`)

    const activeGoal=marketStages[Math.min(2,stage)].point
    if(stage<3){
      assert.equal(blocked(activeGoal[0],activeGoal[1]),false,`punt de parada ${stage} lliure de col·lisió`)
    }

    const from={x:marketEntrancePos[0],y:marketEntrancePos[1]}
    const routeStage=sceneRoute(market25D,from,{x:activeGoal[0],y:activeGoal[1]},blocked)
    assert.ok(routeStage.length>0,`ruta fins la parada activa ${stage} esquiva carro i en Josep`)
    const routeDoor=sceneRoute(market25D,{x:activeGoal[0],y:activeGoal[1]},{x:2.5,y:-5.15},blocked)
    assert.ok(routeDoor.length>0,`ruta fins a la botiga lliure a la fase ${stage}`)
    const routeExit=sceneRoute(market25D,{x:activeGoal[0],y:activeGoal[1]},{x:marketExitPos[0],y:marketExitPos[1]},blocked)
    assert.ok(routeExit.length>0,`ruta fins a la sortida lliure a la fase ${stage}`)
    for(const pt of [...routeStage,...routeDoor,...routeExit]){
      assert.equal(blocked(pt.x,pt.y),false,`cap punt de ruta travessa carro ni en Josep a la fase ${stage}`)
    }

    // Comprova que caminar manualment cap al carro o cap a en Josep no deixa entrar-hi
    const edgePt=resolveBernatOverlap({x:idlePose.bernat.x,y:idlePose.bernat.y},idlePose,(x,y)=>sceneWalkable(market25D,x,y))
    assert.equal(blocked(edgePt.x,edgePt.y),false,`resolveBernatOverlap treu la Bruna fora d’en Josep a la parada ${stage}`)
    assert.ok(sceneWalkable(market25D,edgePt.x,edgePt.y))
    const dx=(idlePose.bernat.x-edgePt.x)*0.8
    const dy=(idlePose.bernat.y-edgePt.y)*0.8
    const stepped=sceneStep(market25D,edgePt,dx,dy,blocked)
    assert.equal(blocked(stepped.x,stepped.y),false,`sceneStep impedeix travessar en Josep a la parada ${stage}`)
  }
  assert.ok(marketBookClue[0]>0.5&&marketBookClue[0]<1&&marketBookClue[1]>0.4&&marketBookClue[1]<1,'el medalló de la pàgina del llibre del mercat és dins la làmina')
})

test('el llibre d’aventures es comporta com un llibre real sense repetir pàgines',()=>{
  const pForest=bookChapterPlacement('forest')
  assert.equal(pForest.side,'right')
  assert.equal(pForest.turnsPage,false)
  assert.deepEqual(pForest.spread,{left:'beginning',right:'forest'})

  const pValley=bookChapterPlacement('valley')
  assert.equal(pValley.side,'left')
  assert.equal(pValley.turnsPage,true)
  assert.deepEqual(pValley.previousSpread,{left:'beginning',right:'forest'})
  assert.deepEqual(pValley.spread,{left:'valley',right:null})

  const pMill=bookChapterPlacement('mill')
  assert.equal(pMill.side,'right')
  assert.equal(pMill.turnsPage,false)
  assert.deepEqual(pMill.spread,{left:'valley',right:'mill'})

  const pMarket=bookChapterPlacement('market')
  assert.equal(pMarket.side,'left')
  assert.equal(pMarket.turnsPage,true)
  assert.deepEqual(pMarket.previousSpread,{left:'valley',right:'mill'})
  assert.deepEqual(pMarket.spread,{left:'market',right:null})

  const spreads=bookSpreads(['forest','valley','mill','market'])
  assert.deepEqual(spreads,[
    {left:'beginning',right:'forest'},
    {left:'valley',right:'mill'},
    {left:'market',right:null},
  ])
  const shown=spreads.flatMap(s=>s.right?[s.left,s.right]:[s.left])
  assert.equal(new Set(shown).size,shown.length,'cap pàgina no es repeteix en passar els fulls del llibre')
})

test('la Vall dels Fanalets comença més fosca i deixa creuar el pont sense encallar-se',()=>{
  assert.ok(valleyShadeAlpha(0)>.9)
  assert.ok(Math.abs(valleyShadeAlpha(0)-.92)<1e-6)
  assert.ok(valleyShadeAlpha(valleySteps)<.1)
  assert.ok(Math.abs(valleyShadeAlpha(valleySteps)-.09)<1e-6)
  assert.ok(valleyDaylightFor(0)<.15)
  assert.ok(Math.abs(valleyDaylightFor(0)-.10)<1e-6)
  assert.ok(Math.abs(valleyDaylightFor(valleySteps)-.97)<1e-6)

  const scene=valley25D
  const toWorld=(px,py)=>({x:(px/850-.5)*17.5,y:(py/850-.5)*17.5})
  const toPx=p=>[(p.x/17.5+.5)*850,(p.y/17.5+.5)*850]

  // Les baranes i l'estany continuen bloquejats, i el punt de parada del pont és transitable
  for(const [bx,by] of [[460,445],[440,370],[460,510]]){
    const w=toWorld(bx,by)
    assert.equal(sceneWalkable(scene,w.x,w.y),false,`obstacle ${bx},${by}`)
  }
  const [sx,sy]=valleyWorld(valleyStages[1].approach)
  assert.ok(sceneWalkable(scene,sx,sy),'la parada del pont és transitable')

  const stride=3.55*.016
  for(const deg of [-40,-30,-20,-10,0,10]){
    let p=toWorld(380,445)
    const rad=deg*Math.PI/180
    const dx=Math.cos(rad)*stride,dy=Math.sin(rad)*stride
    for(let i=0;i<200;i++)p=sceneStep(scene,p,dx,dy)
    const [fx]=toPx(p)
    assert.ok(fx>540,`creua d’esquerra a dreta a ${deg}° (acaba a x=${fx.toFixed(1)})`)
  }
  for(const deg of [140,155,170,180,-170]){
    let p=toWorld(535,380)
    const rad=deg*Math.PI/180
    const dx=Math.cos(rad)*stride,dy=Math.sin(rad)*stride
    for(let i=0;i<200;i++)p=sceneStep(scene,p,dx,dy)
    const [fx]=toPx(p)
    assert.ok(fx<360,`creua de dreta a esquerra a ${deg}° (acaba a x=${fx.toFixed(1)})`)
  }
})

test('la missió de l’hort completa les tres parades, desbloqueja la Gla i el capítol del llibre',()=>{
  for(const stage of orchardStages){
    assert.ok(onLevelPath('orchard',stage.point[0],stage.point[1],true),`parada ${stage.id} transitable`)
  }
  assert.ok(orchardBookClue[0]>0&&orchardBookClue[0]<1&&orchardBookClue[1]>0&&orchardBookClue[1]<1)

  const prev=memory.get(key)
  try{
    const base=adventurePreview('orchard',false,{variant:0,muted:true,music:'silent'})
    memory.set(key,JSON.stringify(base))
    const run=new Save()
    assert.equal(run.current.orchardMission?.stage,0)
    assert.deepEqual(companionsAt(run.current),['roc'])

    for(let i=0;i<orchardSteps;i++){
      const puzzle=arcadePuzzle(i<3?0:1,i+run.current.variant*6)
      const awarded=run.finishOrchardSudoku(i,puzzle.solution,false)
      assert.equal(awarded,3)
    }
    assert.equal(run.current.orchard,orchardSteps)
    assert.equal(run.current.orchardMission?.solved,orchardSteps)
    assert.equal(run.current.orchardMission?.stage,3)

    run.setOrchardMission({...run.current.orchardMission,welcomed:true,clueSeen:true,bookUnlocked:true})
    assert.deepEqual(companionsAt(run.current),['roc','gla'])
    assert.equal(unlocked('football',run.current),true)

    const reloaded=new Save()
    assert.equal(reloaded.current.challengeCoins,18)
    assert.ok(unlockedBookChapters(reloaded.current).includes('orchard'))
    const placement=bookChapterPlacement('orchard')
    assert.equal(placement.spreadIndex,2)
    assert.equal(placement.side,'right')
    assert.equal(placement.turnsPage,false)

    const legacyDone=adventureOrchard(undefined,6,6)
    assert.equal(legacyDone.bookUnlocked,true)
    assert.equal(legacyDone.clueSeen,true)
    const legacyPending=adventureOrchard(undefined,6,0)
    assert.equal(legacyPending.solved,6)
    assert.equal(legacyPending.stage,3)
    assert.equal(legacyPending.clueSeen,false)
    assert.equal(legacyPending.bookUnlocked,false)
  }finally{
    if(prev===undefined)memory.delete(key)
    else memory.set(key,prev)
  }
})

test('la pilota arriba a en Marc sense salts i el llibre només té un capítol de futbol',()=>{
  let previous=footballRescueFrame(0)
  for(let i=1;i<=rescueDuration*60;i++){
    const frame=footballRescueFrame(i/60)
    assert.ok(Math.hypot(frame.ball.x-previous.ball.x,frame.ball.y-previous.ball.y)<.16)
    if(frame.caught)assert.equal(frame.lift,1)
    previous=frame
  }
  assert.equal(previous.caught,true)
  assert.deepEqual(previous.ball,catchPoint)
  const progress=adventurePreview('football',false,{variant:0,muted:true,music:'silent'})
  for(let i=0;i<=6;i++){
    progress.football=i
    assert.equal(unlockedBookChapters(progress).filter(id=>id==='football').length,i===6?1:0)
  }
  assert.deepEqual(bookChapterPlacement('football').previousSpread,{left:'market',right:'orchard'})
})

test('els tres trams arriben al peu del roure i comparteixen les unions',()=>{
  let origin={x:-1,y:3}
  for(let i=0;i<3;i++){
    const start=deliveryFrame(i,0,origin)
    assert.deepEqual([start.place.x,start.place.y],equipmentSites[i])
    const end=deliveryFrame(i,20,origin)
    assert.ok(end.complete&&end.tied===1)
    for(const axis of ['x','y'])assert.ok(Math.abs(end.place[axis]-(joint(i,0)[axis]+joint(i+1,0)[axis])/2)<1e-8)
    origin=end.marc
  }
  assert.deepEqual(joint(0,0),joint(0,1))
  assert.ok(footballRescueFrame(1).lift<1)
  assert.equal(footballRescueFrame(2).lift,1)
})


test('56 paraules amb 50 il·lustracions noves i cicles sense repetir',()=>{
  assert.equal(wordPuzzles.length,56)
  assert.equal(new Set(wordPuzzles.map(p=>p.word)).size,56)
  assert.equal(new Set(wordPuzzles.slice(6).map(p=>p.picture)).size,50)
  assert.ok(wordPuzzles.every(p=>p.word.length<=10))
  assert.equal(chapterSize.words,6)
  assert.deepEqual(Array.from({length:6},(_,i)=>arcadeWordIndex(i)),[4,3,0,5,2,1])
  for(const select of [arcadeWordIndex,practiceWordIndex]){
    const indices=Array.from({length:56},(_,i)=>select(i))
    assert.equal(new Set(indices).size,56)
    assert.equal(select(56),indices[0])
    assert.notEqual(select(56),indices.at(-1))
  }
  assert.equal(new Set(Array.from({length:56},()=>nextPracticeWord())).size,56)
})

test('la recreativa de paraules valida i avança les 56 rondes sense alterar les sis proves de l’aventura',()=>{
  const save=new Save(testProgress('words',false,{variant:0,muted:true}))
  const adventure=save.current.words
  const used=new Set()
  for(let round=0;round<56;round++){
    const exercise=nativeExercise('words',round,true)
    assert.equal(exercise.chapter,'words')
    const answer=wordPuzzles[exercise.index].word;used.add(answer)
    assert.ok(save.beginArcade('words',0,round))
    assert.equal(save.finishNativeArcade('words',round,'incorrecta'),false)
    assert.ok(save.finishNativeArcade('words',round,answer))
    assert.equal(save.finishNativeArcade('words',round,answer),false)
    assert.equal(save.current.regionalArcade.words[0],round+1)
    assert.equal(save.current.words,adventure)
  }
  assert.equal(used.size,56)
})


test('el jardí té sis variants de solució única i les pistes permeten obrir flors sense endevinar',()=>{
 for(let round=0;round<6;round++){
  const board=mineBoard(round),stones=[...board.mines].sort((a,b)=>a-b),revealed=[...board.clues]
  assert.deepEqual(mineSolutions(mineVisibleClues(round,revealed)),[stones])
  // Sense marcar una sola pedra, les pistes opcionals indiquen una flor segura cada vegada.
  while(revealed.length<13){
   const hint=mineDeduction(mineVisibleClues(round,revealed),[])
   assert.equal(hint.mode,'open');assert.ok(Number.isInteger(hint.target))
   assert.ok(!stones.includes(hint.target));assert.ok(!revealed.includes(hint.target))
   revealed.push(hint.target)
  }
  assert.equal(mineDeduction(mineVisibleClues(round,revealed),[]).target,undefined)
  assert.equal(mineDeduction(mineVisibleClues(round,revealed),stones).target,undefined)
  assert.match(mineDeduction(mineVisibleClues(round,revealed),stones).message,/Comprova/)
  const initial=mineVisibleClues(round,board.clues)
  for(const flag of Array.from({length:16},(_,i)=>i).filter(i=>!board.clues.includes(i)&&!stones.includes(i))){
   const hint=mineDeduction(initial,[flag]);assert.equal(hint.mode,'flag');assert.equal(hint.target,flag)
  }
 }
 // Les dues posicions concretes del jugador. La pista mai mostra la pedra que falta.
 const one=mineDeduction(mineVisibleClues(0,[0,2,4,5,10]),[1,6]);assert.equal(one.mode,'open');assert.equal(one.target,13)
 const oneNew=mineDeduction(mineVisibleClues(0,mineBoard(0).clues),[1,6]);assert.equal(oneNew.mode,'open');assert.equal(oneNew.target,14)
 const three=mineDeduction(mineVisibleClues(2,mineBoard(2).clues),[1,9]);assert.equal(three.mode,'flag');assert.equal(three.target,1)
})

test('la comprovació incompleta del jardí no consumeix intents; la lupa i els nombres guien el jugador',()=>{
 const oldWindow=globalThis.window,oldDocument=globalThis.document
 globalThis.window={setTimeout:()=>1};globalThis.document={baseURI:'https://bruna.test/'}
 const host={innerHTML:'',onclick:null,isConnected:true,querySelector:()=>null,closest:()=>null,addEventListener:()=>{}}
 const click=(action,value='')=>host.onclick({target:{closest:()=>({dataset:{special:action,value}})}})
 let wrong=0,accepted=[]
 try{
  mountGameLab(host,'maze',()=>{},{round:0,onWrong:()=>wrong++,onCorrect:(value)=>{accepted.push(value);return true}})
  click('mine-cell','1');click('mine-cell','6');click('check');assert.equal(wrong,0);assert.match(host.innerHTML,/Encara falta una bandera/)
  click('hint');assert.match(host.innerHTML,/mine-hint-safe/);assert.match(host.innerHTML,/data-value="open" aria-pressed="true"/)
  click('mine-cell','14');assert.match(host.innerHTML,/Pista nova: 0/);assert.doesNotMatch(host.innerHTML,/mine-hint-safe/)
  click('mine-cell','15');assert.match(host.innerHTML,/Pista nova: 0/);assert.match(host.innerHTML,/0 pedres al voltant">0<\/button>/)
  click('mine-cell','10');assert.match(host.innerHTML,/mine-focus/);assert.match(host.innerHTML,/caselles ressaltades/)
  click('mine-mode','flag');click('mine-cell','12');click('check');assert.equal(wrong,0);assert.deepEqual(accepted,['1,6,12']);assert.match(host.innerHTML,/Molt bé/)
 }finally{globalThis.window=oldWindow;globalThis.document=oldDocument}
})


test('una pista addicional a la fila inferior permet deduir cada tauler amb regles locals, sense endevinar',()=>{
 for(let round=0;round<6;round++){
  const board=mineBoard(round),stones=new Set(board.mines),safe=new Set(board.clues),found=new Set()
  assert.ok(board.clues.some(i=>i>=12))
  let previous=''
  do{
   previous=[...safe].sort().join(',')+'|'+[...found].sort().join(',')
   for(const i of [...safe]){
    const near=mineNeighbors(i),remaining=near.filter(n=>!safe.has(n)&&!found.has(n)),needed=near.filter(n=>stones.has(n)).length-near.filter(n=>found.has(n)).length
    assert.ok(needed>=0&&needed<=remaining.length)
    if(needed===0)remaining.forEach(n=>safe.add(n))
    else if(needed===remaining.length)remaining.forEach(n=>found.add(n))
   }
   if(found.size===3)for(let i=0;i<16;i++)if(!found.has(i))safe.add(i)
   if(safe.size===13)for(let i=0;i<16;i++)if(!safe.has(i))found.add(i)
  }while(previous!==[...safe].sort().join(',')+'|'+[...found].sort().join(','))
  assert.equal(safe.size,13);assert.deepEqual([...found].sort(),[...stones].sort())
 }
})


test('col·locar una fitxa conserva les posicions, permet intercanviar i retorna la substituïda',()=>{
 const base=[-1,-1,-1]
 assert.deepEqual(placeUnique(base,4,2),[-1,-1,4])
 assert.deepEqual(base,[-1,-1,-1])
 assert.deepEqual(placeUnique([3,-1,4],4,0),[4,-1,3])
 assert.deepEqual(placeUnique([3,-1,4],2,0),[2,-1,4])
 assert.deepEqual(placeUnique([3,-1,4],4,1),[3,4,-1])
 assert.deepEqual(placeUnique([3,-1,4],4,7),[3,-1,4])
})
