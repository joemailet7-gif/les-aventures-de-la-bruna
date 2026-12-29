import { asset } from './assets'
import { ribbonPage } from './festival-ribbons'
import { skatingDancePage, skatingWordPage } from './skating-puzzles'
import { customWordPage, trialPatternPage } from './trial-serpent-puzzles'
import { conePage } from './hockey-cones'
import { sharePage } from './cave-share'
import { patternPage } from './garden-pattern'
import { musicPage } from './cave-music'
import { mazePage } from './cave-maze'
import { wordPage } from './word-puzzles'
import { isNewAdventure, newAdventures } from './new-adventures'
import { towerPage } from './tower'
import { footballPage } from './football'
import { firefly } from './firefly'
import { orchardPage } from './orchard'
import { marketPage } from './market'
import { garden, workshop, type NewChapter, type WorkshopRound } from './chapters'
import { icon } from './icons'

export const chapterTitles={garden:'El jardí de les cuques de llum',workshop:'El taller dels invents',market:'El mercat del bosc',orchard:'La collita dels conills',football:'La pilota atrapada',tower:'La torre de blocs',mountain:'L’excursió d’en Martí i la Martina',words:'Les paraules perdudes',caves:'Els cristalls de llum',festival:'La festa dels amics',hockey:'El circuit d’en Benet',space:'La missió espacial d’en Marcel',skating:'La coreografia de la Nerine',trial:'Les acrobàcies d’en Magí',serpent:'L’aventura al parc del Serpent'}
export const lights=['Sol','Fulla','Lluna']
export const shapes:Record<string,string>={triangle:'Triangle',square:'Quadrat',circle:'Cercle',rectangle:'Rectangle',pentagon:'Pentàgon'}

