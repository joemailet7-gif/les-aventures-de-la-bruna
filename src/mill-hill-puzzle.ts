import { answerSeal,type SealState } from './answer-seal'
import { ForestAudio } from './audio'
import { centeredFigure,boardGoal,placedFigure,turnFigure,hillBoardSize,type Figure } from './mill-hill-figures'
import { icon } from './icons'
import { prepareStorybook,storybookTitle } from './storybook-game'
import { hillRounds,type MillHillProgress } from './mill-hill-progress'
import './chapters.css'
import './storybook-games.css'
import './storybook-chapters.css'
import './answer-seal.css'
import './mill-hill-puzzle.css'

const wood=new ForestAudio(false)
const titles={fit:'Les peces del fuster',build:'L’aspa feta a trossos',mirror:'La parella d’aspes'}
const instructions={fit:'Porta una peça al buit. Toca-la per girar-la.',build:'Arrossega dues peces al buit. Toca-les per girar-les.',mirror:'Completa l’altra aspa com si la miressis en un mirall.'}
const retry={fit:'Mira si els costats i l’osca coincideixen amb el buit.',build:'Revisa els buits i mira si hi ha peces una damunt de l’altra.',mirror:'Mira si la peça coincideix amb el reflex del model.'}
const polygon=(shape:Figure,style:string)=>{
  const points=shape.map(p=>p.join(',')).join(' ')
  return `<polygon points="${points}" class="${style}" vector-effect="non-scaling-stroke"/>${style.startsWith('hill-wood')?`<polygon points="${points}" fill="url(#hill-grain)" opacity=".21"/>`:''}`
}
const grain=`<svg width="0" height="0" class="hill-materials" aria-hidden="true"><defs><pattern id="hill-grain" width="1" height=".8" patternUnits="userSpaceOnUse"><path d="M0 .18Q.25 .12 .5 .18T1 .18M0 .39Q.23 .48 .5 .39T1 .39M0 .68Q.24 .55 .5 .68T1 .68" fill="none" stroke="#794522" stroke-width=".036"/></pattern></defs></svg>`
const plate=(inner:string)=>`<svg viewBox="0 0 4 4" aria-hidden="true">${inner}</svg>`
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const example:Figure=[[.75,1],[3.25,1],[3.25,3],[2.25,2.4],[2.25,2],[.75,2]]
const mirrorExample=()=>`<div class="hill-demo"><p class="storybook-inset hill-instruction">Mira com s’obre el mirall. La punta canvia de costat.</p>
  <div class="hill-boards" data-axis="vertical" aria-label="Exemple de reflex vertical">
    <div class="hill-board">${plate(polygon(example,'hill-wood tone-0'))}</div><span class="hill-mirror" aria-hidden="true"></span>
    <div class="hill-board hill-demo-reflection">${plate(polygon(example.map(([x,y])=>[4-x,y]),'hill-wood tone-1'))}</div>
  </div><div class="hill-tools"><button class="secondary" type="button" data-demo-leave>Torna al camí</button>
    <button class="primary" type="button" data-demo-done>Ara prova-ho tu</button></div></div>`

