import { forestStoryStart, forestGate, glaZone, lakeRoute, startsAtForestDoor } from './lake-story'
import { stageAvailable } from './interstage'
import { groveProgress, isGrove, type GroveId } from './grove-def'
import { transformationZones } from './transformation-registry'
import { readTransformation, type Transformations, type TransformationZone } from './transformations'
import { defaultMusic, defaultMusicVolume, isMusicId, normalizeMusicVolume } from './music'
import { arcadeQuestion, type ArcadeRegion } from './regional-arcade'
import { decorItem, decorSlots, fitsDecorSlot, emptyDecoration, projectorModes, readDecoration, type Decoration, type DecorSlot, type ProjectorMode } from './decor'
import { arcadePuzzle, sudokuCount, sudokuPuzzle } from './sudoku'
import { arcadeMelodyLength, arcadeEntryPrice } from './arcade-difficulty'
import { chapterMatches, chapterSize, type NewChapter } from './chapters'
import { basketRounds, basketsMatch } from './baskets'
import { regionIds, unlocked } from './regions'
import { storyEvents, type StoryEvent } from './story'
import { sparkMatches, valleyCount, valleyExercise, valleyMidEvents, valleyStage, valleySteps, type SparkResponse } from './valley-mission'
import { challengeCount, variantCount } from './math'
import { isSpecial, specialAnswer, type AdventureSpecialId } from './game-special'
import { labAnswer, type AdventureLabId } from './game-lab'
import { assignedGame, nativeExercise, portableGame, portableRound } from './game-assignments'
import { fieldGames, readFieldLearning, type FieldAttempt, type FieldLearning } from './field-games'
import { adventureMill, hillRounds, type HillProgress } from './mill-hill-progress'
import { adventureMarket, marketLegacySteps, marketScaleMatches, marketScaleOrder, marketSteps, type MarketMissionState } from './market-mission'
import { adventureOrchard, orchardSteps, type OrchardMissionState } from './orchard-mission'

const attemptGroups=['bridge','baskets',...regionIds] as const
export type AttemptGroup=typeof attemptGroups[number]
export const maxPrize=3
export const prizeFor=(misses:number)=>Math.max(0,maxPrize-misses)

export const key = 'aventures-bruna-v1'
export interface Progress {
  version: 2
  legacyCredit: number
  variant: number
  challengeCoins: number
  misses: Partial<Record<AttemptGroup,number>>
  solved: number
  reward: boolean
  muted: boolean
  music?: string
  musicVolume?: number
  help: number
  baskets: number
  garden: number
  workshop: number
  mill?: HillProgress
  market: number
  marketMission?: MarketMissionState
  orchard: number
  orchardMission?: OrchardMissionState
  football: number
  tower: number
  mountain:number
  words:number
  caves:number
  festival:number
  hockey:number
  space:number
  skating:number
  trial:number
  serpent:number
  sudoku: number
  regionalArcade?:Partial<Record<ArcadeRegion,[number,number]>>
  arcadeDelta?:number
  arcadeTickets?:Record<string,number>
  arcadeMistakes?:Record<string,number>
  arcadeRounds?: [number,number]
  arcadeDrafts?: [number[]|null,number[]|null]
  fieldLearning?: FieldLearning
  decoration?: Decoration
  story?: StoryEvent[]
  transformations?: Transformations
  grove?: GroveId
  region: NewChapter|null
}
const fresh:Progress = {version:2,legacyCredit:0,variant:0,challengeCoins:0,misses:{},solved:0,reward:false,muted:false,music:defaultMusic,musicVolume:defaultMusicVolume,help:0,baskets:0,garden:0,workshop:0,market:0,orchard:0,football:0,tower:0,mountain:0,words:0,caves:0,festival:0,hockey:0,space:0,skating:0,trial:0,serpent:0,sudoku:0,region:null,story:forestStoryStart()}

