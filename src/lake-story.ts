import { challengeCount } from './math'
import { basketRounds,basketsMatch } from './baskets'
import type { Progress } from './progress'
import type { TransformationZone } from './transformations'
import { forestCipher, forestGateSpot } from './land'

export const forestStoryStart=():NonNullable<Progress['story']>=>['camins-nous','fil-del-llac']
export const forestDoorPreview=()=>({solved:challengeCount,story:[...forestStoryStart(),'intro','entrada-porta'] as NonNullable<Progress['story']>})
export const startsAtForestDoor=(p:Pick<Progress,'story'>)=>p.story?.includes('entrada-porta')===true
export const lakeRoute=(p:Pick<Progress,'story'>)=>p.story?.includes('fil-del-llac')===true
export const forestGateOpen=(p:Pick<Progress,'transformations'>)=>p.transformations?.porta?.completed.length===2
export const cipherSolved=(p:Pick<Progress,'transformations'>)=>p.transformations?.porta?.completed.includes('cartell')===true
export const gatePhrase=['Segueix','la','llum','per','començar'] as const
export const gateGlyphs=['❧','○','✦','◆','➜'] as const
export const lockSymbols=['star','leaf','moon','acorn','lantern','firefly','sun','snow','mushroom','feather','drop','flower'] as const
export const lockCombination=['leaf','moon','lantern','firefly'] as const
export const finalLockClues=[['moon','firefly','star'],['lantern','flower','firefly']] as const satisfies readonly (readonly typeof lockSymbols[number][])[]
export function startingLockSymbols(random=Math.random){
  // Dues rodes obliguen a buscar més enllà dels símbols visibles al costat.
  const choices=lockSymbols.length
  const distances=[...Array.from({length:3},()=>3+Math.floor(random()*(choices-5))),1+Math.floor(random()*(choices-1))]
  for(let i=distances.length-1;i>0;i--){
    const swap=Math.floor(random()*(i+1))
    const previous=distances[i]
    distances[i]=distances[swap]
    distances[swap]=previous
  }
  return lockCombination.map((correct,i)=>(lockSymbols.indexOf(correct)+distances[i])%lockSymbols.length)
}

export const forestGate={
  id:'porta',title:'La porta del bosc',objectives:[
    {id:'cartell',title:'El cartell dels símbols',hint:'Llegeix els símbols d’esquerra a dreta.',point:[forestCipher.x,forestCipher.y],accepts:a=>a==='0,1,2,3,4'},
    {id:'candau',title:'El candau de la porta',hint:'Gira cada roda fins que s’encengui un símbol.',point:[forestGateSpot.x,forestGateSpot.y],accepts:a=>a===lockCombination.join(',')},
  ],
} as const satisfies TransformationZone

export const rocMeeting=[
  {speaker:'En Roc',text:'Has vist una esquirola amb un cistell? És la Gla. Ens hem separat i he perdut la clau de casa!'},
  {speaker:'Bruna',text:'On és casa vostra, Roc?'},
  {speaker:'En Roc',text:'En una caseta al costat d’un llac. Sense la Gla ja no sé per on s’hi va.'},
  {speaker:'Bruna',text:'La buscarem junts! Vine, a veure què hi ha darrere d’aquella porta.'},
] as const

export const forestRocTalk=[
  ['Roc','Hola! Busco la Gla. Ens hem separat!'],
  ['Bruna','On viviu? Potser la trobem allà.'],
  ['Roc','En una caseta vora el llac. També he perdut la clau!'],
  ['Bruna','T’ajudaré! Mirem què hi ha darrere la porta.'],
] as const

export const forestBookTalk=[
  ['Roc','Ho hem fet! La porta és oberta!'],
  ['Bruna','Mira! Al llibre hi ha la nostra primera aventura!'],
] as const

export const glaMeeting=[
  {speaker:'La Gla',text:'Roc! Soc aquí, al costat del cistell!'},
  {speaker:'En Roc',text:'Gla! T’he buscat pertot arreu!'},
  {speaker:'La Gla',text:'He corregut en sentir-te i he bolcat els aglans. M’ajudeu a recollir-los?'},
] as const

export const mapConversation=[
  {speaker:'La Gla',text:'Mireu! Aquí hi ha els camins del bosc!'},
  {speaker:'En Roc',text:'I aquí sembla que hi ha un llac!'},
  {speaker:'Bruna',text:'Doncs seguirem el mapa fins a trobar casa vostra!'},
] as const