export function piece(shape:string,angle=0,surface:'plain'|'slot'|'painted'='plain') {
  const path:Record<string,string>={triangle:'M50 16 85 77H15Z',square:'M25 25h50v50H25Z',rectangle:'M16 31h68v38H16Z',pentagon:'M50 15 84 40 71 80H29L16 40Z',circle:'M50 21a29 29 0 1 0 0 58 29 29 0 0 0 0-58Z'}
  const d=path[shape]??''
  if(surface==='plain')return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${d}" transform="rotate(${angle} 50 50)"/></svg>`
  // Both surfaces use actual puzzle geometry (and rotation). Recessed edge and
  // bevels stay dynamic; painted wood grain is a small separately drawn texture.
  const key=`piece-${surface}-${shape}-${(angle%360+360)%360}`
  const texture=asset('illustrat/reptes-fusta-verda.webp')
  const board=asset('illustrat/reptes-fusta-fosca.webp')
  return surface==='slot'?`<svg class="shape-slot-art" viewBox="0 0 100 100" aria-hidden="true"><defs><pattern id="${key}-wood" patternUnits="userSpaceOnUse" width="100" height="100"><image href="${board}" width="100" height="100" preserveAspectRatio="xMidYMid slice"/></pattern><linearGradient id="${key}-edge" x1="0" y1="0" x2="0.2" y2="1"><stop stop-color="#61361a"/><stop offset="1" stop-color="#edc58b"/></linearGradient><linearGradient id="${key}-shade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#180e06" stop-opacity=".72"/><stop offset=".25" stop-color="#3b1a08" stop-opacity=".12"/><stop offset="1" stop-color="#4f2a13" stop-opacity=".32"/></linearGradient></defs><g transform="rotate(${angle} 50 50)"><path d="${d}" fill="#462412" stroke="url(#${key}-edge)" stroke-width="5" stroke-linejoin="round"/><path d="${d}" fill="url(#${key}-wood)" stroke="#4b2b15" stroke-width="2" stroke-linejoin="round"/><path d="${d}" fill="url(#${key}-shade)"/></g></svg>`:
    `<svg class="shape-wood-art" viewBox="0 0 100 100" aria-hidden="true"><defs><pattern id="${key}-grain" patternUnits="userSpaceOnUse" width="100" height="100"><image href="${texture}" width="100" height="100" preserveAspectRatio="xMidYMid slice"/></pattern><linearGradient id="${key}-bevel" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="#d0e99a"/><stop offset=".35" stop-color="#91bd56"/><stop offset=".72" stop-color="#436d29"/><stop offset="1" stop-color="#254c22"/></linearGradient><linearGradient id="${key}-light" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#edffad" stop-opacity=".35"/><stop offset="1" stop-color="#163b15" stop-opacity=".22"/></linearGradient></defs><g transform="rotate(${angle} 50 50)"><path d="${d}" transform="translate(0 3)" fill="#315226" stroke="#264521" stroke-width="4" stroke-linejoin="round"/><path d="${d}" fill="#75a448" stroke="#38632c" stroke-width="3" stroke-linejoin="round"/><path d="${d}" fill="url(#${key}-grain)" stroke="url(#${key}-bevel)" stroke-width="3" stroke-linejoin="round"/><path d="${d}" fill="url(#${key}-light)"/></g></svg>`

}
export function chapterPage(chapter:NewChapter,index:number,variant:number,melodyLength=4) {
  const status='<p class="chapter-feedback" role="status"></p>'
  const close='<button class="chapter-exit" data-action="resume">Torna al camí</button>'
  if(chapter==='serpent'&&index===1)return customWordPage(-3)
  if(chapter==='serpent'&&index===2)return mazePage(variant).replace('Guia la cuca de llum entre les roques fins al fanalet.','Ajuda en Jan a travessar el laberint del parc fins al diamant brillant!').replace('Fanalet','Diamant')
  if(chapter==='serpent'&&index===4)return musicPage(variant).replace('🎵 LA COVA DELS SONS 🎵','💎 ELS SONS DEL DIAMANT 💎').replace('Escolta la melodia i repeteix-la tocant els cristalls en el mateix ordre.','Escolta els quatre sons del diamant del Serpent i repeteix-los en ordre.')
  if(chapter==='trial'&&index===2)return customWordPage(-2)
  if(chapter==='trial'&&index===3)return trialPatternPage(variant)
  if(chapter==='skating'&&index===1)return musicPage(variant).replace('🎵 LA COVA DELS SONS 🎵','🎵 EL RITME DE LA PISTA 🎵').replace('Escolta la melodia i repeteix-la tocant els cristalls en el mateix ordre.','Escolta la música de la Nerine i repeteix els quatre compassos en el mateix ordre.').replaceAll('cristalls','símbols').replaceAll('Cristalls','Símbols')
  if(chapter==='skating'&&index===2)return skatingWordPage()
  if(chapter==='skating'&&index===4)return skatingDancePage(variant)
  if(chapter==='festival')return musicPage(variant+index,melodyLength).replace('🎵 LA COVA DELS SONS 🎵','🎵 LA MÚSICA DEL FESTIVAL 🎵').replace('Escolta la melodia i repeteix-la tocant els cristalls en el mateix ordre.','Escolta la melodia del festival i repeteix els sons en el mateix ordre.')
  if(chapter==='hockey')return conePage(variant,index)
  if(chapter==='space'&&index===4)return musicPage(variant).replace('🎵 LA COVA DELS SONS 🎵','🚀 EL CODI DEL COET 🚀').replace('Escolta la melodia i repeteix-la tocant els cristalls en el mateix ordre.','Ajuda en Marcel a activar el coet: repeteix els quatre símbols del codi en ordre.').replaceAll('cristalls','símbols').replaceAll('Cristalls','Símbols').replace('Escolta la melodia','Escolta el codi')
  if(chapter==='words')return wordPage(index)
  if(chapter==='caves'&&index===1)return mazePage(variant)
  if(chapter==='caves'&&index===4)return musicPage(variant)
  if(chapter==='caves'&&index===3)return sharePage(variant)
  if(isNewAdventure(chapter)){
    const round=newAdventures[chapter][index]
    return `<div class="chapter-scene new-adventure ${chapter}" data-rest-round="${index}"><div class="new-adventure-art" aria-hidden="true">${chapter==='serpent'?['🐍','💎','🌀','🌲','🎵','🏖️'][index]:chapter==='trial'?['🪵','📏','🚲','📐','⚙️','🏁'][index]:chapter==='skating'?['🛼','🎵','🔤','🔺','✨','⏱️'][index]:chapter==='space'?['🔭','🔧','⭐','🔋','🚀','🌙'][index]:chapter==='mountain'?['🎒','🥾','🗺️','🍪','🚩','🪢'][index]:'💎'}</div>${chapter==='mountain'?`<span class="mountain-kicker">${index<2?'Preparem l’excursió':index<4?'Busquem la bota':'Preparem la corda'}</span>`:''}<p>${round.prompt}</p><div class="chapter-options">${round.options.map((text,i)=>`<button data-action="adventure-answer" data-value="${i}">${text}</button>`).join('')}</div>${status}${close}</div>`
  }
  if(chapter==='garden'&&(index===1||index===2))return patternPage(index,variant)
  if(chapter==='garden'){
    const round=garden[index]
    if('count' in round)return `<div class="chapter-scene firefly-garden">
      <p>Quantes cuques de llum hi ha?</p>
      <div class="counting-glade" role="group" aria-label="Cuques per comptar">${Array.from({length:round.count},(_,i)=>`<button class="count-bug" data-action="count-bug" aria-label="Cuca ${i+1}" aria-pressed="false">${firefly()}</button>`).join('')}</div>
      <div class="chapter-options">${round.options.map(n=>`<button class="glow-0" data-action="light" data-value="${n}">${n}</button>`).join('')}</div>
      ${status}${close}</div>`
    if('numberSeries' in round)return `<div class="chapter-scene firefly-garden series-game">
      <p>Quin nombre falta a la fila de fanalets?</p>
      <div class="lantern-line" aria-label="Sèrie de nombres">${round.numberSeries.map(n=>`<span class="lantern glow-0">${n??'?'}</span>`).join('')}</div>
      <div class="chapter-options">${round.options.map(n=>`<button class="glow-0" data-action="light" data-value="${n}">${n}</button>`).join('')}</div>
      ${status}${close}</div>`
    const flame=(value:number)=>icon(['sun','leaf','moon'][value],27)
    return `<div class="chapter-scene firefly-garden">
      <p>Encén el fanalet que falta per continuar el patró.</p>
      <div class="lantern-line" aria-label="Patró de fanalets">${round.series.map(n=>n===null?
        '<span class="lantern lantern-gap" aria-label="Fanalet que falta">?</span>':
        `<span class="lantern glow-${n}" aria-label="${lights[n]}">${flame(n)}</span>`).join('')}</div>
      <div class="chapter-options">${round.options.map(n=>`<button class="glow-${n}" data-action="light" data-value="${n}">${flame(n)} <span>${lights[n]}</span></button>`).join('')}</div>
      ${status}${close}</div>`
  }
  if(chapter==='tower')return towerPage(index,variant)
  if(chapter==='football')return footballPage(index,variant)
  if(chapter==='orchard')return orchardPage(index)
  if(chapter==='market')return marketPage(index)
  return workshopPage(workshop[index],index)
}
export function workshopPage(round:WorkshopRound,index:number){
  const status='<p class="chapter-feedback" role="status"></p>'
  const close='<button class="chapter-exit" data-action="resume">Torna al camí</button>'
  return `<div class="chapter-scene invention-workshop">
    <div class="storybook-steps" aria-label="Model ${index%3+1} de 3">${[0,1,2].map(i=>`<span class="${index%3===i?'current':''}">${i+1}</span>`).join('')}</div>
    <div class="storybook-inset workshop-mission"><div><strong>Gira la peça perquè encaixi.</strong></div><span class="chapter-sprite sprite-squirrel" aria-hidden="true"></span></div>
    <div class="shape-workbench">
      <div class="workbench">
        <div class="template"><span>Plantilla</span>${piece(round.shape,round.angle,'slot')}</div>
        <div class="wood-piece"><span>La teva peça</span><div class="piece-controls"><button type="button" class="piece-rotate-back" data-action="turn-back" aria-label="Gira 45 graus a l’esquerra" disabled>↶</button><button type="button" class="piece-turn" data-action="turn" aria-label="Gira la peça" aria-describedby="turn-guide" disabled><span class="piece-preview"></span><i class="turn-cue" aria-hidden="true">${icon('rotate',24)}<span>Gira</span></i></button><button type="button" class="piece-rotate-forward" data-action="turn" aria-label="Gira 45 graus a la dreta" disabled>↻</button></div></div>
      </div>
    </div>
    <div class="chapter-options">${round.options.map(s=>`<button data-action="shape" data-value="${s}" aria-pressed="false">${piece(s)} <span>${shapes[s]}</span></button>`).join('')}</div>
    <div class="shape-help"><button type="button" data-action="shape-hint">💡 Pista</button><p id="turn-guide" class="turn-guide" aria-live="polite">Tria una peça.</p></div>
    ${status}${close}</div>`
}
