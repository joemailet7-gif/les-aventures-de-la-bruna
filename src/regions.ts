import type { NewChapter } from './chapters'
import { chapterSize } from './chapters'
import { challengeCount } from './math'
import { basketRounds } from './baskets'
import type { Progress } from './progress'

export const regions={
  garden:{name:'La vall dels fanalets',title:'El jardí de les cuques de llum',symbol:'sun',terrain:'#304b45',path:'#718473',sky:'#1b2b42',light:'#eed986',stops:['El pontet de les cuques','La placeta dels fanalets','El cercle de la lluna']},
  workshop:{name:'El turó dels molins',title:'El taller dels invents',symbol:'wheel',terrain:'#829458',path:'#d4b077',sky:'#3d6667',light:'#f2bb6d',stops:['El banc del fuster','La taula dels engranatges','El gran molinet']},
  market:{name:'La plaça de les parades',title:'El mercat del bosc',symbol:'basket',terrain:'#9a7950',path:'#d8bd8e',sky:'#654b57',light:'#f5c385',stops:['La parada de la fruita','El forn i el rusc','La parada de les provisions']},
  orchard:{name:'L’hort dels conills',title:'La collita dels conills',symbol:'carrot',terrain:'#446848',path:'#dfbc82',sky:'#35675b',light:'#f5c385',stops:['El banc de la collita','Les caixes de l’hort','El berenador dels conills']},
  football:{name:'La clariana del futbol',title:'La pilota atrapada',symbol:'ball',sky:'#4d735f',terrain:'#52784a',path:'#dcb580',light:'#f8cb88',stops:['L’arbre de la pilota','El banc de les eines','El pla de rescat']},
  tower:{name:'La placeta de l’Abril',title:'La torre de blocs',symbol:'tower',sky:'#526c60',terrain:'#577851',path:'#e0bd90',light:'#f6ce90',stops:['El racó dels blocs','El banc de les mesures','La placeta de la torre']},
  mountain:{name:'La muntanya dels amics',title:'L’excursió d’en Martí i la Martina',symbol:'sun',terrain:'#52784a',path:'#e0bd90',sky:'#5f9dad',light:'#f6ce90',stops:['Preparem la motxilla','La bota perduda','La corda del camí']},
  words:{name:'El bosc de les paraules',title:'Les paraules perdudes',symbol:'scroll',terrain:'#52784a',path:'#e0bd90',sky:'#6a917d',light:'#f6ce90',stops:['Les paraules','Les síl·labes','Les lletres']},
  space:{name:'El jardí dels estels',title:'La missió espacial d’en Marcel',symbol:'star',terrain:'#394761',path:'#e0bd90',sky:'#283755',light:'#fff1b5',stops:['El taller espacial','Les constel·lacions','El coet preparat']},
  skating:{name:'La pista de patins de rodes',title:'La coreografia de la Nerine',symbol:'star',terrain:'#5a7e96',path:'#d9cfc4',sky:'#7aa7c7',light:'#fff1b5',stops:['L’escalfament rítmic','Les figures a la pista','El ball final']},
  trial:{name:'El circuit de trial',title:'Les acrobàcies d’en Magí',symbol:'star',terrain:'#5b7b4c',path:'#d8bd8e',sky:'#6ea5bc',light:'#f8d98b',stops:['Les rampes d’equilibri','Els salts sobre troncs','La meta del circuit']},
  serpent:{name:'El parc del Serpent',title:'L’aventura al parc del Serpent',symbol:'star',terrain:'#4d7a55',path:'#e2c598',sky:'#68a9c4',light:'#fff1b5',stops:['El tobogan del serpent','El laberint del diamant','Les xarxes i el riu']},
  hockey:{name:'La pista d’hoquei patins',title:'El circuit d’en Benet',symbol:'star',terrain:'#52784a',path:'#e0bd90',sky:'#78a8b6',light:'#fff1b5',stops:['Les pistes del vent','El circuit de colors','La pista preparada']},
  festival:{name:'El prat del festival',title:'La festa dels amics',symbol:'star',terrain:'#52784a',path:'#e0bd90',sky:'#78a8b6',light:'#fff1b5',stops:['L’exhibició','El berenar i les pilotes','Les cintes de colors']},
  caves:{name:'Les coves de la llum',title:'Els cristalls de llum',symbol:'star',terrain:'#274652',path:'#d8cfac',sky:'#253f66',light:'#b6dcf5',stops:['L’entrada brillant','Els cristalls','La sala dels estels']},
} as const
export const regionIds=['garden','workshop','market','orchard','football','tower','mountain','words','caves','festival','hockey','space','skating','trial','serpent'] as const
export type RoutePoint=readonly [number,number]
const paths:Record<NewChapter,readonly RoutePoint[]>={
  garden:[[0,0],[-1,-4],[-5,-7],[-7,-10],[-5,-14],[1,-18],[6,-21],[7,-25],[4,-29],[-2,-32],[0,-36]],
  workshop:[[0,-36],[4,-40],[7,-43],[7,-47],[3,-50],[-3,-54],[-8,-57],[-7,-62],[-4,-65],[2,-69],[0,-72]],
  market:[[0,-72],[-4,-75],[-6,-79],[-3,-83],[2,-86],[6,-90],[8,-93],[6,-97],[3,-101],[-3,-105],[-2,-108]],
  orchard:[[-2,-108],[2,-113],[4,-120],[1,-124],[-3,-130],[0,-137]],
  tower:[[-1,-169],[-4,-174],[-7,-180],[-4,-186],[3,-192],[4,-198],[0,-204]],
  mountain:[[0,-204],[3,-210],[-2,-218],[4,-225],[8,-240]],
  words:[[8,-240],[5,-247],[2,-254],[7,-266],[13,-276]],
  caves:[[13,-276],[9,-283],[3,-292],[0,-312]],
  space:[[8,-380],[13,-386],[8,-395],[2,-408],[0,-416]],
  skating:[[0,-416],[-3,-424],[2,-432],[6,-442],[10,-450]],
  trial:[[10,-450],[14,-458],[8,-468],[3,-478],[0,-486]],
  serpent:[[0,-486],[-4,-494],[2,-504],[8,-512],[12,-520]],
  hockey:[[0,-348],[3,-355],[-2,-363],[4,-371],[8,-380]],
  festival:[[0,-312],[-3,-319],[2,-328],[0,-348]],
  football:[[0,-137],[-4,-141],[-5,-148],[2,-153],[6,-157],[4,-164],[-1,-169]],
}
export const routeFor=(region:NewChapter)=>paths[region]

export function unlocked(region:NewChapter,p:Progress) {
  if(region==='serpent')return p.trial===chapterSize.trial
  if(region==='trial')return p.skating===chapterSize.skating
  if(region==='skating')return p.space===chapterSize.space
  if(region==='space')return p.hockey===chapterSize.hockey
  if(region==='hockey')return p.festival===chapterSize.festival
  if(region==='festival')return p.caves===chapterSize.caves
  if(region==='mountain')return p.tower===chapterSize.tower
  if(region==='words')return p.mountain===chapterSize.mountain
  if(region==='caves')return p.words===chapterSize.words
  if(region==='garden')return p.solved===challengeCount
  if(region==='workshop')return p.garden===chapterSize.garden
  if(region==='market')return p.workshop===chapterSize.workshop
  if(region==='tower')return p.football===chapterSize.football
  if(region==='football')return p.orchard===chapterSize.orchard&&p.baskets===basketRounds.length
  return p.market===chapterSize.market
}
