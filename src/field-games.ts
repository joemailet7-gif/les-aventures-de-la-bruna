import type { NewChapter } from './chapters'

export const fieldGames={
  factory:{name:'La fàbrica de desenes',concept:'Unitats i desenes',region:'workshop',symbol:'settings'},
  jumps:{name:'Els salts d’en Roc',concept:'Sumes i restes a la recta',region:'garden',symbol:'leaf'},
  box:{name:'La capsa invisible',concept:'Relació entre el total i les parts',region:'forest',symbol:'star'},
  detective:{name:'El detectiu de les tres pistes',concept:'Deducció',region:'orchard',symbol:'scroll'},
  glass:{name:'El taller de vitralls',concept:'Composició i gir de formes',region:'tower',symbol:'tower'},
  marketList:{name:'La llista de la compra',concept:'Pressupost en euros',region:'market',symbol:'basket'},
  robot:{name:'El laboratori dels errors',concept:'Estratègies de càlcul',region:'workshop',symbol:'settings'},
  survey:{name:'L’enquesta del bosc',concept:'Recollida i lectura de dades',region:'orchard',symbol:'carrot'},
} as const satisfies Record<string,{name:string;concept:string;region:NewChapter|'forest';symbol:string}>

export type FieldId=keyof typeof fieldGames
export type FieldLevel=1|2|3
export const fieldIds=Object.keys(fieldGames) as FieldId[]
export const fieldLevels=[1,2,3] as const
export const fieldLevelNames={1:'Descobriment',2:'Pràctica',3:'Repte'} as const
export const isFieldId=(id:unknown):id is FieldId=>typeof id==='string'&&Object.hasOwn(fieldGames,id)
export const isFieldLevel=(id:unknown):id is FieldLevel=>id===1||id===2||id===3

function dice(seed:number) {
  let state=seed|0
  return (count:number)=>{
    state=(Math.imul(1664525,state)+1013904223)|0
    return (state>>>0)%count
  }
}
export function shuffle<T>(items:readonly T[],pick:(count:number)=>number):T[]{
  const result=[...items]
  for(let i=result.length-1;i>0;i--){const j=pick(i+1);[result[i],result[j]]=[result[j],result[i]]}
  return result
}

export type Factory={id:'factory';total:number;start:number;order:string}
export type Jumps={id:'jumps';start:number;target:number;min:number;max:number;deltas:number[];limit:number}
export type Box={id:'box';values:[number,number,number];unknown:0|1|2;second:number;inward:boolean;thing:'aglans'|'peces'}
export type Suspect={name:string;art:string;clues:number[]}
export type Detective={id:'detective';candidates:Suspect[];prompts:string[];caseName:string;treasure:string}
export type Pane={shape:'kite'|'slope'|'petal';turn:number;color:number}
export type Glass={id:'glass';slots:Pane[];pieces:Pane[];usesColor:boolean;columns:number}
export type Product={name:string;category:string;price:number;picture:string}
export type MarketList={id:'marketList';list:string[];products:Product[];budget:number}
export type Robot={id:'robot';method:'add'|'subtract'|'compare'|'series'|'group';a:number;b:number;wrong:number;answer:number;items:number[];mistake:string}
export type Survey={id:'survey';foods:string[];pictures:string[];votes:number[];speakers:Suspect[];comparison:[number,number]}
export type FieldRound=Factory|Jumps|Box|Detective|Glass|MarketList|Robot|Survey

const animals:Suspect[]=[
  {name:'La Gla',art:'memory-gla.png',clues:[0,1,0,1,0]},
  {name:'En Roc',art:'memory-roc.png',clues:[0,1,0,0,0]},
  {name:'El conill',art:'memory-conill.png',clues:[0,0,1,0,0]},
  {name:'El mussol',art:'memory-mussol.png',clues:[1,0,0,1,1]},
  {name:'L’eriçó',art:'memory-erico.png',clues:[0,0,0,0,0]},
  {name:'La granota',art:'memory-granota.png',clues:[0,0,0,0,1]},
  {name:'L’abella',art:'memory-abella.png',clues:[1,0,0,0,0]},
  {name:'La papallona',art:'memory-papallona.png',clues:[1,0,0,0,1]},
]
const animalTraits=[['No vola','Vola'],['No té la cua llarga','Té la cua llarga'],['No té les orelles llargues','Té les orelles llargues'],
  ['No s’enfila als arbres','S’enfila o es posa als arbres'],['No té taques a la fitxa','Té taques visibles a la fitxa']]
