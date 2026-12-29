import { asset } from './assets'
/** Les fitxes tenen identitat pròpia: les lletres repetides es poden triar per separat. */
export const wordPuzzles=[
  {word:'PARAIGUA',clue:'Ens protegeix quan plou.',hint:'Comença per PA i acaba en GUA.'},
  {word:'ASTRONAUTA',clue:'Viatja per l’espai amb un vestit especial.',hint:'Comença com ASTRE i acaba en NAUTA.'},
  {word:'PAPALLONA',clue:'Té ales de colors i abans era una eruga.',hint:'Comença per PAPA i al mig hi ha dues eles.'},
  {word:'CONILL',clue:'Té les orelles llargues i fa saltirons.',hint:'Comença per CO i acaba amb dues eles.'},
  {word:'MOTXILLA',parts:['MOT','XI','LLA'],clue:'Hi portem el que necessitem per anar d’excursió.',hint:'Comença per MOT i acaba en ILLA.'},
  {word:'ESTRELLA',clue:'Brilla al cel quan és de nit.',hint:'Comença per ES i acaba amb dues eles i una A.'},
] as const
export function wordLetters(index:number):string[] {
  const puzzle=wordPuzzles[index]
  if(!puzzle)return []
  const letters='parts' in puzzle?[...puzzle.parts]:[...puzzle.word]
  // La permutació parells/senars manté totes les fitxes, també les repetides.
  return [...letters.filter((_,i)=>i%2===1).reverse(),...letters.filter((_,i)=>i%2===0).reverse()]
}
export function wordValue(index:number,picks:readonly number[]):string {
  const letters=wordLetters(index)
  if(new Set(picks).size!==picks.length||picks.some(i=>!Number.isInteger(i)||i<0||i>=letters.length))return ''
  const puzzle=wordPuzzles[index]
  const separator=puzzle&&'parts' in puzzle&&puzzle.word.includes(' ')?' ':''
  return picks.map(i=>letters[i]).join(separator)
}
export function wordPage(index:number) {
  const puzzle=wordPuzzles[index], letters=wordLetters(index)
  return `<div class="chapter-scene word-game" data-word-index="${index}" style="--word-columns:${letters.length};--word-display-columns:${letters.length>5?Math.ceil(letters.length/2):letters.length}">
    <div class="word-riddle storybook-inset"><div class="word-picture word-picture-${index}" style="background-image:url(${asset('illustrat/paraules-objectes.webp')})" role="img" aria-label="${puzzle.clue}"></div>
    <p class="word-clue">${puzzle.clue}</p></div><p class="word-instruction">${'parts' in puzzle?(puzzle.word.includes(' ')?'Ordena les paraules per formar la frase.':'Ordena les síl·labes per formar la paraula.'):'Forma la paraula.'} Toca o arrossega les fitxes.</p>
    <div class="word-slots" role="group" aria-label="Paraula que estàs formant">${letters.map((_,i)=>`<button type="button" class="word-slot" data-action="word-remove" data-value="${i}" aria-label="Casella ${i+1}"></button>`).join('')}</div>
    <div class="word-tiles" role="group" aria-label="Lletres barrejades">${letters.map((letter,i)=>`<button type="button" class="word-tile" data-action="word-pick" data-value="${i}" aria-label="Fitxa ${letter}">${letter}</button>`).join('')}</div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
