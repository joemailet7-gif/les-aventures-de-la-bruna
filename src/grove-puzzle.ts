import { installPlacementDrag, placeUnique } from './placement-drag'
import { labAnswerSeal } from './answer-seal'
import { groveZones, type GroveId } from './grove-def'

export function grovePuzzle(id:GroveId,index:number,host:HTMLElement,validate:(answer:string)=>boolean){
  const objective=groveZones[id].objectives[index]
  const {puzzle}=objective
  host.dataset.groveMode=puzzle.mode
  host.dataset.groveDirection=String(('pieces' in puzzle&&puzzle.pieces[0]==='↑'))
  const slots='slots' in puzzle?Number(puzzle.slots):0
  const pieces='pieces' in puzzle?puzzle.pieces as readonly string[]:[]
  const direction=pieces[0]==='↑'
  const order=direction?[0,1,2]:id==='roures'?[2,0,3,1]:[3,1,0,2]
  const positions=Array<number>(slots).fill(-1)
  const picked=new Set<number>()
  let option='',held=-1,finished=false
  const display=()=>{
    const clue=direction?'<div class="grove-course" aria-label="La passarel·la puja, gira a la dreta i continua cap amunt"><i>🐿️</i><i>↑</i><i>┌</i><i>→</i><i>┘</i><i>🦊</i></div>':''
    const options=puzzle.mode==='choose'?puzzle.options.map(({value,title,detail})=>`<button type="button" data-option="${value}" aria-pressed="${option===value}"><small>${detail}</small><strong>${title}</strong></button>`).join(''):''
    const tile=(i:number)=>`<button type="button" data-piece="${i}" aria-pressed="${held===i||picked.has(i)}"><span>${pieces[i]}</span>${puzzle.mode==='length'?'<small>pams</small>':''}</button>`
    const length=puzzle.mode==='length'?Array.from(picked).reduce((n,i)=>n+Number(pieces[i]),0):0
    const illustration=puzzle.mode==='length'?'<div class="grove-gap"><span>🪵</span><strong>↔ 7 pams ↔</strong><span>🪵</span></div>':''
    host.innerHTML=`${clue}${illustration}<div class="grove-choices">${options||order.filter(i=>puzzle.mode==='length'||direction||!positions.includes(i)).map(tile).join('')}</div>
      ${slots?`<div class="grove-slots" aria-label="Posicions del recorregut">${positions.map((p,i)=>`<button type="button" data-slot="${i}" aria-label="Posició ${i+1}, ${pieces[p]??'buida'}">${pieces[p]??i+1}</button>`).join('')}</div>`:''}
      ${puzzle.mode==='length'?`<p class="grove-arrangement">${picked.size} de 2 fustes · ${length} pams</p>`:''}
      <p class="grove-hint" role="status"></p>
      <div class="grove-puzzle-actions"><button type="button" class="secondary" data-grove-reset>↶ Reinicia</button>${labAnswerSeal('data-special')}</div>`
    const seal=host.querySelector<HTMLButtonElement>('[data-special=check]')!
    seal.disabled=finished||(puzzle.mode==='choose'?!option:puzzle.mode==='length'?picked.size!==2:positions.some(i=>i<0))
    if(finished){
      host.querySelector('.grove-hint')!.textContent='Molt bé! Mira què canvia al bosc.'
      for(const button of host.querySelectorAll('button'))button.disabled=true
    }
  }
  if(slots)installPlacementDrag(host,[
    {source:'.grove-choices [data-piece],.grove-slots [data-slot]',target:'.grove-slots [data-slot],.grove-choices',
     canStart:source=>!finished&&(source.dataset.piece!==undefined||positions[Number(source.dataset.slot)]>=0),
     canDrop:(source,target)=>target.dataset.slot!==undefined||source.dataset.slot!==undefined,
     drop:(source,target)=>{
      const from=source.dataset.slot===undefined?-1:Number(source.dataset.slot)
      const n=from>=0?positions[from]:Number(source.dataset.piece)
      if(n<0||!Number.isInteger(n)||n>=pieces.length)return
      if(target.dataset.slot===undefined){positions[from]=-1}
      else{
       const to=Number(target.dataset.slot)
       if(direction){if(from>=0)[positions[from],positions[to]]=[positions[to],positions[from]];else positions[to]=n}
       else positions.splice(0,positions.length,...placeUnique(positions,n,to))
      }
      held=-1;display()
     }}
  ])
  host.onclick=event=>{
    const button=(event.target as HTMLElement).closest<HTMLButtonElement>('button')
    if(!button||button.disabled||finished)return
    if(button.hasAttribute('data-grove-reset')){
      positions.fill(-1);picked.clear();option='';held=-1
    }else if(button.dataset.option!==undefined)option=button.dataset.option
    else if(button.dataset.piece!==undefined){
      const n=Number(button.dataset.piece)
      if(puzzle.mode==='length'){
        if(!picked.delete(n)&&picked.size<2)picked.add(n)
      }else if(direction){
        const available=positions.indexOf(-1)
        if(available>=0)positions[available]=n
      }else held=held===n?-1:n
    }else if(button.dataset.slot!==undefined){
      const target=Number(button.dataset.slot)
      if(held>=0){positions[target]=held;held=-1}
      else positions[target]=-1
    }else if(button.dataset.special==='check'){
      const answer=puzzle.mode==='choose'?option:puzzle.mode==='length'?[...picked].sort((a,b)=>a-b).join(','):positions.join(',')
      finished=validate(answer)
      if(!finished){host.querySelector('.grove-hint')!.textContent=objective.hint;return}
    }
    display()
  }
  display()
}
