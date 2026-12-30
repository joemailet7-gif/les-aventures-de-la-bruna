import type { NewChapter } from './chapters'

export function isMusicChallenge(chapter:NewChapter,index:number){
  return chapter==='festival'||(chapter==='skating'&&index===1)||
    (index===4&&(chapter==='caves'||chapter==='space'||chapter==='serpent'))
}

/** Sons curts i patrons originals diferenciats per a les diferents partides. */
export const musicNotes=[
  {name:'Do',symbol:'Do',color:'blue',hz:523},
  {name:'Mi',symbol:'Mi',color:'purple',hz:659},
  {name:'Sol',symbol:'Sol',color:'gold',hz:784},
] as const
const patterns=[[0,1,2,1],[1,0,1,2],[2,1,0,2],[0,2,1,2],[1,2,0,1],[2,0,2,1]] as const
export function musicPattern(variant:number,length=4){
  const index=((variant%patterns.length)+patterns.length)%patterns.length
  return [...patterns[index],...patterns[(index+1)%patterns.length]].slice(0,length)
}
export const musicAnswer=(variant:number,length=4)=>musicPattern(variant,length).join('')

/** Original hand-drawn ukulele, compact lower bout and short neck.
 * Three educational notes have real touch-sensitive strings, not extra fake keys.
 */