const objects:Suspect[]=[
  {name:'Fanalet daurat',art:'shop-fanalet-nit.webp',clues:[1,1,0,0,1]},
  {name:'Cristall blau',art:'shop-llum-cristall.webp',clues:[1,0,0,0,0]},
  {name:'Cistell de vímet',art:'shop-cistell-vimet.webp',clues:[0,0,1,0,1]},
  {name:'Llibre desplegable',art:'shop-llibre-desplegable.webp',clues:[0,0,0,1,0]},
  {name:'Caixa d’eines',art:'shop-caixa-eines.webp',clues:[0,1,1,1,1]},
  {name:'Rellotge d’engranatges',art:'shop-rellotge-engranatges.webp',clues:[0,1,0,0,0]},
  {name:'Cofre de disfresses',art:'shop-cofre-disfresses.webp',clues:[0,0,1,1,0]},
]
const objectTraits=[['No fa llum','Fa llum'],['No té peces de metall visibles','Té peces de metall visibles'],['No serveix per guardar-hi coses','Serveix per guardar-hi coses'],
  ['No hi ha cap tapa ni pàgina per obrir','Té una tapa o unes pàgines que es poden obrir'],['No té nansa','Té nansa']]
const markets=[
  {name:'Poma',category:'Fruita',picture:'poma'},
  {name:'Pera',category:'Fruita',picture:'pera'},
  {name:'Maduixa',category:'Fruita',picture:'maduixa'},
  {name:'Pastanaga',category:'Verdura',picture:'pastanaga'},
  {name:'Enciam',category:'Verdura',picture:'enciam'},
  {name:'Tomàquet',category:'Verdura',picture:'tomaquet'},
  {name:'Pa',category:'Forn',picture:'pa'},
  {name:'Galetes',category:'Forn',picture:'galetes'},
  {name:'Formatge',category:'Rebost',picture:'formatge'},
  {name:'Mel',category:'Rebost',picture:'mel'},
]
export function detectiveSolutions(round:Detective){
  return round.candidates.flatMap((candidate,i)=>{
    const facts=candidateFacts(candidate,round.caseName)
    return round.prompts.every(prompt=>facts.includes(prompt))?[i]:[]
  })
}
export function candidateFacts(candidate:Suspect,caseName:string){
  const traits=caseName==='El rastre de les fulles'?animalTraits:objectTraits
  return candidate.clues.map((value,i)=>traits[i][value])
}

function detective(level:FieldLevel,serial:number,pick:(count:number)=>number):Detective{
  const animalCase=serial%2===0, pool=animalCase?animals:objects
  const traits=animalCase?animalTraits:objectTraits
  const candidates=shuffle(pool,pick).slice(0,level+2+(level===3?1:0))
  const target=candidates[pick(candidates.length)]
  const triples=[0,1,2,3,4].flatMap(a=>[0,1,2,3,4].flatMap(b=>[0,1,2,3,4].filter(c=>a<b&&b<c).map(c=>[a,b,c])))
  const options=shuffle(triples,pick).filter(group=>candidates.filter(c=>group.every(i=>c.clues[i]===target.clues[i])).length===1)
  const group=options.find(set=>set.every(j=>candidates.some(c=>c!==target&&set.every(i=>i===j||c.clues[i]===target.clues[i]))))??options[0]
  if(!group)return detective(level,serial,pick)
  return {id:'detective',candidates,caseName:animalCase?'El rastre de les fulles':'El paquet sense etiqueta',
    prompts:shuffle(group,pick).map(i=>traits[i][target.clues[i]]),treasure:animalCase?'field-clau.webp':target.art}
}

export function paneFits(round:Glass,piece:Pane,slot:Pane){
  return piece.shape===slot.shape&&piece.turn===slot.turn&&(!round.usesColor||piece.color===slot.color)
}

export function shoppingValid(round:MarketList,cart:number[]){
  const products=cart.map(i=>round.products[i])
  return new Set(cart).size===cart.length&&products.length===round.list.length&&products.every(Boolean)&&
    products.reduce((total,p)=>total+p.price,0)<=round.budget&&round.list.every(line=>products.some(p=>[p.category,p.name].includes(line)))
}

