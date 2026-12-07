import { passageGame } from './game-assignments'
import { tableAnswer } from './game-table'
import { passageStoneSites } from './lightwood-terrain'
import type { TransformationZone } from './transformations'

export { passageStoneSites }
export const passageTrialCount=6
export const passageStation=(step:number)=>Math.min(3,Math.floor(step/2))

export const passageZone={
  id:'night-passage',title:'El sender de mitjanit',objectives:Array.from({length:passageTrialCount},(_,round)=>({
    id:'repte-'+(round+1),title:'Pedra '+(passageStation(round)+1),hint:'',
    point:passageStoneSites[passageStation(round)],accepts:(answer:string)=>tableAnswer(passageGame,round,answer),
  })),
} satisfies TransformationZone
