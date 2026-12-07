import type { NewChapter } from './chapters'
import { newDecorItems } from './decor-shop-items'

export type Collection='posters'|'shirts'|'lights'|'furniture'|'toys'|'wall-decor'|'textiles'|'ornaments'
export type DecorKind='wall'|'surface'|'furniture'
export const collections:Record<Collection,string>={posters:'Pòsters i quadres',shirts:'Samarretes',lights:'Llums',furniture:'Mobles i catifes',toys:'Joguines','wall-decor':'Paret',textiles:'Roba de llit',ornaments:'Ornaments'}
export const decorSlots={
  'wall-left':{name:'Paret esquerra',kind:'wall'},
  'wall-middle':{name:'Paret central',kind:'wall'},
  'wall-right':{name:'Paret del racó',kind:'wall'},
  'wall-side-a':{name:'Paret lateral, costat finestra',kind:'wall'},
  'wall-side-b':{name:'Paret lateral, costat porta',kind:'wall'},
  desk:{name:'Racó de la finestra',kind:'surface'},
  shelf:{name:'Racó de l’esquerra',kind:'surface'},
  bed:{name:'Racó del llit',kind:'furniture'},
  cabinet:{name:'Lloc per a la calaixera',kind:'furniture'},
  table:{name:'Lloc per a l’escriptori',kind:'furniture'},
  rug:{name:'Centre de l’habitació',kind:'furniture'},
  floor:{name:'Racó del terra',kind:'furniture'},
  cover:{name:'Cobrellit',kind:'furniture'},
  pillow:{name:'Coixí del llit',kind:'furniture'},
  ceiling:{name:'Ganxo del sostre',kind:'surface'},
} as const
export type DecorSlot=keyof typeof decorSlots
export const projectorModes={stars:'Cel estrellat',nebula:'Nebulosa',galaxy:'Galàxia'} as const
export type ProjectorMode=keyof typeof projectorModes

export interface DecorItem {
  id:string
  name:string
  reference:string
  price:number
  collection:Collection
  kind:DecorKind
  image:string
  shop:NewChapter
  representation:'2D'|'2.5D'
  mount?:DecorSlot
}

const themes=[
  ['mario','Jardins saltadors','Super Mario Bros.'],
  ['vaiana','Rumb a les illes','Vaiana / Moana'],
  ['stitch','Visitant de la lluna','Stitch'],
  ['pokemon','Criatures de la tempesta','Pokémon'],
  ['frozen','Germanes de gebre','Frozen — Elsa i Anna'],
  ['inside-out','El teatre de les emocions','Del Revés / Inside Out'],
  ['encanto','La casa de les papallones','Encanto'],
  ['minecraft','Muntanyes de blocs','Minecraft'],
  ['zootopia','Detectius a la ciutat','Zootròpolis / Zootopia'],
  ['bluey','Estels al parc','Bluey'],
  ['miraculous','Herois sobre les teulades','Miraculous — Ladybug i Cat Noir'],
  ['hogwarts','El castell dels fanalets','Harry Potter — Hogwarts'],
  ['barca-femeni','Campiones sota els focus','Barça femení — Aitana Bonmatí i Alexia Putellas'],
  ['girona-poster','La grada blanc-i-vermella','Girona FC'],
] as const

