import { adventurePreviewStages } from './test-screens'
import { stageName } from './interstage'
import { forestStoryStart } from './lake-story'
import { labExistingGames } from './game-assignments'
import { gameAssignmentMenu } from './game-assignment-menu'
import { newGames } from './game-library'
import { fieldGames, fieldIds } from './field-games'
import { questionBankPanel } from './question-bank'
import { icon } from './icons'
import { stats, type Progress } from './progress'
import { asset } from './assets'
import { defaultMusic, musicTracks, normalizeMusicVolume } from './music'
import { menuAdminLeaves, menuAdminShield, menuBadge, menuTitleFlower, menuTitleLeaf, menuVine } from './menu-icons'
import { bookMarkup, unlockedBookChapters } from './adventure-book'
import { ambientGroups, comparisonFlags, type AmbientGroup } from './ambient-25d-config'

export type MenuPage='main'|'adventure'|'games'|'options'|'controls'|'restart'|'questions'|'admin'|'admin-music'|'admin-games'|'book'

export function isFreshAdventure(progress:Progress){
  return progress.solved===0&&!progress.region&&!progress.grove&&!progress.story?.includes('intro')
}

export function gameMenu(page:MenuPage,progress:Progress,location:string,message:string,testing=false,inAdventure=false){
  const {level,xp,coins}=stats(progress)
  const button=(action:string,glyph:string,label:string,style='')=>
    `<button type="button" class="menu-button ${style}" data-action="${action}">${icon(glyph,21)}<span>${label}</span></button>`
  const back=button('menu-back','back','Torna al menú')
  const feedback=`<p class="menu-status" role="status">${message}</p>`
  if(page==='book'&&unlockedBookChapters(progress).length)return `
    <h2 id="panel-title">El meu llibre d’aventures</h2>
    ${bookMarkup()}
    <div class="book-actions"><button type="button" class="primary book-prev" hidden>← Pàgina anterior</button>
    <button type="button" class="primary book-next" hidden>Pàgina següent →</button>
    <button type="button" class="primary book-close" data-action="resume">Torna al camí</button></div>`
  if(page==='book')return `
    <header class="menu-header"><div class="menu-emblem">${icon('scroll',26)}</div><h2 id="panel-title">El meu llibre d’aventures</h2></header>
    <p>El conte té pàgines en blanc. Quan obris la porta del bosc, hi apareixerà la teva primera aventura.</p>
    <div class="menu-footer menu-grid">${back}${button('resume','play','Continua l’aventura','featured')}</div>`
  if(page==='restart')return `
    <header class="menu-header"><div class="menu-emblem">${icon('restart',27)}</div><div><h2 id="panel-title">Comencem de nou?</h2>
    <p>Perdràs els reptes resolts, els punts i les monedes d’aquesta partida.</p></div></header>
    <div class="menu-grid">${button('menu-back','back','Conserva la partida','featured')}
    ${button('restart-confirm','restart','Sí, reinicia','caution')}</div>${feedback}`
  const adminTabs=(active:MenuPage)=>`
    <nav class="admin-tabs" aria-label="Seccions d’administració">
      <button type="button" class="admin-tab" data-action="menu-admin" aria-selected="${active==='admin'}">Pantalles</button>
      <button type="button" class="admin-tab" data-action="menu-admin-games" aria-selected="${active==='admin-games'}">🎲 Jocs</button>
      <button type="button" class="admin-tab" data-action="menu-admin-music" aria-selected="${active==='admin-music'}">🎵 Música</button>
      <button type="button" class="admin-tab" data-action="menu-questions" aria-selected="${active==='questions'}">Preguntes</button>
    </nav>`
  if(page==='admin-games')return `
    <header class="menu-header"><div class="menu-emblem">🎲</div><div><h2 id="panel-title">Assignació de jocs</h2><p>Mou els jocs a una altra pantalla. Si mous un joc assignat, s’intercanvia amb el de la destinació.</p></div></header>
    ${adminTabs('admin-games')}
    ${gameAssignmentMenu()}<div class="menu-footer">${back}</div>`
  if(page==='admin-music'){
    const selected=progress.music??defaultMusic
    return `
    <header class="menu-header"><div class="menu-emblem">🎵</div><div><h2 id="panel-title">Administració · Música</h2><p>Escull la banda sonora automàtica o una melodia concreta.</p></div></header>
    ${adminTabs('admin-music')}
    <section class="admin-music">
      <h3>Música de fons</h3>
      <p>Al menú sona la melodia del menú i a l’aventura s’alternen les quatre melodies del bosc.</p>
      <div class="music-track-list">
        <button type="button" class="music-track" data-action="menu-music" data-value="soundtrack" aria-pressed="${selected==='soundtrack'}">
          <span aria-hidden="true">🎶</span>
          <span><strong>Banda sonora completa</strong><small>Música del menú i quatre melodies d’aventura</small></span>
        </button>
        ${musicTracks.map(track=>`<button type="button" class="music-track" data-action="menu-music" data-value="${track.id}" aria-pressed="${selected===track.id}">
          <span aria-hidden="true">🎵</span>
          <span><strong>${track.name}</strong><small>${track.description}</small></span>
        </button>`).join('')}
        <button type="button" class="music-track" data-action="menu-music" data-value="silent" aria-pressed="${selected==='silent'}">
          <span aria-hidden="true">🔇</span>
          <span><strong>Sense música</strong><small>Només efectes de so</small></span>
        </button>
      </div>
      <p class="music-status" role="status">${message}</p>
    </section>
    <div class="menu-grid">${back}</div>`
  }
  if(page==='admin')return `
    <header class="menu-header"><div class="menu-emblem">${icon('compass',27)}</div><div><h2 id="panel-title">Administració</h2>
    <p>Prova les pantalles, els jocs i les preguntes.</p></div></header>
    ${adminTabs('admin')}
    <section class="character-variants" aria-labelledby="character-variants-title">
      <h3 id="character-variants-title">Personatges</h3>
      <p>La Bruna original, en Roc i la Gla.</p>
    </section>
    <h3>Vall dels Fanalets · Aventura 2.5D</h3>
    <div class="menu-grid">
      <button class="menu-button" data-action="test-valley" data-value="original">Versió original</button>
      <button class="menu-button" data-action="test-valley" data-value="play">Prova la missió dels fanalets</button>
      <button class="menu-button" data-action="test-valley" data-value="edit">Editor d’escenaris 2.5D</button>
    </div>
    <h3>Mercat del bosc · Aventura 2.5D</h3>
    <div class="menu-grid">
      <button class="menu-button" data-action="test-market" data-value="play">Prova la missió del mercat</button>
      <button class="menu-button" data-action="test-market" data-value="edit">Mercat · Editor 2.5D</button>
      <button class="menu-button" data-action="test-orchard" data-value="play">Prova la missió de l’hort</button>
    </div>
    <fieldset class="valley-ambient-comparison">
      <legend>Animacions ambientals · Comparació 2.5D</legend>
      ${Object.entries(ambientGroups).map(([group,label])=>`<label><input type="checkbox" data-valley-ambient="${group}" ${comparisonFlags()?.[group as AmbientGroup]!==false?'checked':''}> ${label}</label>`).join('')}
    </fieldset>
    <h3>Ordre de les pantalles</h3>
    <p>Obre una partida de prova amb els reptes pendents o amb la pantalla completada.</p>
    <ol class="admin-stages">${adventurePreviewStages.map((stage,index)=>{
      const label=stageName(stage,{story:forestStoryStart()})
      return `<li>
        <strong>${index+1}. ${label}</strong>
        <div class="admin-actions">
          <button type="button" class="menu-button" data-action="test-start" data-value="${stage}" aria-label="Reptes pendents · ${label}">Reptes pendents</button>
          <button type="button" class="menu-button" data-action="test-completed" data-value="${stage}" aria-label="Completada · ${label}">Completada</button>
        </div>
      </li>`
    }).join('')}</ol>
    ${feedback}<div class="menu-grid">${back}</div>
    ${testing?`<div class="menu-footer">${button('test-exit','back','Torna a la partida de la Bruna','featured')}</div>`:''}`
  if(page==='questions')return `
    <header class="menu-header"><div class="menu-emblem">${icon('scroll',27)}</div><div><h2 id="panel-title">Preguntes i respostes</h2><p>Tria una aventura per veure’n els reptes, les solucions i les pistes.</p></div></header>
    ${adminTabs('questions')}
    ${questionBankPanel(progress.variant)}${back}`
  if(page==='controls')return `
    <header class="menu-header"><div class="menu-emblem">${icon('hand',27)}</div><div><h2 id="panel-title">Com es juga</h2></div></header>
    <dl class="menu-controls">
      <div><dt>Camina</dt><dd>Toca el camí, mou el joystick o fes servir les fletxes.</dd></div>
      <div><dt>Obre un repte</dt><dd>Acosta la Bruna a la marca i toca-la.</dd></div>
      <div><dt>Viatja</dt><dd>Tria una destinació oberta al mapa.</dd></div>
      <div><dt>Fes una pausa</dt><dd>Toca el menú o prem Esc.</dd></div>
    </dl>${back}`
  if(page==='options'){
    const volume=normalizeMusicVolume(progress.musicVolume)
    return `
    <header class="menu-header"><div class="menu-emblem">${icon('settings',27)}</div><div><h2 id="panel-title">Opcions</h2><p>${location}</p></div></header>
    <div class="menu-stats"><span>Nivell ${level}</span><span>${xp} XP</span><span>${icon('coin',16)} ${coins} monedes</span></div>
    <div class="menu-grid">
      ${testing?button('test-exit','back','Torna a la partida de la Bruna'):button('save','save','Desa la partida')}
      ${button('journal-map','map','Mapa d’aventures')}
      ${button('journal-progress','scroll','El meu quadern')}
      ${button('menu-book','scroll','El meu llibre d’aventures')}
      <button type="button" class="menu-button" data-action="menu-mute" aria-pressed="${!progress.muted}">${icon(progress.muted?'mute':'sound',21)}<span>So ${progress.muted?'desactivat':'activat'}</span></button>
      <button type="button" class="menu-button" data-action="menu-music-toggle" aria-pressed="${(progress.music??defaultMusic)!=='silent'}">${icon((progress.music??defaultMusic)==='silent'?'mute':'sound',21)}<span>Música ${(progress.music??defaultMusic)==='silent'?'desactivada':'activada'}</span></button>
      ${testing?'':`<a class="menu-button" href="./trasllada.html" style="text-decoration:none" aria-label="Trasllada o recupera la partida">${icon('save',21)}<span>Trasllada la partida</span></a>`}
      ${button('menu-controls','help','Com es juga')}
      ${button('story-intro','play','Veure la introducció')}
    </div>
    <div class="menu-volume">
      <div class="menu-volume-head">
        <label for="music-volume-slider">Volum de la música</label>
        <strong class="menu-volume-value">${volume}%</strong>
      </div>
      <div class="menu-volume-controls">
        <button type="button" class="menu-button menu-volume-step" data-action="menu-music-step" data-value="-10" aria-label="Baixa el volum de la música">−</button>
        <input id="music-volume-slider" type="range" min="0" max="100" step="5" value="${volume}" data-music-volume aria-label="Volum de la música">
        <button type="button" class="menu-button menu-volume-step" data-action="menu-music-step" data-value="10" aria-label="Puja el volum de la música">+</button>
      </div>
    </div>
    <div class="menu-footer menu-grid">${back}${button('menu-admin','compass','Administració')}
      ${testing?'':button('restart','restart','Reinicia la partida','caution')}${feedback}</div>`
  }
  if(page==='adventure'){
    const fresh=isFreshAdventure(progress)&&!testing
    return `
    <header class="menu-header"><div class="menu-emblem">${icon('play',27)}</div><div><h2 id="panel-title">Aventura</h2>
    <p>${fresh?'Comença una aventura nova des del principi.':`${location} · Nivell ${level}`}</p></div></header>
    ${fresh?'':`<div class="menu-stats"><span>Nivell ${level}</span><span>${xp} XP</span><span>${icon('coin',16)} ${coins} monedes</span></div>`}
    <div class="menu-grid">
      <button type="button" class="menu-button ${fresh?'':'featured'}" data-action="adventure-continue"${fresh?' disabled':''}>${icon('play',21)}<span>Continua l’aventura</span></button>
      ${testing?button('test-exit','back','Torna a la partida de la Bruna'):`<button type="button" class="menu-button ${fresh?'featured':''}" data-action="adventure-new">${icon('restart',21)}<span>${fresh?'Comença l’aventura':'Comença una aventura nova'}</span></button>`}
    </div>
    ${fresh&&!message?'<p class="menu-status">Encara no hi ha cap partida començada.</p>':feedback}
    <div class="menu-footer">${back}</div>`
  }
  if(page==='games')return `
    <header class="menu-header"><div class="menu-emblem">${icon('star',27)}</div><div><h2 id="panel-title">Jocs</h2><p>Tria qualsevol tipus de joc per fer una partida sense tocar l’aventura.</p></div></header>
    <h3 class="lab-section-title">Jocs de tauler i lògica</h3>
    <div class="lab-catalog">${newGames.map(game=>`<button type="button" class="lab-card" data-action="lab-new" data-value="${game.id}"><span aria-hidden="true">${game.icon}</span><span><strong>${game.name}</strong><small>${game.description}</small></span><b aria-hidden="true">›</b></button>`).join('')}</div>
    <h3 class="lab-section-title">Reptes de l’aventura</h3>
    <div class="lab-catalog">${labExistingGames.map(game=>`<button type="button" class="lab-card" data-action="lab-existing" data-value="${game.id}"><span aria-hidden="true">${game.icon}</span><span><strong>${game.name}</strong><small>${game.description}</small></span><b aria-hidden="true">›</b></button>`).join('')}</div>
    <h3 class="lab-section-title">Jocs del camí</h3>
    <div class="lab-catalog">${fieldIds.map(id=>{const game=fieldGames[id];return `<button type="button" class="lab-card" data-action="menu-field-play" data-value="${id}"><span aria-hidden="true">${icon(game.symbol,24)}</span><span><strong>${game.name}</strong><small>${game.concept}</small></span><b aria-hidden="true">›</b></button>`}).join('')}</div>
    <div class="menu-footer">${back}</div>`
  const fromRemena=new URLSearchParams(globalThis.location?.search ?? '').get('remena')==='1'
  return `
    <img class="forest-menu-art forest-menu-art-ambient" src="${asset('illustrat/menu-bosc.webp')}" alt="" aria-hidden="true">
    <img class="forest-menu-art" src="${asset('illustrat/menu-bosc.webp')}" alt="">
    <div class="forest-menu-layout">
      <h2 id="panel-title" class="forest-menu-title"><span class="forest-title-sub">Les aventures de la</span><span class="forest-title-brand">${menuTitleLeaf('left')}<strong>Bruna</strong>${menuTitleLeaf('right')}</span><i class="forest-title-flower" aria-hidden="true">${menuTitleFlower()}</i></h2>
      <div class="forest-book-page"><nav class="forest-menu-signs" aria-label="Menú del joc">
        <button type="button" class="forest-sign sign-play" data-action="menu-adventure"><i class="forest-sign-badge" aria-hidden="true">${menuBadge('adventure')}</i><span>Aventura</span><i class="forest-sign-vine" aria-hidden="true">${menuVine()}</i></button>
        <button type="button" class="forest-sign sign-games" data-action="menu-games"><i class="forest-sign-badge" aria-hidden="true">${menuBadge('games')}</i><span>Jocs</span><i class="forest-sign-vine" aria-hidden="true">${menuVine()}</i></button>
        <button type="button" class="forest-sign sign-catalog" data-action="menu-catalog"><i class="forest-sign-badge" aria-hidden="true">${menuBadge('catalog')}</i><span>Catàleg</span><i class="forest-sign-vine" aria-hidden="true">${menuVine()}</i></button>
        <button type="button" class="forest-sign sign-room" data-action="menu-bedroom"><i class="forest-sign-badge" aria-hidden="true">${menuBadge('room')}</i><span>Habitació</span><i class="forest-sign-vine" aria-hidden="true">${menuVine()}</i></button>
        <button type="button" class="forest-sign sign-options" data-action="menu-options"><i class="forest-sign-badge" aria-hidden="true">${menuBadge('options')}</i><span>Opcions</span><i class="forest-sign-vine" aria-hidden="true">${menuVine()}</i></button>
        ${inAdventure?`<button type="button" class="forest-sign sign-exit" data-action="resume" aria-label="Sortir del menú"><i class="forest-sign-badge" aria-hidden="true">${menuBadge('exit')}</i><span>Sortir</span><i class="forest-sign-vine" aria-hidden="true">${menuVine()}</i></button>`:''}
        </nav>
      <div class="forest-menu-footer">
        ${fromRemena?`<button type="button" class="forest-remena" aria-haspopup="dialog" aria-controls="forest-remena-confirm" onclick="document.getElementById('forest-remena-confirm').showModal()"><span class="forest-remena-medallion" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7M5.5 10v10h13V10M10 20v-6h4v6"/></svg></span><span class="forest-remena-label"><strong>El Raconet</strong><small>Torna al portal</small></span></button>`:''}
        <button type="button" class="forest-admin" data-action="menu-admin"><i class="forest-admin-sprig is-left" aria-hidden="true">${menuAdminLeaves('left')}</i>${menuAdminShield()}<span>Administració</span><i class="forest-admin-sprig is-right" aria-hidden="true">${menuAdminLeaves('right')}</i></button>
      </div></div>
      ${fromRemena?`<dialog id="forest-remena-confirm" class="forest-remena-confirm" aria-labelledby="forest-remena-confirm-title" aria-describedby="forest-remena-confirm-desc" onkeydown="if(event.key==='Escape'||event.key==='Tab')event.stopPropagation()">
        <div class="forest-remena-confirm-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M5 23 24 6 43 23M11 20v22h26V20M20 42V31h8v11"/></svg></div>
        <div class="forest-remena-confirm-eyebrow">El Raconet · Portal de jocs</div>
        <h2 id="forest-remena-confirm-title">Tornar al Raconet?</h2>
        <p id="forest-remena-confirm-desc">Tornaràs a la pantalla de jocs. El progrés desat es conservarà.</p>
        <form method="dialog" class="forest-remena-confirm-actions">
          <button type="submit" class="forest-remena-confirm-no" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>Continua jugant</button>
          <a class="forest-remena-confirm-yes" href="https://raconet.com.es/" target="_top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7M7 10v10h10V10"/></svg>Torna al portal</a>
        </form></dialog>`:''}
    </div>`
}
