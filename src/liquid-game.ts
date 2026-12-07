/** Una capa es pot abocar a qualsevol ampolla que tingui espai. */
export const liquidColors=[
 {name:'vermell',css:'red'}, {name:'blau',css:'blue'}, {name:'groc',css:'yellow'},
 {name:'verd',css:'green'}, {name:'lila',css:'purple'},
] as const
const levels=[
 {capacity:3,tubes:[[0,1,0],[1,0,1],[],[]]},
 {capacity:4,tubes:[[0,1,0,1],[1,0,1,0],[],[]]},
 {capacity:3,tubes:[[0,1,0],[1,2,1],[2,0,2],[],[]]},
 {capacity:4,tubes:[[0,1,0,1],[1,2,1,2],[2,0,2,0],[],[]]},
 {capacity:3,tubes:[[0,1,0],[1,2,1],[2,3,2],[3,0,3],[],[]]},
 {capacity:4,tubes:[[0,1,0,1],[1,2,1,2],[2,3,2,3],[3,0,3,0],[],[]]},
] as const
export function liquidPuzzle(round:number){
 const safe=Math.max(0,Math.floor(round)),level=levels[safe%levels.length]
 const shift=Math.floor(safe/levels.length)%liquidColors.length
 return {capacity:level.capacity,tubes:level.tubes.map(t=>t.map(color=>(color+shift)%liquidColors.length))}
}
export const liquidStart=(round:number)=>liquidPuzzle(round).tubes
export function liquidPour(tubes:readonly (readonly number[])[],from:number,to:number,capacity:number){
 if(!Number.isInteger(from)||!Number.isInteger(to)||from===to||!tubes[from]?.length||!tubes[to]||tubes[to].length>=capacity)return null
 const result=tubes.map(t=>[...t]),color=result[from].pop()!
 result[to].push(color)
 return {tubes:result,color}
}
export function liquidSolved(tubes:readonly (readonly number[])[],capacity:number){
 return tubes.every(t=>!t.length||(t.length===capacity&&t.every(color=>color===t[0])))
}
export function liquidAnswer(round:number,value:string){
 try{
  const tubes:unknown=JSON.parse(value),puzzle=liquidPuzzle(round)
  if(!Array.isArray(tubes)||tubes.length!==puzzle.tubes.length||!tubes.every(t=>Array.isArray(t)&&t.length<=puzzle.capacity&&t.every((n:unknown)=>Number.isInteger(n)&&Number(n)>=0&&Number(n)<liquidColors.length)))return false
  const counts=(items:number[][])=>liquidColors.map((_,color)=>items.flat().filter(x=>x===color).length).join(',')
  return counts(tubes)===counts(puzzle.tubes)&&liquidSolved(tubes,puzzle.capacity)
 }catch{return false}
}
