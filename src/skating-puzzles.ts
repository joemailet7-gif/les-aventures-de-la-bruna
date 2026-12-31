import { ribbonAnswer, ribbonSequence } from './festival-ribbons'

/** Activitats interactives pròpies de la pista de patinatge de la Nerine. */
export const skatingWord={
  word:'PATINS',
  clue:'Calçat amb rodes per patinar.',
  hint:'Comença per PA i acaba en TINS.',
} as const

export function skatingWordLetters():string[]{
  const letters=[...skatingWord.word]
  return [...letters.filter((_,i)=>i%2===1).reverse(),...letters.filter((_,i)=>i%2===0).reverse()]
}

export function skatingWordValue(picks:readonly number[]):string{
  const letters=skatingWordLetters()
  if(new Set(picks).size!==picks.length||picks.some(i=>!Number.isInteger(i)||i<0||i>=letters.length))return ''
  return picks.map(i=>letters[i]).join('')
}

export function skatingWordPage(){
  const letters=skatingWordLetters()
  return `<div class="chapter-scene word-game" data-word-index="-1">
    <div class="new-adventure-art" aria-hidden="true">🛼</div>
    <p class="word-clue">${skatingWord.clue}</p>
    <p class="word-instruction">Ordena les lletres per formar la paraula. Toca-les o arrossega-les al quadern.</p>
    <div class="word-slots" role="group" aria-label="Paraula que estàs formant">${letters.map((_,i)=>`<button type="button" class="word-slot" data-action="word-remove" data-value="${i}" aria-label="Casella ${i+1}"></button>`).join('')}</div>
    <div class="word-tiles" role="group" aria-label="Lletres barrejades">${letters.map((letter,i)=>`<button type="button" class="word-tile" data-action="word-pick" data-value="${i}" aria-label="Fitxa ${letter}">${letter}</button>`).join('')}</div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}

const moves=[
  {name:'Gir',icon:'🌀'},
  {name:'Salt',icon:'⭐'},
] as const

export const skatingDanceSequence=ribbonSequence
export const skatingDanceAnswer=ribbonAnswer

export function skatingDancePage(variant:number){
  const seq=skatingDanceSequence(variant)
  return `<div class="chapter-scene ribbon-game skating-dance"><div class="ribbon-title">🛼 La coreografia de la Nerine 🛼</div>
    <p>Completa els passos del ball. Toca o arrossega les peces; toca’n una de posada per treure-la.</p>
    <div class="campaign-skating-image" aria-hidden="true"></div><div class="ribbon-row" aria-label="Passos de la coreografia">${seq.map((v,i)=>i<4?`<span class="ribbon-piece color-${v}" aria-label="${moves[v].name}">${moves[v].icon}</span>`:`<button type="button" class="ribbon-piece ribbon-slot" data-slot="${i-4}" data-action="ribbon-remove" data-value="${i-4}" aria-label="Pas pendent">?</button>`).join('')}</div>
    <div class="ribbon-choices">${moves.map((m,i)=>`<button type="button" class="ribbon-choice color-${i}" data-action="ribbon-pick" data-value="${i}">${m.icon} ${m.name}</button>`).join('')}</div>
    <button type="button" class="ribbon-reset" data-action="ribbon-reset">Treu els meus passos</button>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