export function jumpDistance(round:Jumps,from=round.start):number{
  const queue=[[from,0]],seen=new Set([from])
  for(const [at,count] of queue){
    if(at===round.target)return count
    for(const delta of round.deltas){
      const to=at+delta
      if(to<round.min||to>round.max||seen.has(to))continue
      seen.add(to);queue.push([to,count+1])
    }
  }
  return Infinity
}

export function dealField(id:FieldId,level:FieldLevel,serial:number,variant=0):FieldRound{
  const pick=dice((serial+1)*7297+level*281+variant*83+fieldIds.indexOf(id)*715)
  switch(id){
    case 'factory':{
      if(level===1){const total=11+(serial+variant)%10;return {id,total,start:0,order:'Prepara '+total+' peces.'}}
      const total=level===2?22+(serial+variant)%29:56+(serial+variant)%45
      const start=level===2?10+pick(10):total===100?94:Math.min(100,Math.ceil(total/10)*10+(total%10===0?3:0))
      const adjustment=total-start
      return {id,total,start,order:'Tens '+start+' peces. '+(adjustment<0?'Retira ':'Afegeix ')+Math.abs(adjustment)+' peces.'}
    }
    case 'jumps':{
      const start=level*7+(serial+variant)%13
      const target=start+(level===1?3+pick(5):level===2?7+pick(6):-(3+pick(10)))
      const min=Math.max(0,Math.min(target,start)-2),max=Math.max(target,start)+3
      const round:Jumps={id,start,target,min,max,deltas:level===1?[1,2]:level===2?[-1,1,2,5]:[-10,-5,-2,-1,1,2,5,10],limit:0}
      round.limit=jumpDistance(round)+(level===1?5:1)
      return round
    }
    case 'box':{
      const moved=2+(serial+variant)%7,rest=2+pick(level===1?5:9)
      const inward=level>1&&serial%2===1
      const second=level===3?(inward?-2:2+pick(3)):0
      const before=inward?rest:rest+moved
      const after=before+(inward?moved:-moved)+second
      return {id,values:[before,moved,after],unknown:level===1?0:((serial+level)%3) as Box['unknown'],second,inward,thing:serial%2?'peces':'aglans'}
    }
    case 'detective':return detective(level,serial+variant,pick)
    case 'glass':{
      const total=level===3?6:4,columns=level===3?3:2
      const first=((serial+variant)%3)
      const shapes=['kite','slope','petal'] as const
      const slots=Array.from({length:total},(_,i):Pane=>({shape:shapes[(first+(level===3?i%3:i)+Math.floor(i/columns))%3],turn:(i+serial+variant)%4,color:level===3?i%3:i%4}))
      const pieces=shuffle(slots.map(s=>({...s,turn:level===1?s.turn:(s.turn+1+pick(3))%4})),pick)
      return {id,slots,pieces,usesColor:level===3&&serial%2===0,columns}
    }
    case 'marketList':{
      const products=shuffle(markets,pick).map(p=>({...p,price:100*(1+pick(5))+(level===3?50*pick(2):0)}))
      const categories=shuffle(['Fruita','Verdura','Forn','Rebost'],pick).slice(0,level===1?2:level===2?3:3+(serial%2))
      const chosen=categories.map((category,i)=>products.filter(p=>p.category===category)[i===0?(serial+variant)%products.filter(p=>p.category===category).length:0])
      const list=level===3?categories:chosen.map(p=>p.name)
      const budget=level===3?categories.reduce((total,c)=>total+Math.min(...products.filter(p=>p.category===c).map(p=>p.price)),100+100*(serial%2)):chosen.reduce((total,p)=>total+p.price,100)
      const extras=products.filter(p=>!chosen.includes(p)).slice(0,level===1?4:5)
      const visible=level===3?products:products.filter(p=>chosen.includes(p)||extras.includes(p))
      return {id,list,products:visible,budget}
    }
    case 'robot':{
      const a=level===1?4+(serial+variant)%8:8+(serial+variant)%8
      const b=2+(serial+variant)%5
      if(level===3&&serial%3===0){
        const step=2+pick(3),items=Array.from({length:5},(_,i)=>a+step*i),answer=items[2],wrong=answer+1
        items[2]=wrong
        return {id,method:'series',a,b:step,wrong,answer,items,mistake:'El robot ha fet un salt massa llarg.'}
      }
      if(level===3&&serial%3===1){
        const other=a+(Math.floor(serial/3)%2===0?b:-b),answer=Math.sign(a-other)
        return {id,method:'compare',a,b:other,answer,wrong:-answer,items:[],mistake:'El robot ha girat el signe de comparació.'}
      }
      if(level===3){
        const packs=2+(serial+variant)%7
        const pieces=(packs+2+Math.floor(serial/3))%8+1
        const loose=pieces===packs?1:pieces
        return {id,method:'group',a:packs,b:loose,answer:packs*10+loose,wrong:loose*10+packs,items:[],
          mistake:'El robot havia canviat el lloc de les desenes i les unitats.'}
      }
      const method=level===1||serial%2===0?'add':'subtract'
      const answer=method==='add'?a+b:a-b,wrong=method==='add'?answer+1:answer-1
      return {id,method,a,b,wrong,answer,items:[],mistake:method==='add'?'El robot ha comptat una peça dues vegades.':'El robot n’ha tret una de més.'}
    }
    case 'survey':{
      const selection=shuffle([{name:'Poma',art:'poma'},{name:'Pastanaga',art:'pastanaga'},{name:'Maduixa',art:'maduixa'}],pick).slice(0,level===1?2:3)
      const counts=shuffle(level===1?[1,3]:level===2?[1,2,4]:[2,3,5+(serial%2)],pick)
      const votes=shuffle(counts.flatMap((n,i)=>Array<number>(n).fill(i)),pick)
      const speakers=shuffle(animals,pick)
      const order=counts.map((_,i)=>i).sort((a,b)=>counts[b]-counts[a])
      return {id,foods:selection.map(x=>x.name),pictures:selection.map(x=>x.art),votes,speakers,comparison:[order[0],order[1]]}
    }
  }
}

