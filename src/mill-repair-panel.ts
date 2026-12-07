import { icon } from './icons'
import { millParts, millPattern, millPieceNames, millTargetTurn, millTasks, type MillPiece, type MillRepair, type MillStation } from './mill-repair'

const gear=Array.from({length:32},(_,i)=>{
  const a=(i-.5)*Math.PI/16,r=i%4<2?24:19
  return `${(32+Math.cos(a)*r).toFixed(1)} ${(32+Math.sin(a)*r).toFixed(1)}`
}).join(' ')
const shapes:Record<MillPiece,string>={
  key:'<path d="M27 10 Q32 2 37 10L55 43Q60 52 51 55H13Q4 52 9 43Z"/><circle class="mill-bore" cx="32" cy="36" r="6"/>',
  cog:`<polygon points="${gear}"/><circle class="mill-bore" cx="32" cy="32" r="8"/>`,
  plate:'<rect x="12" y="12" width="40" height="40" rx="6"/><circle class="mill-bore" cx="32" cy="32" r="6"/>',
}
const piece=(id:MillPiece,extra='')=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="mill-part mill-${id} ${extra}">${shapes[id]}</svg>`
const empty='<span class="mill-slot-empty" aria-hidden="true">?</span>'
const options=(items:readonly MillPiece[])=>items.map(id=>
  `<button class="mill-choice" type="button" data-mill-piece="${id}" aria-label="${millPieceNames[id]}">${piece(id)}<span>${millPieceNames[id]}</span></button>`).join('')

export function mountMillRepair(host:HTMLElement,mill:MillRepair,station:MillStation,leave:()=>void,run:()=>void,correct:()=>void){
  const state=mill.state
  const fixed=station===0&&state.step>=1
  const ready=station===2&&state.step>=3
  const task=millTasks[station]
  const guide=station===0?'Quina peça té la mateixa forma que el buit?':station===1?'Gira la peça fins que la punta miri cap a la dreta.':'Mira com es repeteixen les peces. Quina hi falta?'
  host.innerHTML=`
    <p class="mill-station"><span>${task.name}</span><strong>Pas ${station+1} de 3</strong></p>
    <p class="mill-instruction">${guide}</p>
    <div class="mill-board" data-step="${station}" data-fitted="${fixed||station>0}">
      <svg class="mill-definitions" aria-hidden="true"><defs>
        <linearGradient id="mill-brass" x2=".28" y2="1"><stop stop-color="#fff0a5"/><stop offset=".44" stop-color="#dfa049"/><stop offset="1" stop-color="#a8642d"/></linearGradient>
        <linearGradient id="mill-steel" x2=".32" y2="1"><stop stop-color="#e0e0b3"/><stop offset=".46" stop-color="#aab38b"/><stop offset="1" stop-color="#636b55"/></linearGradient>
      </defs></svg>
      <i class="mill-rivet"></i><i class="mill-rivet"></i><i class="mill-rivet"></i><i class="mill-rivet"></i>
      ${station===0?`<div class="mill-wheel-frame"><div class="mill-pocket">${piece('key','mill-silhouette')}${piece('key','mill-fitted')}</div></div>`:
        station===1?`<div class="mill-wheel-frame"><div class="mill-pocket">
          ${piece('key','mill-silhouette mill-orientation')}
          <div class="mill-turning" style="--mill-turn:${state.turn*90}deg">${piece('key')}</div>
        </div></div><span class="mill-point" aria-hidden="true">➜</span>`:
        `<div class="mill-pattern" role="img" aria-label="Peça triangular, engranatge, peça triangular, engranatge, ${ready?'peça triangular':'peça que falta'}">
          ${[...millPattern,...(ready?['key' as const]:[])].map(id=>`<div class="mill-track-slot">${piece(id)}</div>`).join('')}
          ${ready?'':`<div class="mill-track-slot missing">${empty}</div>`}
        </div>`}
    </div>
    <p class="mill-feedback" aria-live="polite">${ready?'El mecanisme ja és a punt.':''}</p>
    <div class="mill-interactions">${station===1?
      `<button type="button" class="primary mill-turn" data-mill-rotate>${icon('rotate',24)} Gira un quart de volta</button>`:
      `<div class="mill-options" ${fixed||ready?'hidden':''}>${options(station===0?millParts:['plate','cog','key'])}</div>`}</div>
    <div class="mill-actions">
      <button type="button" class="secondary" data-mill-close>Torna al camí</button>
      <button type="button" class="primary mill-start" data-mill-tap ${ready?'':'hidden'}>${icon('play',22)} Engega</button>
    </div>`

  const board=host.querySelector<HTMLElement>('.mill-board')!
  const feedback=host.querySelector<HTMLElement>('.mill-feedback')!
  const close=host.querySelector<HTMLButtonElement>('[data-mill-close]')!
  const start=host.querySelector<HTMLButtonElement>('[data-mill-tap]')!
  const choices=host.querySelector<HTMLElement>('.mill-options')
  const rotation=host.querySelector<HTMLButtonElement>('[data-mill-rotate]')
  let degrees=state.turn*90

  close.onclick=leave
  start.onclick=()=>{if(mill.apply('start'))run()}
  if(rotation)rotation.onclick=()=>{
    if(!mill.apply('rotate'))return
    degrees+=90
    host.querySelector<HTMLElement>('.mill-turning')!.style.setProperty('--mill-turn',`${degrees}deg`)
    if(mill.state.step===2){
      rotation.disabled=true
      board.dataset.locked='true'
      close.classList.replace('secondary','primary')
      feedback.textContent='Ha encaixat! Porta la peça al molí.'
      close.focus()
      correct()
    }else feedback.textContent='La punta encara no mira cap a la dreta.'
  }
  host.querySelectorAll<HTMLButtonElement>('[data-mill-piece]').forEach(button=>button.onclick=()=>{
    const id=button.dataset.millPiece as MillPiece
    if(!mill.apply(station===0?'fit':'pattern',id)){
      feedback.textContent=station===0?'Fixa’t en la forma del buit.':'Mira les dues primeres peces i repeteix el mateix ordre.'
      return
    }
    choices!.hidden=true
    board.dataset.locked='true'
    if(station===0){
      board.dataset.fitted='true'
      close.classList.replace('secondary','primary')
      feedback.textContent='Ja tenim la peça! Ara cal girar-la a la taula.'
      close.focus()
    }else{
      const strip=host.querySelector<HTMLElement>('.mill-pattern')!
      const slot=strip.lastElementChild!
      slot.classList.remove('missing')
      slot.innerHTML=piece(id)
      strip.setAttribute('aria-label','Peça triangular, engranatge, peça triangular, engranatge, peça triangular')
      feedback.textContent='El mecanisme ja és a punt.'
      start.hidden=false
      start.focus()
    }
    correct()
  })
}
