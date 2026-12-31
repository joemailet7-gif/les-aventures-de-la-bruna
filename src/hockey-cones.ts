const patterns=[[0,1,0,1,0,1],[0,0,1,0,0,1],[0,1,1,0,1,1],[1,0,1,0,1,0],[1,1,0,1,1,0],[1,0,0,1,0,0]] as const
export function coneSequence(variant:number,round=0){
 const shift=((variant%2)+2)%2
 return patterns[((round%patterns.length)+patterns.length)%patterns.length].map(n=>(n+shift)%2)
}
export const coneAnswer=(variant:number,round=0)=>coneSequence(variant,round).slice(4).join('')
const names=['Blau','Groc'] as const
export function conePage(variant:number,round=0){
  const sequence=coneSequence(variant,round)
  return `<div class="chapter-scene ribbon-game cone-game">
    <div class="ribbon-title">🏒 El circuit d’en Benet</div>
    <p>El vent ha mogut dos cons! Toca els colors o arrossega’ls. Toca un con posat per treure’l.</p>
    <div class="ribbon-row cone-track" role="group" aria-label="Circuit de cons">${sequence.map((n,i)=>i<4?`<span class="ribbon-piece color-${n}" aria-label="Con ${names[n]}"><i class="cone-shape" aria-hidden="true"></i></span>`:`<button type="button" class="ribbon-piece ribbon-slot" data-slot="${i-4}" data-action="ribbon-remove" data-value="${i-4}" aria-label="Con pendent">?</button>`).join('')}</div>
    <div class="ribbon-choices">${names.map((name,i)=>`<button type="button" class="ribbon-choice color-${i}" data-action="ribbon-pick" data-value="${i}"><i class="cone-shape" aria-hidden="true"></i> ${name}</button>`).join('')}</div>
    <button type="button" class="ribbon-reset" data-action="ribbon-reset">Treu els meus cons</button>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
