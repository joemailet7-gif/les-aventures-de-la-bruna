/** Laberints amb el mateix origen i destí: S inici, G fanalet, # roca. */
export const mazeLayouts=[
  ['S...#','###.#','#...#','#.###','#..G#'],
  ['S...#','.##.#','...##','##.##','#..G#'],
  ['S...#','.#..#','.##.#','...##','##.G#'],
] as const
export const mazeRows=mazeLayouts[0]
export const mazeStart=0,mazeGoal=23
export function mazeLayout(variant=0){return mazeLayouts[((variant%mazeLayouts.length)+mazeLayouts.length)%mazeLayouts.length]}
export function mazeStep(from:number,to:number,variant=0):number {
  if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||from>=25||to<0||to>=25)return from
  const x=from%5,y=Math.floor(from/5),nx=to%5,ny=Math.floor(to/5)
  const rows=mazeLayout(variant)
  if(rows[y][x]==='#')return from
  return Math.abs(x-nx)+Math.abs(y-ny)===1&&rows[ny][nx]!=='#'?to:from
}
/** Retorna només el següent pas del camí més curt, sense moure la cuca. */
export function mazeNext(from:number,variant=0):number|null {
  if(!Number.isInteger(from)||from<0||from>=25||mazeLayout(variant)[Math.floor(from/5)][from%5]==='#'||from===mazeGoal)return null
  const queue=[from],previous=new Map<number,number>([[from,-1]])
  for(let i=0;i<queue.length;i++){
    const pos=queue[i]
    for(const to of [pos-5,pos+5,pos-1,pos+1]){
      if(mazeStep(pos,to,variant)!==to||to===pos||previous.has(to))continue
      previous.set(to,pos);queue.push(to)
      if(to===mazeGoal){let step=to;while(previous.get(step)!==from)step=previous.get(step)!;return step}
    }
  }
  return null
}
export function mazeBoard(position:number,variant=0,hint:number|null=null){
  return mazeLayout(variant).flatMap((row,y)=>[...row].map((cell,x)=>{
    const id=y*5+x,wall=cell==='#',here=id===position,goal=id===mazeGoal
    const next=mazeStep(position,id,variant)===id&&id!==position
    const label=wall?'Roca':here?'La cuca és aquí':goal?'Llanterna de destí':`Camí, fila ${y+1}, columna ${x+1}`
    return `<button type="button" class="maze-cell ${wall?'rock':'path'} ${here?'here':''} ${goal?'goal':''} ${hint===id?'hint':''}" data-action="maze-move" data-value="${id}" aria-label="${label}${hint===id?' · pista':''}" ${next?'':'disabled'}>${here?'✨':goal?'🏮':wall?'':'·'}</button>`
  })).join('')
}
export function mazePage(variant=0){
  return `<div class="chapter-scene cave-maze"><div class="maze-heading">✨ EL CAMÍ DE LA CUCA ✨</div><p>Ajuda la cuca a arribar al fanalet. Toca una casella del costat per avançar.</p>
    <div class="maze-board" role="group" aria-label="Laberint de les coves">${mazeBoard(mazeStart,variant)}</div>
    <p class="maze-status" role="status">Busca un camí entre les roques.</p><div class="maze-tools"><button type="button" class="maze-reset" data-action="maze-hint">💡 Una pista</button><button type="button" class="maze-reset" data-action="maze-reset">Torna a començar</button></div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
