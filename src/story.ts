import { joinedFlag, modernRoute } from './grove-def'
import { lakeRoute } from './lake-story'
import { chapterSize } from './chapters'
import { basketRounds } from './baskets'
import { challengeCount } from './math'
import { regionIds } from './regions'
import type { Progress } from './progress'

export const storyEvents=['marc-arriba','camins-nous','fil-del-llac','entrada-porta','fanalet-trobat','fanal-vall-ences','sender-creuat','sender-cuques-vistes','sender-cuques-seguides','vall-alba','vall-llum','vall-espurna-1','vall-espurna-2','vall-espurna-3','mapa-trobat','roc-trobat','roc-company','gla-trobada','gla-company','intro','roc','workshop','market','reunion','lake-ridge','lake-outlet','ending'] as const
export type StoryEvent=typeof storyEvents[number]

export const storyClues={
  workshop:{
    title:'Una pista entre els molins',speaker:'En Roc',
    lines:['He trobat una closca d’aglà al camí del mercat. La Gla sempre en porta algun a la butxaca!', 'Potser algú del mercat l’ha vista. Abans, donem un cop de mà al taller.'],
  },
  market:{
    title:'La paradista ha vist la Gla',speaker:'La paradista',
    lines:['Una esquirola m’ha preguntat com s’arriba a una caseta vora un llac. S’ha enfilat camí de l’hort.', 'En Roc torna a ensumar la closca. «Això explica per què feia olor de berenar!»'],
  },
} as const

export const roadsideClues={
  mountain:{event:'lake-ridge',line:'La Gla: «Des d’aquí es veu aigua entre els arbres. Seguim el camí que baixa!»'},
  serpent:{event:'lake-outlet',line:'En Roc: «Sento l’aigua! Quan acabem al parc, seguim el sender fins al llac.»'},
} as const satisfies Partial<Record<typeof regionIds[number],{event:StoryEvent;line:string}>>

export function mainStoryComplete(progress:Progress){
  return progress.solved===challengeCount&&progress.baskets===basketRounds.length&&
    (!modernRoute(progress)||lakeRoute(progress)||progress.story?.includes(joinedFlag.branques))&&
    regionIds.every(region=>progress[region]===chapterSize[region])
}
