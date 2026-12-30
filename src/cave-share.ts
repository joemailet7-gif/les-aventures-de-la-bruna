import { firefly } from './firefly'

/** Cada cuca és 0 (lliure), 1 (blau) o 2 (rosa). */
export function shareCount(variant:number){return 6+2*(((variant%3)+3)%3)}
export function shareCounts(placements:readonly number[]){
  return {blue:placements.filter(n=>n===1).length,pink:placements.filter(n=>n===2).length,free:placements.filter(n=>n===0).length}
}
export function shareMatches(value:string,variant:number){
  const count=shareCount(variant)
  return value.length===count&&/^[12]+$/.test(value)&&[...value].filter(n=>n==='1').length===count/2
}
export function sharePage(variant:number){
  const count=shareCount(variant)
  return `<div class="chapter-scene cave-share"><div class="share-title">✨ Els fanalets de les cuques ✨</div>
    <p>Reparteix ${count} cuques en 2 fanalets.</p>
    <p class="share-guide">Tria un fanalet i toca les cuques, o arrossega-les al fanalet.</p>
    <div class="share-lanterns" role="group" aria-label="Tria un fanalet">
      <button type="button" class="share-lantern blue" data-action="share-lantern" data-value="1" aria-pressed="true"><span>🏮</span><span class="share-jar-lights" aria-hidden="true"></span><strong>Fanalet blau</strong><b class="share-blue">0 cuques</b></button>
      <button type="button" class="share-lantern pink" data-action="share-lantern" data-value="2" aria-pressed="false"><span>🏮</span><span class="share-jar-lights" aria-hidden="true"></span><strong>Fanalet rosa</strong><b class="share-pink">0 cuques</b></button>
    </div>
    <div class="share-bugs" role="group" aria-label="Cuques per repartir" style="--share-columns:${Math.ceil(count/2)}">${Array.from({length:count},(_,i)=>`<button type="button" class="share-bug" data-action="share-bug" data-value="${i}" aria-label="Cuca ${i+1}, lliure">${firefly()}</button>`).join('')}</div>
    <p class="share-status" aria-live="polite">Queden ${count} cuques per repartir.</p>
    <div class="share-actions storybook-actions"><button type="button" class="share-reset" data-action="share-reset">Torna a començar</button><button type="button" class="lab-btn" data-action="share-hint">Vull una pista</button></div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
