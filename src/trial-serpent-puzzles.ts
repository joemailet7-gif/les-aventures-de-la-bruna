import { ribbonAnswer, ribbonSequence } from './festival-ribbons'

/** Activitats interactives pròpies d’en Magí (trial) i del parc del Serpent (Jan, Berta i Jana). */
export const customWords={
  [-2]:{
    word:'PEDALS',
    clue:'Cal prémer-los amb els peus per fer avançar la bicicleta.',
    hint:'Comença per PE i acaba en DALS.',
    icon:'🚲',
  },
  [-3]:{
    word:'DIAMANT',
    clue:'Pedra brillant de la llegenda del Serpent de Manlleu.',
    hint:'Comença per DIA i acaba en MANT.',
    icon:'💎',
  },
} as const

export type CustomWordKey=keyof typeof customWords

export function customWordLetters(id:CustomWordKey):string[]{
  const letters=[...customWords[id].word]
  return [...letters.filter((_,i)=>i%2===1).reverse(),...letters.filter((_,i)=>i%2===0).reverse()]
}

export function customWordValue(id:CustomWordKey,picks:readonly number[]):string{
  const letters=customWordLetters(id)
  if(new Set(picks).size!==picks.length||picks.some(i=>!Number.isInteger(i)||i<0||i>=letters.length))return ''
  return picks.map(i=>letters[i]).join('')
}

export function customWordPage(id:CustomWordKey){
  const puzzle=customWords[id],letters=customWordLetters(id)
  return `<div class="chapter-scene word-game" data-word-index="${id}">
    <div class="new-adventure-art" aria-hidden="true">${puzzle.icon}</div>
    <p class="word-clue">${puzzle.clue}</p>
    <p class="word-instruction">Ordena les lletres per formar la paraula. Toca-les o arrossega-les al quadern.</p>
    <div class="word-slots" role="group" aria-label="Paraula que estàs formant">${letters.map((_,i)=>`<button type="button" class="word-slot" data-action="word-remove" data-value="${i}" aria-label="Casella ${i+1}"></button>`).join('')}</div>
    <div class="word-tiles" role="group" aria-label="Lletres barrejades">${letters.map((letter,i)=>`<button type="button" class="word-tile" data-action="word-pick" data-value="${i}" aria-label="Fitxa ${letter}">${letter}</button>`).join('')}</div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}

const obstacles=[
  {name:'Rampa',icon:'📐'},
  {name:'Tronc',icon:'🪵'},
] as const

export const trialPatternSequence=ribbonSequence
export const trialPatternAnswer=ribbonAnswer

export function trialPatternPage(variant:number){
  const seq=trialPatternSequence(variant)
  return `<div class="chapter-scene ribbon-game trial-pattern"><div class="ribbon-title">🚲 El circuit d’obstacles d’en Magí 🚲</div>
    <p>Completa els dos obstacles del patró. Toca o arrossega; toca’n un de posat per treure’l.</p>
    <div class="ribbon-row" aria-label="Sèrie d’obstacles">${seq.map((v,i)=>i<4?`<span class="ribbon-piece color-${v}" aria-label="${obstacles[v].name}">${obstacles[v].icon}</span>`:`<button type="button" class="ribbon-piece ribbon-slot" data-slot="${i-4}" data-action="ribbon-remove" data-value="${i-4}" aria-label="Obstacle pendent">?</button>`).join('')}</div>
    <div class="ribbon-choices">${obstacles.map((o,i)=>`<button type="button" class="ribbon-choice color-${i}" data-action="ribbon-pick" data-value="${i}">${o.icon} ${o.name}</button>`).join('')}</div>
    <button type="button" class="ribbon-reset" data-action="ribbon-reset">Treu els meus obstacles</button>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