function decode(raw: string|null): Progress {
  try {
    const parsed = JSON.parse(raw ?? 'null')
    if(parsed?.version!==1&&parsed?.version!==2)return {...fresh,variant:raw===null?Math.floor(Math.random()*variantCount):0}
    const old=parsed.version===1
    const count=(value:unknown,max:number)=>typeof value==='number'&&Number.isInteger(value)?Math.min(max,Math.max(0,value)):0
    let legacyCredit=old?0:count(parsed.legacyCredit,160)
    const migrate=(value:unknown,max:number)=>{
      const steps=count(value,old?3:max)
      if(!old||steps!==3)return steps
      legacyCredit+=(max-3)*10
      return max
    }
    const savedStory=Array.isArray(parsed.story)?parsed.story:[]
    const unusedDoorStart=!old&&parsed.solved===challengeCount&&savedStory.includes('entrada-porta')&&!savedStory.includes('roc-trobat')&&
      !parsed.region&&!parsed.grove&&!parsed.garden&&!parsed.reward&&!parsed.transformations?.porta?.completed?.length
    const solved=unusedDoorStart?0:migrate(parsed.solved,challengeCount)
    const bridgeSolved=solved===challengeCount
    const reward=bridgeSolved&&parsed.reward===true
    const baskets=bridgeSolved?migrate(parsed.baskets,basketRounds.length):0
    const garden=bridgeSolved?migrate(parsed.garden,chapterSize.garden):0
    const workshop=garden===chapterSize.garden?migrate(parsed.workshop,chapterSize.workshop):0
    const market=workshop===chapterSize.workshop?migrate(parsed.market,chapterSize.market):0
    const orchard=market===chapterSize.market&& !old?count(parsed.orchard,chapterSize.orchard):0
    const football=orchard===chapterSize.orchard&&baskets===basketRounds.length?count(parsed.football,chapterSize.football):0
    const tower=football===chapterSize.football?count(parsed.tower,chapterSize.tower):0
    const mountain=tower===chapterSize.tower?count(parsed.mountain,chapterSize.mountain):0
    const words=mountain===chapterSize.mountain?count(parsed.words,chapterSize.words):0
    const caves=words===chapterSize.words?count(parsed.caves,chapterSize.caves):0
    const festival=caves===chapterSize.caves?count(parsed.festival,chapterSize.festival):0
    const hockey=festival===chapterSize.festival?count(parsed.hockey,chapterSize.hockey):0
    const space=hockey===chapterSize.hockey?count(parsed.space,chapterSize.space):0
    const skating=space===chapterSize.space?count(parsed.skating,chapterSize.skating):0
    const trial=skating===chapterSize.skating?count(parsed.trial,chapterSize.trial):0
    const serpent=trial===chapterSize.trial?count(parsed.serpent,chapterSize.serpent):0
    const sudoku=orchard===chapterSize.orchard?count(parsed.sudoku,sudokuCount):0
    const transformations:Transformations={}
    if(bridgeSolved)for(const zone of transformationZones){
      const state=readTransformation(zone,parsed.transformations?.[zone.id])
      if(state.completed.length||state.misses)transformations[zone.id]=state
    }
    const transformed=Object.values(transformations).reduce((sum,zone)=>sum+zone.completed.length,0)
    const marketCount=workshop===chapterSize.workshop&&parsed.marketMission&&typeof parsed.marketMission.solved==='number'?count(parsed.marketMission.solved,marketSteps):0
    const p:Progress={
      version:2,legacyCredit,variant:count(parsed.variant,variantCount-1),challengeCoins:count(parsed.challengeCoins,maxPrize*(transformed+solved+baskets+garden+workshop+Math.max(market,marketCount)+orchard+football+tower+mountain+words+caves+festival+hockey+space+skating+trial+serpent)),misses:{},solved,reward,baskets,garden,workshop,market,orchard,football,tower,mountain,words,caves,festival,hockey,space,skating,trial,serpent,sudoku,region:null,
      muted:parsed.muted===true,
      music:isMusicId(parsed.music)?parsed.music:defaultMusic,
      musicVolume:normalizeMusicVolume(parsed.musicVolume),
      help:Number.isInteger(parsed.help) ? Math.min(2,Math.max(0,parsed.help)) : 0,
    }
    if(garden===chapterSize.garden&&(parsed.mill||workshop>0))p.mill=adventureMill(parsed.mill,workshop)
    if(workshop===chapterSize.workshop&&(parsed.marketMission||market>0))p.marketMission=adventureMarket(parsed.marketMission,market)
    if(market===chapterSize.market&&(parsed.orchardMission||orchard>0))p.orchardMission=adventureOrchard(parsed.orchardMission,orchard,baskets)
    for(const group of attemptGroups){
      const limit=group==='bridge'?challengeCount:group==='baskets'?basketRounds.length:chapterSize[group]
      const step=group==='bridge'?p.solved:p[group]
      const available=group==='bridge'||(group==='baskets'?unlocked('orchard',p):unlocked(group,p))
      if(available&&step<limit)p.misses[group]=count(parsed.misses?.[group],maxPrize)
    }
    if(unlocked('orchard',p)){
      p.arcadeRounds=[count(parsed.arcadeRounds?.[0],Number.MAX_SAFE_INTEGER-1),count(parsed.arcadeRounds?.[1],Number.MAX_SAFE_INTEGER-1)]
      const rounds=p.arcadeRounds
      p.arcadeDrafts=[arcadeDraft(0,rounds[0],parsed.arcadeDrafts?.[0]),arcadeDraft(1,rounds[1],parsed.arcadeDrafts?.[1])]
    }
    p.regionalArcade={}
    for(const id of ['garden','workshop','market','football','tower','mountain','words','caves','festival','hockey','space','skating','trial','serpent'] as const){
      const pair=parsed.regionalArcade?.[id]
      if(unlocked(id,p)&&Array.isArray(pair))p.regionalArcade[id]=[count(pair[0],1000000),count(pair[1],1000000)]
    }
    p.arcadeDelta=Number.isSafeInteger(parsed.arcadeDelta)?Math.max(-1000000,Math.min(3000000,parsed.arcadeDelta)):0
    p.arcadeTickets={}
    p.arcadeMistakes={}
    for(const id of ['orchard','garden','workshop','market','football','tower','mountain','words','caves','festival','hockey','space','skating','trial','serpent'] as const){
      if(!unlocked(id,p))continue
      for(const level of [0,1]){
        const ticket=id+':'+level
        const expected=id==='orchard'?(p.arcadeRounds?.[level]??0):(p.regionalArcade?.[id]?.[level]??0)
        if(parsed.arcadeTickets?.[ticket]===expected){
          p.arcadeTickets[ticket]=expected
          p.arcadeMistakes[ticket]=count(parsed.arcadeMistakes?.[ticket],maxPrize)
        }
      }
    }
    if(Object.keys(transformations).length)p.transformations=transformations
    p.decoration=readDecoration(parsed.decoration)
    if(parsed.fieldLearning)p.fieldLearning=readFieldLearning(parsed.fieldLearning)
    if(unusedDoorStart)p.story=forestStoryStart()
    else if(Array.isArray(parsed.story))p.story=storyEvents.filter(event=>savedStory.includes(event))
    if(!garden&&!parsed.region&&!parsed.grove&&!p.story?.includes('roc')&&!p.story?.includes('roc-company')&&
      !p.story?.includes('fil-del-llac')&&(solved<challengeCount||!p.story?.includes('camins-nous'))){
      p.story=[...new Set<StoryEvent>([...(p.story??[]),'camins-nous','fil-del-llac'])]
    }
    const region=regionIds.find(id=>id===parsed.region)
    if(lakeRoute(p)&&(p.garden>0||region==='garden')&&!p.story?.includes('sender-creuat'))p.story=[...(p.story??[]),'sender-creuat']
    if(region&&stageAvailable(region,p))p.region=region
    else if(parsed.atNightPassage===true&&stageAvailable('garden',p))p.region='garden'
    else if(lakeRoute(p)&&parsed.grove==='branques'){
      if(stageAvailable('orchard',p))p.region='orchard'
      else if(stageAvailable('market',p))p.region='market'
    }
    else if(!lakeRoute(p)&&isGrove(parsed.grove)&&groveProgress(p,parsed.grove))p.grove=parsed.grove
    return p
  } catch {
    return {...fresh}
  }
}

