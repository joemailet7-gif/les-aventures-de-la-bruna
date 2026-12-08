import { groveZones } from './grove-def'
import { forestGate, glaZone, lakeRoute, forestStoryStart } from './lake-story'
import { nightPassage, storyStages, type Stage as MapStage } from './interstage'
import { passageZone } from './night-passage-trials'
import type { TransformationZone } from './transformations'
import { basketRounds } from './baskets'
import { chapterSize } from './chapters'
import { challengeCount } from './math'
import type { Progress } from './progress'
import { adventureMarket, marketSteps } from './market-mission'
import { regionIds } from './regions'
import { sudokuCount } from './sudoku'

export const testStages=['forest',...regionIds] as const
export const adventurePreviewStages=storyStages({story:forestStoryStart()})
type Stage=typeof testStages[number]

export function testProgress(stage:Stage,completed:boolean,settings:Pick<Progress,'variant'|'muted'|'music'>):Progress {
  const index=testStages.indexOf(stage)
  const done=(candidate:Stage)=>{
    const position=testStages.indexOf(candidate)
    return position<index||(completed&&position===index)
  }
  return {
    version:2, legacyCredit:0, challengeCoins:0, misses:{}, help:0, variant:settings.variant, muted:settings.muted, music:settings.music,
    solved:done('forest')?challengeCount:0, reward:done('forest'),
    garden:done('garden')?chapterSize.garden:0,
    workshop:done('workshop')?chapterSize.workshop:0,
    market:done('market')?chapterSize.market:0,
    marketMission:done('market')?adventureMarket(undefined,chapterSize.market):stage==='market'?{welcomed:false,solved:0,cartStage:0,clueSeen:false,bookUnlocked:false}:undefined,
    orchard:done('orchard')?chapterSize.orchard:0,
    baskets:done('orchard')?basketRounds.length:0,
    sudoku:done('orchard')?sudokuCount:0,
    football:done('football')?chapterSize.football:0,
    tower:done('tower')?chapterSize.tower:0,
    mountain:done('mountain')?chapterSize.mountain:0,
    words:done('words')?chapterSize.words:0,
    caves:done('caves')?chapterSize.caves:0,
    festival:done('festival')?chapterSize.festival:0,
    hockey:done('hockey')?chapterSize.hockey:0,
    space:done('space')?chapterSize.space:0,
    skating:done('skating')?chapterSize.skating:0,
    trial:done('trial')?chapterSize.trial:0,
    serpent:done('serpent')?chapterSize.serpent:0,
    region:stage==='forest'?null:stage,
  }
}

export function mapVisitProgress(stage:MapStage,current:Progress):Progress{
  const snapshot=testProgress(stage===nightPassage||stage==='roures'?'garden':stage==='branques'?'orchard':stage,false,current)
  const modern=lakeRoute(current)
  return {...snapshot,
    story:modern?[...forestStoryStart(),'intro','roc-trobat','roc-company','fanalet-trobat',
      ...(stage===nightPassage?[]:['sender-creuat'] as const),
      ...(snapshot.orchard>0||stage==='orchard'?['gla-company'] as const:[])]:['intro'],
    transformations:modern?{porta:{completed:['cartell','candau'],misses:0}}:
      stage==='branques'?{roures:{completed:groveZones.roures.objectives.map(objective=>objective.id),misses:0}}:{},
    region:stage===nightPassage||stage==='roures'||stage==='branques'?null:snapshot.region,
    atNightPassage:stage===nightPassage?true:undefined,
    grove:stage==='roures'||stage==='branques'?stage:undefined,
  }
}

export function adventurePreview(stage:MapStage,completed:boolean,current:Progress):Progress{
  const position=adventurePreviewStages.indexOf(stage)
  const finished=(id:MapStage)=>{
    const index=adventurePreviewStages.indexOf(id)
    return index<position||completed&&index===position
  }
  const settings={...current,story:forestStoryStart()}
  const snapshot=mapVisitProgress(stage,settings)
  const story:NonNullable<Progress['story']>=[...forestStoryStart(),'intro']
  const transformations:NonNullable<Progress['transformations']>={}
  const complete=(zone:TransformationZone)=>{
    transformations[zone.id]={completed:zone.objectives.map(({id})=>id),misses:0}
  }
  if(finished('forest')){
    story.push('roc-trobat','roc-company','fanalet-trobat')
    complete(forestGate)
  }
  if(finished(nightPassage)){
    story.push('sender-creuat')
    complete(passageZone)
  }
  if(finished('branques')){
    story.push('gla-trobada','mapa-trobat','gla-company','reunion')
    complete(glaZone)
  }
  const region=stage==='forest'?'forest':snapshot.region
  const progress=region?testProgress(region,completed,current):snapshot
  return {...progress,story,transformations,
    marketMission:progress.market===chapterSize.market?adventureMarket(undefined,chapterSize.market):stage==='market'?{welcomed:false,solved:0,cartStage:0,clueSeen:false,bookUnlocked:false}:undefined}
}
