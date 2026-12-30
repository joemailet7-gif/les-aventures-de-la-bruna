import { adventureSpecial } from './adventure-special'
import { existingGames, isNewGame, newGames } from './game-library'
import { arcadeChallenge } from './arcade-difficulty'
import { chapterSize, type NewChapter } from './chapters'
import { regionIds } from './regions'

type GameCard={id:string;icon:string;name:string;description:string}
export type GameScreen=Exclude<NewChapter,'orchard'>
export type GameAssignments=Record<GameScreen,string>
export const editableScreens=regionIds.filter((id):id is GameScreen=>id!=='orchard')
const assignmentKey='aventures-bruna-jocs-v1'
const assignmentRevisionKey='aventures-bruna-jocs-revisio-v2'
const nativeGames={
  shapes:{chapter:'workshop'}, measure:{chapter:'football'}, words:{chapter:'words'},
  music:{chapter:'festival'}, cones:{chapter:'hockey'}, money:{chapter:'market'},
  pattern:{chapter:'garden',rounds:[1,2]}, share:{chapter:'caves',rounds:[3]},
  'number-series':{chapter:'garden',rounds:[4,5]}, multiple:{chapter:'mountain'},
} as const satisfies Record<string,{chapter:NewChapter;rounds?:readonly number[]}>
const cones={id:'cones',icon:'🥅',name:'El circuit de cons',description:'Col·loca els cons en l’ordre correcte.',chapter:'hockey',index:0} as const
export const labExistingGames=[...existingGames,cones]
export const gameCards:readonly GameCard[]=[...labExistingGames,...newGames]
export const gameCard=(id:string)=>gameCards.find(game=>game.id===id)
export const canMoveGame=(id:string)=>isNewGame(id)||Object.hasOwn(nativeGames,id)
const defaults:GameAssignments={
  ...adventureSpecial,
  workshop:'shapes',football:'measure',words:'words',skating:'music',hockey:'cones',
} as GameAssignments
export function readGameAssignments():GameAssignments{
  try {
    const saved=JSON.parse(localStorage.getItem(assignmentKey)??'null') as Partial<GameAssignments>|null
    if(!saved)return {...defaults}
    const values=editableScreens.map(screen=>saved[screen])
    if(!values.every((id):id is string=>typeof id==='string'&&canMoveGame(id))||new Set(values).size!==editableScreens.length)return {...defaults}
    const result={...defaults,...Object.fromEntries(editableScreens.map(screen=>[screen,saved[screen]]))}
    // The former three default assignments are migrated together, without losing
    // other screen customisations. Explicitly moved clock/music/directions stay put.
    if(!localStorage.getItem(assignmentRevisionKey)&&result.mountain==='directions'&&result.skating==='clock'&&result.festival==='music'){
      result.mountain='clock';result.skating='music';result.festival='directions'
      try{localStorage.setItem(assignmentKey,JSON.stringify(result));localStorage.setItem(assignmentRevisionKey,'1')}catch{}
    }
    return result
  }catch{return {...defaults}}
}
export function moveGame(assignments:GameAssignments,game:string,target:GameScreen):GameAssignments{
  if(!canMoveGame(game)||!editableScreens.includes(target)||assignments[target]===game)return assignments
  const source=editableScreens.find(screen=>assignments[screen]===game)
  const next={...assignments,[target]:game}
  if(source)next[source]=assignments[target]
  return next
}
export function saveGameAssignments(assignments:GameAssignments){
  try{localStorage.setItem(assignmentKey,JSON.stringify(assignments));localStorage.setItem(assignmentRevisionKey,'1');return true}catch{return false}
}
export const passageGame='trivial'
export function assignedGame(region:NewChapter){
  return region==='orchard'?'sudoku':readGameAssignments()[region]
}
export function nativeExercise(game:string,round:number,arcade=false){
  if(!Object.hasOwn(nativeGames,game))return null
  const {chapter,rounds}=nativeGames[game as keyof typeof nativeGames] as {chapter:NewChapter;rounds?:readonly number[]}
  const index=rounds?rounds[round%rounds.length]:arcade?arcadeChallenge(chapter,round):round%chapterSize[chapter]
  return {chapter,index}
}
export const portableGame=(region:NewChapter)=>{
  const game=assignedGame(region)
  return isNewGame(game)?game:undefined
}
export function portableRound(region:NewChapter,round:number){
  const game=portableGame(region)
  if(game==='memory'||game==='trivial'||game==='liquid')return round
  return arcadeChallenge(region,round)
}