function arcadeDraft(level:number,round:number,board:unknown):number[]|null {
  const {size,givens}=arcadePuzzle(level,round)
  if(!Array.isArray(board)||board.length!==givens.length)return null
  return givens.every((value,i)=>value>=0?board[i]===value:Number.isInteger(board[i])&&board[i]>=-1&&board[i]<size)
    ? board.slice() : null
}

export class Save {
  current:Progress
  available = true
  readonly temporary:boolean
  constructor(initial?:Progress) {
    this.current=initial??{...fresh}
    this.temporary=initial!==undefined
    this.refresh()
  }
  refresh() {
    if(this.temporary||!this.available) return
    try {
      const raw=localStorage.getItem(key)
      this.current=decode(raw)
      if(raw===null)this.persist()
    } catch {
      this.available=false
    }
  }
  private update(patch:Partial<Progress>) {
    this.current={...this.current,...patch}
    this.persist()
  }
  setMill(mill:HillProgress){
    const total=chapterSize.workshop
    const workshop=mill.running?total:Math.min(total-1,Math.floor(mill.solved*total/hillRounds.length))
    const steps=Math.max(0,workshop-this.current.workshop)
    if(steps===1){this.complete('workshop',{mill,workshop},mill.skippedLast);return}
    this.update({mill,workshop})
  }
  setMarketMission(marketMission:MarketMissionState){
    this.refresh()
    if(!unlocked('market',this.current))return
    const clean=adventureMarket(marketMission,this.current.market)
    this.update({marketMission:clean,market:marketLegacySteps(clean.solved)})
  }
  finishMarketStep(step:number,picks:readonly number[],skipped=false){
    this.refresh()
    if(!unlocked('market',this.current)||step<0||step>=marketSteps)return false
    const state=adventureMarket(this.current.marketMission,this.current.market)
    if(state.solved!==step)return false
    if(!skipped&&!marketScaleMatches(marketScaleOrder(step,this.current.variant),picks))return false
    const solved=step+1
    const cartStage=Math.min(3,Math.floor(solved/3)) as 0|1|2|3
    const market=marketLegacySteps(solved)
    return this.complete('market',{marketMission:{...state,welcomed:true,solved,cartStage},market},skipped)
  }
  setOrchardMission(orchardMission:OrchardMissionState){
    this.refresh()
    if(!unlocked('orchard',this.current))return
    const clean=adventureOrchard(orchardMission,this.current.orchard,this.current.baskets)
    const patch:Partial<Progress>={orchardMission:clean}
    if(clean.solved>=orchardSteps&&(clean.clueSeen||clean.bookUnlocked)){
      patch.baskets=Math.max(this.current.baskets,basketRounds.length)
      const story=new Set<StoryEvent>(this.current.story??[])
      story.add('reunion');story.add('gla-trobada');story.add('gla-company')
      patch.story=[...story]
    }
    this.update(patch)
  }
  private persist() {
    if(this.temporary)return true
    try {
      localStorage.setItem(key,JSON.stringify(this.current))
      this.available=true
    } catch {
      this.available=false
    }
    return this.available
  }
  saveNow(region=this.current.region) {
    this.refresh()
    this.current={...this.current,region:region&&unlocked(region,this.current)?region:null}
    return this.persist()
  }
  finishFieldRound(entry:FieldAttempt):number|null{
    this.refresh()
    const previous=this.current
    const learning=readFieldLearning(previous.fieldLearning)
    const serial=learning.next[entry.game]??0
    if(entry.serial!==serial||serial>=1_000_000||!stageAvailable(fieldGames[entry.game].region,previous))return null
    const earned=learning.earned[entry.game]??0
    const bit=1<<(entry.level-1)
    const first=entry.solved&&!entry.skipped&&(earned&bit)===0
    const coins=first?Math.max(1,entry.level-(entry.attempts>2||entry.hints>1?1:0)):0
    learning.next[entry.game]=serial+1
    if(first)learning.earned[entry.game]=earned|bit
    learning.history=[...learning.history.slice(-95),entry]
    this.current={...previous,arcadeDelta:(previous.arcadeDelta??0)+coins,fieldLearning:learning}
    if(this.persist())return coins
    this.current=previous
    return null
  }
  restart() {
    this.refresh()
    const previous=this.current
    this.current={...fresh,muted:previous.muted,music:previous.music??defaultMusic,musicVolume:previous.musicVolume??defaultMusicVolume,variant:(previous.variant+1+Math.floor(Math.random()*(variantCount-1)))%variantCount}
    if(this.persist())return true
    this.current=previous
    return false
  }
  transformation(zone:TransformationZone){
    return readTransformation(zone,this.current.transformations?.[zone.id])
  }
  missTransformation(zone:TransformationZone,id:string){
    this.refresh()
    const state=this.transformation(zone)
    if(!this.canTransform(zone)||zone.objectives[state.completed.length]?.id!==id)return false
    if(state.misses<maxPrize)this.update({transformations:{...this.current.transformations,[zone.id]:{...state,misses:state.misses+1}}})
    return true
  }
  private canTransform(zone:TransformationZone){
    if(this.current.solved!==challengeCount)return false
    if(zone.id==='night-passage'||zone.id===glaZone.id)return false
    if(zone.id===forestGate.id)return lakeRoute(this.current)&&this.current.story?.includes('roc-trobat')===true
    return !isGrove(zone.id)||(!lakeRoute(this.current)&&groveProgress(this.current,zone.id))
  }
  finishTransformation(zone:TransformationZone,id:string,answer:string,skipped=false){
    this.refresh()
    const state=this.transformation(zone),objective=zone.objectives[state.completed.length]
    if(!this.canTransform(zone)||objective?.id!==id||(!skipped&&!objective.accepts(answer,this.current.variant)))return false
    const coins=skipped?0:prizeFor(state.misses)
    this.update({challengeCoins:this.current.challengeCoins+coins,
      transformations:{...this.current.transformations,[zone.id]:{completed:[...state.completed,id],misses:0}}})
    return coins
  }
  miss(group:AttemptGroup,index:number){
    this.refresh()
    const step=group==='bridge'?this.current.solved:this.current[group]
    const limit=group==='bridge'?challengeCount:group==='baskets'?basketRounds.length:chapterSize[group]
    const available=group==='bridge'||(group==='baskets'?unlocked('orchard',this.current):unlocked(group,this.current))
    if(!available||step!==index||index>=limit)return false
    const misses=this.current.misses[group]??0
    if(misses<maxPrize)this.update({misses:{...this.current.misses,[group]:misses+1}})
    return true
  }
  private complete(group:AttemptGroup,patch:Partial<Progress>,skipped=false){
    const coins=skipped?0:prizeFor(this.current.misses[group]??0)
    const misses={...this.current.misses}
    delete misses[group]
    this.update({...patch,misses,challengeCoins:this.current.challengeCoins+coins})
    return coins
  }
  correct(index:number,guided:boolean,skipped=false) {
    this.refresh()
    if(this.current.solved!==index || index>=challengeCount) return false
    return this.complete('bridge',{solved:index+1,help:guided ? 2 : Math.max(0,this.current.help-1)},skipped)
  }
  collect() {
    this.refresh()
    if(startsAtForestDoor(this.current)||this.current.reward || this.current.solved!==challengeCount) return false
    this.update({reward:true})
    return true
  }
  finishBasket(index:number,placements:readonly number[],skipped=false) {
    this.refresh()
    if(!unlocked('orchard',this.current) || this.current.baskets!==index || index>=basketRounds.length || (!skipped&&!basketsMatch(index,placements))) return false
    return this.complete('baskets',{baskets:index+1},skipped)
  }
  finishChapter(chapter:NewChapter,index:number,value:number|string,angle=0,skipped=false) {
    this.refresh()
    if(!unlocked(chapter,this.current) || this.current[chapter]!==index || index>=chapterSize[chapter] || (!skipped&&!chapterMatches(chapter,index,value,angle,this.current.variant)))return false
    return this.complete(chapter,{[chapter]:index+1},skipped)
  }
  finishValleySpark(step:number,value:SparkResponse,skipped=false){
    this.refresh()
    const {garden,story,variant}=this.current
    if(!unlocked('garden',this.current)||step>=valleySteps||valleyCount(garden,story)!==step||
      (!skipped&&!sparkMatches(valleyExercise(step,variant),value)))return false
    if(step%3===1){
      this.update({story:[...(story??[]),valleyMidEvents[valleyStage(step)]]})
      return 0
    }
    return this.complete('garden',{garden:garden+1},skipped)
  }
  finishAssignedChapter(chapter:NewChapter,index:number,value:number|string,angle=0,skipped=false) {
    this.refresh()
    const exercise=nativeExercise(assignedGame(chapter),index)
    if(!exercise||!unlocked(chapter,this.current)||this.current[chapter]!==index||index>=chapterSize[chapter]||
      (!skipped&&!chapterMatches(exercise.chapter,exercise.index,value,angle,this.current.variant)))return false
    return this.complete(chapter,{[chapter]:index+1},skipped)
  }
  finishSpecialChapter(chapter:NewChapter,index:number,answer:string,skipped=false){
    this.refresh()
    const id=portableGame(chapter)
    if(!id||!unlocked(chapter,this.current)||this.current[chapter]!==index||index>=chapterSize[chapter])return false
    if(!skipped&&!(isSpecial(id)?specialAnswer(id as AdventureSpecialId,index,answer):labAnswer(id as AdventureLabId,index,answer)))return false
    return this.complete(chapter,{[chapter]:index+1},skipped)
  }
  finishOrchardSudoku(index:number,board:readonly number[],skipped=false) {
    this.refresh()
    if(!unlocked('orchard',this.current)||this.current.orchard!==index||index>=chapterSize.orchard)return false
    const level=index<3?0:1
    const {solution}=arcadePuzzle(level,index+this.current.variant*6)
    if(!skipped&&(board.length!==solution.length||!solution.every((n,i)=>n===board[i])))return false
    const prev=adventureOrchard(this.current.orchardMission,this.current.orchard,this.current.baskets)
    const solved=index+1
    const stage=Math.min(3,Math.floor(solved/2)) as 0|1|2|3
    return this.complete('orchard',{orchard:solved,orchardMission:{...prev,welcomed:true,solved,stage}},skipped)
  }
  finishSudoku(level:number,board:readonly number[],skipped=false) {
    this.refresh()
    if(this.current.orchard!==chapterSize.orchard||level!==this.current.sudoku||level>=sudokuCount)return false
    const {solution}=sudokuPuzzle(level,this.current.variant)
    if(!skipped&&(board.length!==solution.length||!solution.every((n,i)=>n===board[i])))return false
    this.update({sudoku:level+1,arcadeDelta:(this.current.arcadeDelta??0)-(skipped?3:0)})
    return true
  }
  beginArcade(region:ArcadeRegion|'orchard',family:number,round:number){
    this.refresh()
    if(!unlocked(region,this.current)||(family!==0&&family!==1))return false
    const expected=region==='orchard'?(this.current.arcadeRounds?.[family]??0):(this.current.regionalArcade?.[region]?.[family]??0)
    if(round!==expected)return false
    const ticket=region+':'+family
    if(this.current.arcadeTickets?.[ticket]===round)return true
    const price=arcadeEntryPrice(region,family,this.current)
    if(price>0&&stats(this.current).coins<price)return false
    const previous=this.current
    this.current={...previous,arcadeDelta:(previous.arcadeDelta??0)-price,arcadeTickets:{...previous.arcadeTickets,[ticket]:round}}
    if(this.persist())return true
    this.current=previous
    return false
  }
  arcadePrize(region:NewChapter,family:number){
    return prizeFor(this.current.arcadeMistakes?.[region+':'+family]??0)
  }
  missArcade(region:NewChapter,family:number,round:number){
    this.refresh()
    const ticket=region+':'+family
    if(this.current.arcadeTickets?.[ticket]!==round)return false
    const previous=this.current, misses=previous.arcadeMistakes?.[ticket]??0
    if(misses>=maxPrize)return 0
    this.current={...previous,arcadeMistakes:{...previous.arcadeMistakes,[ticket]:misses+1}}
    if(this.persist())return prizeFor(misses+1)
    this.current=previous
    return false
  }
  private claimArcadePrize(region:NewChapter,family:number,counterCoins:number,patch:Partial<Progress>,skipped=false){
    const ticket=region+':'+family
    const previous=this.current, tickets={...previous.arcadeTickets}, mistakes={...previous.arcadeMistakes}
    const coins=skipped?0:this.arcadePrize(region,family)
    delete tickets[ticket]
    delete mistakes[ticket]
    // Els comptadors de rondes ja sumen part del premi a stats().
    this.current={...previous,...patch,arcadeTickets:tickets,arcadeMistakes:mistakes,
      arcadeDelta:(previous.arcadeDelta??0)+coins-counterCoins}
    if(this.persist())return {coins}
    this.current=previous
    return false
  }
  plantArcade(level:number,round:number,index:number,value:number) {
    this.refresh()
    if(!unlocked('orchard',this.current)||(level!==0&&level!==1)||round!==(this.current.arcadeRounds?.[level]??0)||this.current.arcadeTickets?.['orchard:'+level]!==round)return null
    const {size,givens}=arcadePuzzle(level,round)
    if(givens[index]!==-1||!Number.isInteger(value)||value< -1||value>=size)return null
    const drafts:[number[]|null,number[]|null]=[...(this.current.arcadeDrafts??[null,null])]
    const draft=[...(drafts[level]??givens)]
    draft[index]=value
    drafts[level]=draft
    this.update({arcadeDrafts:drafts})
    return draft
  }
  resetArcadeDraft(level:number,round:number){
    this.refresh()
    if((level!==0&&level!==1)||this.current.arcadeTickets?.['orchard:'+level]!==round)return null
    const previous=this.current
    const drafts:[number[]|null,number[]|null]=[...(previous.arcadeDrafts??[null,null])]
    const givens=arcadePuzzle(level,round).givens
    drafts[level]=null
    this.current={...previous,arcadeDrafts:drafts}
    if(this.persist())return [...givens]
    this.current=previous
    return null
  }
  finishArcade(level:number,round:number,board:readonly number[],skipped=false) {
    this.refresh()
    const rounds=this.current.arcadeRounds??[0,0]
    if(!unlocked('orchard',this.current)||(level!==0&&level!==1)||round!==rounds[level]||this.current.arcadeTickets?.['orchard:'+level]!==round)return false
    const {solution}=arcadePuzzle(level,round)
    if(!skipped&&(board.length!==solution.length||!solution.every((n,i)=>n===board[i])))return false
    const updated:[number,number]=[...rounds]
    updated[level]++
    const drafts:[number[]|null,number[]|null]=[...(this.current.arcadeDrafts??[null,null])]
    drafts[level]=null
    return this.claimArcadePrize('orchard',level,level+1,{arcadeRounds:updated,arcadeDrafts:drafts},skipped)
  }
  finishRegionalArcade(region:ArcadeRegion,family:number,round:number,answer:number,skipped=false){
    this.refresh()
    if(!unlocked(region,this.current)||(family!==0&&family!==1))return false
    const counters=this.current.regionalArcade??{}
    const pair=counters[region]??[0,0]
    if(pair[family]!==round||this.current.arcadeTickets?.[region+':'+family]!==round||(!skipped&&arcadeQuestion(region,family,round).answer!==answer))return false
    const next:[number,number]=[...pair]
    next[family]++
    return this.claimArcadePrize(region,family,1,{regionalArcade:{...counters,[region]:next}},skipped)
  }
  finishAssignedArcade(region:ArcadeRegion,round:number,answer:string,skipped=false){
    this.refresh()
    const id=portableGame(region), counters=this.current.regionalArcade??{}, pair=counters[region]??[0,0]
    if(!id||!unlocked(region,this.current)||pair[0]!==round||this.current.arcadeTickets?.[region+':0']!==round)return false
    const challenge=portableRound(region,round)
    if(!skipped&&!(isSpecial(id)?specialAnswer(id as AdventureSpecialId,challenge,answer):labAnswer(id as AdventureLabId,challenge,answer)))return false
    return this.claimArcadePrize(region,0,1,{regionalArcade:{...counters,[region]:[round+1,pair[1]]}},skipped)
  }
  finishNativeArcade(region:ArcadeRegion,round:number,answer:string|number,angle=0,skipped=false){
    this.refresh()
    const counters=this.current.regionalArcade??{},pair=counters[region]??[0,0]
    const exercise=nativeExercise(assignedGame(region),round,true)
    if(!exercise||!unlocked(region,this.current)||pair[0]!==round||this.current.arcadeTickets?.[region+':0']!==round||
      (!skipped&&!chapterMatches(exercise.chapter,exercise.index,answer,angle,this.current.variant,exercise.chapter==='festival'?arcadeMelodyLength(round):4)))return false
    return this.claimArcadePrize(region,0,1,{regionalArcade:{...counters,[region]:[round+1,pair[1]]}},skipped)
  }
  buyDecor(id:string) {
    this.refresh()
    const item=decorItem(id)
    const decoration=this.current.decoration??emptyDecoration
    if(!item||Object.hasOwn(decoration.owned,id)||stats(this.current).coins<item.price)return false
    return this.saveDecoration({...decoration,owned:{...decoration.owned,[id]:item.price}})
  }
  placeDecor(slot:DecorSlot,id:string|null) {
    this.refresh()
    const decoration=this.current.decoration??emptyDecoration
    if(!Object.hasOwn(decorSlots,slot))return false
    const item=decorItem(id)
    if(id!==null&&(!item||!Object.hasOwn(decoration.owned,id)||!fitsDecorSlot(item,slot)||
      ((slot==='cover'||slot==='pillow')&&!decoration.placed.bed)))return false
    const placed={...decoration.placed}
    for(const key of Object.keys(placed) as DecorSlot[])if(placed[key]===id)delete placed[key]
    if(id===null)delete placed[slot]
    else placed[slot]=id
    if(!placed.bed){delete placed.cover;delete placed.pillow}
    const projector=Object.values(placed).includes('projector')?decoration.projector:null
    return this.saveDecoration({...decoration,placed,projector})
  }
  useProjector(mode:ProjectorMode|null){
    this.refresh()
    const decoration=this.current.decoration??emptyDecoration
    if(!Object.values(decoration.placed).includes('projector')||(mode!==null&&!Object.hasOwn(projectorModes,mode)))return false
    return this.saveDecoration({...decoration,projector:mode})
  }
  private saveDecoration(decoration:Decoration){
    const previous=this.current
    this.current={...previous,decoration}
    if(this.persist())return true
    this.current=previous
    return false
  }
  setRegion(region:NewChapter|null) {
    this.refresh()
    if(!region||stageAvailable(region,this.current))this.update({region,grove:undefined})
  }
  setGrove(grove:GroveId){
    this.refresh()
    if(!lakeRoute(this.current)&&groveProgress(this.current,grove))this.update({region:null,grove})
  }
  seeStory(event:StoryEvent){
    this.refresh()
    const story=this.current.story??[]
    if(!story.includes(event))this.update({story:[...story,event]})
  }
  setMusic(music:string) {
    if(!isMusicId(music))return false
    this.refresh()
    const previous=this.current
    this.current={...previous,music}
    if(this.persist())return true
    this.current=previous
    return false
  }
  setMusicVolume(volume:number) {
    this.refresh()
    const previous=this.current
    this.current={...previous,musicVolume:normalizeMusicVolume(volume)}
    if(this.persist())return true
    this.current=previous
    return false
  }
  mute(muted:boolean) {
    this.refresh()
    this.update({muted})
  }
}

