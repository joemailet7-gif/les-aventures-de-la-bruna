export type MillPiece='key'|'cog'|'plate'
export type MillStation=0|1|2
export type MillAction='welcome'|'fit'|'rotate'|'pattern'|'start'|'clue'|'book'
export type MillRepairState={
  step:0|1|2|3|4
  turn:0|1|2|3
  welcomed:boolean
  clueSeen:boolean
  bookUnlocked:boolean
}

export const millTasks=[
  {name:'Banc del taller',action:'Tria la peça'},
  {name:'Taula d’engranatges',action:'Gira la peça'},
  {name:'Davant del molí',action:'Completa el patró'},
] as const
export const millParts=['cog','key','plate'] as const
export const millPattern=['key','cog','key','cog'] as const
export const millTargetTurn=1
export const millPieceNames={key:'Peça triangular',cog:'Engranatge',plate:'Peça quadrada'} as const
export const millArrival=[
  ['Roc','Mira, Bruna! Les aspes no es mouen.'],
  ['Bruna','Hi falta una peça. Busquem-la!'],
] as const
export const millEnding=[
  ['Roc','Una closca d’aglà! La Gla sempre en porta a la butxaca.'],
  ['Bruna','Portem la farina a la Plaça de les Parades. Potser l’han vista!'],
] as const
export const millChapterEnding=[
  ['Bruna','Ja gira! I ja tenim farina!'],
  ['Roc','La portem a la plaça?'],
  ['Roc','Una closca d’aglà… Potser la Gla ha passat per aquí.'],
] as const

const storageKey='aventures-bruna-prova-molins-v1'
const fresh:MillRepairState={step:0,turn:3,welcomed:false,clueSeen:false,bookUnlocked:false}

export function readMillRepair(raw:string|null):MillRepairState{
  try{
    const data=JSON.parse(raw??'null')
    if(!data||![0,1,2,3,4].includes(data.step))return {...fresh}
    const step:MillRepairState['step']=data.step
    const turn=step>=2?millTargetTurn:step===1&&(data.turn===0||data.turn===2)?data.turn:3
    const bookUnlocked=step===4&&data.bookUnlocked===true
    return {step,turn,welcomed:step>0||data.welcomed===true,clueSeen:bookUnlocked||step===4&&data.clueSeen===true,bookUnlocked}
  }catch{return {...fresh}}
}

export function advanceMillRepair(state:MillRepairState,action:MillAction,piece?:MillPiece):MillRepairState{
  if(action==='welcome'&&!state.welcomed)return {...state,welcomed:true}
  if(action==='fit'&&state.step===0&&piece==='key')return {...state,step:1,turn:3}
  if(action==='rotate'&&state.step===1){
    const turn=(state.turn+1)%4 as MillRepairState['turn']
    return {...state,turn,step:turn===millTargetTurn?2:1}
  }
  if(action==='pattern'&&state.step===2&&piece===millPattern[0])return {...state,step:3}
  if(action==='start'&&state.step===3)return {...state,step:4}
  if(action==='clue'&&state.step===4&&!state.clueSeen)return {...state,clueSeen:true}
  if(action==='book'&&state.step===4&&state.clueSeen&&!state.bookUnlocked)return {...state,bookUnlocked:true}
  return state
}

export class MillRepair {
  state:MillRepairState
  constructor(){
    try{this.state=readMillRepair(localStorage.getItem(storageKey))}
    catch{this.state={...fresh}}
  }
  apply(action:MillAction,piece?:MillPiece){
    const next=advanceMillRepair(this.state,action,piece)
    if(next===this.state)return false
    this.state=next
    try{localStorage.setItem(storageKey,JSON.stringify(next))}
    catch{/* The current repair stays playable without browser storage. */}
    return true
  }
  reset(){
    this.state={...fresh}
    try{localStorage.removeItem(storageKey)}catch{/* No stored repair to clear. */}
  }
}
