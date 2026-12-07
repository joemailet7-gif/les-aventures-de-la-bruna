import { forestGate, forestGateOpen, lakeRoute, startsAtForestDoor } from './lake-story'
import { companionsAt, companionArt } from './companions'
import { chapterSize } from './chapters'
import { asset } from './assets'
import { basketRounds } from './baskets'
import { icon } from './icons'
import { stats, type Progress } from './progress'
import { challengeCount } from './math'
import type { Stage } from './interstage'
import { trailMap } from './trail-map'
import type { Place } from './land'

const chapters=[
  {key:'solved',total:challengeCount,title:'El pont trencat',symbol:'bridge',seal:'He reparat el pont!'},
  {key:'garden',total:chapterSize.garden,title:'El jardí de les cuques de llum',symbol:'sun',seal:'En Roc s’afegeix al viatge!',portrait:'roc'},
  {key:'workshop',total:chapterSize.workshop,title:'El taller dels invents',symbol:'wheel',seal:'El molinet ja gira!'},
  {key:'market',total:chapterSize.market,title:'El mercat del bosc',symbol:'coin',seal:'Provisions a punt!'},
  {key:'orchard',total:chapterSize.orchard,title:'La collita dels conills',symbol:'carrot',seal:'La collita és a punt!'},
  {key:'baskets',total:basketRounds.length,title:'Els cistells de la Gla',symbol:'acorn',seal:'He ajudat la Gla!',portrait:'gla'},
  {key:'football',total:chapterSize.football,title:'La pilota atrapada',symbol:'ball',seal:'Pilota rescatada!',portrait:'marc'},
  {key:'tower',total:chapterSize.tower,title:'La torre de blocs',symbol:'tower',seal:'Torre acabada!',portrait:'abril'},
  {key:'mountain',total:6,title:'L’excursió dels amics',symbol:'sun',seal:'La bota trobada!'},
  {key:'words',total:6,title:'Les paraules perdudes',symbol:'scroll',seal:'Paraules trobades!'},
  {key:'caves',total:6,title:'Les coves de la llum',symbol:'star',seal:'Cristalls il·luminats!'},
  {key:'festival',total:6,title:'La festa dels amics',symbol:'star',seal:'Festa preparada!'},
  {key:'hockey',total:6,title:'El circuit d’en Benet',symbol:'star',seal:'Pista preparada!'},
  {key:'space',total:6,title:'La missió espacial d’en Marcel',symbol:'star',seal:'Coet preparat!'},
  {key:'skating',total:6,title:'La coreografia de la Nerine',symbol:'star',seal:'Ball preparat!'},
  {key:'trial',total:6,title:'Les acrobàcies d’en Magí',symbol:'star',seal:'Circuit superat!'},
  {key:'serpent',total:6,title:'L’aventura al parc del Serpent',symbol:'star',seal:'Diamant trobat!'},
] as const

export function forestTarget(p:Progress):Place {
  return p.solved===challengeCount?'garden':'bridge'
}

