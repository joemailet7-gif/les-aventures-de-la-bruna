import { answerSeal } from './answer-seal'

export const vegetables=[
  {name:'Pastanaga',symbol:'🥕'}, {name:'Tomàquet',symbol:'🍅'},
  {name:'Enciam',symbol:'🥬'}, {name:'Albergínia',symbol:'🍆'},
] as const
export const sudokuCount=2
export const sudokuStop=[-2.15,1.78] as const


export function sudokuPuzzle(level:number,variant:number) {
  const size=level===0?3:4
  const pattern=level===0?'101010010':'1010010100101001'
  const solution=Array.from({length:size*size},(_,i)=>{
    const row=Math.floor(i/size), col=i%size
    const shift=size===3?row:2*(row%2)+Math.floor(row/2)
    const vegetable=(shift+col+variant)%size
    return variant%2?size-1-vegetable:vegetable
  })
  const givens=solution.map((n,i)=>pattern[i]==='1'?n:-1)
  return {size,givens,solution}
}

export type SudokuPuzzle=ReturnType<typeof sudokuPuzzle>

// Symmetries preserve the unique solution and all row, column and block rules.
export function arcadePuzzle(level:number,round:number):SudokuPuzzle {
  const {size,givens,solution}=sudokuPuzzle(level,round)
  const symmetry=round%7+1
  function transform(board:number[]){
    return board.map((_,i)=>{
      let row=Math.floor(i/size), col=i%size
      if(symmetry&1)[row,col]=[col,row]
      if(symmetry&2)row=size-1-row
      if(symmetry&4)col=size-1-col
      return board[row*size+col]
    })
  }
  return {size,givens:transform(givens),solution:transform(solution)}
}

export function sudokuConflict(size:number,board:readonly number[],index:number) {
  const row=Math.floor(index/size), col=index%size
  return board.some((n,i)=>{
    if(i===index||n<0||n!==board[index])return false
    const r=Math.floor(i/size), c=i%size
    return r===row||c===col||(size===4&&Math.floor(r/2)===Math.floor(row/2)&&Math.floor(c/2)===Math.floor(col/2))
  })
}

export function sudokuReady(draft:readonly number[]) {
  return draft.every(value=>value>=0)
}

export function sudokuPage({size,givens}:SudokuPuzzle,draft:readonly number[],selected:number,feedback:string,hint:number,state:'playing'|'retry'|'complete'='playing',arcade=false,practice=false) {
  const complete=state==='complete'
  const ready=sudokuReady(draft)
  const sealState=complete?'stamped':state==='retry'?'retry':ready?'ready':'waiting'
  const guidance=feedback||(ready?'Toca «Valida» quan ho tinguis.':'Planta totes les caselles del bancal.')
  return `${practice?`<div class="sudoku-sizes" role="group" aria-label="Mida del bancal">${[3,4].map(n=>`<button type="button" data-action="sudoku-mode" data-index="${n-3}" aria-pressed="${n===size}">${n} × ${n}</button>`).join('')}</div>`:''}
  <div class="storybook-inset workshop-mission"><div><strong>Què cal fer?</strong><p>Planta una verdura de cada tipus a cada fila ${size===4?'(→), columna (↓) i quadrat de 2 × 2.':'(→) i columna (↓).'}</p></div><span class="chapter-sprite sprite-veggies" aria-hidden="true"></span></div>
  <div class="sudoku-stage"><span class="sudoku-sign" aria-hidden="true">${size} × ${size}</span><div class="sudoku-bed" data-size="${size}" role="group" aria-label="Bancal de ${size} per ${size}"${complete?' data-grown':''}>
    ${draft.map((n,i)=>{
      const name=vegetables[n]?.name??'Buit'
      const fixed=givens[i]>=0
      const row=Math.floor(i/size),col=i%size
      return `<button type="button" data-action="sudoku-cell" data-index="${i}" class="${fixed?'planted ':''}${size===4&&(Math.floor(row/2)+Math.floor(col/2))%2?'dark-bed ':''}${hint===i?'hint-bed':''}" aria-label="Fila ${row+1}, columna ${col+1}: ${name}${fixed?', ja plantat':''}" ${complete?'disabled':fixed?'aria-disabled="true" tabindex="-1"':''}>${vegetables[n]?.symbol??'·'}</button>`
    }).join('')}
  </div><span class="storybook-sprite sprite-stone sudoku-stone" aria-hidden="true"></span></div>
  <div class="sudoku-tools" data-size="${size}" role="group" aria-label="Verdures per plantar">
    ${vegetables.slice(0,size).map((v,i)=>`<button type="button" data-action="sudoku-seed" data-index="${i}"${complete?' disabled':''} aria-pressed="${selected===i}"><span aria-hidden="true">${v.symbol}</span>${v.name}</button>`).join('')}
    <button type="button" data-action="sudoku-seed" data-index="-1"${complete?' disabled':''} aria-pressed="${selected===-1}"><span aria-hidden="true">↶</span>Treu</button>
  </div>
  <p class="sudoku-status" role="status" tabindex="-1">${guidance}</p>

  <div class="sudoku-actions lab-actions storybook-actions">
    <button type="button" class="lab-btn" data-action="sudoku-hint"${complete?' disabled':''}>💡 <span>Vull una pista</span></button>
    ${answerSeal('sudoku-check',sealState)}
    <button type="button" class="lab-btn" data-action="sudoku-reset"${complete?' disabled':''}>↶ <span>Reinicia</span></button>
  </div>
  <div class="sudoku-nav">
    <button class="lab-btn chapter-exit" data-action="${arcade?'arcade-room':'resume'}">← ${practice?'Tots els jocs':arcade?'Torna a la botigueta':'Torna a l’hort'}</button>
    ${practice?'<button type="button" class="lab-btn" data-action="sudoku-repeat">Un altre repte →</button>':''}
  </div>`
}
