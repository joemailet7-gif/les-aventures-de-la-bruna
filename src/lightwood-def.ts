import { shareMatches } from './cave-share'
import type { TransformationZone } from './transformations'

export const lightwood={
  id:'lightwood',title:'El Bosc de la Llum',
  objectives:[
    {id:'camí',title:'El camí desperta',seconds:2.6,point:[-3.45,5.1],hint:'Compta les cuques d’esquerra a dreta, una per una.',accepts:(answer,variant)=>Number(answer)===lightwoodCount(variant),
      narration:'Les primeres flors s’obren al costat del camí.'},
    {id:'rierol',title:'El bosc cobra vida',seconds:2.6,point:[2.65,-.35],hint:'Cada fanalet té tres més que l’anterior.',accepts:(answer,variant)=>Number(answer)===lightwoodSeries(variant)[3],
      narration:'El rierol s’omple de reflexos i hi arriben més cuques.'},
    {id:'clariana',title:'El bosc resplendeix',seconds:2.6,point:[-.75,-7.75],hint:'Posa una cuca a cada fanalet per torns.',accepts:(answer,variant)=>shareMatches(answer,variant),
      narration:'Els fanalets petits s’encenen fins a l’últim racó del camí.'},
  ],
} satisfies TransformationZone

export const lightwoodCount=(variant:number)=>7+variant%3
export const lightwoodSeries=(variant:number)=>Array.from({length:5},(_,i)=>2+variant%3+3*i)
