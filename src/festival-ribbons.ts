const colors=['Rosa','Blau'] as const
export function ribbonSequence(variant:number){const first=((variant%2)+2)%2;return [first,1-first,first,1-first,first,1-first]}
export function ribbonAnswer(variant:number){return ribbonSequence(variant).slice(4).join('')}
export function ribbonPage(variant:number){
 const seq=ribbonSequence(variant)
 return `<div class="chapter-scene ribbon-game"><div class="ribbon-title">🎀 Les cintes de la Jana i la Berta 🎀</div>
 <p>Acaba la garlanda: toca o arrossega les cintes. Toca’n una de posada per treure-la.</p>
 <div class="ribbon-row" aria-label="Garlanda">${seq.map((v,i)=>i<4?`<span class="ribbon-piece color-${v}" aria-label="${colors[v]}">🎀</span>`:`<button type="button" class="ribbon-piece ribbon-slot" data-slot="${i-4}" data-action="ribbon-remove" data-value="${i-4}" aria-label="Cinta pendent">?</button>`).join('')}</div>
 <div class="ribbon-choices">${colors.map((name,i)=>`<button type="button" class="ribbon-choice color-${i}" data-action="ribbon-pick" data-value="${i}">🎀 ${name}</button>`).join('')}</div>
 <button type="button" class="ribbon-reset" data-action="ribbon-reset">Treu les meves cintes</button>
 <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
