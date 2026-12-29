import type { NewChapter } from './chapters'

export function isMusicChallenge(chapter:NewChapter,index:number){
  return chapter==='festival'||(chapter==='skating'&&index===1)||
    (index===4&&(chapter==='caves'||chapter==='space'||chapter==='serpent'))
}

/** Sons curts i patrons diferenciats per a les diferents partides. */
export const musicNotes=[
  {name:'gota',symbol:'💧',color:'blue',hz:523},
  {name:'cristall',symbol:'💎',color:'purple',hz:659},
  {name:'estrella',symbol:'⭐',color:'gold',hz:784},
] as const
const patterns=[[0,1,2,1],[1,0,1,2],[2,1,0,2],[0,2,1,2],[1,2,0,1],[2,0,2,1]] as const
export function musicPattern(variant:number,length=4){
  const index=((variant%patterns.length)+patterns.length)%patterns.length
  return [...patterns[index],...patterns[(index+1)%patterns.length]].slice(0,length)
}
export const musicAnswer=(variant:number,length=4)=>musicPattern(variant,length).join('')
export function musicPage(variant:number,length=4){
  const sequence=musicPattern(variant,length)
  return `<div class="chapter-scene cave-music"><div class="music-heading">🎵 LA COVA DELS SONS 🎵</div>
    <p>Escolta la melodia i repeteix-la tocant els cristalls en el mateix ordre.</p>
    <button class="music-listen" type="button" data-action="music-play" aria-label="Escolta la melodia"><span class="music-play-icon" aria-hidden="true">▶</span><small>Escolta la melodia</small></button>
    <p class="music-instruction">Pots tornar a escoltar-la tantes vegades com vulguis.</p>
    <div class="music-instruments" role="group" aria-label="Cristalls musicals">${musicNotes.map((note,i)=>`<button type="button" class="music-instrument ${note.color}" data-action="music-note" data-value="${i}" aria-label="${note.name}"><span>${note.symbol}</span><small>${note.name}</small></button>`).join('')}</div>
    <div class="music-answer" aria-live="polite">${sequence.map(()=>'<span>·</span>').join('')}</div>
    <div class="music-actions storybook-actions"><button type="button" class="music-reset" data-action="music-reset">Torna-ho a provar</button></div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