type OldItem=Omit<DecorItem,'shop'|'representation'>
const legacyItems:readonly OldItem[]=[
  {id:'huntrx',name:'KPop Demon Hunters',reference:'Pòster promocional de HUNTR/X',price:12,collection:'posters',kind:'wall',image:'decor-huntrx'},
  ...themes.map(([id,name,reference],index):OldItem=>({
    id,name,reference:`Il·lustració original · inspirada en ${reference}`,price:8+index%5,
    collection:'posters',kind:'wall',image:`decor-${id}`,
  })),
  {id:'barca-shirt',name:'Samarreta blaugrana',reference:'Samarreta de roba amb ratlles blaves i granes.',price:24,collection:'shirts',kind:'wall',image:'shop-barca-shirt'},
  {id:'girona-shirt',name:'Samarreta blanc-i-vermella',reference:'Samarreta de roba amb ratlles blanques i vermelles.',price:24,collection:'shirts',kind:'wall',image:'shop-girona-shirt'},
  {id:'projector',name:'Projector Astra',reference:'Planetari de sobretaula · cel estrellat, nebulosa i galàxia',price:38,collection:'lights',kind:'surface',image:'shop-projector'},
  {id:'bed',name:'Llit de caseta',reference:'Amb un capçal de fusta i un cobrellit de bosc',price:12,collection:'furniture',kind:'furniture',image:'decor-bed',mount:'bed'},
  {id:'table',name:'Escriptori de roure',reference:'Amb tamboret i quaderns',price:10,collection:'furniture',kind:'furniture',image:'decor-table',mount:'table'},
  {id:'cabinet',name:'Calaixera verda',reference:'Tres calaixos amb tiradors daurats',price:9,collection:'furniture',kind:'furniture',image:'decor-cabinet',mount:'cabinet'},
  {id:'rug',name:'Catifa de la brúixola',reference:'Teixida amb llana amb una rosa dels vents',price:8,collection:'furniture',kind:'furniture',image:'decor-rug',mount:'rug'},
  {id:'cushion',name:'Coixí brodat',reference:'Coixí rosa amb flors i vora de lli.',price:8,collection:'textiles',kind:'furniture',mount:'pillow',image:'shop-cushion'},
  {id:'linen-lamp',name:'Làmpada de lli',reference:'Pantalla de lli amb flors i una abella brodada.',price:16,collection:'lights',kind:'surface',mount:'desk',image:'shop-linen-lamp'},
  {id:'light-house',name:'Caseta de llum',reference:'Caseta menuda amb teulada rosa i finestres enceses.',price:18,collection:'lights',kind:'surface',mount:'shelf',image:'shop-light-house'},
]
const legacyShops:Record<string,NewChapter>={
  huntrx:'festival',mario:'garden',vaiana:'serpent',stitch:'space',pokemon:'caves',frozen:'skating',
  'inside-out':'festival',encanto:'tower',minecraft:'mountain',zootopia:'market',bluey:'orchard',
  miraculous:'hockey',hogwarts:'words','barca-femeni':'football','girona-poster':'football',
  'barca-shirt':'football','girona-shirt':'football',projector:'space',bed:'workshop',
  table:'words',cabinet:'market',rug:'trial',cushion:'orchard','linen-lamp':'garden','light-house':'tower',
}
export const decorItems:readonly DecorItem[]=[
  ...newDecorItems,
  ...legacyItems.map((item):DecorItem=>({...item,shop:legacyShops[item.id],
    representation:item.kind==='wall'?'2D':'2.5D',
  })),
]
export const shopItems=(shop:NewChapter)=>decorItems.filter(item=>item.shop===shop)
export const isBedTextile=(slot:DecorSlot)=>slot==='cover'||slot==='pillow'
export function fitsDecorSlot(item:DecorItem,slot:DecorSlot){
  return item.kind===decorSlots[slot].kind&&(!item.mount||item.mount===slot)
}

export const decorItem=(id:unknown)=>decorItems.find(item=>item.id===id)
export interface Decoration {
  owned:Record<string,number>
  placed:Partial<Record<DecorSlot,string>>
  projector:ProjectorMode|null
}
export const emptyDecoration:Decoration={owned:{},placed:{},projector:null}

export function readDecoration(raw:unknown):Decoration {
  if(!raw||typeof raw!=='object')return emptyDecoration
  const data=raw as Partial<Decoration>
  const owned:Record<string,number>={}
  const placed:Decoration['placed']={}
  for(const item of decorItems){
    const cost=data.owned?.[item.id]
    if(typeof cost==='number'&&Number.isSafeInteger(cost)&&cost>=0)owned[item.id]=cost
  }
  for(const slot of Object.keys(decorSlots) as DecorSlot[]){
    const item=decorItem(data.placed?.[slot])
    if(item&&Object.hasOwn(owned,item.id)&&fitsDecorSlot(item,slot)&&!Object.values(placed).includes(item.id))
      placed[slot]=item.id
  }
  const projector=data.projector
  if(!placed.bed){delete placed.cover;delete placed.pillow}
  return {owned,placed,projector:Object.values(placed).includes('projector')&&projector&&Object.hasOwn(projectorModes,projector)?projector:null}
}
