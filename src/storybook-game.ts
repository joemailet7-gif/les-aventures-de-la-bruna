import { answerSeal, labAnswerSeal } from './answer-seal'
import { asset } from './assets'
import { icon } from './icons'
import type { AdventureGameOptions } from './game-special'

export function prepareStorybook(host:HTMLElement,id:string){
  const panel=host.closest<HTMLElement>('.panel')
  if(!panel)return
  panel.classList.add('storybook-panel')
  panel.querySelector('.panel-content > h2')?.remove()
  const backdrop=panel.closest<HTMLElement>('.overlay')
  backdrop?.style.setProperty('--storybook-woods',`url("${asset('illustrat/menu-bosc.webp')}")`)
  backdrop?.style.setProperty('--storybook-landscape',`url("${asset('illustrat/arcade-paisatge.webp')}")`)
  panel.style.setProperty('--storybook-art',`url("${asset('illustrat/jocs-ornaments.png')}")`)
  if(['blocks','directions','shapes','sudoku','music'].includes(id))panel.style.setProperty('--chapter-art',`url("${asset('illustrat/reptes-ornaments.png')}")`)
  if(['pattern','series','share','rescue-plan','liquid'].includes(id))panel.style.setProperty('--activity-art',`url("${asset('illustrat/activitats-ornaments.png')}")`)
  if(id==='market')panel.style.setProperty('--market-art',`url("${asset('illustrat/mercat-parada.png')}")`)
  host.classList.add('storybook-game','storybook-'+id)
}

export function storybookHeader(symbol:string,title:string,round:number,adventure?:AdventureGameOptions){
  const context=adventure?.kind==='arcade'?'Recreativa · Ronda '+((adventure.arcadeRound??0)+1):
    adventure?`Parada ${Math.floor(round/2)+1} · Repte ${round%2+1} de 2`:'Espai de proves · '+(round+1)
  return storybookTitle(symbol,title,context)
}

export function storybookTitle(symbol:string,title:string,context:string){
  return `<header class="storybook-header">
    <span class="storybook-icon" aria-hidden="true">${symbol}</span>
    <div><small>${context}</small><h2 id="panel-title">${title}</h2></div>
    <span class="storybook-leaves storybook-sprite sprite-sprig" aria-hidden="true"></span>
  </header>`
}

export function storybookFooter(attr:'data-special'|'data-lab',complete:boolean,adventure?:AdventureGameOptions,rightAction=''){
  const seal=complete?answerSeal('storybook-done','stamped'):labAnswerSeal(attr)
  const exit=adventure?.kind==='arcade'?'Torna als jocs':adventure?'Torna al camí':'Tots els jocs'
  return `<footer class="lab-actions storybook-actions">
    <button type="button" class="lab-btn" ${attr}="exit"><span class="storybook-arrow">${icon('back',22)}</span><span>${exit}</span></button>
    ${seal}
    ${rightAction}
    ${adventure?'':`<button type="button" class="lab-btn ${rightAction?'extra-next':''}" ${attr}="next"><span>Un altre repte</span><span class="storybook-arrow">${icon('arrow',22)}</span></button>`}
  </footer>${complete?'':trialSkipButton(attr)}`
}

export function trialSkipButton(attribute:'data-lab'|'data-special'|'data-field'){
  return `<button type="button" class="trial-skip" ${attribute}="skip">Salta la prova</button>`
}
