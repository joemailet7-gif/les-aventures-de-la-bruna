import { readMillRepair } from './mill-repair'
import { hillMatches,hillRounds,moveFitsBoard,type HillMove } from './mill-hill-figures'

export { hillRounds } from './mill-hill-figures'
const key='aventures-bruna-prova-turo-9-v1'
const legacyKey='aventures-bruna-prova-molins-v1'
export type HillProgress={solved:number;running:boolean;welcomed:boolean;clueSeen:boolean;bookUnlocked:boolean;moves:HillMove[];skippedLast?:boolean}
const fresh:HillProgress={solved:0,running:false,welcomed:false,clueSeen:false,bookUnlocked:false,moves:[]}

function readMoves(solved:number,raw:unknown){
  const round=hillRounds[solved]
  if(!round||!Array.isArray(raw))return []
  const moves:HillMove[]=[]
  for(const entry of raw){
    if(!entry)continue
    const {piece,turn,x,y}=entry as HillMove
    if([piece,turn,x,y].every(Number.isInteger)&&round.pieces[piece]&&turn>=0&&turn<4&&
       !moves.some(move=>move.piece===piece)&&moveFitsBoard(round,{piece,turn,x,y}))moves.push({piece,turn,x,y})
    if(moves.length===(round.kind==='build'?2:1))break
  }
  return moves
}

export function readHillProgress(raw:string|null,legacy:string|null):HillProgress{
  if(raw===null&&legacy!==null){
    const previous=readMillRepair(legacy)
    return {...fresh,solved:Math.min(3,previous.step)*3,running:previous.step===4,
      welcomed:previous.welcomed,clueSeen:previous.clueSeen,bookUnlocked:previous.bookUnlocked}
  }
  try{
    const data=JSON.parse(raw??'null')
    if(!data||!Number.isInteger(data.solved)||data.solved<0||data.solved>hillRounds.length)return {...fresh}
    const solved:number=data.solved
    const running=solved===hillRounds.length&&data.running===true
    const bookUnlocked=running&&data.bookUnlocked===true
    return {solved,running,bookUnlocked,clueSeen:running&&(bookUnlocked||data.clueSeen===true),
      welcomed:data.welcomed===true||solved>0,moves:readMoves(solved,data.moves),skippedLast:data.skippedLast===true||undefined}
  }catch{return {...fresh}}
}

export function adventureMill(raw:unknown,previous:number):HillProgress{
  if(raw&&typeof raw==='object')return readHillProgress(JSON.stringify(raw),null)
  if(previous>=6)return {...fresh,solved:hillRounds.length,running:true,welcomed:true,clueSeen:true,bookUnlocked:true}
  return {...fresh,solved:Math.ceil(previous*hillRounds.length/6),welcomed:previous>0}
}

export class MillHillProgress {
  state:HillProgress
  constructor(private adventure?:{state:HillProgress;save:(state:HillProgress)=>void}){
    if(adventure){this.state=adventure.state;return}
    try{this.state=readHillProgress(localStorage.getItem(key),localStorage.getItem(legacyKey))}
    catch{this.state={...fresh}}
  }
  private update(patch:Partial<HillProgress>){
    this.state={...this.state,...patch}
    if(this.adventure){this.adventure.save(this.state);return}
    try{localStorage.setItem(key,JSON.stringify(this.state))}catch{/* The session stays playable. */}
  }
  place(move:HillMove){
    const round=hillRounds[this.state.solved]
    const moves=round?.kind==='build'?this.state.moves.filter(item=>item.piece!==move.piece):[]
    const next=readMoves(this.state.solved,[...moves,move])
    if(!next.some(item=>item.piece===move.piece))return false
    this.update({moves:next});return true
  }
  remove(piece:number){this.update({moves:this.state.moves.filter(item=>item.piece!==piece)})}
  check(round:number,skipped=false){
    if(this.state.solved!==round||!hillRounds[round]||!skipped&&!hillMatches(hillRounds[round],this.state.moves))return false
    this.update({solved:round+1,moves:[],skippedLast:skipped||undefined})
    return true
  }
  start(){
    if(this.state.solved!==hillRounds.length||this.state.running)return false
    this.update({running:true});return true
  }
  welcome(){if(!this.state.welcomed)this.update({welcomed:true})}
  readClue(){if(this.state.running&&!this.state.clueSeen)this.update({clueSeen:true})}
  unlockBook(){
    if(!this.state.clueSeen||this.state.bookUnlocked)return false
    this.update({bookUnlocked:true});return true
  }
  reset(){this.update(fresh)}
}