export type FieldAttempt={game:FieldId;concept:string;level:FieldLevel;serial:number;solved:boolean;skipped?:boolean;attempts:number;hints:number;date:string}
export type FieldLearning={history:FieldAttempt[];next:Partial<Record<FieldId,number>>;earned:Partial<Record<FieldId,number>>}
export const emptyFieldLearning=():FieldLearning=>({history:[],next:{},earned:{}})
export function readFieldLearning(raw:unknown):FieldLearning{
  const result=emptyFieldLearning()
  if(!raw||typeof raw!=='object')return result
  const source=raw as Partial<FieldLearning>
  for(const id of fieldIds){
    const next=source.next?.[id],earned=source.earned?.[id]
    if(Number.isInteger(next)&&next!>=0&&next!<=1_000_000)result.next[id]=next
    if(Number.isInteger(earned)&&earned!>=0&&earned!<=7)result.earned[id]=earned
  }
  if(Array.isArray(source.history))result.history=source.history.slice(-96).filter(e=>e&&isFieldId(e.game)&&isFieldLevel(e.level)&&
    Number.isInteger(e.serial)&&e.serial>=0&&e.serial<=1_000_000&&typeof e.solved==='boolean'&&
    Number.isInteger(e.attempts)&&e.attempts>=0&&e.attempts<=99&&Number.isInteger(e.hints)&&e.hints>=0&&e.hints<=99&&
    typeof e.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(e.date)).map(e=>({game:e.game,concept:fieldGames[e.game].concept,level:e.level,serial:e.serial,solved:e.solved,...(e.skipped===true?{skipped:true}:{}),attempts:e.attempts,hints:e.hints,date:e.date}))
  return result
}
export function suggestedFieldLevel(history:readonly FieldAttempt[],id:FieldId):FieldLevel{
  let level:FieldLevel=1
  const played=history.filter(row=>row.game===id&&!row.skipped)
  for(const row of played){
    if(row.level!==level)continue
    const successes=played.filter(r=>r.level===level&&r.serial<=row.serial).slice(-3)
    if(successes.filter(r=>r.solved&&r.attempts<=2&&!r.hints).length>=2&&level<3)level=(level+1) as FieldLevel
  }
  const last=played.filter(row=>row.level===level).slice(-2)
  return level>1&&last.length===2&&last.every(row=>!row.solved||row.hints>0||row.attempts>2)?(level-1) as FieldLevel:level
}
