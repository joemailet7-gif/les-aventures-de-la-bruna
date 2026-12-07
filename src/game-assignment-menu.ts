import { assignedGame, canMoveGame, editableScreens, gameCard, gameCards, moveGame, readGameAssignments, saveGameAssignments, type GameScreen } from './game-assignments'
import { regionIds, regions } from './regions'

export function gameAssignmentMenu(){
  const assignments=readGameAssignments()
  const placed=new Set(Object.values(assignments))
  function card(id:string,current?:GameScreen){
    const game=gameCard(id)
    if(!game)return ''
    const movable=canMoveGame(id)
    const options=movable?editableScreens.filter(screen=>screen!==current).map(screen=>`<option value="${screen}">${regionIds.indexOf(screen)+3}. ${regions[screen].name}</option>`).join(''):''
    return `<article class="game-assignment-card"${movable?` draggable="true" data-move-game="${id}"`:''}>
      <div class="lab-card"><span aria-hidden="true">${game.icon}</span><span><strong>${game.name}</strong><small>${game.description}</small></span></div>
      ${movable?`<select data-move-select="${id}" aria-label="Mou ${game.name} a una altra pantalla"><option value="">Mou a una pantalla…</option>${options}</select>`:''}
    </article>`
  }
  return `<ol class="game-assignment-list">
    <li class="game-assignment-stage"><h3><b>1</b> El bosc dels nombres</h3><p>Reptes de càlcul del pont</p></li>
    <li class="game-assignment-stage"><h3><b>2</b> El sender de mitjanit</h3><p>Exploració amb cuques de llum</p></li>
    ${regionIds.map((screen,i)=>`<li class="game-assignment-stage"${screen!=='orchard'?` data-game-screen="${screen}"`:''}>
      <h3><b>${i+3}</b> ${regions[screen].name}</h3>
      ${screen==='orchard'?card('sudoku')+card('baskets'):card(assignments[screen],screen)}
    </li>`).join('')}
    </ol><h3 class="lab-section-title">Sense pantalla assignada</h3>
    <div class="game-assignment-unassigned">${gameCards.filter(game=>game.id!=='sudoku'&&game.id!=='baskets'&&!placed.has(game.id)).map(game=>card(game.id)).join('')}</div>
    <p class="menu-status assignment-status" role="status"></p>`
}

export function bindGameAssignmentMenu(host:HTMLElement,redraw:()=>void){
  function transfer(game:string,target:string){
    const screen=editableScreens.find(id=>id===target)
    if(!screen)return
    const previous=readGameAssignments(),next=moveGame(previous,game,screen)
    if(next===previous)return
    if(!saveGameAssignments(next)){
      host.querySelector('.assignment-status')!.textContent='El navegador no ha pogut desar el canvi.'
      return
    }
    const top=host.scrollTop
    redraw()
    host.scrollTop=top
    const destination=host.querySelector<HTMLElement>(`[data-game-screen="${screen}"] [data-move-select]`)
    if(destination&&assignedGame(screen)===game)destination.focus({preventScroll:true})
    host.querySelector('.assignment-status')!.textContent=`${gameCard(game)?.name} ara es juga a ${regions[screen].name}.`
  }
  host.onchange=event=>{
    const select=(event.target as HTMLElement).closest<HTMLSelectElement>('[data-move-select]')
    if(select?.dataset.moveSelect&&select.value)transfer(select.dataset.moveSelect,select.value)
  }
  host.ondragstart=event=>{
    const card=(event.target as HTMLElement).closest<HTMLElement>('[data-move-game]')
    if(!card?.dataset.moveGame||!event.dataTransfer)return
    event.dataTransfer.setData('text/plain',card.dataset.moveGame)
    event.dataTransfer.effectAllowed='move'
    host.classList.add('moving-game')
  }
  const clear=()=>{
    host.classList.remove('moving-game')
    host.querySelector('.game-drop-target')?.classList.remove('game-drop-target')
  }
  host.ondragend=clear
  host.ondragover=event=>{
    if(!host.classList.contains('moving-game'))return
    const stage=(event.target as HTMLElement).closest<HTMLElement>('[data-game-screen]')
    host.querySelector('.game-drop-target')?.classList.remove('game-drop-target')
    if(!stage)return
    event.preventDefault()
    if(event.dataTransfer)event.dataTransfer.dropEffect='move'
    stage.classList.add('game-drop-target')
  }
  host.ondrop=event=>{
    if(!host.classList.contains('moving-game'))return
    event.preventDefault()
    const stage=(event.target as HTMLElement).closest<HTMLElement>('[data-game-screen]')
    const game=event.dataTransfer?.getData('text/plain')
    clear()
    if(stage?.dataset.gameScreen&&game)transfer(game,stage.dataset.gameScreen)
  }
}