export function stats(progress:Progress) {
  const baskets=progress.baskets ?? 0
  const complete=baskets===basketRounds.length
  const gardenDone=progress.garden===chapterSize.garden
  const workshopDone=progress.workshop===chapterSize.workshop
  const marketDone=progress.market===chapterSize.market
  const orchardDone=progress.orchard===chapterSize.orchard
  const footballDone=progress.football===chapterSize.football
  const towerDone=progress.tower===chapterSize.tower
  const extraDone=['mountain','words','caves','festival','hockey','space','skating','trial','serpent'] as const
  const extraXP=extraDone.reduce((n,id)=>n+(progress[id]??0)*10+(progress[id]===chapterSize[id]?30:0),0)
  const transformationXP=transformationZones.reduce((total,zone)=>{
    const count=readTransformation(zone,progress.transformations?.[zone.id]).completed.length
    return total+count*10+(count===zone.objectives.length?30:0)
  },0)
  const bridgeXP=startsAtForestDoor(progress)?0:progress.solved*10+(progress.solved===challengeCount?30:0)
  const earned = transformationXP+extraXP+bridgeXP+baskets*10+(complete?30:0)+(progress.garden??0)*10+(progress.workshop??0)*10+(gardenDone?30:0)+(workshopDone?30:0)+(progress.market??0)*10+(marketDone?30:0)+progress.orchard*10+(orchardDone?30:0)+progress.football*10+(footballDone?30:0)+progress.tower*10+(towerDone?30:0)+progress.sudoku*10
  const xp=Math.max(0,earned-progress.legacyCredit)
  const level = 1+Math.floor(xp/60)
  return {xp,level,coins:extraDone.reduce((n,id)=>n+(progress[id]===chapterSize[id]?15:0),0)+(progress.arcadeDelta??0)+Object.values(progress.regionalArcade??{}).reduce((n,pair)=>n+pair[0]+pair[1],0)+progress.challengeCoins+(progress.reward?20:0)+(complete?15:0)+(gardenDone?15:0)+(workshopDone?15:0)+(marketDone?15:0)+(orchardDone?15:0)+(footballDone?15:0)+(towerDone?15:0)+progress.sudoku*3+(progress.arcadeRounds?.[0]??0)+(progress.arcadeRounds?.[1]??0)*2-Object.values(progress.decoration?.owned??{}).reduce((total,cost)=>total+cost,0)}
}
