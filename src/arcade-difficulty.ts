import { chapterSize, type NewChapter } from './chapters'
import type { Progress } from './progress'

// Les aventures conserven l'ordre original. La recreativa es queda als reptes més avançats.
const difficultyOrder:Partial<Record<NewChapter,readonly number[]>>={
  workshop:[0,1,5,2,3,4],
  space:[0,4,2,1,5,3],
  words:[4,3,0,5,2,1],
  skating:[0,4,1,5,2,3],
}

export function arcadeChallenge(zone:NewChapter,round:number){
  const size=chapterSize[zone]
  const index=round<size?round:size-2+(round-size)%2
  if(zone==='caves')return round<size?round:index+size*(1+Math.floor((round-size)/2))
  return difficultyOrder[zone]?.[index]??index
}

export const arcadeMelodyLength=(round:number)=>4+Math.min(round,3)

export function arcadeEntryPrice(zone:NewChapter,family:number,progress:Progress){
  const played=zone==='orchard'?progress.arcadeRounds?.some(round=>round>0):
    Boolean(progress.regionalArcade?.[zone]?.[family])
  return played?0:1
}
