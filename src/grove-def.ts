import { lakeRoute } from './lake-story'
import { basketsMatch } from './baskets'
import { chapterSize } from './chapters'
import { challengeCount } from './math'
import type { TransformationZone } from './transformations'
import type { Progress } from './progress'

type Turn='↑'|'→'|'←'
type Puzzle={
  mode:'basket'|'choose'|'sequence'|'length'; instruction:string; pieces?:readonly string[];
  options?:readonly {value:string;title:string;detail:string}[]; slots?:number; limit?:number
}
type GroveObjective=TransformationZone['objectives'][number]&{puzzle:Puzzle}
type Line={speaker:string;text:string}
type Grove=Omit<TransformationZone,'objectives'>&{
  start:readonly [number,number]; exit:readonly [number,number]; intro:readonly Line[]; ending:readonly Line[];
  objectives:readonly GroveObjective[]
}
const line=(speaker:string,text:string)=>({speaker,text})
export const groveZones={
  roures:{
    id:'roures',title:'La cruïlla dels roures',start:[.1,8.2],exit:[1,-7.5],
    intro:[
      line('Bruna','Hola! T’ajudo a recollir els aglans?'),
      line('En Roc','Sí, gràcies! Buscava la Gla i he ensopegat amb la cistella. Anàvem junts i ens hem separat.'),
      line('Bruna','Què recordes de casa vostra?'),
      line('En Roc','La caseta és al costat d’un llac. Però primer vull trobar la Gla. Em dones un cop de pota?'),
      line('Bruna','I tant! Comencem pels aglans.'),
    ],
    ending:[
      line('En Roc','Mira, la cinta de la Gla! Segur que ha passat per aquí.'),
      line('Bruna','Seguim-li la pista. Vols venir amb mi?'),
      line('En Roc','És clar! Si em torno a perdre, només hauràs de buscar on fa olor d’aglans.'),
    ],
    objectives:[
      {id:'aglans',title:'Els aglans perduts',seconds:1.8,point:[.35,5.25],hint:'Compta els aglans del cistell. N’hi han de quedar dos fora.',
        accepts:answer=>basketsMatch(0,answer.split(',').map(Number)),puzzle:{mode:'basket',instruction:'Posa exactament sis aglans al cistell.'}},
      {id:'cruilla',title:'Els camins embolicats',seconds:1.46,point:[-.7,1.8],hint:'Només un camí té alhora una fulla i dues pinyes.',
        accepts:answer=>answer==='roure',puzzle:{mode:'choose',instruction:'En Roc recorda un cartell amb una fulla de roure i dues pinyes. Quin camí havia seguit?',
          options:[{value:'avets',title:'Camí dels avets',detail:'🌲 · 2 pinyes'},{value:'roure',title:'Camí del roure',detail:'🍃 · 2 pinyes'},{value:'bolets',title:'Camí dels bolets',detail:'🍃 · 1 pinya'}]}},
      {id:'rierol',title:'El rierol de les pedres',seconds:1.95,point:[1,-1.1],hint:'Comença pel 2 i suma-hi 2 cada vegada.',accepts:answer=>answer==='0,1,2,3',
        puzzle:{mode:'sequence',instruction:'Ordena les pedres de més petita a més gran comptant de dos en dos.',pieces:['2','4','6','8'],slots:4}},
    ],
  },
  branques:{
    id:'branques',title:'El bosc de les branques altes',start:[-2,8.1],exit:[3.65,-7.38],
    intro:[
      line('En Roc','Bruna! Has sentit això entre les branques?'),
      line('La Gla','Roc! Soc aquí dalt! He pujat a buscar el camí de casa.'),
      line('En Roc','Gla! Per fi! Ara vinc!'),
      line('La Gla','Espera, falten esglaons. Potser aquesta vegada pots pensar abans de saltar.'),
      line('Bruna','Reconstruirem el pas i pujarem a trobar-te.'),
    ],
    ending:[
      line('La Gla','Roc! T’he trobat a faltar. Gràcies per ajudar-lo, Bruna.'),
      line('En Roc','Jo també! Ara només ens queda trobar casa.'),
      line('La Gla','Recordo un llac i uns arbres molt grans al costat de la caseta.'),
      line('Bruna','Doncs buscarem el llac tots tres.'),
      line('En Roc','I si trobem aglans pel camí, també els podem buscar.'),
    ],
    objectives:[
      {id:'escala',title:'Les escales de l’arbre',seconds:2.0,point:[-2,5.2],hint:'Després del 3 va el 4, després el 5 i al final el 6.',accepts:answer=>answer==='0,1,2,3',
        puzzle:{mode:'sequence',instruction:'Col·loca els esglaons del 3 al 6, de baix a dalt.',pieces:['3','4','5','6'],slots:4}},
      {id:'pont-alt',title:'El pont entre les branques',seconds:2.1,point:[-2,.2],hint:'Una fusta de 3 i una de 4 fan la llargada de 7.',accepts:answer=>answer==='0,2',
        puzzle:{mode:'length',instruction:'Tria dues fustes que juntes facin 7 pams per cobrir el buit.',pieces:['3','2','4','6'],limit:2}},
      {id:'retrobament',title:'El camí del retrobament',seconds:2.6,point:[-2,-4.6],hint:'Primer puja, després gira cap a la dreta i continua endavant.',accepts:answer=>answer==='0,1,0',
        puzzle:{mode:'sequence',instruction:'Guia en Roc des de la petjada fins a la Gla. Les fletxes segueixen el dibuix de la passarel·la.',pieces:['↑','→','←'] satisfies Turn[],slots:3}},
    ],
  },
} as const satisfies Record<string,Grove>
export type GroveId=keyof typeof groveZones
export const isGrove=(id:unknown):id is GroveId=>id==='roures'||id==='branques'
export const groveCount=(p:Pick<Progress,'transformations'|'story'>,id:GroveId)=>p.transformations?.[id==='branques'&&lakeRoute(p)?'clariana-gla':id]?.completed.length??0
export const groveTotal=(p:Pick<Progress,'story'>,id:GroveId)=>id==='branques'&&lakeRoute(p)?2:3
export const groveDone=(p:Pick<Progress,'transformations'|'story'>,id:GroveId)=>groveCount(p,id)===groveTotal(p,id)
export const modernRoute=(p:Pick<Progress,'story'>)=>p.story?.includes('camins-nous')??false
export const groveProgress=(p:Pick<Progress,'solved'|'market'|'transformations'|'story'>,id:GroveId)=>id==='roures'?p.solved===challengeCount:p.market===chapterSize.market&&(lakeRoute(p)||groveDone(p,'roures'))
export const meetingFlag={roures:'roc-trobat',branques:'gla-trobada'} as const
export const joinedFlag={roures:'roc-company',branques:'gla-company'} as const
