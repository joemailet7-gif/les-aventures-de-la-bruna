import { icon } from './icons'

export const patternNames=['Sol','Fulla','Lluna'] as const
const symbols=['sun','leaf','moon'] as const
export function gardenPattern(index:number,variant:number){
  const shift=((variant%3)+3)%3
  const base=index===1?[0,1,2]:[0,0,2]
  const unit=base.map(n=>(n+shift)%3)
  return [...unit,...unit]
}
export function patternAnswer(index:number,variant:number){return gardenPattern(index,variant).slice(4).join('')}
export function patternPage(index:number,variant:number){
  const pattern=gardenPattern(index,variant)
  const lantern=(n:number)=>icon(symbols[n],27)
  return `<div class="chapter-scene firefly-garden pattern-game">
    <div class="storybook-inset pattern-intro"><h3>La festa dels fanalets</h3><p>Completa els dos fanalets que falten perquè es repeteixi el dibuix.</p></div>
    <div class="lantern-line pattern-line" role="group" aria-label="Sèrie de fanalets">${pattern.map((n,i)=>i<4?`<span class="lantern glow-${n}" aria-label="${patternNames[n]}">${lantern(n)}</span>`:`<button type="button" class="lantern lantern-gap pattern-slot" data-action="pattern-undo" data-value="${i-4}" aria-label="Fanalet buit ${i-3}">?</button>`).join('')}</div>
    <p class="pattern-tip">Toca els dibuixos en ordre o arrossega’ls al fanalet que toca. Si vols treure’n un, toca’l.</p>
    <div class="pattern-choices" role="group" aria-label="Tria fanalets">${patternNames.map((name,n)=>`<button type="button" class="pattern-choice glow-${n}" data-action="pattern-pick" data-value="${n}" aria-label="Tria ${name}">${lantern(n)}<span>${name}</span></button>`).join('')}</div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