function ukuleleArt(){
  return `<svg class="music-ukulele-art" viewBox="0 0 340 190" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="uku-side" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#7e461f"/><stop offset="1" stop-color="#4c2b19"/></linearGradient>
      <linearGradient id="uku-wood" x1="0" y1="0" x2=".75" y2="1"><stop stop-color="#ffe4a0"/><stop offset=".35" stop-color="#efbd71"/><stop offset=".68" stop-color="#d28a3d"/><stop offset="1" stop-color="#a3592d"/></linearGradient>
      <linearGradient id="uku-neck" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8f6349"/><stop offset=".55" stop-color="#603f2d"/><stop offset="1" stop-color="#3e2a20"/></linearGradient>
      <radialGradient id="uku-hole"><stop stop-color="#4c3021"/><stop offset=".65" stop-color="#342016"/><stop offset="1" stop-color="#24150d"/></radialGradient>
      <linearGradient id="uku-metal"><stop stop-color="#fff5be"/><stop offset=".45" stop-color="#c5a77d"/><stop offset="1" stop-color="#8a6139"/></linearGradient>
      <pattern id="uku-grain" width="17" height="22" patternUnits="userSpaceOnUse"><path d="M1 0C9 6 -4 15 1 22M8 0C15 9 2 14 8 22M14 0C19 7 11 15 14 22" fill="none" stroke="#ad6b36" stroke-opacity=".23" stroke-width=".74"/></pattern>
      <clipPath id="uku-body-clip"><path d="M196 60C174 54 175 22 140 18C110 13 98 37 78 28C38 11 15 39 13 91C10 145 38 176 78 160C99 153 115 176 142 168C176 164 178 135 196 130Z"/></clipPath>
    </defs>
    <!-- Curved koa body: deep compact lower bout; upper shoulder narrows into the neck. -->
    <path d="M196 65C174 59 175 27 140 23C110 18 98 42 78 33C38 16 15 44 13 96C10 150 38 181 78 165C99 158 115 181 142 173C176 169 178 140 196 135Z" fill="url(#uku-side)" stroke="#623c21" stroke-width="3.5"/>
    <path d="M196 60C174 54 175 22 140 18C110 13 98 37 78 28C38 11 15 39 13 91C10 145 38 176 78 160C99 153 115 176 142 168C176 164 178 135 196 130Z" fill="url(#uku-wood)" stroke="#8a4c26" stroke-width="3"/>
    <path d="M196 60C174 54 175 22 140 18C110 13 98 37 78 28C38 11 15 39 13 91C10 145 38 176 78 160C99 153 115 176 142 168C176 164 178 135 196 130Z" fill="url(#uku-grain)" clip-path="url(#uku-body-clip)"/>
    <path d="M188 65C168 59 168 31 139 26C111 22 99 44 77 36C44 22 24 46 22 91C19 137 44 165 77 152C99 144 114 167 140 160C168 155 170 131 188 125" fill="none" stroke="#fff0b4" stroke-width="2.5" opacity=".8"/>
    <!-- Rosette and bridge -->
    <circle cx="130" cy="95" r="32" fill="#6d4627" stroke="#ffe0a2" stroke-width="2"/>
    <circle cx="130" cy="95" r="28" fill="#d0a15e" stroke="#613b24" stroke-dasharray="2 2" stroke-width="2"/>
    <circle cx="130" cy="95" r="23" fill="url(#uku-hole)" stroke="#fff0b5" stroke-width="1.6"/>
    <rect x="43" y="58" width="24" height="74" rx="8" fill="#7b4a2d" stroke="#543525" stroke-width="2"/>
    <rect x="59" y="59" width="4.5" height="72" rx="2" fill="#fff0bf" stroke="#b37d43"/>
    <path d="M31 65C37 47 45 40 56 41" fill="none" stroke="#fff4c2" stroke-linecap="round" stroke-width="3.4" opacity=".82"/>
    <!-- Short, tapered fretboard. All visible play strings lie inside it. -->
    <path d="M174 59 L278 63 L278 127 L174 131Z" fill="url(#uku-neck)" stroke="#94643e" stroke-width="2.4"/>
    <g fill="#e2c697" opacity=".9">${[187,206,224,242,257,269].map(x=>`<rect x="${x}" y="64" width="2.3" height="62" rx="1"/>`).join('')}</g>
    <g fill="#ecd7ad" opacity=".7"><circle cx="216" cy="95" r="2.3"/><circle cx="250" cy="95" r="2.3"/></g>
    <path d="M275 52 Q284 43 304 42 L327 35 Q334 34 335 43 L335 145 Q334 155 325 153 L304 146 Q284 146 275 138Z" fill="url(#uku-wood)" stroke="#81491f" stroke-width="3"/>
    <rect x="276" y="62" width="6" height="67" rx="2" fill="#f3deb1" stroke="#845e3d"/>
    <g fill="url(#uku-metal)" stroke="#805537" stroke-width="1.3">
      <path d="M293 42v-10m21 5v-10m-3 120v11" fill="none" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="284" y="24" width="18" height="9" rx="4.5"/>
      <rect x="305" y="19" width="18" height="9" rx="4.5"/>
      <rect x="302" y="158" width="18" height="9" rx="4.5"/>
    </g>
  </svg>`
}
export function musicPage(variant:number,length=4){
  const sequence=musicPattern(variant,length)
  return `<div class="chapter-scene cave-music"><div class="music-heading">🎵 LA COVA DELS SONS 🎵</div>
    <p>Escolta la melodia i repeteix-la tocant les cordes en el mateix ordre.</p>
    <button class="music-listen" type="button" data-action="music-play" aria-label="Escolta la melodia"><span class="music-play-icon" aria-hidden="true">▶</span><small>Escolta la melodia</small><span class="music-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>
    <p class="music-instruction">Toca les cordes de l’ukelele.</p>
    <div class="music-instruments music-ukulele" role="group" aria-label="Ukelele de tres notes">${ukuleleArt()}${musicNotes.map((note,i)=>`<button type="button" class="music-instrument ${note.color}" data-action="music-note" data-value="${i}" aria-label="Toca ${note.name}"><span class="ukulele-note-icon" aria-hidden="true">♪</span><small>${note.name}</small></button>`).join('')}</div>
    <div class="music-answer" aria-live="polite">${sequence.map(()=>'<span>·</span>').join('')}<button type="button" class="music-clear" data-action="music-clear" aria-label="Esborra les notes" title="Esborra les notes" disabled><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 13 13 4a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3l-8 8H8L4 16a2 2 0 0 1 0-3Z"/><path d="m9 8 9 9M12 20h8"/></svg><small>Esborra</small></button></div>
    <div class="music-actions storybook-actions"></div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}