export function journalPage(p:Progress,map:boolean,region:Stage|null,fromMenu=false) {
  if(map)return trailMap(p,region??'forest',{fromMenu})
  const close=fromMenu?'Torna al menú':'Torna a jugar'
  const earned=(chapter:typeof chapters[number])=>Number(p[chapter.key])===chapter.total
  const entries=startsAtForestDoor(p)?chapters.slice(1):chapters
  const completed=entries.filter(earned).length
  const next=entries.find(chapter=>!earned(chapter))
  const atDoor=lakeRoute(p)&&p.solved===challengeCount&&!forestGateOpen(p)
  const {level,xp,coins}=stats(p)
  const companions=companionsAt(p)
  const active=atDoor||!!next
  const step=atDoor?(p.transformations?.porta?.completed.length??0):next?Number(p[next.key]):0
  const total=atDoor?forestGate.objectives.length:next?.total??0
  const summary=({
    solved:'Troba les fustes per reconstruir el pont.',
    garden:'Ajuda en Roc a tornar a encendre els fanalets.',
    workshop:'Completa el molinet amb les peces del taller.',
    market:'Paga les provisions amb les monedes justes.',
    orchard:'Ajuda els conills a preparar la collita.',
    tower:'Ajuda l’Abril a alçar la torre de blocs.',
    football:'Ajuda en Marc a recuperar la pilota de l’arbre.',
    baskets:'Ajuda la Gla a preparar el berenar de l’hort.',
    mountain:'Ajuda en Martí i la Martina a trobar la bota i preparar la corda.',
    words:'Troba les paraules perdudes.',
    caves:'Encén els cristalls de la cova.',
    space:'Ajuda en Marcel a reparar els seus invents i preparar el coet.',
    skating:'Ajuda la Nerine a preparar la seva coreografia de patinatge artístic.',
    trial:'Ajuda en Magí a superar els obstacles del circuit de trial en bicicleta.',
    serpent:'Juga amb en Jan, la Berta i la Jana al parc del Serpent i troba el diamant.',
    hockey:'Ajuda en Benet a reconstruir el circuit d’hoquei després de la ventada.',
    festival:'Ajuda en Leo, la Clàudia i els seus amics a preparar la festa.',
  })[next?.key??'orchard']
  const left=`
    <span class="journal-kicker">EL BOSC DELS NOMBRES</span>
    <h2 id="panel-title">Quadern d’aventures</h2>
    <div class="journal-totals"><span>${icon('star',16)} Nivell ${level}</span><span>${xp} XP</span><span>${icon('coin',16)} ${coins} monedes</span></div>
    <section class="journal-current"><span class="journal-kicker">El meu repte</span>
      <h3>${atDoor?forestGate.title:next?.title??'Tots els segells guanyats'}</h3>
      <p>${atDoor?'Coneix en Roc i segueix les pedres fins a la porta.':active?summary:'La torre de l’Abril ja està dreta!'}</p>
      ${active?`<div class="journal-step"><span>${step} de ${total} reptes completats</span>
        <div class="journal-marks" aria-hidden="true">${Array.from({length:total},(_,i)=>i+1).map(n=>`<i class="${n<=step?'inked':''}">${icon(n<=step?'check':'leaf',17)}</i>`).join('')}</div></div>
        <button class="primary journal-continue" data-action="resume">Continua ${icon('arrow',19)}</button>`:''}
    </section>
    ${companions.length?`<section class="journal-party"><h3>Qui ve amb mi?</h3>
      <ul>${companions.map(id=>`<li><img src="${asset('illustrat/'+id+'.webp')}" alt="">${companionArt[id].name}</li>`).join('')}</ul></section>`:''}`
  const right=`
    <h3>Els meus segells <small>${completed} de ${entries.length}</small></h3>
    <div class="journal-seals">${entries.map(chapter=>{
      const sealed=earned(chapter)
      return `<figure class="seal ${sealed?'earned':''}">
        <div class="seal-portrait">${'portrait' in chapter?`<img src="${asset('illustrat/'+chapter.portrait+'.webp')}" alt="">`:icon(chapter.symbol,35)}
          <span class="seal-ink">${icon(sealed?'check':chapter.symbol,21)}</span>
        </div><figcaption>${sealed?chapter.seal:chapter.title}<small>${sealed?'Segell guanyat':'Segell per guanyar'}</small></figcaption>
      </figure>`
    }).join('')}</div>`
  return `<header class="journal-cover">
    <nav class="journal-nav" aria-label="Pàgines del quadern">
      <button data-action="journal-progress" aria-pressed="true">${icon('scroll',18)} El meu progrés</button>
      <button data-action="journal-map" aria-pressed="false">${icon('compass',18)} Mapa d’aventures</button>
    </nav>
    <button class="journal-close" data-action="resume" aria-label="${close}" title="${close}">${icon('close',21)}</button>
  </header>
  <div class="journal-binding">
    <div class="journal-leaf journal-left">${left}</div>
    <div class="journal-leaf journal-right">${right}</div>
  </div>`
}
