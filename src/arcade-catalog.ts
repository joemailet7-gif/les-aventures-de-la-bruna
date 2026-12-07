import { arcadeEntryPrice } from './arcade-difficulty'
import { regionIds, unlocked } from './regions'
import type { NewChapter } from './chapters'
import { prizeFor, type Progress } from './progress'
import { assignedGame, gameCard } from './game-assignments'

/** Les botigues només mostren pantalles visitables fins a la botiga actual. */
export function arcadeCatalog(current:NewChapter,progress:Progress):NewChapter[]{
  const last=regionIds.indexOf(current)
  return regionIds.slice(0,last+1).filter(id=>unlocked(id,progress))
}

export function arcadeEntries(zone:NewChapter){
  if(zone==='orchard')return [
    {name:'Sudoku de verdures · 3 × 3',icon:'🥕',family:0},
    {name:'Sudoku de verdures · 4 × 4',icon:'🥦',family:1},
  ]
  const game=gameCard(assignedGame(zone))
  return game?[{name:game.name,icon:game.icon,family:0}]:[]
}

export function arcadeRoundFor(progress:Progress,zone:NewChapter,family:number){
  return (zone==='orchard'?progress.arcadeRounds?.[family]:progress.regionalArcade?.[zone]?.[family])??0
}

export function arcadeResumable(progress:Progress,zone:NewChapter,family:number){
  const round=arcadeRoundFor(progress,zone,family)
  return progress.arcadeTickets?.[`${zone}:${family}`]===round
}

export function arcadeChoices(current:NewChapter,progress:Progress){
  return arcadeCatalog(current,progress).flatMap(zone=>arcadeEntries(zone).map(game=>({
    ...game,zone,key:`${zone}:${game.family}`,resumed:arcadeResumable(progress,zone,game.family),
    price:arcadeEntryPrice(zone,game.family,progress),
    prize:prizeFor(progress.arcadeMistakes?.[zone+':'+game.family]??0),
  })))
}