export const glaBaskets=[0,3] as const
export function checkGlaBaskets(answer:string){
  const rounds=answer.split('|')
  return rounds.length===glaBaskets.length&&glaBaskets.every((index,i)=>basketsMatch(index,rounds[i].split(',').map(Number)))
}

export const compassDirections=[
  {id:'N',name:'Nord',dx:0,dy:-1,arrow:'↑'},
  {id:'E',name:'Est',dx:1,dy:0,arrow:'→'},
  {id:'S',name:'Sud',dx:0,dy:1,arrow:'↓'},
  {id:'O',name:'Oest',dx:-1,dy:0,arrow:'←'},
] as const
type Direction=typeof compassDirections[number]['id']
const mainTrail=[30,24,18,19,20,14,8,9,10,16,22,23,17,11,5] as const
const alternate=[35,29,23,22,21,15,9,10,4,3,2,8,7,1,0] as const
const alternateBranches=[[29,28,34,33],[21,27,26,25,31],[15,14,13],[7,6,12,18,19],[23,17,16,10]] as const
const branches=[[24,25,26,32,33],[19,13,12,6],[9,3,2,1],[22,28,34,35],[17,16]] as const
export const compassVariants=8
export function compassLayout(variant:number){
  const transform=(value:number)=>{
    let x=value%6,y=Math.floor(value/6)
    if(variant>=4)x=5-x
    for(let i=0;i<variant%4;i++)[x,y]=[5-y,x]
    return y*6+x
  }
  const route=(variant%2?alternate:mainTrail).map(transform)
  const trails=[route,...(variant%2?alternateBranches:branches).map(branch=>branch.map(transform))]
  const links=trails.flatMap(path=>path.slice(1).map((cell,i)=>[path[i],cell] as const))
  const markers=[3,8,11,14]
  const checkpoints=markers.map(i=>route[i])
  const clue=(step:number)=>{
    const from=step===0?0:markers[step-1]
    const path=route.slice(from,markers[step]+1)
    const runs:{name:string;count:number}[]=[]
    path.slice(1).forEach((cell,i)=>{
      const last=path[i]
      const dir=compassDirections.find(({dx,dy})=>cell%6-last%6===dx&&Math.floor(cell/6)-Math.floor(last/6)===dy)!
      if(runs.at(-1)?.name===dir.name)runs.at(-1)!.count++
      else runs.push({name:dir.name,count:1})
    })
    return runs.map(({name,count})=>count+(count===1?' pas':' passes')+' cap al '+name.toLowerCase()).join(', després ')
  }
  return {route,links,checkpoints,clue}
}

export function compassMove(cell:number,id:Direction,links:readonly (readonly [number,number])[]){
  const direction=compassDirections.find(control=>control.id===id)
  if(!direction)return cell
  const x=cell%6+direction.dx,y=Math.floor(cell/6)+direction.dy
  if(x<0||x>5||y<0||y>5)return cell
  const to=y*6+x
  return links.some(([a,b])=>a===cell&&b===to||a===to&&b===cell)?to:cell
}

export function checkCompass(answer:string){
  const [raw,...moves]=answer.split(',')
  const variant=Number(raw)
  if(!Number.isInteger(variant)||variant<0||variant>=compassVariants||moves.length>200)return false
  const {route,links,checkpoints}=compassLayout(variant)
  let cell=route[0],index=0
  for(const move of moves){
    const to=compassMove(cell,move as Direction,links)
    if(to===cell||index===checkpoints.length)return false
    cell=to
    if(cell===checkpoints[index])index++
  }
  return index===checkpoints.length
}
export const glaZone={id:'clariana-gla',title:'La clariana dels retrobaments',objectives:[
  {id:'aglans-gla',title:'Els aglans de la Gla',hint:'Compta els aglans del cistell.',point:[.43,.72],accepts:checkGlaBaskets},
  {id:'mapa-gla',title:'La brúixola del mapa perdut',hint:'Llegeix la pista i mira la brúixola.',point:[.60,.42],accepts:checkCompass},
]} as const satisfies TransformationZone

export function gateAvailable(p:Progress){return p.solved===challengeCount&&(!lakeRoute(p)||forestGateOpen(p))}
export const glaRound=(round:number)=>basketRounds[glaBaskets[round]]
