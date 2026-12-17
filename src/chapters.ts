import { ribbonAnswer } from './festival-ribbons'
import { skatingDanceAnswer, skatingWord } from './skating-puzzles'
import { customWords, trialPatternAnswer } from './trial-serpent-puzzles'
import { coneAnswer } from './hockey-cones'
import { shareMatches } from './cave-share'
import { patternAnswer } from './garden-pattern'
import { musicAnswer } from './cave-music'
import { wordPuzzles } from './word-puzzles'
import { isNewAdventure, newAdventures } from './new-adventures'
import { towerRound, towerSize } from './tower'
import { ladderMatches } from './ladder'
import { footballRound } from './football'
import { orchard } from './orchard'
import { market, marketTarget } from './market'

export const garden=[
  {count:6,options:[5,6,7],answer:6,hint:'Toca cada cuca una vegada i compta-les d’esquerra a dreta.'},
  {series:[0,0,2,0,0,null],options:[2,1,0],answer:2,hint:'Es repeteix el grup sol, sol i lluna.'},
  {series:[2,1,null,2,1,0],options:[1,0,2],answer:0,hint:'Mira els tres fanalets del final. Els primers tres han de ser iguals.'},
  {count:9,options:[8,10,9],answer:9,hint:'Marca cada cuca una vegada i compta quantes n’has marcat.'},
  {numberSeries:[2,4,6,null,10],options:[9,8,7],answer:8,hint:'Cada nombre és dos més gran que l’anterior.'},
  {numberSeries:[12,11,null,9,8],options:[10,7,13],answer:10,hint:'Compta enrere d’un en un a partir de 12.'},
] as const

export const workshop=[
  {shape:'triangle',angle:45,options:['circle','triangle','square'],hint:'Busca la peça que té tres costats i gira-la fins que la punta coincideixi.'},
  {shape:'square',angle:45,options:['square','triangle','circle'],hint:'Tria el quadrat i gira’l fins que les quatre puntes encaixin.'},
  {shape:'triangle',angle:90,options:['square','circle','triangle'],hint:'Tria el triangle i gira’l fins que la punta miri cap a la dreta.'},
  {shape:'rectangle',angle:90,options:['square','rectangle','triangle'],hint:'El rectangle té dos costats llargs i dos de curts. Posa els llargs en vertical.'},
  {shape:'pentagon',angle:135,options:['pentagon','square','triangle'],hint:'Tria la peça de cinc costats i gira-la fins que la punta coincideixi.'},
  {shape:'rectangle',angle:45,options:['triangle','rectangle','square'],hint:'Tria la peça allargada i gira-la una vegada.'},
] as const
export type WorkshopRound={shape:typeof workshop[number]['shape'];angle:number;options:readonly string[];hint:string}
export function workshopMatches(round:WorkshopRound|undefined,value:number|string,angle:number){
  return Boolean(round&&round.shape===value&&Number.isInteger(angle)&&
    (angle-round.angle)%({square:90,rectangle:180,triangle:360,pentagon:360}[round.shape])===0)
}

export type NewChapter='garden'|'workshop'|'market'|'orchard'|'football'|'tower'|'mountain'|'words'|'caves'|'festival'|'hockey'|'space'|'skating'|'trial'|'serpent'
export const chapterSize={garden:garden.length,workshop:workshop.length,market:market.length,orchard:orchard.length,football:6,tower:towerSize,mountain:6,words:6,caves:6,festival:6,hockey:6,space:6,skating:6,trial:6,serpent:6}
export function chapterStation(index:number) {
  return Math.floor(index/2)
}
export function chapterMatches(chapter:NewChapter,index:number,value:number|string,angle=0,variant=0,melodyLength=4) {
  if(chapter==='serpent'&&index===1)return value===customWords[-3].word
  if(chapter==='serpent'&&index===2)return value==='arribat'
  if(chapter==='serpent'&&index===4)return value===musicAnswer(variant)
  if(chapter==='trial'&&index===2)return value===customWords[-2].word
  if(chapter==='trial'&&index===3)return value===trialPatternAnswer(variant)
  if(chapter==='skating'&&index===1)return value===musicAnswer(variant)
  if(chapter==='skating'&&index===2)return value===skatingWord.word
  if(chapter==='skating'&&index===4)return value===skatingDanceAnswer(variant)
  if(chapter==='festival')return value===musicAnswer(variant+index,melodyLength)
  if(chapter==='hockey')return value===coneAnswer(variant,index)
  if(chapter==='space'&&index===4)return value===musicAnswer(variant)
  if(chapter==='caves'&&index===1)return value==='arribat'
  if(chapter==='caves'&&index===4)return value===musicAnswer(variant)
  if(chapter==='caves'&&index===3)return typeof value==='string'&&shareMatches(value,variant)
  if(chapter==='words')return wordPuzzles[index]?.word===value
  if(isNewAdventure(chapter))return newAdventures[chapter][index]?.answer===value
  if(chapter==='tower')return towerRound(index,variant)?.answer===value
  if(chapter==='football')return typeof value==='string'?ladderMatches(index,value):footballRound(index,variant)?.answer===value
  if(chapter==='garden'&&(index===1||index===2))return patternAnswer(index,variant)===value
  if(chapter==='garden')return garden[index]?.answer===value
  if(chapter==='orchard')return orchard[index]?.answer===value
  if(chapter==='market')return Boolean(market[index]) && marketTarget(index)===value
  return workshopMatches(workshop[index],value,angle)
}