export function mountHillPuzzle(host:HTMLElement,mill:MillHillProgress,leave:()=>void,solved:()=>void,muted=false,allowSkip=false){
  const index=mill.state.solved,round=hillRounds[index]
  if(!round)return
  let piece=mill.state.moves.at(-1)?.piece??-1,turn=mill.state.moves.at(-1)?.turn??0
  let hint=false,done=false,seal:SealState='waiting'
  const build=round.kind==='build'
  const ornament=Array.from({length:3},(_,i)=>`<span class="prize-slot" aria-hidden="true"><span class="prize-coin${i<index%3?' hill-earned':''}">${icon('coin',25)}</span></span>`).join('')
  host.innerHTML=`<div class="native-storybook"><div>
    ${storybookTitle(icon('settings',24),titles[round.kind],`Parada ${Math.floor(index/3)+1} · Repte ${index%3+1} de 3`)}
    <div class="challenge-prize"><span class="prize-coins">${ornament}</span></div></div>
    ${grain}${index===6?mirrorExample():''}
    <div class="hill-puzzle" data-kind="${round.kind}"${index===6?' hidden':''}>
      <p class="storybook-inset hill-instruction" role="status" aria-live="polite">${instructions[round.kind]}</p>
      <div class="hill-boards" data-axis="${round.axis??''}">
        ${round.model?`<div class="hill-board hill-model" aria-label="Aspa del model">${plate(polygon(centeredFigure(round.model),'hill-wood tone-0'))}</div><span class="hill-mirror" aria-hidden="true"></span>`:''}
        <div class="hill-board hill-work" aria-label="Tauler de l’aspa"><div class="hill-drawing"></div>
          ${build?`<div class="hill-grid">${Array.from({length:hillBoardSize**2},(_,i)=>`<button type="button" data-cell="${i}" aria-label="Fila ${1+Math.floor(i/4)}, columna ${1+i%4}"><i></i></button>`).join('')}</div>`:''}</div>
      </div>
      <div class="hill-pieces" aria-label="Peces de fusta">${round.pieces.map((_,i)=>`<button type="button" data-piece="${i}" aria-label="Peça ${i+1}" aria-pressed="false"></button>`).join('')}</div>
      <div class="hill-tools"><button class="secondary" type="button" data-turn>${icon('rotate',20)} Gira</button>${build?`<button class="secondary" type="button" data-remove>${icon('back',20)} Retira</button>`:''}</div>
      <footer class="lab-actions storybook-actions"><button class="lab-btn" type="button" data-leave>${icon('back',20)} Torna al camí</button><div class="hill-seal"></div><button class="lab-btn" type="button" data-hint aria-pressed="false">Vull una pista</button></footer>
      ${allowSkip?'<button type="button" class="trial-skip" data-hill-skip>Salta la prova</button>':''}
    </div></div>`
  const game=host.querySelector<HTMLElement>('.native-storybook')!
  const panel=host.closest('.panel')!
  panel.setAttribute('aria-labelledby','panel-title')
  prepareStorybook(game,'shapes')
  const puzzle=game.querySelector<HTMLElement>('.hill-puzzle')!
  const drawing=puzzle.querySelector<HTMLElement>('.hill-drawing')!
  const board=puzzle.querySelector<HTMLElement>('.hill-work')!
  const feedback=puzzle.querySelector<HTMLElement>('.hill-instruction')!
  const tray=[...puzzle.querySelectorAll<HTMLButtonElement>('[data-piece]')]
  const turnButton=puzzle.querySelector<HTMLButtonElement>('[data-turn]')!
  const remove=puzzle.querySelector<HTMLButtonElement>('[data-remove]')
  const hintButton=puzzle.querySelector<HTMLButtonElement>('[data-hint]')!
  const cells=[...puzzle.querySelectorAll<HTMLButtonElement>('[data-cell]')]
  const validate=puzzle.querySelector<HTMLElement>('.hill-seal')!
  const ready=()=>mill.state.moves.length===(build?2:1)

  function draw(joined=mill.state.moves){
    const outline=round.kind!=='mirror'||hint||done?polygon(boardGoal(round),'hill-cutout'):''
    drawing.innerHTML=plate(outline+joined.map(move=>`<g class="hill-part" data-board-piece="${move.piece}">${polygon(placedFigure(round,move),`hill-wood tone-${move.piece} ${move.piece===piece?'hill-selected':''}`)}</g>`).join(''))
    for(const [i,button] of tray.entries()){
      const placed=joined.find(move=>move.piece===i)
      button.innerHTML=plate(polygon(centeredFigure(turnFigure(round.pieces[i],i===piece?turn:placed?.turn??0)),`hill-wood tone-${i}`))
      button.setAttribute('aria-pressed',String(i===piece))
      button.classList.toggle('hill-used',Boolean(placed))
    }
    turnButton.disabled=piece<0
    if(remove)remove.disabled=!joined.some(move=>move.piece===piece)
    cells.forEach(button=>button.disabled=piece<0)
    if(!done){if(seal!=='retry')seal=ready()?'ready':'waiting';drawSeal()}
  }
  function drawSeal(){
    validate.innerHTML=answerSeal('chapter-check',seal)
    validate.firstElementChild!.addEventListener('click',event=>{
      event.stopPropagation()
      const joined=mill.state.moves
      if(!mill.check(index)){
        seal='retry';feedback.textContent=hint?round.hint:retry[round.kind]
        drawSeal();validate.querySelector('button')!.focus();return
      }
      puzzle.classList.add('hill-joined');draw(joined)
      finish('Ha encaixat!',reduced?420:1020)
      if(!muted){wood.setMuted(false);wood.start(false);wood.play('plank')}
    })
  }
  function finish(message:string,delay:number){
    done=true
    for(const button of puzzle.querySelectorAll('button'))button.disabled=true
    seal='stamped';drawSeal();feedback.textContent=message
    window.setTimeout(solved,delay)
  }
  puzzle.querySelector<HTMLButtonElement>('[data-hill-skip]')?.addEventListener('click',()=>{
    if(mill.check(index,true))finish('Prova completada.',360)
  })
  function propose(x:number,y:number){return mill.place({piece,turn,x,y})}
  function changed(){seal='waiting';feedback.textContent=hint?round.hint:instructions[round.kind];draw()}
  function choose(i:number){
    const placed=mill.state.moves.find(move=>move.piece===i)
    piece=i;turn=placed?.turn??0
  }
  for(const [i,button] of tray.entries())button.onclick=()=>{
    if(i===piece){rotate();return}
    choose(i)
    if(!build)propose(0,0)
    changed()
  }
  for(const [i,cell] of cells.entries())cell.onclick=()=>{
    if(propose(i%4,Math.floor(i/4)))changed()
    else feedback.textContent=ready()&&!mill.state.moves.some(move=>move.piece===piece)?'Retira una de les dues peces per provar-ne una altra.':'Aquí la peça surt del tauler. Prova un punt més endins.'
  }
  function rotate(){
    const placed=mill.state.moves.find(move=>move.piece===piece),previous=turn
    turn=(turn+1)%4
    if(placed&&!propose(placed.x,placed.y)){
      turn=previous;feedback.textContent='La peça toca la vora. Mou-la una mica per poder-la girar.';return
    }
    changed()
  }
  turnButton.onclick=rotate
  drawing.onclick=event=>{
    const shape=(event.target as Element).closest<SVGGElement>('[data-board-piece]')
    if(!shape||done)return
    choose(Number(shape.dataset.boardPiece));rotate()
  }

  let drag:{id:number;piece:number;turn:number;x:number;y:number;grabX:number;grabY:number;ghost?:HTMLElement}|undefined
  let swallowed=false
  puzzle.addEventListener('pointerdown',event=>{
    swallowed=false
    if(done||drag||!event.isPrimary||event.button!==0)return
    const target=(event.target as Element).closest<HTMLElement|SVGGElement>('[data-piece],[data-board-piece]')
    if(!target)return
    const part=Number(target.dataset.piece??target.dataset.boardPiece)
    const move=mill.state.moves.find(move=>move.piece===part)
    const heading=part===piece?turn:move?.turn??0
    const shape=turnFigure(round.pieces[part],heading)
    const rect=board.getBoundingClientRect()
    const fromBoard=target.dataset.boardPiece!==undefined&&move
    const placed=fromBoard?placedFigure(round,move):undefined
    drag={id:event.pointerId,piece:part,turn:heading,x:event.clientX,y:event.clientY,
      grabX:placed?(event.clientX-rect.left)*4/rect.width-Math.min(...placed.map(p=>p[0])):Math.max(...shape.map(p=>p[0]))/2,
      grabY:placed?(event.clientY-rect.top)*4/rect.height-Math.min(...placed.map(p=>p[1])):Math.max(...shape.map(p=>p[1]))/2}
    target.setPointerCapture(event.pointerId)
  })
  puzzle.addEventListener('pointermove',event=>{
    if(!drag||drag.id!==event.pointerId)return
    if(!drag.ghost){
      if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<7)return
      drag.ghost=document.createElement('div');drag.ghost.className='hill-drag-ghost'
      drag.ghost.innerHTML=plate(polygon(turnFigure(round.pieces[drag.piece],drag.turn),`hill-wood tone-${drag.piece}`))
      // The panel has a transform on mobile, so the preview lives outside it.
      document.body.append(drag.ghost)
      puzzle.classList.add('hill-dragging')
    }
    const rect=board.getBoundingClientRect(),size=rect.width
    drag.ghost.style.cssText=`width:${size}px;height:${size}px;left:${event.clientX-drag.grabX*size/4}px;top:${event.clientY-drag.grabY*size/4}px`
  })
  function endDrag(event:PointerEvent){
    if(!drag||event.pointerId!==drag.id)return
    const held=drag;drag=undefined
    if(!held.ghost)return
    held.ghost.remove();puzzle.classList.remove('hill-dragging');swallowed=event.type==='pointerup'
    const r=board.getBoundingClientRect()
    if(!swallowed||event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)return
    const shape=turnFigure(round.pieces[held.piece],held.turn)
    const coordinate=(position:number,start:number,size:number,grab:number,axis:number)=>
      Math.max(0,Math.min(4-Math.max(...shape.map(p=>p[axis])),Math.round((position-start)*4/size-grab)))
    piece=held.piece;turn=held.turn
    if(propose(build?coordinate(event.clientX,r.left,r.width,held.grabX,0):0,
      build?coordinate(event.clientY,r.top,r.height,held.grabY,1):0))changed()
    else {changed();feedback.textContent='Retira una de les dues peces per provar-ne una altra.'}
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'] as const)puzzle.addEventListener(type,endDrag)
  puzzle.addEventListener('click',event=>{if(swallowed&&event.detail){swallowed=false;event.stopImmediatePropagation();event.preventDefault()}},true)
  const demo=game.querySelector<HTMLElement>('.hill-demo')
  demo?.querySelector('[data-demo-done]')?.addEventListener('click',()=>{
    demo.remove();puzzle.hidden=false;tray[0].focus()
  })
  demo?.querySelector('[data-demo-leave]')?.addEventListener('click',leave)
  if(remove)remove.onclick=()=>{mill.remove(piece);changed();tray[piece]?.focus()}
  hintButton.onclick=()=>{hint=true;hintButton.setAttribute('aria-pressed','true');draw();feedback.textContent=round.hint}
  puzzle.querySelector<HTMLButtonElement>('[data-leave]')!.onclick=leave
  draw()
}

