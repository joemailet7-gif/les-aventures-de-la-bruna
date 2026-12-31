import { installCompactChallenges } from './compact-challenges'
import { shopRoomMarkup } from './shop-room-markup'
import { glaArtPath, rocArtPath } from './companion-images'
import { mountMillRepair } from './mill-repair-panel'
import type { MillRepair, MillStation } from './mill-repair'
import { forestCipherPuzzle, forestLockPuzzle } from './lake-puzzles'
import { groveZones, modernRoute, type GroveId } from './grove-def'
import { grovePuzzle } from './grove-puzzle'
import { lightwood, lightwoodCount, lightwoodSeries } from './lightwood-def'
import { sharePage } from './cave-share'
import { mountGameLab } from './game-lab'
import { brunaFrame, brunaImagePath } from './bruna-appearance'
import { bindGameAssignmentMenu } from './game-assignment-menu'
import { prepareStorybook, storybookTitle } from './storybook-game'
import type { AdventureGameOptions } from './game-special'
import type { NewGameId } from './game-library'
import { shareCount, shareCounts } from './cave-share'
import { patternNames } from './garden-pattern'
import { isMusicChallenge, musicNotes } from './cave-music'
import { mazeBoard, mazeStart, mazeGoal, mazeStep, mazeNext } from './cave-maze'
import { wordLetters, wordPuzzles, wordValue } from './word-puzzles'
import { skatingWord, skatingWordLetters, skatingWordValue } from './skating-puzzles'
import { customWords, customWordLetters, customWordValue, type CustomWordKey } from './trial-serpent-puzzles'
import { isNewAdventure, newAdventures } from './new-adventures'
import { arcadeTitles, arcadeQuestion, type ArcadeRegion } from './regional-arcade'
import { arcadeChoices, arcadeEntries } from './arcade-catalog'
import { catalogCoin, roomInventory, shopCatalog, shopDirectory, type CatalogFilter } from './shop-catalog'
import { DecorRoom } from './decor-room'
import { decorSlots, emptyDecoration, type DecorItem, type DecorSlot } from './decor'
import { ShopWorld, type ShopStop } from './shop-world'
import { answerSeal, type SealState } from './answer-seal'
import { sudokuPage, sudokuPuzzle, sudokuCount, vegetables, vegetableImage, type SudokuPuzzle } from './sudoku'
import { towerRound, towerStack } from './tower'
import { ladderPage, mountLadder } from './ladder-ui'
import { bindFootballMeasure, footballRound, marcPortrait } from './football'
import { countingHands } from './counting-hands'
import { firefly } from './firefly'
import { orchard } from './orchard'
import { gameMenu, type MenuPage } from './game-menu'
import { setComparisonFlag } from './ambient-25d-config'
import { valleyCount, valleyStage, valleyStages, valleySteps, type SparkResponse } from './valley-mission'
import { mountValleySparks } from './valley-sparks-ui'
import { marketAmount, marketHint, marketPayment } from './market'
import { chapterPage, chapterTitles, piece } from './chapter-pages'
import { chapterSize, chapterStation, garden, workshop, type NewChapter } from './chapters'
import { regionIds, regions } from './regions'
import { shopTheme } from './shop-themes'
import { serpentChildArt } from './serpent-children'
import { AcornDrag } from './acorn-drag'
import { installPlacementDrag, placeUnique } from './placement-drag'
import { basketCounts, basketRounds, basketsReady } from './baskets'
import { journalPage } from './journal'
import { bindTrailMap, trailMap } from './trail-map'
import { mapLayout, mapTravelPoint, mapTravelStops } from './map-layout'
import { storyStages, type Stage } from './interstage'
import { asset } from './assets'
import { fieldCatalog, mountFieldGame, type FieldScope } from './field-interface'
import { type FieldAttempt, type FieldId } from './field-games'
import type { Place } from './land'
import { icon } from './icons'
import { challengeCount, type Activity } from './math'
import type { Progress } from './progress'
import { maxPrize, stats } from './progress'
import type { ValleyLine } from './valley-story'
import { bookMarkup, bookSpreads, mountAdventureBook, mountAdventureSpread, unlockedBookChapters, type BookChapter } from './adventure-book'
import { mountHillPuzzle } from './mill-hill-puzzle'
import type { MillHillProgress } from './mill-hill-progress'
import { mountMarketScale } from './market-scale-ui'
import { bernatPortraitUrl } from './bernat-model'
import { marketStages, marketSteps } from './market-mission'
import { adventureOrchard, orchardStages, orchardSteps } from './orchard-mission'
import type { DialogueLine } from './mission-system'

export const modes = ['loading','play','dialogue','roc-intro','marc-intro','marc-rescue','abril-intro','mountain-intro','festival-intro','hockey-intro','space-intro','skating-intro','trial-intro','serpent-intro','challenge','building','cross','chest','reward','wallet','cottage','decor-room','journal','travel','squirrel','baskets','basket-reward','sudoku','sudoku-reward','chapter','chapter-reward','field-game','pause','story','valley-book-prelude','film','error'] as const
export type Mode = typeof modes[number]
type RegionAction='stop'|'south'|'north'|'house'
const regionActions=['stop','south','north','house'] as const
type Callbacks = {
  menu:(action:string,value:string)=>void;
  wallet:()=>void; chest:()=>void; pause:()=>void; mute:()=>void; resume:()=>void;
  journal:(map?:boolean)=>void; journey:(place:Place)=>void;
  travel:(stage:Stage)=>void;
  regionAction:(action:RegionAction)=>void;
  arcade:(action:string,value:string)=>void;
  sudokuInput:(action:string,index:number)=>void;
  chapterInput:(action:string,value:string)=>void;
  skipTrial:()=>void;
  basketStart:()=>void; basketCheck:()=>void; basketMove:(id:number,to:number)=>void;
  start:()=>void; answer:(n:number)=>void; next:()=>void; joy:(x:number,y:number)=>void;
}
const $ = <T extends HTMLElement=HTMLElement>(root:ParentNode,selector:string) => root.querySelector<T>(selector)!

function bridgePieces(activity:Activity){
  const {from,change,operation}=activity.model
  return `<div class="campaign-bridge-deck"><span class="campaign-bridge-plank">${from}</span><b>${operation==='+'?'+':'−'}</b><span class="campaign-bridge-plank">${change}</span><b>=</b><span class="campaign-bridge-plank campaign-bridge-missing">?</span></div>`
}

export class UI {
  readonly host:HTMLElement
  readonly regionHost:HTMLElement
  private regionMarkers:Record<RegionAction,HTMLButtonElement>
  readonly modal:HTMLElement
  private marker:HTMLButtonElement
  private chestMarker:HTMLButtonElement
  private catalogScroll=0
  private fullscreen:HTMLButtonElement
  private toast:HTMLElement
  private toastTimer=0
  private lastFocus?:HTMLElement
  private currentMode:Mode='loading'
  private modalOpen=false
  private bookDispose?:()=>void
  private sharePlacements:number[]=[]
  private shareDestination=1
  private ribbonPicks:(number|undefined)[]=[undefined,undefined]
  private patternPicks:(number|undefined)[]=[undefined,undefined]
  private musicPicks:number[]=[]
  private musicLength=4
  private mazeVariant=0
  private mazePosition=mazeStart
  private wordPicks:number[]=[]
  private wordIndex=0
  private muted=false
  private joystickReset:()=>void=()=>{}
  private acornDrag:AcornDrag
  private shopWorld?:ShopWorld
  private decorRoom?:DecorRoom
  private bedroomPosition?:ReturnType<DecorRoom['position']>
  private shopPosition:ReturnType<ShopWorld['position']>|null=null
  constructor(private root:HTMLElement, private actions:Callbacks) {
    root.innerHTML=`
      <main class="game" data-mode="loading">
        <div class="sky" aria-hidden="true"><i></i><b></b></div>
        <div id="world" class="world">
          <button class="marker" type="button" hidden></button>
          <button class="marker chest-marker" type="button" aria-label="Ves al cofre de l’altra riba" hidden><span class="marker-dot">${icon('chest',16)}</span><span>Cofre</span></button>
        </div>
        <div class="world region-world" hidden></div>
        <header class="topbar">
          <div class="brand">
            <div class="crest">${icon('leaf',25)}</div>
            <div><span>LES AVENTURES DE</span><h1>la Bruna</h1></div>
          </div>
          <div class="location">${icon('compass',17)} <span>El bosc dels nombres</span></div>
          <div class="hud">
            <button class="score" type="button" aria-label="Obre el quadern d’aventures" title="Obre el quadern d’aventures" disabled>
              <span class="score-book">${icon('scroll',16)}</span>
              <div class="level" aria-label="Nivell 1"><span>1</span></div>
              <div class="xp"><span>0 XP</span><div class="xp-track"><i></i></div></div>
            </button>
            <button class="control coins" type="button" aria-label="Obre la cartera. 0 monedes" disabled>${icon('wallet',19)} <span>0</span></button>
            <button class="control atlas" type="button" aria-label="Obre el mapa" title="Obre el mapa" disabled>${icon('map',20)}</button>
            <button class="control mute" type="button" aria-label="Silencia el so" title="Silencia el so">${icon('sound',20)}</button>
            <button class="control pause" type="button" aria-label="Menú del joc" title="Menú del joc" disabled>${icon('pause',20)}</button>
            <button class="control fullscreen-corner" type="button" aria-label="Pantalla completa" hidden></button>
          </div>
        </header>
        <div class="test-session-label">Partida de prova</div>
        <div class="movement"><span>${icon('hand',17)} <span class="tip">Toca el camí per caminar</span></span></div>
        <div class="joystick" aria-label="Joystick tàctil"><i></i><b></b></div>
        <div class="toast" role="status" aria-live="polite"></div>
        <div class="overlay"><section class="panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" tabindex="-1"></section></div>
      </main>`
    this.host=$<HTMLElement>(root,'#world')
    this.regionHost=$(root,'.region-world')
    const marker=(action:RegionAction)=>{
      const button=document.createElement('button')
      button.className='marker region-marker'
      button.dataset.sign=action
      button.innerHTML='<span class="action-label"></span>'

      button.type='button'
      button.hidden=true
      button.onclick=()=>actions.regionAction(action)
      this.regionHost.append(button)
      return button
    }
    this.regionMarkers={stop:marker('stop'),north:marker('north'),south:marker('south'),house:marker('house')}
    $<HTMLButtonElement>(root,'.atlas').onclick=()=>actions.journal(true)
    this.modal=$(root,'.panel')
    installCompactChallenges(this.modal,root)
    this.fullscreen=$(root,'.fullscreen-corner')
    this.fullscreen.onclick=()=>void this.toggleFullscreen()
    this.updateFullscreen()
    document.addEventListener('fullscreenchange',()=>this.updateFullscreen())
    // A cross-origin link cannot carry browser fullscreen itself. Opt in only
    // when the portal explicitly reports that its source document was fullscreen.
    const launchParams=new URLSearchParams(location.search)
    if(launchParams.get('remena')==='1'&&launchParams.get('fullscreen')==='1'){
      // Consume the launch flag (also on reload/back); never re-enter after a voluntary exit.
      launchParams.delete('fullscreen')
      try{history.replaceState(history.state,'',location.pathname+(launchParams.size?'?'+launchParams.toString():'')+location.hash)}catch{}
      const restore=(event:Event)=>{
        if(!event.isTrusted)return
        root.removeEventListener('click',restore,true)
        // The explicit toggle remains in charge when it is the first click.
        if((event.target as Element|null)?.closest('.fullscreen-corner')||document.fullscreenElement||
          !document.fullscreenEnabled||typeof document.documentElement.requestFullscreen!=='function')return
        // Trusted click is the required user activation on touch and desktop.
        void document.documentElement.requestFullscreen().catch(()=>this.updateFullscreen())
      }
      root.addEventListener('click',restore,true)
    }
    this.acornDrag=new AcornDrag(this.modal,actions.basketMove)
    this.marker=$<HTMLButtonElement>(root,'.marker')
    this.chestMarker=$(root,'.chest-marker')
    this.toast=$(root,'.toast')
    $<HTMLButtonElement>(root,'.score').onclick=()=>actions.journal()
    $<HTMLButtonElement>(root,'.coins').onclick=actions.wallet
    this.chestMarker.onclick=()=>actions.journey('chest')
    $<HTMLButtonElement>(root,'.mute').onclick=actions.mute
    $<HTMLButtonElement>(root,'.pause').onclick=actions.pause
    this.marker.onclick=()=>actions.journey(this.marker.dataset.place as Place)
    installPlacementDrag(this.modal,[
      {source:'[data-action="word-pick"],[data-action="word-remove"]',target:'.word-slot,.word-tiles',
       canStart:source=>source.dataset.action==='word-pick'||(this.wordPicks[Number(source.dataset.value)]??-1)>=0,
       canDrop:(source,target)=>target.classList.contains('word-slot')||source.dataset.action==='word-remove',
       drop:(source,target)=>{
         const from=Number(source.dataset.value),id=source.dataset.action==='word-pick'?from:this.wordPicks[from]
         if(target.classList.contains('word-tiles'))this.wordRemove(from)
         else this.wordPick(id,Number(target.dataset.value))
       }},
      {source:'[data-action="pattern-pick"],[data-action="pattern-undo"]',target:'.pattern-slot',
       canStart:source=>source.dataset.action==='pattern-pick'||this.patternPicks[Number(source.dataset.value)]!==undefined,
       drop:(source,target)=>{
         const from=Number(source.dataset.value),to=Number(target.dataset.value)
         if(source.dataset.action==='pattern-pick')this.patternPick(from,to)
         else if(from!==to){[this.patternPicks[from],this.patternPicks[to]]=[this.patternPicks[to],this.patternPicks[from]];this.updatePattern()}
       }},
      {source:'[data-action="ribbon-pick"],[data-action="ribbon-remove"]',target:'.ribbon-slot,.ribbon-choices',
       canStart:source=>source.dataset.action==='ribbon-pick'||this.ribbonPicks[Number(source.dataset.value)]!==undefined,
       canDrop:(source,target)=>target.classList.contains('ribbon-slot')||source.dataset.action==='ribbon-remove',
       drop:(source,target)=>{
         const from=Number(source.dataset.value),to=Number(target.dataset.slot)
         if(source.dataset.action==='ribbon-pick'){this.ribbonPick(from,to);return}
         if(target.classList.contains('ribbon-choices')){this.ribbonRemove(from);return}
         if(from!==to&&to>=0&&to<2){[this.ribbonPicks[from],this.ribbonPicks[to]]=[this.ribbonPicks[to],this.ribbonPicks[from]];this.updateRibbons()}
       }},
      {source:'[data-action="share-bug"]',target:'.share-lantern',
       drop:(source,target)=>{
         const index=Number(source.dataset.value),destination=Number(target.dataset.value)
         if(index>=0&&index<this.sharePlacements.length&&(destination===1||destination===2)){
           this.shareDestination=destination;this.sharePlacements[index]=destination;this.updateShare()
         }
       }},
      {source:'[data-action="sudoku-seed"]',target:'[data-action="sudoku-cell"]:not([aria-disabled="true"])',
       drop:(source,target)=>{actions.sudokuInput('sudoku-seed',Number(source.dataset.index));actions.sudokuInput('sudoku-cell',Number(target.dataset.index))}},
      {source:'[data-action="coin"]',target:'.market-tray',
       canStart:source=>source.getAttribute('aria-pressed')!=='true',
       drop:source=>source.click()},
    ])
    this.modal.addEventListener('click',event=>{
      const btn=(event.target as HTMLElement).closest<HTMLButtonElement>('button')
      if(!btn || btn.disabled) return
      switch(btn.dataset.action) {
        case 'menu-book':case 'menu-field':case 'menu-field-play':case 'field-exit':case 'field-play':
          actions.menu(btn.dataset.action,btn.dataset.value??'');break
        case 'save':case 'restart':case 'restart-confirm':case 'menu-adventure':case 'adventure-continue':case 'adventure-new':case 'menu-games':case 'menu-back':case 'menu-controls':case 'menu-questions':case 'menu-mute':case 'menu-music':case 'menu-music-toggle':case 'menu-music-step':case 'menu-admin':case 'character-variant':case 'menu-admin-games':case 'menu-admin-music':case 'menu-options':case 'menu-catalog':case 'menu-bedroom':case 'lab-new':case 'lab-existing':case 'lightwood-enter':case 'test-start':case 'test-valley':case 'test-market':case 'test-completed':case 'test-exit':case 'story-intro':
          actions.menu(btn.dataset.action,btn.dataset.value??'');break
        case 'journal-progress':actions.journal(false);break
        case 'journal-map':actions.journal(true);break
        case 'travel':
          if(btn.classList.contains('route-stop')){
            const transition=btn.closest<HTMLElement>('.trail-window')!
            if(transition.dataset.selecting)return
            transition.dataset.selecting='true'
            btn.classList.add('route-pressed')
            window.setTimeout(()=>{
              if(btn.isConnected&&$(this.root,'.game').dataset.mode==='journal')actions.travel(btn.dataset.value as Stage)
            },matchMedia('(prefers-reduced-motion: reduce)').matches?0:240)
          }else actions.travel(btn.dataset.value as Stage)
          break
        case 'harvest-mark':this.markHarvest(btn);break
        case 'count-bug':btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-pressed')!=='true'));break
        case 'journey':actions.journey(btn.dataset.value as Place);break
        case 'share-lantern':this.chooseLantern(Number(btn.dataset.value));break
        case 'share-bug':this.placeFirefly(Number(btn.dataset.value));break
        case 'share-reset':this.sharePlacements.fill(0);this.updateShare();break
        case 'share-hint':$(this.modal,'.chapter-feedback').textContent='Reparteix les cuques una a una: una a cada fanalet, fins buidar la safata.';break
        case 'ribbon-pick':this.ribbonPick(Number(btn.dataset.value));break
        case 'ribbon-remove':this.ribbonRemove(Number(btn.dataset.value));break
        case 'ribbon-reset':this.ribbonPicks=[undefined,undefined];this.updateRibbons();break
        case 'pattern-pick':this.patternPick(Number(btn.dataset.value));break
        case 'pattern-undo':this.patternPicks[Number(btn.dataset.value)]=undefined;this.updatePattern();break
        case 'music-play':{
          // A short visible playing state also stops overlapping repeated starts.
          if(btn.dataset.playing==='true')break
          btn.dataset.playing='true';btn.setAttribute('aria-busy','true')
          window.setTimeout(()=>{if(btn.isConnected){delete btn.dataset.playing;btn.removeAttribute('aria-busy')}},Math.max(380,this.musicLength*380))
          actions.chapterInput('music-play','');break
        }
        case 'music-note':this.musicPick(Number(btn.dataset.value));actions.chapterInput('music-note',btn.dataset.value??'');break
        case 'music-clear':case 'music-reset':this.musicPicks=[];this.updateMusic();break
        case 'maze-hint':this.showMazeHint();break
        case 'maze-move':this.moveMaze(Number(btn.dataset.value));break
        case 'maze-reset':this.mazePosition=mazeStart;this.updateMaze();break
        case 'word-pick':this.wordPick(Number(btn.dataset.value));break
        case 'word-remove':this.wordRemove(Number(btn.dataset.value));break
        case 'rescue-step':this.rescueStep(btn);break
        case 'rescue-clear':this.clearRescue();break
        case 'adventure-answer': case 'tower-answer': case 'football-answer': case 'harvest-answer': case 'light':
          this.modal.querySelectorAll<HTMLButtonElement>('.chapter-options button').forEach(choice=>choice.setAttribute('aria-pressed',String(choice===btn)))
          this.setChapterSeal('ready',btn.dataset.value)
          break
        case 'chapter-check':
          btn.disabled=true
          actions.chapterInput('chapter-check',btn.dataset.value??'')
          break
        case 'shape': case 'turn': case 'turn-back': case 'shape-hint': case 'lab-repeat': case 'coin': case 'chapter-next':
          actions.chapterInput(btn.dataset.action,btn.dataset.value??'');break
        case 'shop-catalog':case 'arcade-machine':case 'shop-exit':
          this.shopWorld?.use(btn.dataset.action)
          break
        case 'decor-category':
        case 'decor-back':case 'decor-item':case 'decor-buy':case 'decor-confirm':case 'decor-cancel':case 'decor-shop':case 'decor-directory':case 'decor-next':case 'decor-prev':
          actions.arcade(btn.dataset.action,btn.dataset.value??'')
          break
        case 'room-door':
          this.walkToBedroomDoor()
          break
        case 'room-view':
          const wide=this.decorRoom?.toggleOverview()??false
          btn.setAttribute('aria-pressed',String(wide))
          btn.textContent=wide?'Vista propera':'Vista ampla'
          break
        case 'room-inventory':
          this.toggleBedroomInventory()
          break
        case 'room-leave':case 'room-select':case 'room-place':case 'room-light':
          actions.arcade(btn.dataset.action,btn.dataset.value??'')
          break
        case 'regional-answer':case 'regional-check':case 'regional-next':case 'arcade-room':case 'arcade-library':case 'arcade-select':case 'arcade-zone':
          actions.arcade(btn.dataset.action,btn.dataset.value??'');break
        case 'sudoku-seed':case 'sudoku-cell':case 'sudoku-check':case 'sudoku-hint':case 'sudoku-next':case 'sudoku-mode':case 'sudoku-repeat':case 'sudoku-reset':
          actions.sudokuInput(btn.dataset.action,Number(btn.dataset.index));break
        case 'basket-start':actions.basketStart();break
        case 'basket-check':actions.basketCheck();break
        case 'acorn':{
          const id=Number(btn.dataset.value)
          const from=Number(btn.dataset.from)
          const selected=this.modal.querySelector<HTMLButtonElement>('[data-action="acorn"][aria-pressed="true"]')
          if(from>=0 || this.modal.querySelectorAll('[data-action="basket-target"]').length===1) {
            actions.basketMove(id,from>=0?-1:0)
          } else {
            const toggled=selected===btn
            selected?.setAttribute('aria-pressed','false')
            btn.setAttribute('aria-pressed',String(!toggled))
            $(this.modal,'.basket-status').textContent=toggled?'Tria un aglà.':'Ara tria un cistell.'
          }
          break
        }
        case 'basket-target':{
          const selected=this.modal.querySelector<HTMLButtonElement>('[data-action="acorn"][aria-pressed="true"]')
          if(selected)actions.basketMove(Number(selected.dataset.value),Number(btn.dataset.value))
          else $(this.modal,'.basket-status').textContent='Primer tria un aglà de la reserva.'
          break
        }
        case 'start':actions.start();break
        case 'resume':actions.resume();break
        case 'answer':
          this.modal.querySelectorAll<HTMLButtonElement>('.answers button').forEach(choice=>choice.setAttribute('aria-pressed',String(choice===btn)))
          this.modal.dataset.selectedAnswer=btn.dataset.value
          $<HTMLButtonElement>(this.modal,'.answer-seal').outerHTML=answerSeal('bridge-check','ready')
          break
        case 'bridge-check':
          btn.disabled=true
          actions.answer(Number(this.modal.dataset.selectedAnswer))
          break
        case 'next':actions.next();break
        case 'chest':actions.chest();break
        case 'mute':actions.mute();break
        case 'reload':location.reload();break
        case 'hint':this.hint();break
      }
    })
    this.modal.addEventListener('keydown',event=>{
      if(event.key!=='Tab')return
      const nodes=Array.from(this.modal.querySelectorAll<HTMLElement>('button:not(:disabled), summary, [tabindex="0"]')).filter(o=>o.getClientRects().length)
      if(!nodes.length){event.preventDefault();return}
      const first=nodes[0], last=nodes.at(-1)
      if(event.shiftKey && (document.activeElement===first || document.activeElement===this.modal)){
        event.preventDefault()
        last?.focus()
      } else if(!event.shiftKey && document.activeElement===last){
        event.preventDefault()
        first.focus()
      }
    })
    this.installJoystick()
  }

  private installJoystick() {
    const base=$(this.root,'.joystick')
    const cap=$(base,'b')
    let pointer:number|undefined
    const move=(event:PointerEvent)=>{
      const rect=base.getBoundingClientRect()
      const x=event.clientX-rect.x-rect.width/2
      const y=event.clientY-rect.y-rect.height/2
      const n=Math.max(26,Math.hypot(x,y))
      cap.style.transform=`translate(${x/n*25}px,${y/n*25}px)`
      if(this.decorRoom)this.decorRoom.setJoystick(x/n,y/n)
      else if(this.shopWorld)this.shopWorld.setJoystick(x/n,y/n)
      else this.actions.joy(x/n,y/n)
    }
    const stop=()=>{
      if(pointer!==undefined && base.hasPointerCapture(pointer))base.releasePointerCapture(pointer)
      pointer=undefined
      cap.style.transform=''
      if(this.decorRoom)this.decorRoom.setJoystick(0,0)
      else if(this.shopWorld)this.shopWorld.setJoystick(0,0)
      else this.actions.joy(0,0)
    }
    this.joystickReset=stop
    base.addEventListener('pointerdown',event=>{
      if(pointer!==undefined) return
      pointer=event.pointerId
      base.setPointerCapture(pointer)
      move(event)
    })
    base.addEventListener('pointermove',event=>{if(event.pointerId===pointer)move(event)})
    base.addEventListener('pointerup',stop)
    base.addEventListener('pointercancel',stop)
    base.addEventListener('lostpointercapture',stop)
  }
  progress(p:Progress,earned=0) {
    const {xp,level,coins}=stats(p)
    this.muted=p.muted
    const levelNode=$(this.root,'.level')
    levelNode.setAttribute('aria-label',`Nivell ${level}`)
    $(levelNode,'span').textContent=String(level)
    $(this.root,'.xp span').textContent=`${xp} XP`
    $(this.root,'.xp-track i').style.width=`${xp>0&&xp%60===0?100:xp%60/60*100}%`
    this.updateWallet(coins,earned)
    const mute=$<HTMLButtonElement>(this.root,'.mute')
    mute.innerHTML=icon(p.muted?'mute':'sound',20)
    mute.setAttribute('aria-pressed',String(p.muted))
    mute.setAttribute('aria-label',p.muted?'Activa el so':'Silencia el so')
    mute.title=p.muted?'Activa el so':'Silencia el so'
    this.updatePanelMute()
  }
  private walletFlights:Animation[]=[]
  private updateWallet(total:number,earned:number) {
    for(const flight of this.walletFlights)flight.cancel()
    this.walletFlights=[]
    const wallet=$(this.root,'.coins')
    const count=$(wallet,'span')
    const update=(value:number)=>{
      count.textContent=String(value)
      wallet.setAttribute('aria-label',`Obre la cartera. ${value} ${value===1?'moneda':'monedes'}`)
    }
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    if(!earned||reduced){update(total);return}
    const end=$(wallet,'svg').getBoundingClientRect()
    const game=$(this.root,'.game')
    const coins=Array.from(this.modal.querySelectorAll<HTMLElement>('.prize-coin:not(.spent)')).reverse()
    update(total-earned)
    coins.slice(0,earned).forEach((coin,i)=>{
      const start=coin.getBoundingClientRect()
      const dx=start.left+start.width/2-end.left-end.width/2
      const dy=start.top+start.height/2-end.top-end.height/2
      const token=document.createElement('span')
      token.className='earned-coin'
      token.setAttribute('aria-hidden','true')
      token.innerHTML=icon('coin',32)
      token.style.left=`${end.left+end.width/2}px`
      token.style.top=`${end.top+end.height/2}px`
      game.append(token)
      coin.classList.add('departed')
      const flight=token.animate([
        {transform:`translate(${dx-17}px,${dy-17}px) scale(.72)`},
        {transform:`translate(${dx*.83-17}px,${dy*.72-51}px) scale(1.08)`,offset:.28},
        {transform:'translate(-17px,-17px) scale(.55)'},
      ],{duration:650,delay:i*160,easing:'ease-in-out',fill:'backwards'})
      this.walletFlights.push(flight)
      flight.oncancel=()=>token.remove()
      flight.onfinish=()=>{
        token.remove()
        update(total-earned+i+1)
        wallet.animate([{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:200})
      }
    })
    if(!this.walletFlights.length)update(total)
  }
  private prizeText(coins:number){
    return coins===0?'Cap moneda disponible':`${coins} ${coins===1?'moneda disponible':'monedes disponibles'}`
  }
  private prizeRow(coins:number){
    return `<div class="challenge-prize" role="status" aria-live="polite" aria-label="${this.prizeText(coins)}"><span class="prize-coins">
      ${Array.from({length:maxPrize},(_,i)=>`<span class="prize-slot" aria-hidden="true"><span class="prize-coin${i<maxPrize-coins?' spent':''}">${icon('coin',25)}</span></span>`).join('')}</span>
    </div>`
  }
  prize(coins:number){
    const row=this.modal.querySelector<HTMLElement>('.challenge-prize')
    if(!row)return
    row.setAttribute('aria-label',this.prizeText(coins))
    row.querySelectorAll<HTMLElement>('.prize-coin').forEach((coin,i)=>{
      const spent=i<maxPrize-coins
      if(spent&&!coin.classList.contains('spent')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const bounds=coin.getBoundingClientRect()
        const falling=coin.cloneNode(true) as HTMLElement
        falling.classList.add('falling-coin')
        falling.style.left=`${bounds.left}px`
        falling.style.top=`${bounds.top}px`
        $(this.root,'.game').append(falling)
        const animation=falling.animate([
          {transform:'translate(0,0) rotate(0)',opacity:1},
          {transform:'translate(9px,13px) rotate(35deg)',opacity:1,offset:.25},
          {transform:'translate(38px,230px) rotate(210deg) scale(.7)',opacity:0},
        ],{duration:660,easing:'cubic-bezier(.42,0,1,1)'})
        animation.onfinish=animation.oncancel=()=>falling.remove()
      }
      coin.classList.toggle('spent',spent)
    })
  }
  private updatePanelMute(){
    const button=this.modal.querySelector<HTMLButtonElement>('button[data-action="mute"]')
    if(!button)return
    const label=this.muted?'Activa el so':'Silencia el so'
    button.innerHTML=icon(this.muted?'mute':'sound',18)
    button.setAttribute('aria-label',label)
    button.title=label
    button.setAttribute('aria-pressed',String(this.muted))
  }

  setRegion(region:NewChapter|null) {
    this.host.style.visibility=region?'hidden':''
    this.regionHost.hidden=!region
    this.regionHost.classList.remove('lightwood-active')
    for(const action of regionActions)this.regionMarkers[action].hidden=true
    $(this.root,'.location span').textContent=region?regions[region].name:'El bosc dels nombres'
    const game=$(this.root,'.game')
    if(region)game.dataset.region=region
    else delete game.dataset.region
  }


  groveScene(id:GroveId){
    this.setRegion(null)
    this.host.style.visibility='hidden'
    this.regionHost.hidden=false
    $(this.root,'.location span').textContent=groveZones[id].title
    $(this.root,'.game').dataset.region=id
  }
  doorChallenge(index:number,validate:(answer:string)=>boolean,sound:(index:number)=>void){
    this.panel('bridge','La porta del bosc','<div class="lake-puzzle"></div>','lake-puzzle-panel',false)
    const board=$(this.modal,'.lake-puzzle')
    prepareStorybook(board,'door')
    if(index===0)forestCipherPuzzle(board,validate)
    else forestLockPuzzle(board,validate,sound)
  }
  showSkippedDoor(index:0|1){
    const puzzle=$(this.modal,'.lake-puzzle')
    puzzle.querySelectorAll<HTMLButtonElement>('button').forEach(button=>{button.disabled=true})
    if(index===1){
      $(puzzle,'.lock-board').dataset.unlocked='true'
      $(puzzle,'.lock-board').inert=true
      $(puzzle,'.lock-progress').textContent='Prova completada. El candau s’ha obert!'
    }else $(puzzle,'.storybook-feedback').textContent='Prova completada. Segueix la llum per començar.'
  }
  forestOpening(){
    const curtain=document.createElement('div')
    curtain.className='forest-opening'
    curtain.innerHTML='<span>LES AVENTURES DE LA BRUNA</span><strong>Comença l’aventura</strong>'
    $(this.root,'.game').append(curtain)
    return ()=>curtain.remove()
  }
  groveStory(title:string,lines:readonly {speaker:string;text:string}[],close:()=>void){
    this.panel('leaf',title,`<p class="grove-speaker"></p><p class="grove-line" aria-live="polite"></p>
      <nav><button class="secondary grove-skip" type="button">Salta el diàleg</button><button class="primary grove-next" type="button">Continua</button></nav>`,'grove-story',false)
    let index=0
    const speaker=$(this.modal,'.grove-speaker'),line=$(this.modal,'.grove-line'),next=$<HTMLButtonElement>(this.modal,'.grove-next')
    const render=()=>{
      speaker.textContent=lines[index].speaker
      line.textContent=lines[index].text
      next.textContent=index===lines.length-1?'Endavant':'Continua'
    }
    next.onclick=()=>{if(++index===lines.length)close();else render()}
    $<HTMLButtonElement>(this.modal,'.grove-skip').onclick=close
    render()
  }
  groveQuestion(id:GroveId,index:number,coins:number,validate:(answer:string)=>boolean){
    const objective=groveZones[id].objectives[index]
    this.panel('acorn',objective.title,`${this.prizeRow(coins)}<p class="storybook-inset">${objective.puzzle.instruction}</p>
      <div class="grove-board"></div><button class="secondary" data-action="resume" type="button">Torna al bosc</button>`,'grove-puzzle',false)
    grovePuzzle(id,index,$(this.modal,'.grove-board'),validate)
  }

  lightwoodScene(){
    this.setRegion(null)
    this.host.style.visibility='hidden'
    this.regionHost.hidden=false
    this.regionHost.classList.add('lightwood-active')
    $(this.root,'.location span').textContent=lightwood.title
    $(this.root,'.game').dataset.region=lightwood.id
  }
  lightwoodQuestion(index:number,variant:number,coins:number){
    const {title}=lightwood.objectives[index]
    const share=index===2
    this.shareDestination=1
    this.sharePlacements=Array(shareCount(variant)).fill(0)
    const count=lightwoodCount(variant),series=lightwoodSeries(variant),answer=index===0?count:series[3]
    const task=index===0?`<p class="lightwood-question-text">Quantes cuques fan llum a la vora del camí?</p>
      <div class="lightwood-bug-board" role="group" aria-label="Cuques per comptar">${Array.from({length:count},(_,i)=>`<button class="count-bug" data-action="count-bug" aria-label="Marca la cuca ${i+1}" aria-pressed="false">${firefly()}</button>`).join('')}</div>`:
      `<p class="lightwood-question-text">Quin nombre falta a la fila de fanalets?</p><div class="lantern-line" aria-label="Sèrie de fanalets">${series.map((n,i)=>`<span class="lantern glow-0">${i===3?'?':n}</span>`).join('')}</div>`
    const page=share?sharePage(variant):`<div class="chapter-scene firefly-garden ${index===0?'lightwood-count':'series-game'}">${task}
      <div class="chapter-options">${(index===0?[answer+1,answer-1,answer]:[answer-1,answer,answer+2]).map(n=>`<button type="button" data-action="light" data-value="${n}" aria-pressed="false">${n}</button>`).join('')}</div>
      <p class="chapter-feedback" role="status"></p><button class="chapter-exit lab-btn" data-action="resume">Torna al bosc</button></div>`
    this.panel('star',title,`<div class="native-storybook lightwood-quiz"><div>${storybookTitle('🏮',title,'Fanalet '+(index+1)+' de 3')}${this.prizeRow(coins)}</div>${page}</div>`,'chapter-panel',false)
    const game=$(this.modal,'.native-storybook')
    prepareStorybook(game,share?'share':index===1?'series':'light-count')
    const scene=$(game,'.chapter-scene'),exit=$(scene,'.chapter-exit')
    exit.textContent='Torna al bosc'
    const seal=answerSeal('chapter-check','waiting')
    if(share)$(scene,'.share-actions').insertAdjacentHTML('beforeend',seal)
    else{
      exit.remove()
      scene.insertAdjacentHTML('beforeend',`<footer class="lab-actions storybook-actions">${exit.outerHTML}${seal}</footer>`)
    }
  }
  lightwoodHint(hint:string){
    this.setChapterSeal('retry','',true)
    $(this.modal,'.chapter-feedback').textContent=hint
  }

  regionPosition(action:RegionAction,bounds:{x:number;y:number;width:number;height:number}|null,near=false,approach=false) {
    const marker=this.regionMarkers[action]
    marker.classList.toggle('passage-hit',approach)
    marker.dataset.near=String(near)
    marker.hidden=!bounds || (!near&&!approach) || bounds.x+bounds.width<=0 || bounds.x>=this.regionHost.clientWidth ||
      bounds.y+bounds.height<=0 || bounds.y>=this.regionHost.clientHeight
    if(!bounds||marker.hidden)return
    marker.style.setProperty('--x',`${bounds.x}px`)
    marker.style.setProperty('--y',`${bounds.y}px`)
    marker.style.width=`${bounds.width}px`
    marker.style.height=`${bounds.height}px`
  }

  millSpot(label:string|null){
    const marker=this.regionMarkers.stop
    marker.classList.toggle('mill-spot',label!==null)
    if(!label||marker.title===label)return
    marker.classList.remove('path-lantern-hit')
    marker.title=label
    marker.setAttribute('aria-label',label)
    $(marker,'.action-label').textContent=label
  }

  millPuzzle(heading:string,mill:MillRepair,station:MillStation,leave:()=>void,start:()=>void,correct:()=>void){
    this.panel('wheel',heading,'<div class="mill-puzzle"></div>','mill-repair-panel',false)
    mountMillRepair($(this.modal,'.mill-puzzle'),mill,station,leave,start,correct)
  }
  millHillPuzzle(mill:MillHillProgress,leave:()=>void,solved:()=>void,muted:boolean){
    this.panel('wheel','El taller del molí','<div class="mill-hill-panel"></div>','chapter-panel chapter-workshop',false)
    mountHillPuzzle($(this.modal,'.mill-hill-panel'),mill,leave,solved,muted,true)
  }
  marketScale(step:number,variant:number,onSubmit:(picks:number[],skipped?:boolean)=>boolean,onClose:()=>void,continuing=false){
    this.panel('scale','El carregament del mercat','<div class="market-scale-panel"></div>','chapter-panel chapter-market',false)
    mountMarketScale($(this.modal,'.market-scale-panel'),step,variant,onSubmit,onClose,continuing)
  }

  trialSkip(skip=this.actions.skipTrial){
    const button=document.createElement('button')
    button.type='button'
    button.className='trial-skip'
    button.textContent='Salta la prova'
    button.onclick=skip
    $(this.modal,'.panel-content').append(button)
  }
  trialComplete(skipped:boolean,keepSpace=false){
    const skip=this.modal.querySelector<HTMLButtonElement>('.trial-skip')
    if(skip&&keepSpace){
      skip.disabled=true
      skip.style.visibility='hidden'
    }else skip?.remove()
    if(skipped)this.notify('Prova completada.')
  }

  objective(_mode:Mode,progress:Progress,region:NewChapter|null,valleyMission=false) {
    if(!region)return
    const steps=progress[region]
    const total=chapterSize[region]
    const lamps=valleyMission?valleyCount(progress.garden,progress.story):0
    const marketMission=region==='market'?progress.marketMission:undefined
    const marketDone=marketMission?marketMission.solved>=marketSteps:steps>=total
    const orchardMission=region==='orchard'?adventureOrchard(progress.orchardMission,progress.orchard,progress.baskets):undefined
    const orchardDone=orchardMission?orchardMission.solved>=orchardSteps&&orchardMission.clueSeen:false
    {
      const pos=regionIds.indexOf(region)
      const following=regionIds[pos+1]
      const previous=regionIds[pos-1]
      const basketsPending=region==='orchard'&&!orchardMission&&steps===total&&progress.baskets<basketRounds.length
      const northLocked=marketMission?!marketDone:orchardMission?!orchardDone:steps<total||basketsPending
      const marketStage=marketMission&&!marketDone?marketStages[Math.floor(marketMission.solved/3)]:undefined
      const orchardStage=orchardMission&&!orchardDone?orchardStages[Math.min(2,Math.floor(orchardMission.solved/2))]:undefined
      const labels={stop:valleyMission?'Fanalet del camí':marketStage?marketStage.title:orchardStage?orchardStage.title:basketsPending?'El berenador dels conills':steps===total?'':regions[region].stops[chapterStation(steps)],south:previous?'Torna enrere':'Torna al bosc',north:northLocked?'Camí tancat':following?regions[following].name:'Obre el mapa',house:'Entra a la botiga'}
      const signs={south:'Inici del camí',north:valleyMission&&!northLocked?'Cartell de la lluna · Segueix el camí':marketMission&&marketDone?'Cartell de l’aglà · Segueix el camí':orchardMission&&orchardDone?'Cartell de la pilota · Segueix el camí':'Segueix el camí',stop:region==='football'?'L’escala d’en Marc':valleyMission?valleyStages[valleyStage(lamps)].title:marketStage?`${marketStage.title} · ${(marketMission!.solved%3)+1}/3`:orchardStage?(orchardMission!.solved>=orchardSteps?orchardStage.title:`${orchardStage.title} · ${(orchardMission!.solved%2)+1}/2`):basketsPending?'Els cistells de la Gla':`Pedra ${chapterStation(steps)+1} · ${steps%2+1}/2`,house:'Botiga del camí'}
      for(const action of regionActions){
        const button=this.regionMarkers[action]
        const label=[signs[action],labels[action]].filter(Boolean).join(' · ')
        button.setAttribute('aria-label',label)
        button.title=label
        button.classList.toggle('path-lantern-hit',action==='stop'&&region!=='football'&&!basketsPending&&!marketStage&&!orchardStage)
        button.classList.toggle('mill-spot',action==='stop'&&(region==='football'||!!marketStage||!!orchardStage))
        $(button,'.action-label').textContent=action==='stop'?(region==='football'?labels.stop:valleyMission?'✦ Comparteix la llum':marketStage?`⚖️ ${marketStage.title}`:orchardStage?`🥕 ${orchardStage.title}`:basketsPending?'Toca per començar':`Juga al repte ${chapterStation(steps)+1}`):action==='south'?'👆 Toca per tornar':action==='north'?(northLocked?'🔒 Camí tancat':'👆 Toca per avançar'):'👆 Entra a la botiga'
      }
    }
  }

  mode(mode:Mode) {
    if(mode!=='story'&&mode!=='pause'){this.bookDispose?.();this.bookDispose=undefined}
    if(mode!=='baskets')this.acornDrag.reset()
    if(mode!=='cottage')this.stopShop()
    if(mode!=='decor-room')this.stopDecorRoom()
    this.currentMode=mode
    const game=$(this.root,'.game')
    game.dataset.mode=mode
    const veil=game.querySelector<HTMLElement>('.journey-veil')
    if(veil&&(mode==='cross'||mode==='play'||mode==='error')){
      veil.dataset.leaving='true'
      window.setTimeout(()=>veil.remove(),510)
    }
    const modal=!['play','cross','building','valley-book-prelude'].includes(mode)
    const blocked=modal||mode==='valley-book-prelude'
    game.classList.toggle('dialog-open',modal)
    const overlay=$(this.root,'.overlay')
    overlay.inert=!modal
    overlay.setAttribute('aria-hidden',String(!modal))
    this.host.inert=blocked
    this.regionHost.inert=blocked
    this.root.querySelectorAll<HTMLButtonElement>('.hud button:not(.fullscreen-corner)').forEach(button=>button.inert=blocked)
    $<HTMLButtonElement>(this.root,'.pause').disabled=mode==='loading'||mode==='error'
    $<HTMLButtonElement>(this.root,'.score').disabled=mode==='loading'||mode==='error'||mode==='building'
    $<HTMLButtonElement>(this.root,'.atlas').disabled=$<HTMLButtonElement>(this.root,'.score').disabled
    $<HTMLButtonElement>(this.root,'.coins').disabled=mode!=='play'&&mode!=='cross'
    if(modal) {
      this.joystickReset()
      if(!this.modalOpen) this.lastFocus=document.activeElement instanceof HTMLElement?document.activeElement:undefined
      this.modal.focus({preventScroll:true})
    } else if(this.modalOpen) {
      this.lastFocus?.focus({preventScroll:true})
    }
    this.modalOpen=modal
  }

  position(place:Place,point:{x:number;y:number},show:boolean,near=false,actionLabel?:string) {
    const marker=place==='chest'?this.chestMarker:this.marker
    const visible=show && ['play','cross'].includes(this.currentMode) &&
      point.x>-44 && point.x<this.host.clientWidth+44 && point.y>-24 && point.y<this.host.clientHeight+44
    marker.hidden=!visible || (marker===this.marker&&(place==='bridge'||place==='garden')&&!near)
    marker.classList.toggle('near',near)
    if(!visible)return
    if(marker===this.marker && marker.dataset.place!==place) {
      const name=place==='bridge'?'Repara el pont':place==='chest'?'Cofre':place==='garden'?'Final del camí · Comença l’aventura':place==='workshop'?'Taller':place==='market'?'Mercat':'Prova dels cistells · La Gla'
      const glyph=place==='bridge'?icon('bridge',16):icon(place==='chest'?'chest':place==='garden'?'compass':place==='workshop'?'wheel':place==='market'?'basket':'acorn',16)
      marker.dataset.place=place
      const physical=place==='bridge'||place==='garden'
      marker.classList.toggle('scenery-hit',physical)
      marker.innerHTML=physical?`<span class="action-label">${place==='bridge'?'👆 Toca el carretó de taulons':'👆 Toca per començar l’aventura'}</span>`:`<span class="marker-dot">${glyph}</span><span>${name}</span>`
      marker.setAttribute('aria-label',place==='bridge'?'Carretó de taulons · Repara el pont':place==='chest'?'Ves al cofre, a l’altra banda del pont':place==='garden'?'Final del camí · Comença l’aventura':place==='workshop'?'Ves al taller, al bosc':place==='market'?'Ves al mercat, al bosc':'Ves amb la Gla, al bosc')
    }
    if(actionLabel){
      const label=marker.querySelector('.action-label')
      if(label&&label.textContent!==actionLabel)label.textContent=actionLabel
    }
    marker.style.setProperty('--x',`${point.x}px`)
    marker.style.setProperty('--y',`${point.y}px`)
  }

  journal(progress:Progress,map:boolean,region:Stage|null,fromMenu:boolean) {
    this.acornDrag.reset()
    this.stopShop()
    this.stopDecorRoom()
    this.modal.className=map?'panel route-panel':'panel journal-panel'
    this.modal.innerHTML=journalPage(progress,map,region,fromMenu)
    this.modal.scrollTop=0
    if(map){this.clearNotice();bindTrailMap(this.modal)}
  }
  travel(progress:Progress,from:Stage,to:Stage,arrive:()=>void){
    const stops=mapTravelStops(mapLayout(storyStages(progress)).stops,from,to)
    if(stops.length<2){requestAnimationFrame(arrive);return}
    this.clearNotice()
    this.modal.className='panel route-panel'
    this.modal.innerHTML=trailMap(progress,from,{target:to,going:true})
    this.modal.scrollTop=0
    const {center,token}=bindTrailMap(this.modal)
    const sprite=$<HTMLImageElement>(token,'img')
    const motion=matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration=motion?300:Math.min(3900,1700+stops.length*300)
    const start=performance.now()
    const frame=(now:number)=>{
      if(!token.isConnected)return
      const t=Math.min(1,(now-start)/duration)
      const [x,y]=mapTravelPoint(stops,t)
      token.style.setProperty('--x',`${x}%`)
      token.style.setProperty('--y',`${y}px`)
      center(y)
      if(!motion){
        const [nextX,nextY]=mapTravelPoint(stops,Math.min(1,t+.012))
        const chartWidth=token.parentElement?.clientWidth||400
        const sideways=(nextX-x)*chartWidth/100,vertical=nextY-y
        // Tram lateral: perfil de costat (esquerra = mirall); tram vertical: d'esquena o de cara
        const horizontal=Math.abs(sideways)>Math.abs(vertical)*.45
        const facing=horizontal?6:vertical<0?4:0
        token.style.setProperty('--flip',horizontal&&sideways<0?'-1':'1')
        const src=brunaImagePath(brunaFrame(facing,(now-start)/1000))
        if(sprite.getAttribute('src')!==src)sprite.src=src
      }
      if(t<1)requestAnimationFrame(frame)
      else this.arriveWithFade(arrive,motion)
    }
    requestAnimationFrame(frame)
  }

  private arriveWithFade(arrive:()=>void,reduced:boolean){
    if(reduced){arrive();return}
    const veil=document.createElement('div')
    veil.className='journey-veil'
    veil.setAttribute('aria-hidden','true')
    $(this.root,'.game').append(veil)
    window.setTimeout(arrive,290)
  }

  squirrel(index:number) {
    this.panel('acorn','Els cistells de l’esquirol',`
      <div class="squirrel-talk"><img src="${glaArtPath()}" alt=""><div>
      <p class="speaker">La Gla, l’esquirola</p>
      <p>${index?'Encara tenim cistells per preparar. Hi tornem?':'Bruna! He perdut de vista en Roc. Li estava preparant el berenar. M’ajudes amb els cistells?'}</p>
      <button class="primary" data-action="basket-start">${index?'Continua':'Preparem el berenar'} ${icon('arrow',19)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div></div>`, 'squirrel-panel')
  }
  baskets(index:number,placements:readonly number[],coins:number,practice=false,adventure=false) {

    const round=basketRounds[index]
    this.panel('acorn',round.title,`<div class="basket-storybook">
      <div>${storybookTitle('🌰',adventure?'Els aglans perduts':round.title,adventure?'La cruïlla dels roures · Repte 1':`Cistells · Repte ${index+1} de ${basketRounds.length}`)}${this.prizeRow(coins)}</div>
      <p class="storybook-inset basket-instruction">${round.instruction}</p><div class="basket-board"></div>
      <p class="basket-status" role="status" tabindex="-1"></p>
      <div class="basket-confirm lab-actions storybook-actions">
        <div class="basket-support"><button class="lab-btn" data-action="resume">${practice?'Tots els jocs':adventure?'Torna al bosc':'Torna a l’hort'}</button></div>
        ${answerSeal('basket-check','waiting')}
      </div>
      </div>`,'basket-panel')
    prepareStorybook($(this.modal,'.basket-storybook'),'baskets')
    const basketHint=document.createElement('button')
    basketHint.type='button';basketHint.className='lab-btn';basketHint.dataset.compactHint='';basketHint.textContent='Pista'
    basketHint.onclick=()=>{$(this.modal,'.basket-status').classList.add('basket-hint');$(this.modal,'.basket-status').textContent='💡 '+basketRounds[index].hint}
    $(this.modal,'.basket-support').append(basketHint)
    this.trialSkip()
    this.updateBaskets(index,placements)
  }
  updateBaskets(index:number,placements:readonly number[],moved?:number) {
    this.acornDrag.reset()
    const round=basketRounds[index]
    const restoreFocus=this.modal.contains(document.activeElement)
    const counts=basketCounts(placements,round.targets.length)
    const names=['Cistell marró','Cistell blau']
    const acorns=(where:number)=>placements.map((at,id)=>at===where?
      `<button class="acorn-piece" data-action="acorn" data-from="${at}" data-value="${id}" aria-pressed="false" aria-label="${at<0?'Tria':'Torna a la reserva'} l’aglà ${id+1}"><span class="acorn-art" aria-hidden="true"></span></button>`:'').join('')
    $(this.modal,'.basket-board').innerHTML=`<div class="acorn-stock" data-drop="-1" data-stock="${round.stock}"><div class="stock-label"><strong>Reserva</strong><span>${placements.filter(x=>x===-1).length}</span></div><div class="acorn-row">${acorns(-1)}</div></div>
      <div class="basket-trays">${round.targets.map((_,i)=>`<div class="basket-tray basket-${i}" data-drop="${i}">
      <button data-action="basket-target" data-value="${i}" aria-label="Posa l’aglà al ${names[i].toLowerCase()}">${icon('basket',21)} <strong>${names[i]}</strong> <span>${counts[i]}</span></button>
      <div class="woven-basket"><i class="basket-handle" aria-hidden="true"></i><div class="acorn-row">${acorns(i)}</div></div></div>`).join('')}</div>`
    const piece=moved===undefined?null:this.modal.querySelector<HTMLButtonElement>(`[data-action="acorn"][data-value="${moved}"]`)
    if(piece) {
      piece.classList.add('acorn-arrived')
      piece.closest('[data-drop]')?.classList.add('acorn-catch')
      if(restoreFocus)piece.focus({preventScroll:true})
    }
    const ready=basketsReady(index,placements)
    this.setBasketSeal(ready?'ready':'waiting')
    $(this.modal,'.basket-status').classList.remove('basket-hint')
    $(this.modal,'.basket-status').textContent=ready?'Toca «Comprova la resposta» quan ho tinguis.':round.targets.length===1?
      'Arrossega un aglà al cistell o toca’l.':'Reparteix els aglans de la reserva entre els cistells.'
  }
  private setBasketSeal(state:SealState,locked=false){
    const current=$<HTMLButtonElement>(this.modal,'.answer-seal')
    if(current.dataset.sealState!==state)current.outerHTML=answerSeal('basket-check',state,locked)
  }
  basketHint(index:number) {
    this.setBasketSeal('retry',true)
    const feedback=$(this.modal,'.basket-status')
    feedback.classList.add('basket-hint')
    feedback.textContent='💡 Pista · '+basketRounds[index].hint
    this.focusBasketResult()
  }
  completeBasket(index:number,reward:string,adventure=false){
    this.acornDrag.reset()
    for(const button of $(this.modal,'.basket-board').querySelectorAll('button'))button.disabled=true
    $(this.modal,'.basket-status').textContent='Cistells preparats!'+reward
    this.setBasketSeal('stamped')
    const last=index+1===basketRounds.length
    if(adventure){$(this.modal,'.basket-support').replaceChildren();return}
    $(this.modal,'.basket-support').innerHTML=`<button class="primary" data-action="basket-start">${last?'Veure el berenar':'Següent repte'} ${icon('arrow',17)}</button>`
  }
  focusBasketResult(){
    $(this.modal,'.basket-status').focus({preventScroll:true})
  }
  sudoku(puzzle:SudokuPuzzle,draft:readonly number[],selected:number,arcade=false,coins?:number,practice=false,round=0){
    const heading='Sudoku de verdures'
    this.panel('carrot',heading,`${coins===undefined?'':this.prizeRow(coins)}<div class="sudoku-storybook">
      <div class="sudoku-intro">${storybookTitle('🧩',heading,practice?'Repte de lògica':arcade?'Recreativa · Ronda '+(round+1):'Repte '+(puzzle.size===3?1:2)+' de '+sudokuCount)}<p class="sudoku-rule">Una verdura de cada tipus a cada fila i columna.</p></div>
      <div class="sudoku-game">${sudokuPage(puzzle,draft,selected,'',-1,'playing',arcade,practice)}</div></div>`,'chapter-panel sudoku-panel',false)
    prepareStorybook($(this.modal,'.sudoku-storybook'),'sudoku')
    this.trialSkip()
  }
  selectSudokuSeed(index:number){
    for(const seed of this.modal.querySelectorAll<HTMLButtonElement>('[data-action="sudoku-seed"]')){
      seed.setAttribute('aria-pressed',String(Number(seed.dataset.index)===index))
    }
  }
  updateSudoku(puzzle:SudokuPuzzle,draft:readonly number[],selected:number,feedback:string,hint:number,action:string,index:number,arcade=false,practice=false){
    const game=$(this.modal,'.sudoku-game')
    const scroll=this.modal.scrollTop
    game.innerHTML=sudokuPage(puzzle,draft,selected,feedback,hint,action==='sudoku-check'?'retry':'playing',arcade,practice)
    const selector=`[data-action="${action}"]`+(Number.isFinite(index)?`[data-index="${index}"]`:'')
    game.querySelector<HTMLButtonElement>(selector)?.focus({preventScroll:true})
    this.modal.scrollTop=scroll
  }
  completeSudoku(puzzle:SudokuPuzzle,draft:readonly number[],selected:number,arcade=false,missionCoins?:number,practice=false,skipped=false){
    const scroll=this.modal.scrollTop
    $(this.modal,'.sudoku-game').innerHTML=sudokuPage(puzzle,draft,selected,skipped?'Prova completada.':arcade||practice?
      'Tauler resolt!':
      `Les verdures han crescut! +${missionCoins??3} ${(missionCoins??3)===1?'moneda':'monedes'} i +10 XP.`,-1,'complete',arcade,practice)
    this.modal.scrollTop=scroll
  }
  focusSudokuResult(){
    $(this.modal,'.sudoku-status').focus({preventScroll:true})
  }
  sudokuReward(level:number,variant:number,already=false){
    const {size,solution}=sudokuPuzzle(level,variant)
    this.panel('carrot',already?'Els bancals ja són plens!':'Les verdures han crescut!',`
      <div class="sudoku-bed sudoku-grown" data-size="${size}" aria-label="Bancal completat">
        ${solution.map((n,i)=>`<span style="--grow-delay:${i*38}ms" title="${vegetables[n].name}">${vegetableImage(n)}</span>`).join('')}
      </div>
      ${already?'': '<p>Has guanyat 3 monedes i 10 XP.</p>'}
      <div class="basket-actions">${level+1<sudokuCount?`<button class="primary" data-action="sudoku-next">Bancal de 4 × 4 ${icon('arrow',18)}</button>`:''}
        <button class="${level+1<sudokuCount?'secondary':'primary'}" data-action="resume">Torna a l’hort</button></div>`,'reward-panel')
  }

  basketReward(progress:Progress,closePreview?:()=>void){
    this.panel('star','Retrobar-se fa venir gana!',`
      <div class="story-reunion" aria-hidden="true"><img src="${rocArtPath()}" alt=""><img src="${glaArtPath()}" alt=""></div>
      <p>«Roc! Et buscava!» La Gla li ensenya els cistells. «I pel camí he fet el berenar.»</p>
      <p>Recorden una caseta a la vora d’un llac. «Anem-hi plegats», diu la Bruna.</p>
      ${closePreview?'':`<div class="reward-row"><span>${icon('coin',23)} +15 monedes</span><span>${icon('star',22)} Nivell ${stats(progress).level}</span></div>`}
      <button class="primary story-reunion-continue" ${closePreview?'':'data-action="resume"'}>Continuem plegats ${icon('arrow',18)}</button>`,'reward-panel')
    if(closePreview)$<HTMLButtonElement>(this.modal,'.story-reunion-continue').onclick=closePreview
  }

  private ladderRetry?:()=>void
  ladder(index:number,coins:number,knock:()=>void){
    this.panel('ball','L’escala d’en Marc',`
      <div class="ladder-head">Parada ${1+Math.floor(index/2)} · Repte ${1+index%2} de 2 ${this.prizeRow(coins)}</div>
      <div class="chapter-scene ladder-game">${ladderPage(index)}
        <footer><button class="chapter-exit" data-action="resume">Torna al camí</button>
        ${answerSeal('chapter-check','waiting')}<button class="ladder-hint">Una pista</button></footer>
      </div>`,'chapter-panel ladder-panel',false)
    this.ladderRetry=mountLadder($(this.modal,'.ladder-game'),index,
      value=>this.setChapterSeal(value?'ready':'waiting',value),knock)
    this.trialSkip()
  }

  chapter(chapter:NewChapter,index:number,coins:number,variant:number,heading=chapterTitles[chapter],arcadeRound?:number,melodyLength=4,practice=false) {
    this.wordPicks=[]
    this.ribbonPicks=[undefined,undefined]
    this.shareDestination=1
    this.sharePlacements=Array(shareCount(variant)).fill(0)
    this.patternPicks=[undefined,undefined]
    this.musicPicks=[]
    this.musicLength=melodyLength
    this.mazePosition=mazeStart
    this.mazeVariant=variant
    this.wordIndex=chapter==='skating'?-1:chapter==='trial'?-2:chapter==='serpent'?-3:index
    const page=chapterPage(chapter,index,variant,melodyLength)
    if(chapter==='words')this.clearNotice()
    if(chapter==='words'||chapter==='workshop'||chapter==='football'||chapter==='market'||chapter==='mountain'||(chapter==='garden'&&[1,2,4,5].includes(index))||(chapter==='caves'&&index===3)||isMusicChallenge(chapter,index)){
      this.storybookChapter(chapter,index,coins,heading,arcadeRound,practice,page,variant)
      return
    }
    this.panel(regions[chapter].symbol,heading,
      `<p class="chapter-counter">${arcadeRound===undefined?'Parada '+(chapterStation(index)+1)+' · Repte '+(index%2+1)+' de 2':'Recreativa · Ronda '+(arcadeRound+1)}</p>${this.prizeRow(coins)}${page}`,
      `chapter-panel chapter-${chapter}`,false)
    for(const choice of this.modal.querySelectorAll('.chapter-options button'))choice.setAttribute('aria-pressed','false')
    $(this.modal,'.chapter-feedback').insertAdjacentHTML('beforebegin',answerSeal('chapter-check','waiting'))
   }

  private storybookChapter(chapter:NewChapter,index:number,coins:number,heading:string,arcadeRound:number|undefined,practice:boolean,page:string,variant:number){
    const shapes=chapter==='workshop'
    const kind=shapes?'shapes':chapter==='words'?'words':chapter==='football'?'measure':chapter==='market'?'market':chapter==='mountain'?'multiple':chapter==='garden'?(index===1||index===2?'pattern':'series'):chapter==='caves'&&index===3?'share':'music'
    const symbols={words:'Aa',shapes:'🔶',measure:'📏',market:'🪙',pattern:'🏮',series:'🏮',share:'🐞',music:'♫',multiple:'🎒'}
    const name=shapes?'Formes i girs':kind==='measure'?'Mesura la distància':kind==='share'?'Reparteix per igual':kind==='market'?'Paga amb monedes':kind==='words'?'Ordena les lletres':kind==='music'?'Memòria musical':kind==='pattern'?'Completa el patró':kind==='series'?'Sèries de nombres':kind==='multiple'?'Pregunta amb opcions':heading
    const context=practice?'Espai de proves · '+(shapes?index+1:1):
      arcadeRound===undefined?'Parada '+(chapterStation(index)+1)+' · Repte '+(index%2+1)+' de 2':'Recreativa · Ronda '+(arcadeRound+1)
    this.panel('star',name,`<div class="native-storybook"><div>${storybookTitle(symbols[kind],name,context)}${!practice||!shapes?this.prizeRow(coins):''}</div>${page}</div>`,`chapter-panel chapter-${chapter}`,false)
    const game=$(this.modal,'.native-storybook')
    prepareStorybook(game,kind)
    const scene=$(game,'.chapter-scene')
    if(practice)scene.dataset.practice='true'
    const exit=$(scene,'.chapter-exit')
    exit.textContent=practice&&shapes?'Tots els jocs':practice||arcadeRound!==undefined?'Torna als jocs':'Torna al camí'
    const seal=answerSeal('chapter-check','waiting')
    if(shapes){
      exit.classList.add('lab-btn')
      exit.remove()
      scene.insertAdjacentHTML('beforeend',`<footer class="lab-actions storybook-actions">${exit.outerHTML}${seal}${practice?'<button type="button" class="lab-btn" data-action="lab-repeat">Un altre repte →</button>':''}</footer>`)
    }else if(kind==='music')$(scene,'.music-actions').insertAdjacentHTML('beforeend',seal)
    else if(kind==='share')$(scene,'.share-actions').insertAdjacentHTML('beforeend',seal)
    else{
      exit.classList.add('lab-btn')
      exit.remove()
      scene.insertAdjacentHTML('beforeend',`<footer class="lab-actions storybook-actions">${exit.outerHTML}${seal}</footer>`)
    }
    if(kind==='words'||kind==='music'||kind==='pattern'||kind==='market'||kind==='series'||kind==='multiple'){
      const hint=document.createElement('button')
      hint.type='button';hint.className='lab-btn';hint.dataset.compactHint='';hint.textContent='Vull una pista'
      hint.onclick=()=>{$(scene,'.chapter-feedback').textContent=kind==='words'?wordPuzzles[index].hint:kind==='market'?marketHint(index,0,1):kind==='pattern'?'Mira els tres primers fanalets: el mateix grup es torna a repetir.':kind==='series'?garden[index].hint:kind==='multiple'?newAdventures.mountain[index].hint:'Torna a escoltar la melodia i fixa’t en l’ordre dels sons.'}
      $(scene,'.storybook-actions').append(hint)
    }
    this.trialSkip()
    if(kind==='measure'){
      const hint=document.createElement('button')
      hint.className='lab-btn'
      hint.dataset.compactHint=''
      hint.textContent='Una pista'
      hint.onclick=()=>{$(scene,'.chapter-feedback').textContent=footballRound(index,variant).hint}
      $(scene,'.storybook-actions').append(hint)
    }
    if(kind==='measure')bindFootballMeasure(scene,value=>{
      this.setChapterSeal('ready',String(value))
      $(scene,'.chapter-feedback').textContent=''
    })
  }
  showShapeHint(){
    $(this.modal,'#turn-guide').textContent='Fixa’t cap on apunta cada costat de la plantilla.'
  }
  specialChapter(chapter:NewChapter,id:NewGameId,coins:number,options:AdventureGameOptions,onExit:()=>void){
    this.panel(regions[chapter].symbol,chapterTitles[chapter],
      `${this.prizeRow(coins)}<div class="special-chapter"></div>`,
      `chapter-panel chapter-${chapter} game-menu lab-game`,false)
    mountGameLab($(this.modal,'.special-chapter'),id,onExit,options)
  }
  private ribbonPick(color:number,slot=this.ribbonPicks.indexOf(undefined)){
    if(!Number.isInteger(color)||color<0||color>1||!Number.isInteger(slot)||slot<0||slot>=2)return
    this.ribbonPicks[slot]=color;this.updateRibbons()
  }
  private ribbonRemove(slot:number){
    if(!Number.isInteger(slot)||slot<0||slot>=2||this.ribbonPicks[slot]===undefined)return
    this.ribbonPicks[slot]=undefined;this.updateRibbons()
  }
  private updateRibbons(){
    const cones=!!this.modal.querySelector('.cone-game')
    const skating=!!this.modal.querySelector('.skating-dance'),trial=!!this.modal.querySelector('.trial-pattern')
    const symbols=trial?['📐','🪵']:skating?['🌀','⭐']:['🎀','🎀']
    const names=trial?['Rampa','Tronc']:skating?['Gir','Salt']:['Rosa','Blau']
    this.modal.querySelectorAll<HTMLElement>('.ribbon-slot').forEach((slot,i)=>{
      const color=this.ribbonPicks[i]
      slot.innerHTML=color===undefined?'?':cones?'<i class="cone-shape" aria-hidden="true"></i>':symbols[color]
      slot.className=`ribbon-piece ribbon-slot ${color===undefined?'':`color-${color}`}`
      const name=cones?(color===undefined?'Con pendent':color===0?'Con blau':'Con groc'):(color===undefined?'Posició pendent':names[color])
      slot.setAttribute('aria-label',color===undefined?name:`${name}. Toca per treure aquesta peça.`)
    })
    this.setChapterSeal(this.ribbonPicks.every(value=>value!==undefined)?'ready':'waiting',this.ribbonPicks.join(''))
    $(this.modal,'.chapter-feedback').textContent=''
  }
  private chooseLantern(destination:number){
    if(destination!==1&&destination!==2)return
    this.shareDestination=destination
    this.updateShare()
  }
  private placeFirefly(index:number){
    if(!Number.isInteger(index)||index<0||index>=this.sharePlacements.length)return
    this.sharePlacements[index]=this.sharePlacements[index]===this.shareDestination?0:this.shareDestination
    this.updateShare()
  }
  private updateShare(){
    const counts=shareCounts(this.sharePlacements)
    this.modal.querySelectorAll<HTMLButtonElement>('.share-lantern').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.value)===this.shareDestination)))
    this.modal.querySelectorAll<HTMLButtonElement>('.share-bug').forEach((btn,i)=>{
      const group=this.sharePlacements[i]
      btn.className=`share-bug ${group===1?'in-blue':group===2?'in-pink':''}`
      btn.setAttribute('aria-label',`Cuca ${i+1}, ${group===1?'fanalet blau':group===2?'fanalet rosa':'lliure'}`)
    })
    for(const jar of this.modal.querySelectorAll<HTMLElement>('.share-jar-lights')){
      const count=jar.closest('.blue')?counts.blue:counts.pink
      jar.innerHTML=Array.from({length:count},()=>'<i></i>').join('')
    }
    $(this.modal,'.share-blue').textContent=`${counts.blue} ${counts.blue===1?'cuca':'cuques'}`
    $(this.modal,'.share-pink').textContent=`${counts.pink} ${counts.pink===1?'cuca':'cuques'}`
    $(this.modal,'.share-status').textContent=counts.free?`Queden ${counts.free} ${counts.free===1?'cuca':'cuques'} per repartir.`:'Totes les cuques estan repartides. Comprova els dos fanalets!'
    this.setChapterSeal(counts.free===0?'ready':'waiting',this.sharePlacements.join(''))
    $(this.modal,'.chapter-feedback').textContent=''
  }
  private patternPick(value:number,slot=this.patternPicks.indexOf(undefined)){
    if(!Number.isInteger(value)||value<0||value>=patternNames.length||!Number.isInteger(slot)||slot<0||slot>=2)return
    this.patternPicks[slot]=value
    this.updatePattern()
  }
  private updatePattern(){
    const icons=['sun','leaf','moon']
    this.modal.querySelectorAll<HTMLButtonElement>('.pattern-slot').forEach((slot,i)=>{
      const value=this.patternPicks[i]
      slot.innerHTML=value===undefined?'?':icon(icons[value],27)
      slot.className=`lantern pattern-slot ${value===undefined?'lantern-gap':`glow-${value}`}`
      slot.setAttribute('aria-label',value===undefined?`Fanalet buit ${i+1}`:`${patternNames[value]}. Toca per treure aquest fanalet.`)
    })
    this.setChapterSeal(this.patternPicks.every(value=>value!==undefined)?'ready':'waiting',this.patternPicks.join(''))
    $(this.modal,'.chapter-feedback').textContent=''
  }
  private musicPick(note:number){
    if(!Number.isInteger(note)||note<0||note>=musicNotes.length||this.musicPicks.length>=this.musicLength)return
    this.musicPicks.push(note)
    this.updateMusic()
  }
  private updateMusic(){
    this.modal.querySelectorAll<HTMLElement>('.music-answer span').forEach((slot,i)=>{
      const note=musicNotes[this.musicPicks[i]]
      slot.textContent=note?.symbol??'·'
      slot.setAttribute('aria-label',note?.name??'pendent')
    })
    const clear=this.modal.querySelector<HTMLButtonElement>('.music-clear')
    if(clear)clear.disabled=this.musicPicks.length===0
    this.setChapterSeal(this.musicPicks.length===this.musicLength?'ready':'waiting',this.musicPicks.join(''))
    $(this.modal,'.chapter-feedback').textContent=''
  }
  private moveMaze(to:number){
    const next=mazeStep(this.mazePosition,to,this.mazeVariant)
    if(next===this.mazePosition)return
    this.mazePosition=next
    this.updateMaze()
  }
  private showMazeHint(){
    const hint=mazeNext(this.mazePosition,this.mazeVariant)
    $(this.modal,'.maze-board').innerHTML=mazeBoard(this.mazePosition,this.mazeVariant,hint)
    $(this.modal,'.maze-status').textContent=hint===null?'Ja ets al fanalet!':'La casella il·luminada t’indica un pas possible.'
  }
  private updateMaze(){
    $(this.modal,'.maze-board').innerHTML=mazeBoard(this.mazePosition,this.mazeVariant)
    const done=this.mazePosition===mazeGoal
    $(this.modal,'.maze-status').textContent=done?'La cuca ha trobat el fanalet! Comprova la resposta.':'Busca un camí entre les roques.'
    this.setChapterSeal(done?'ready':'waiting',done?'arribat':'')
  }
  private wordPick(id:number,slot?:number){
    const letters=this.wordIndex===-1?skatingWordLetters():this.wordIndex<-1?customWordLetters(this.wordIndex as CustomWordKey):wordLetters(this.wordIndex)
    if(!Number.isInteger(id)||id<0||id>=letters.length)return
    if(this.wordPicks.length!==letters.length)this.wordPicks=Array(letters.length).fill(-1)
    if(slot===undefined){
      if(this.wordPicks.includes(id))return
      slot=this.wordPicks.indexOf(-1)
    }
    if(!Number.isInteger(slot)||slot<0||slot>=letters.length)return
    this.wordPicks=placeUnique(this.wordPicks,id,slot)
    this.updateWord()
  }
  private wordRemove(slot:number){
    if(!Number.isInteger(slot)||slot<0||slot>=this.wordPicks.length)return
    this.wordPicks[slot]=-1
    this.updateWord()
  }
  private updateWord(){
    const letters=this.wordIndex===-1?skatingWordLetters():this.wordIndex<-1?customWordLetters(this.wordIndex as CustomWordKey):wordLetters(this.wordIndex)
    this.modal.querySelectorAll<HTMLButtonElement>('.word-tile').forEach((tile,i)=>{
      tile.disabled=this.wordPicks.includes(i)
    })
    this.modal.querySelectorAll<HTMLButtonElement>('.word-slot').forEach((slot,i)=>{
      const letter=letters[this.wordPicks[i]]??''
      slot.textContent=letter
      slot.setAttribute('aria-label',letter?`Casella ${i+1}, lletra ${letter}. Toca per retirar-la.`:`Casella ${i+1}, buida`)
    })
    const ready=this.wordPicks.length===letters.length&&this.wordPicks.every(n=>n>=0)
    const value=ready?(this.wordIndex===-1?skatingWordValue(this.wordPicks):this.wordIndex<-1?customWordValue(this.wordIndex as CustomWordKey,this.wordPicks):wordValue(this.wordIndex,this.wordPicks)):''
    this.setChapterSeal(ready?'ready':'waiting',value)
    $(this.modal,'.chapter-feedback').textContent=''
  }
  private setChapterSeal(state:SealState,value='',locked=false){
    const current=$<HTMLButtonElement>(this.modal,'[data-action="chapter-check"]')
    if(current.dataset.sealState!==state)current.outerHTML=answerSeal('chapter-check',state,locked)
    $<HTMLButtonElement>(this.modal,'[data-action="chapter-check"]').dataset.value=value
  }
  chapterContinue(coins:number,label:string|null,towerHeight?:number){
    this.setChapterSeal('stamped')
    if(towerHeight!==undefined)$(this.modal,'.tower-stage').innerHTML=towerStack(towerHeight)
    const scene=$(this.modal,'.chapter-scene')
    for(const button of scene.querySelectorAll<HTMLButtonElement|HTMLInputElement>('button, input')){
      if(button.dataset.action!=='resume'&&button.dataset.action!=='lab-repeat')button.disabled=true
    }
    if(scene.classList.contains('ladder-game'))scene.classList.add('built')
    if(scene.classList.contains('football-scene'))scene.classList.add('measure-success')
    const feedback=$(scene,'.chapter-feedback')
    feedback.textContent=coins?`Molt bé! +${coins} ${coins===1?'moneda':'monedes'}`:'Molt bé! Repte resolt.'
    if(!scene.dataset.practice)$(scene,'.chapter-exit').hidden=true
    if(label===null)return
    const next=document.createElement('button')
    next.type='button'
    next.className='primary'
    next.dataset.action='chapter-next'
    next.innerHTML=`${label} ${icon('arrow',18)}`
    scene.append(next)
    next.focus({preventScroll:true})
  }
  private rescueStep(button:HTMLButtonElement){
    const picked=this.modal.querySelectorAll('[data-pick]')
    button.dataset.pick=String(picked.length+1)
    button.disabled=true
    $(button,'span').textContent=button.dataset.pick
    const check=$<HTMLButtonElement>(this.modal,'[data-action="chapter-check"]')
    const complete=picked.length===2
    this.setChapterSeal(complete?'ready':'waiting',(check.dataset.value??'')+button.dataset.value)
    if(complete)$<HTMLButtonElement>(this.modal,'[data-action="chapter-check"]').focus({preventScroll:true})
  }
  private clearRescue(){
    for(const button of this.modal.querySelectorAll<HTMLButtonElement>('[data-pick]')){
      delete button.dataset.pick
      button.disabled=false
      $(button,'span').textContent='·'
    }
    this.setChapterSeal('waiting')
    this.modal.querySelector<HTMLButtonElement>('[data-action="rescue-step"]')?.focus({preventScroll:true})
  }
  chapterHint(chapter:NewChapter,index:number,total:number,variant:number,attempts=1) {
    if(this.modal.classList.contains('ladder-panel')){
      this.setChapterSeal('retry','',true)
      this.ladderRetry?.()
      return
    }
    if(chapter==='garden'&&(index===1||index===2)){this.patternPicks=[undefined,undefined];this.updatePattern()}
    if(chapter==='hockey'||(chapter==='skating'&&index===4)||(chapter==='trial'&&index===3)){this.ribbonPicks=[undefined,undefined];this.updateRibbons()}
    if(chapter==='festival'||((chapter==='caves'||chapter==='space')&&index===4)||(chapter==='skating'&&index===1)||(chapter==='serpent'&&index===4)){this.musicPicks=[];this.updateMusic()}
    if(chapter==='football'&&index===5&&this.modal.querySelector('.rescue-steps'))this.clearRescue()
    this.modal.querySelectorAll('.chapter-options button[aria-pressed="true"]').forEach(choice=>choice.setAttribute('aria-pressed','false'))
    this.setChapterSeal('retry','',true)

    $(this.modal,'.chapter-feedback').textContent=chapter==='hockey'?'Fixa’t en el grup de colors que es repeteix.':chapter==='festival'?'Torna a escoltar la melodia i fixa’t en l’ordre dels sons.':chapter==='skating'&&index===4?'Mira els dos primers passos i repeteix-los.':chapter==='trial'&&index===3?'Mira els dos primers obstacles i repeteix-los.':chapter==='trial'&&index===2?customWords[-2].hint:chapter==='serpent'&&index===1?customWords[-3].hint:chapter==='skating'&&index===2?skatingWord.hint:chapter==='caves'&&index===3?'Compara els nombres dels dos fanalets. Mou una cuca del que en té més al que en té menys.':chapter==='garden'&&(index===1||index===2)?'Mira els tres primers fanalets: el mateix grup es torna a repetir.':((chapter==='caves'||chapter==='space')&&index===4)||(chapter==='skating'&&index===1)||(chapter==='serpent'&&index===4)?'Fixa’t en els dibuixos i toca els símbols en el mateix ordre.':chapter==='words'?wordPuzzles[index].hint:isNewAdventure(chapter)?newAdventures[chapter][index].hint:chapter==='market'?marketHint(index,total,attempts):chapter==='football'?footballRound(index,variant).hint:chapter==='tower'?towerRound(index,variant).hint:(chapter==='garden'?garden:chapter==='orchard'?orchard:workshop)[index].hint
  }
  private markHarvest(button:HTMLButtonElement){
    const groups=Number(button.dataset.value)
    if(!groups){
      button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'))
      return
    }
    const group=(Number(button.dataset.group??0)+1)%(groups+1)
    button.dataset.group=String(group)
    button.setAttribute('aria-pressed',String(group!==0))
    button.setAttribute('aria-label',`${button.getAttribute('aria-label')?.split(' · ')[0]} · ${group?`Conill ${group}`:'A la caixa'}`)
    this.modal.querySelectorAll('.harvest-distribution b').forEach((label,i)=>{
      label.textContent=String(this.modal.querySelectorAll(`[data-action="harvest-mark"][data-group="${i+1}"]`).length)
    })
  }
  marketSelection(index:number,selection:ReadonlySet<number>,changed:number) {
    const {total,breakdown}=marketPayment(index,selection)
    $(this.modal,'.market-total').textContent=marketAmount(total)
    const details=$(this.modal,'.market-breakdown')
    details.textContent=breakdown
    details.hidden=!breakdown
    $(this.modal,`[data-action="coin"][data-value="${changed}"]`).setAttribute('aria-pressed',String(selection.has(changed)))
    this.setChapterSeal(selection.size?'ready':'waiting')
    $(this.modal,'.chapter-feedback').textContent=''
  }
  shapePreview(shape:string,angle:number) {
    const preview=$(this.modal,'.piece-preview')
    if(preview.dataset.shape!==shape){
      preview.innerHTML=piece(shape,0,'painted')
      preview.dataset.shape=shape
    }
    preview.style.transform=`rotate(${angle}deg)`
    $(this.modal,'.piece-turn').setAttribute('aria-label',`Gira la peça · ${(angle%360+360)%360} graus`)
    $(this.modal,'#turn-guide').textContent='Toca la peça per girar-la.'
    for(const button of this.modal.querySelectorAll<HTMLButtonElement>('[data-action="shape"]'))
      button.setAttribute('aria-pressed',String(button.dataset.value===shape))
    this.modal.querySelectorAll<HTMLButtonElement>('[data-action="turn"],[data-action="turn-back"]').forEach(button=>{button.disabled=false})
    this.setChapterSeal('ready')
    $(this.modal,'.chapter-feedback').textContent=''
  }
  chapterReward(chapter:NewChapter,progress:Progress) {
    const titles={garden:'El jardí torna a brillar!',market:'Provisions a punt!',workshop:'El molinet ja gira!',orchard:'La collita és a punt!',football:'Pilota rescatada!',tower:'La torre està dreta!',mountain:'Excursió aconseguida!',words:'Paraules recuperades!',caves:'La cova s’il·lumina!',festival:'La festa està preparada!',hockey:'El circuit està preparat!',space:'La missió està preparada!',skating:'La coreografia està a punt!',trial:'Circuit de trial superat!',serpent:'El diamant del Serpent!'}
    this.panel(regions[chapter].symbol,titles[chapter],`
      <div class="chapter-finale ${chapter}" aria-hidden="true"${chapter==='football'?` style="--football-art:url('${asset('illustrat/pantalla-football.webp')}')"`:''}>${chapter==='garden'?
        firefly().repeat(6):chapter==='football'?
        `<img src="${asset('illustrat/marc-rescat-final.webp')}" alt="">`:
        chapter==='serpent'?`<img src="${asset(serpentChildArt('jan'))}" style="height:125px;width:auto;object-fit:contain" alt=""><img src="${asset(serpentChildArt('berta'))}" style="height:110px;width:auto;object-fit:contain" alt=""><img src="${asset(serpentChildArt('jana'))}" style="height:110px;width:auto;object-fit:contain" alt="">`:
        chapter==='trial'?`<img src="${asset('illustrat/magi-trial-cavallet.webp')}" style="height:140px;width:auto;object-fit:contain" alt="">`:
        chapter==='skating'?`<img src="${asset('illustrat/nerine-retrat.png')}" style="height:140px;width:auto;object-fit:contain" alt="">`:
        chapter==='space'?`<img src="${asset('illustrat/marcel.webp')}" style="height:140px;width:auto;object-fit:contain" alt="">`:
        chapter==='hockey'?`<img src="${asset('illustrat/benet-retrat.png')}" style="height:140px;width:auto;object-fit:contain" alt="">`:
        chapter==='mountain'?`<img class="mountain-duo" src="${asset('illustrat/excursio-mapa-i-corda.webp')}" alt="">`:chapter==='tower'?`<picture><source media="(prefers-reduced-motion: reduce)" srcset="${asset('illustrat/abril.webp')}"><img src="${asset('illustrat/abril-festa.webp')}" alt=""></picture>${towerStack(chapterSize.tower)}<img class="tower-aina" src="${asset('illustrat/festival-aina.webp')}" alt="">`:
        icon(regions[chapter].symbol,76)}</div>
      ${chapter==='serpent'?'<p>En Jan, la Berta, la Jana i la Bruna han trobat el diamant del Serpent i han jugat per tot el parc!</p>':''}
      ${chapter==='trial'?'<p>En Magí i la Bruna han superat tots els troncs i rampes del circuit de trial!</p>':''}
      ${chapter==='skating'?'<p>La Nerine i la Bruna han preparat tota la coreografia sobre rodes. Quina exhibició més bonica!</p>':''}
      ${chapter==='space'?'<p>En Marcel i la Bruna han preparat el telescopi i el coet. La missió espacial ja pot començar!</p>':''}
      ${chapter==='hockey'?'<p>En Benet i la Bruna han preparat el circuit. Ja és hora de posar-se els patins i jugar!</p>':''}
      ${chapter==='festival'?'<p>En Leo i la Clàudia tenen l’exhibició a punt, amb el berenar de l’Aina, les pilotes de l’Àlex i les cintes de la Jana i la Berta!</p>':''}
      ${chapter==='mountain'?'<p>Heu trobat la bota i preparat la corda. En Martí i la Martina et donen les gràcies: l’excursió pot continuar!</p>':''}
      ${chapter==='football'?'<p>En Marc ja té la pilota!</p>':''}
      ${chapter==='tower'?'<p>L’Abril i l’Aina celebren amb la Bruna que la torre ja té tots els pisos i la teulada!</p>':''}
      <p>Has guanyat un segell per al quadern i 15 monedes.</p>
      ${chapter==='garden'?(modernRoute(progress)?'<p>En Roc celebra que les pedres tornin a brillar. Continueu buscant la Gla!</p>':'<p>En Roc celebra que les pedres tornin a brillar. A partir d’ara vindrà amb tu!</p>'):chapter==='orchard'&&progress.baskets<basketRounds.length?'<p>La Gla t’espera al berenador. Entra als seus cistells per acabar de preparar el berenar.</p>':''}
      <button class="primary" data-action="resume">Continua explorant ${icon('arrow',18)}</button>`,'reward-panel')
  }

  private panel(symbol:string,heading:string,body:string,kind='',sound=true) {
    this.bookDispose?.()
    this.bookDispose=undefined
    this.acornDrag.reset()
    this.stopShop()
    this.stopDecorRoom()
    this.modal.className=`panel ${kind}${sound?' has-sound':''}`
    this.modal.innerHTML=`<div class="panel-glyph">${icon(symbol,32)}</div><div class="panel-content"><h2 id="panel-title">${heading}</h2>${body}</div>${sound?'<button class="panel-mute" data-action="mute"></button>':''}`
    this.updatePanelMute()
  }
  loading() {
    this.panel('leaf','El bosc es desperta','<p>Carregant l’aventura…</p><div class="loader"></div>','small-panel',false)
  }
  error() {
    this.panel('leaf','El bosc no s’ha pogut obrir','<p>Si l’has obert des de Descàrregues, torna a descarregar el fitxer HTML complet i obre’l amb el navegador.</p><button class="primary" data-action="reload">Recarrega el joc</button>','',false)
  }
  serpentIntro(){
    this.panel('star','El parc del Serpent',`<div class="mountain-intro"><div class="mountain-friends"><figure><img src="${asset(serpentChildArt('jan'))}" alt="En Jan"><figcaption>En Jan</figcaption></figure><figure><img src="${asset(serpentChildArt('berta'))}" alt="La Berta"><figcaption>La Berta</figcaption></figure><figure><img src="${asset(serpentChildArt('jana'))}" alt="La Jana"><figcaption>La Jana</figcaption></figure></div>
    <p><strong>Jan, Berta i Jana:</strong> Hola, Bruna! Som al parc infantil del Serpent, al costat del riu Ter. Volem pujar al tobogan i buscar el diamant del laberint!</p><p>Ens ajudes a resoldre els reptes del parc?</p>
    <button class="primary" data-action="start">Anem a jugar ${icon('arrow',18)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'mountain-panel',false)
  }
  trialIntro(){
    this.panel('star','El circuit de trial',`<div class="mountain-intro"><div class="mountain-friends"><figure><img src="${asset('illustrat/magi-trial-retrat.webp')}" alt="En Magí"><figcaption>En Magí</figcaption></figure></div>
    <p><strong>Magí:</strong> Hola, Bruna! Estic practicant equilibris i salts amb la meva bicicleta de trial per aquests troncs i rampes.</p><p>M’ajudes a preparar els obstacles i arribar a la meta?</p>
    <button class="primary" data-action="start">Anem al circuit ${icon('arrow',18)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'mountain-panel',false)
  }
  skatingIntro(){
    this.panel('star','La coreografia de la Nerine',`<div class="mountain-intro"><div class="mountain-friends"><figure><img src="${asset('illustrat/nerine-retrat.png')}" alt="La Nerine"><figcaption>La Nerine</figcaption></figure></div>
    <p><strong>Nerine:</strong> Hola, Bruna! Estic assajant una coreografia de patinatge artístic sobre rodes i vull que quedi perfecta.</p><p>M’ajudes a comptar els moviments, seguir el ritme i preparar el ball final?</p>
    <button class="primary" data-action="start">Anem a la pista ${icon('arrow',18)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'mountain-panel',false)
  }
  spaceIntro(){
    this.panel('star','La missió espacial',`<div class="mountain-intro"><div class="mountain-friends"><figure><img src="${asset('illustrat/marcel.webp')}" alt="En Marcel"><figcaption>En Marcel</figcaption></figure></div>
    <p><strong>Marcel:</strong> Hola, Bruna! He inventat un telescopi i un coet, però hem de revisar les peces abans d’observar els estels.</p><p>Em vols ajudar a preparar la missió espacial?</p>
    <button class="primary" data-action="start">Preparem la missió ${icon('arrow',18)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'mountain-panel',false)
  }
  hockeyIntro(){
    this.panel('star','El circuit d’en Benet',`<div class="mountain-intro"><div class="mountain-friends"><figure><img src="${asset('illustrat/benet-retrat.png')}" alt="En Benet"><figcaption>En Benet</figcaption></figure></div>
    <p><strong>Benet:</strong> Hola, Bruna! La ventada ha barrejat tots els cons del circuit d’hoquei patins del Manlleu. L’equip aviat arribarà a entrenar!</p><p>Ens ajudes a recuperar els cons, ordenar els colors i deixar la pista a punt?</p>
    <button class="primary" data-action="start">Preparem la pista ${icon('arrow',18)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'mountain-panel',false)
  }
  festivalIntro(){
    this.panel('star','La festa dels amics',`<div class="festival-intro"><div class="mountain-friends"><figure><img src="${asset('illustrat/festival-leo.webp')}" alt="En Leo"><figcaption>En Leo</figcaption></figure><figure><img src="${asset('illustrat/festival-claudia.webp')}" alt="La Clàudia"><figcaption>La Clàudia</figcaption></figure></div>
      <p><strong>Leo i Clàudia:</strong> Hola, Bruna! Preparem una exhibició de gimnàstica per als nostres amics. Ens ajudes?</p>
      <p>L’Aina prepara el berenar, l’Àlex organitza les pilotes i la Jana i la Berta volen decorar amb cintes de colors.</p>
      <button class="primary" data-action="start">Preparem la festa! ${icon('arrow',18)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'festival-panel',false)
  }
  mountainIntro(){
    this.panel('sun','La bota perduda',`<div class="mountain-intro">
      <figure class="mountain-dialogue-art"><img src="${asset('illustrat/excursio-mapa-i-corda.webp')}" alt="En Martí consulta el mapa i la Martina sosté una corda."><figcaption><span>En Martí</span><span>La Martina</span></figcaption></figure>
      <div class="mountain-dialogue"><p><strong>Martí:</strong> Hola, Bruna! Érem d’excursió i hem perdut una bota de recanvi pel camí.</p>
      <p><strong>Martina:</strong> Més endavant necessitarem preparar la corda. Ens ajudes a trobar la bota i preparar-ho tot?</p></div>
      <button class="primary" data-action="start">Sí, anem d’excursió! ${icon('arrow',18)}</button>
      <button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'mountain-panel',false)
  }
  abrilIntro(){
    this.panel('tower','La torre de blocs',`<div class="mountain-intro">
      <div class="mountain-friends"><figure><img src="${asset('illustrat/abril.webp')}" alt="L’Abril"><figcaption>L’Abril</figcaption></figure><figure><img src="${asset('illustrat/festival-aina.webp')}" alt="L’Aina"><figcaption>L’Aina</figcaption></figure></div>
      <p><strong>Abril:</strong> L’Aina i jo volem fer una torre amb una teulada de conte!</p>
      <p><strong>Aina:</strong> Bruna, ens ajudes a triar els blocs perquè la torre s’aguanti dreta?</p>
      <button class="primary" data-action="start">Construïm la torre ${icon('arrow',19)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div>`,'mountain-panel',false)
  }
  marcRescue(caption:string){
    this.panel('ball','El rescat de la pilota',`
      <p class="marc-caption" role="status">${caption}</p>
      <button type="button" class="secondary" data-action="resume">Salta l’animació ${icon('arrow',18)}</button>`,'marc-cinema',false)
  }
  marcRescueCaption(caption:string){
    $(this.modal,'.marc-caption').textContent=caption
  }
  rocIntro(){
    this.panel('sun','En Roc i les pedres màgiques',`<div class="squirrel-talk">
      <img src="${rocArtPath()}" alt=""><div><p class="speaker">En Roc, la guineu</p>
      <p>Buscava la Gla, la meva amiga esquirola, i ara també m’he perdut jo. Si activem les pedres, potser trobarem per on ha anat.</p>
      <p>«Vine amb mi», li diu la Bruna.</p>
      <button class="primary" data-action="start">Activem les pedres ${icon('arrow',19)}</button><button class="secondary" data-action="resume">Ara no, torna al camí</button></div></div>`,'squirrel-panel')
  }
  storyClue(title:string,speaker:string,lines:readonly string[],onContinue:()=>void){
    this.panel('leaf',title,`<p class="speaker">${speaker}</p>${lines.map(line=>`<p>${line}</p>`).join('')}
      <button class="primary story-next" type="button">Continuem ${icon('arrow',18)}</button>`,'story-clue')
    $<HTMLButtonElement>(this.modal,'.story-next').onclick=onContinue
  }
  comicTalk(title:string,lines:readonly DialogueLine<'Bruna'|'Roc'|'Comerciant'|'Gla'|'Conill'|'Marc'>[],finish:()=>void,onLine?:(index:number)=>void){
    this.panel('leaf',title,`<button class="valley-bubble" type="button">
      <img class="valley-speaker-portrait" alt="">
      <span class="valley-bubble-text"><strong></strong><span class="valley-line"></span><span class="valley-next">Continua →</span></span>
    </button>`,'valley-talk',false)
    const button=$<HTMLButtonElement>(this.modal,'.valley-bubble')
    let index=0
    const show=()=>{
      const [speaker,line]=lines[index]
      onLine?.(index)
      $<HTMLImageElement>(button,'img').src=speaker==='Marc'?marcPortrait():speaker==='Roc'?rocArtPath():
        speaker==='Comerciant'?bernatPortraitUrl():
        speaker==='Gla'?glaArtPath():
        speaker==='Conill'?asset('illustrat/memory-conill.png'):
        brunaImagePath(brunaFrame(0))
      $(button,'strong').textContent=speaker==='Marc'?'En Marc':speaker==='Roc'?'En Roc':
        speaker==='Comerciant'?'En Josep':
        speaker==='Gla'?'La Gla':
        speaker==='Conill'?'Conillet':
        'La Bruna'
      $(button,'.valley-line').textContent=line
    }
    show()
    button.onclick=()=>{
      index++
      if(index<lines.length)show()
      else {button.onclick=null;finish()}
    }
  }
  adventureBook(chapter:BookChapter,leave:()=>void){
    const label=chapter==='forest'?'Continua pel bosc':'Torna al camí'
    this.panel('scroll','El meu llibre d’aventures',`${bookMarkup()}
      <div class="book-actions"><button class="secondary book-skip" type="button">Mostra la pàgina</button>
      <button class="primary book-close" type="button" hidden>${label}</button></div>`,'adventure-book-view',false)
    const skip=$<HTMLButtonElement>(this.modal,'.book-skip')
    const close=$<HTMLButtonElement>(this.modal,'.book-close')
    const book=mountAdventureBook($(this.modal,'.adventure-book'),chapter,true,()=>{
      skip.hidden=true
      close.hidden=false
      if(document.activeElement===skip)close.focus()
    })
    this.bookDispose=book.dispose
    close.onclick=()=>{close.onclick=null;leave()}
    skip.onclick=book.skip
  }
  advanceComicStory(){
    const button=this.modal.querySelector<HTMLButtonElement>('.valley-bubble,.book-skip:not([hidden]),.book-close:not([hidden])')
    button?.click()
    return !!button
  }
  valleySparks(step:number,variant:number,finish:(value:SparkResponse,skip?:boolean)=>boolean,leave:()=>void,continuing=false){
    if(!continuing)this.panel('sun','Les espurnes màgiques','<div class="valley-sparks"></div>','valley-sparks-panel',false)
    mountValleySparks($(this.modal,'.valley-sparks'),step,variant,finish,leave)
    if(continuing)this.modal.scrollTop=0
  }
  film(title:string,skip:string){
    this.panel('leaf',title,`<div class="story-film-stage"></div>
      <p class="story-film-caption" aria-live="polite"></p>
      <div class="story-film-controls"><button class="primary story-film-play" type="button">Veure l’escena</button>
      <button class="secondary story-film-skip" type="button">${skip}</button></div>`,'story-film',false)
    return {
      stage:$<HTMLDivElement>(this.modal,'.story-film-stage'),
      caption:$<HTMLParagraphElement>(this.modal,'.story-film-caption'),
      title:$<HTMLHeadingElement>(this.modal,'h2'),
      play:$<HTMLButtonElement>(this.modal,'.story-film-play'),
      skip:$<HTMLButtonElement>(this.modal,'.story-film-skip'),
    }
  }
  challenge(activity:Activity,index:number,coins:number) {
    this.panel('bridge','Les fustes del pont',`<section class="bridge-storybook">
      <div>${storybookTitle(icon('bridge',34),'Les fustes del pont',`Repte ${index+1} de ${challengeCount}`)}${this.prizeRow(coins)}</div>
      <div class="bridge-board">
        <div class="bridge-prompt storybook-inset"><p>${activity.prompt}</p></div>
        <div class="bridge-river" style="--bridge-scene:url('${asset('illustrat/bosc-pont.webp')}')" aria-hidden="true">${bridgePieces(activity)}</div>
        <div class="answers">${activity.options.map(n=>`<button type="button" data-action="answer" data-value="${n}" aria-pressed="false">${n}</button>`).join('')}</div>
        <div class="response storybook-feedback" aria-live="polite"></div>
        <div class="hint storybook-inset" id="bridge-hint" hidden><p>${activity.hint}</p>${countingHands(activity.model)}</div>
      </div>
      <footer class="lab-actions storybook-actions">
        <button type="button" class="lab-btn" data-action="resume">${icon('back',18)} <span>Torna al camí</span></button>
        ${answerSeal('bridge-check','waiting')}
        <button type="button" class="lab-btn hint-toggle" data-action="hint" aria-controls="bridge-hint" aria-expanded="false">${icon('help',18)} <span>Vull una pista</span></button>
      </footer>
    </section>`, 'challenge-panel',false)
    prepareStorybook($(this.modal,'.bridge-storybook'),'bridge')
    this.trialSkip()
    if(coins===0)this.guideAnswer(activity.answer)
  }
  private hint() {
    const hint=$(this.modal,'.hint')
    const toggle=$(this.modal,'.hint-toggle')
    hint.hidden=!hint.hidden
    toggle.setAttribute('aria-expanded',String(!hint.hidden))
    if(!hint.hidden)hint.scrollIntoView({block:'nearest'})
  }
  wrong(value:number,coins:number,answer:number) {
    const btn=$<HTMLButtonElement>(this.modal,`button[data-value="${value}"]`)
    btn.classList.add('tried')
    btn.setAttribute('aria-pressed','false')
    $<HTMLButtonElement>(this.modal,'.answer-seal').outerHTML=answerSeal('bridge-check','retry',true)
    $(this.modal,'.response').textContent=coins?'Torna-ho a provar. Aquí tens una pista!':`Fem-ho juntes. Tria el ${answer}.`
    $(this.modal,'.hint').hidden=false
    $(this.modal,'.hint-toggle').setAttribute('aria-expanded','true')
    $(this.modal,'.hint').scrollIntoView({block:'nearest'})
    if(!coins)this.guideAnswer(answer)
    this.modal.querySelector<HTMLButtonElement>('.answers button:not(.tried):not(:disabled)')?.focus({preventScroll:true})
  }
  private guideAnswer(answer:number){
    $(this.modal,'.response').textContent=`Fem-ho juntes. Tria el ${answer}.`
    $(this.modal,'.hint').hidden=false
    $(this.modal,'.hint-toggle').setAttribute('aria-expanded','true')
    for(const choice of this.modal.querySelectorAll<HTMLButtonElement>('.answers button')){
      choice.disabled=Number(choice.dataset.value)!==answer
      choice.classList.toggle('guided-answer',!choice.disabled)
    }
  }
  correct(value:number,coins:number,skipped=false) {
    for(const button of this.modal.querySelectorAll<HTMLButtonElement>('.answers button'))button.disabled=true
    $<HTMLButtonElement>(this.modal,'.answer-seal').outerHTML=answerSeal('bridge-check','stamped')
    if(!skipped)$(this.modal,`button[data-value="${value}"]`).classList.add('correct')
    $(this.modal,'.response').innerHTML=skipped?'Prova completada.':`${icon('star',18)} Molt bé! ${coins?`+${coins} ${coins===1?'moneda':'monedes'} · `:''}+10 XP`
    $(this.modal,'.hint').hidden=true
    $(this.modal,'.hint-toggle').hidden=true
  }
  chest() {
    this.panel('chest','El cofre de la vall','<p>Has trobat un cofre amagat a la vall! Obre’l per recollir el premi.</p><button class="primary" data-action="chest">Obre el cofre</button>')
  }
  reward(progress:Progress) {
    this.panel('star','Has trobat un tresor!',`
      <p>El cofre contenia 20 monedes.</p>
      <div class="reward-row"><span>${icon('coin',23)} +20 monedes</span><span>${icon('star',22)} Nivell ${stats(progress).level}</span></div>
      <button class="primary" data-action="resume">Continua explorant ${icon('arrow',19)}</button>`,'reward-panel')
  }



  arcadePrize(coins:number){
    const content=$(this.modal,'.panel-content')
    if(content.querySelector('.challenge-prize'))this.prize(coins)
    else content.insertAdjacentHTML('afterbegin',this.prizeRow(coins))
  }

  arcadeRoundAdvance({balance,label,earned,price,prize,resumed,next,stop}:{
    balance:number;label:string;earned:number;price:number;prize:number;resumed:boolean;
    next:(button:HTMLButtonElement)=>void;stop:()=>void;
  }){
    const banner=document.createElement('section')
    banner.className='arcade-round-advance'
    const earnedText=earned===1?'Has guanyat 1 moneda':`Has guanyat ${earned} monedes`
    banner.innerHTML=`
      <div class="arcade-round-copy">
        <strong tabindex="-1">Repte superat</strong>
        <span class="arcade-earned-label" role="status">${earned?earnedText:'Aquesta ronda suma 0 monedes'}</span>
      </div>
      ${earned?`<div class="arcade-earned-coins" aria-hidden="true">${Array.from({length:earned},()=>`<span>${catalogCoin()}</span>`).join('')}</div>`:''}
      <div class="arcade-wallet-band">
        <span class="arcade-wallet-readout"><i aria-hidden="true">${catalogCoin()}</i><span><small>Moneder</small><strong class="arcade-wallet-total">${balance-earned}</strong></span></span>
        <span class="arcade-credit-status" role="status">${earned?'Sumant el premi…':'0 monedes guanyades'}</span>
      </div>
      <div class="arcade-brass-slot" hidden aria-hidden="true"><span class="arcade-slot-mouth"></span><span class="arcade-credit-lamp"></span></div>
      <p class="arcade-next-offer">${label} · ${resumed?'Ja pagada':price?'1 moneda':'Gratis'} · ${prize===0?'Sense premi':'Fins a '+prize+' '+(prize===1?'moneda':'monedes')}</p>
      <div class="arcade-round-actions">
        <button class="secondary arcade-stop-series" type="button">Torna als jocs</button>
        <button class="primary arcade-continue-series" type="button" ${price>0&&balance<price?'disabled':''}>Continua ${icon('arrow',18)}</button>
      </div>`
    this.modal.querySelector('.arcade-round-advance')?.remove()
    for(const exit of this.modal.querySelectorAll<HTMLElement>('.chapter-exit,.lab-actions,[data-action="arcade-room"]'))exit.hidden=true
    $(this.modal,'.panel-content').append(banner)
    const proceed=$<HTMLButtonElement>(banner,'.arcade-continue-series')
    proceed.onclick=()=>next(proceed)
    $<HTMLButtonElement>(banner,'.arcade-stop-series').onclick=stop
    $<HTMLElement>(banner,'.arcade-round-copy strong').focus({preventScroll:true})
    banner.scrollIntoView({block:'nearest',behavior:'instant'})
    if(earned)void this.animateArcadeReward(banner,balance,earned)
  }

  private async animateArcadeReward(banner:HTMLElement,balance:number,earned:number){
    const proceed=$<HTMLButtonElement>(banner,'.arcade-continue-series')
    const available=!proceed.disabled
    const total=$(banner,'.arcade-wallet-total')
    const wallet=$(banner,'.arcade-wallet-readout i')
    const notice=$(banner,'.arcade-credit-status')
    proceed.disabled=true
    await new Promise(resolve=>window.setTimeout(resolve,420))
    if(!banner.isConnected)return
    const coins=Array.from(banner.querySelectorAll<HTMLElement>('.arcade-earned-coins>span'))
    await Promise.all(coins.map(async(coin,i)=>{
      await new Promise(resolve=>window.setTimeout(resolve,i*230))
      if(!banner.isConnected)return
      const flight=this.flyArcadeCoin(coin,wallet,'reward')
      coin.classList.add('arcade-earned-departed')
      await flight
      if(!banner.isConnected)return
      total.textContent=String(balance-earned+i+1)
    }))
    if(!banner.isConnected)return
    total.textContent=String(balance)
    notice.textContent=earned===1?'+1 moneda al moneder':`+${earned} monedes al moneder`
    $(banner,'.arcade-wallet-readout').classList.add('arcade-wallet-credit')
    proceed.disabled=!available
  }

  private async flyArcadeCoin(from:HTMLElement,to:HTMLElement,kind:'payment'|'reward'){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||typeof to.animate!=='function')return
    const first=from.getBoundingClientRect(),last=to.getBoundingClientRect()
    const x=first.left+first.width/2,y=first.top+first.height/2
    const dx=last.left+last.width/2-x,dy=last.top+last.height/2-y
    const coin=document.createElement('span')
    coin.className='arcade-flying-coin'
    coin.setAttribute('aria-hidden','true')
    coin.innerHTML=catalogCoin()
    Object.assign(coin.style,{left:x+'px',top:y+'px'})
    document.body.append(coin)
    const flight=coin.animate([
      {transform:'translate(-50%,-50%) scale(.86)'},
      {transform:`translate(${dx*.48}px,${dy*.34-42}px) translate(-50%,-50%) rotate(17deg) scale(1.12)`,offset:.57},
      {transform:`translate(${dx}px,${dy}px) translate(-50%,-50%)`+(kind==='payment'?' rotateY(66deg) scale(.65)':' scale(.76)'),offset:.88},
      {transform:`translate(${dx+4}px,${dy}px) translate(-50%,-50%)`+(kind==='payment'?' rotateY(88deg) scale(.54)':' scale(.46)'),opacity:0},
    ],{duration:kind==='payment'?980:680,easing:'ease-in-out',fill:'both'})
    await flight.finished?.catch(()=>{})
    coin.remove()
  }

  async arcadeCoinEffect(resumed:boolean,before:number,balance:number,onDebit:()=>void){
    const panel=this.modal.querySelector('.arcade-round-advance')??this.modal
    const slot=$<HTMLElement>(panel,'.arcade-brass-slot')
    const notice=$<HTMLElement>(panel,'.arcade-credit-status')
    const total=$<HTMLElement>(panel,'.arcade-wallet-total')
    const readout=$<HTMLElement>(panel,'.arcade-wallet-readout')
    total.textContent=String(before)
    if(resumed||before<=balance){
      notice.textContent=resumed?'Ronda ja pagada · sense cost':'Ronda gratuïta · cap càrrec'
      return
    }
    slot.hidden=false
    notice.textContent='Introduint 1 moneda…'
    slot.classList.add('arcade-slot-payment')
    await new Promise(resolve=>window.setTimeout(resolve,280))
    if(!slot.isConnected)return
    total.textContent=String(balance)
    readout.dataset.debit='−1'
    readout.classList.add('arcade-wallet-debit')
    onDebit()
    await this.flyArcadeCoin($(readout,'.catalog-coin'),$(slot,'.arcade-slot-mouth'),'payment')
    if(!slot.isConnected)return
    slot.classList.add('arcade-slot-ready')
    notice.textContent='Moneda acceptada · −1'
    await new Promise(resolve=>window.setTimeout(resolve,750))
  }
  arcadeLibrary(current:NewChapter,progress:Progress,message='',choice='',focus=false){
    const games=arcadeChoices(current,progress)
    const index=Math.max(0,games.findIndex(game=>game.key===choice))
    const picked=games[index]
    const perPage=4,start=Math.floor(index/perPage)*perPage
    const previous=games[start-perPage],next=games[start+perPage]
    const coins=stats(progress).coins
    const canPlay=picked&&(picked.resumed||picked.price===0||coins>=picked.price)
    this.panel('home','Màquina recreativa',`
      <img class="arcade-room-illustration" src="${asset('illustrat/arcade-botiga.webp')}" alt="">
      <div class="arcade-chassis">
        <div class="arcade-light-strip" aria-hidden="true"></div>
        <div class="arcade-glass">
          <img class="arcade-screen-illustration" src="${asset('illustrat/arcade-paisatge.webp')}" alt="">
          <h3>Tria un repte</h3>
          ${games.length?`<div class="arcade-choices" aria-label="Jocs disponibles">${games.slice(start,start+perPage).map((game,i)=>
            `<button type="button" class="arcade-choice arcade-tone-${i}" data-action="arcade-select" data-value="${game.key}" aria-pressed="${game===picked}">
              <strong>${game.name}</strong><span aria-hidden="true">${game.icon}</span>
              ${game.resumed?'<small>Ronda ja pagada</small>':''}
            </button>`).join('')}</div>`:'<p>Encara no hi ha jocs disponibles.</p>'}
          ${games.length>perPage?`<div class="arcade-pagination" aria-label="Pàgines de jocs">
            <button type="button" data-action="arcade-select" data-value="${previous?.key??''}" aria-label="Pàgina anterior"${previous?'':' disabled'}>${icon('back',20)}</button>
            <span>${start/perPage+1} / ${Math.ceil(games.length/perPage)}</span>
            <button type="button" data-action="arcade-select" data-value="${next?.key??''}" aria-label="Pàgina següent"${next?'':' disabled'}>${icon('arrow',20)}</button>
          </div>`:''}
          <div class="arcade-wallet-band">
            <span class="arcade-wallet-readout"><i aria-hidden="true">${catalogCoin()}</i><span><small>Moneder</small><strong class="arcade-wallet-total">${coins}</strong></span></span>
            ${picked?`<span class="arcade-credit-status" role="status">${picked.resumed?'Ronda ja pagada':picked.price?'Entrada · 1 moneda':'Ronda gratuïta'} · ${picked.prize===0?'Sense premi':'Fins a '+picked.prize+' '+(picked.prize===1?'moneda':'monedes')}</span>`:''}
          </div>
          ${message||picked&&!canPlay?`<p class="arcade-status" role="status">${message||'Et falten monedes per jugar aquesta ronda.'}</p>`:''}
        </div>
        <div class="arcade-lever-deck">
          <button class="arcade-leave" type="button" data-action="arcade-room" aria-label="Torna a la botigueta">${icon('back',23)} Sortir</button>
          <button class="arcade-play" type="button" data-action="arcade-zone" data-value="${picked?.key??''}"${canPlay?'':' disabled'}>
            ${icon('play',31)} Jugar
          </button>
          <div class="arcade-brass-slot" aria-hidden="true">
            <span class="arcade-slot-mouth"></span>
            <span class="arcade-credit-lamp"></span>
          </div>
        </div>
      </div>`,'arcade-panel arcade-menu-panel arcade-mockup',false)
    this.modal.scrollTop=0
    if(focus)this.modal.querySelector<HTMLButtonElement>('.arcade-choice[aria-pressed="true"]')?.focus({preventScroll:true})
  }
  assignedArcadeGame(region:ArcadeRegion,id:NewGameId,options:AdventureGameOptions,onExit:()=>void){
    this.panel('star',arcadeEntries(region)[0].name,'<div class="special-chapter"></div>','chapter-panel game-menu lab-game',false)
    mountGameLab($(this.modal,'.special-chapter'),id,onExit,options)
  }
  regionalArcade(region:ArcadeRegion,family:number|null,round=0,feedback='',selected:number|null=null,progress?:Progress){
    const title=regions[region].name
    if(family===null){
      this.panel('home','Recreativa · '+title,`
        <div class="arcade-cabinet"><div class="arcade-marquee">✦ EL RACÓ DE JOCS ✦</div>
        <div class="arcade-screen"><div class="arcade-screen-head"><span>TRIA LA TEVA PARTIDA</span><span>🪙 ${progress?stats(progress).coins:0}</span></div>
        <p>Escull un repte de ${title}</p>
        <div class="arcade-game-grid">${arcadeTitles[region].map((name,i)=>`<button class="arcade-game" data-action="regional-family" data-value="${i}"><span class="arcade-game-icon">${i?'✨':'🎮'}</span><strong>${name}</strong><small>🪙 1 per jugar · ⭐ Guanya 3</small></button>`).join('')}</div>
        <p class="arcade-message" role="status">${feedback||'Si surts, podràs reprendre la partida sense tornar a pagar.'}</p></div>
        <div class="arcade-control-deck"><i></i><b></b><b></b><b></b></div></div>
        <button class="secondary arcade-back" data-action="arcade-library">← Tria una altra aventura</button>`,'arcade-panel arcade-menu-panel',false)
      return
    }
    const task=arcadeQuestion(region,family,round)
    const complete=feedback==='correcte'||feedback==='saltat'
    this.panel('star',arcadeTitles[region][family],`
      <div class="chapter-scene football-scene"><p>${task.question}</p>
      <div class="chapter-options">${task.options.map(n=>`<button data-action="regional-answer" data-value="${n}" aria-pressed="${n===selected}" ${complete?'disabled':''}>${n}${task.unit?` ${task.unit}`:''}</button>`).join('')}</div>
      ${answerSeal('regional-check',complete?'stamped':selected===null?'waiting':'ready')}
      <p class="chapter-feedback" role="status">  ${feedback==='correcte'?`Molt bé! ${task.answer}${task.unit?' '+task.unit:''}`:feedback==='saltat'?'Prova completada.':feedback}</p>
      <button class="secondary" data-action="regional-next" ${complete?'hidden':''}>Tria una activitat</button>
      <button class="secondary" data-action="arcade-room">Torna a la botigueta</button></div>`,'chapter-panel regional-arcade-panel',false)
    if(!complete)this.trialSkip()
    if(complete)this.modal.querySelector<HTMLButtonElement>('[data-action="regional-next"]')?.focus({preventScroll:true})
    else if(selected!==null)this.modal.querySelector<HTMLButtonElement>('[data-action="regional-check"]')?.focus({preventScroll:true})
    else if(feedback)this.modal.querySelector<HTMLButtonElement>('[data-action="regional-answer"]')?.focus({preventScroll:true})
  }
  orchardShop(progress:Progress,view:'room'|'arcade'='room',entering=false,message=''){
    if(view==='room'){
      this.walkableShop(progress,entering)
      return
    }
    const coins=stats(progress).coins
    this.panel('home','Recreativa de l’hort',`
      <div class="arcade-cabinet"><div class="arcade-marquee">✦ SUDOKU DE L’HORT ✦</div>
      <div class="arcade-screen"><div class="arcade-screen-head"><span>TRIA EL BANCAL</span><span>🪙 ${coins}</span></div>
      <p>Fes créixer les verdures!</p>
      <div class="arcade-game-grid"><button class="arcade-game" data-action="arcade-start" data-value="0"><span class="arcade-game-icon">🥕</span><strong>Petit · 3 × 3</strong><small>🪙 1 per jugar · ⭐ Guanya 3</small></button>
      <button class="arcade-game" data-action="arcade-start" data-value="1"><span class="arcade-game-icon">🥦</span><strong>Gran · 4 × 4</strong><small>🪙 1 per jugar · ⭐ Guanya 3</small></button></div>
      <p class="arcade-message" role="status">${message||'Pots reprendre un bancal iniciat sense tornar a pagar.'}</p></div>
      <div class="arcade-control-deck"><i></i><b></b><b></b><b></b></div></div>
      <button class="secondary arcade-back" data-action="arcade-library">← Tria una altra aventura</button>`,'arcade-panel arcade-menu-panel',false)
  }
  shopDecor(progress:Progress,shop:NewChapter|null,item:DecorItem|null,filter:CatalogFilter,confirming:boolean,message:string,focus='',fromMenu=false){
    if(item&&this.modal.querySelector('.decor-catalog:not(.catalog-has-detail)'))this.catalogScroll=this.modal.scrollTop
    const theme=shopTheme(shop)
    const coins=stats(progress).coins
    const backLabel=item?'Tots els productes':fromMenu?shop?'Totes les botigues':'Torna al menú':'Torna a la botigueta'
    const backAction=item?'decor-back':shop&&fromMenu?'decor-directory':'arcade-room'
    this.panel('home',shop?'Catàleg':'Les botigues del bosc',`
      <img class="catalog-room-art" src="${asset('illustrat/catalog-botiga.webp')}" alt="">
      <div class="catalog-bar" aria-label="${theme.name}">
        <button class="catalog-back${item?' catalog-to-products':''}" type="button" data-action="${backAction}" aria-label="${backLabel}">${icon('back',24)} <span>${backLabel}</span></button>
        <div class="catalog-balance" aria-label="${coins} monedes a la cartera">
          ${catalogCoin()} <span>Monedes<strong>${coins}</strong></span>
        </div>
      </div>
      ${shop?`<p class="catalog-shop-name">${icon(theme.symbol,17)} ${theme.name}</p>${shopCatalog(progress,shop,filter,item,confirming,message)}`:shopDirectory(progress)}
      `,'arcade-panel catalog-panel',false)
    this.modal.scrollTop=!item&&focus.startsWith('[data-action="decor-item"]')?this.catalogScroll:0
    const categories=this.modal.querySelector<HTMLElement>('.decor-categories')
    const selection=categories?.querySelector<HTMLElement>('[aria-pressed=true]')
    if(categories&&selection&&categories.scrollWidth>categories.clientWidth){
      categories.scrollLeft=selection.getBoundingClientRect().left-categories.getBoundingClientRect().left-categories.clientWidth/3
    }
    if(focus)this.modal.querySelector<HTMLElement>(focus)?.focus({preventScroll:true})
    const display=this.modal.querySelector<HTMLElement>('[data-product-swipe]')
    if(display&&!confirming){
      let start:{x:number;y:number;id:number}|undefined
      display.onpointerdown=e=>{
        if(!e.isPrimary||(e.target as Element).closest('button'))return
        start={x:e.clientX,y:e.clientY,id:e.pointerId}
        display.setPointerCapture(e.pointerId)
      }
      display.onpointercancel=()=>{start=undefined}
      display.onpointerup=e=>{
        if(start?.id!==e.pointerId)return
        const dx=e.clientX-start.x,dy=e.clientY-start.y
        start=undefined
        if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3)this.actions.arcade(dx<0?'decor-next':'decor-prev','')
      }
    }
  }
  bedroom(progress:Progress,restore=false){
    this.stopDecorRoom()
    this.panel('home','L’habitació de la Bruna',`
      <div class="room-scene" aria-label="Habitació. Toca el terra per caminar.">
        <div class="room-art" aria-hidden="true">
          <img src="${asset('illustrat/bedroom-modern.webp')}" alt="">
          <img class="room-night" src="${asset('illustrat/bedroom-night.webp')}" alt="">
        </div>
        <canvas aria-hidden="true"></canvas>
        <button class="room-door" type="button" data-action="room-door" aria-label="Porta de sortida" title="Porta de sortida"></button>
        ${Object.entries(decorSlots).map(([id,slot])=>`<button class="room-marker" type="button" data-action="room-select"
          data-value="${id}" data-room-slot="${id}" aria-label="${slot.name}" aria-pressed="false" hidden>${icon(slot.kind==='surface'?'sun':slot.kind==='furniture'?'basket':'home',17)}</button>`).join('')}
      </div>
      <p class="room-hint">Toca el terra per caminar</p>
      <button class="room-view secondary" type="button" data-action="room-view" aria-pressed="false">Vista ampla</button>
      <div class="room-controls">
        <button type="button" class="secondary" data-action="journal-map">Mapa</button>
        <button type="button" class="secondary" data-action="room-leave">${icon('back',18)} Torna al bosc</button>
        <button type="button" class="secondary" data-action="room-inventory" aria-expanded="false" aria-controls="room-inventory">${icon('basket',18)} Decora</button>
      </div>
      <aside class="room-list" id="room-inventory" hidden>${roomInventory(progress,null)}</aside>
    `,'arcade-panel decor-room-panel',false)
    this.decorRoom=new DecorRoom($(this.modal,'.room-scene'),progress.decoration??emptyDecoration,()=>this.actions.arcade('room-leave',''))
    if(restore&&this.bedroomPosition)this.decorRoom.restorePosition(this.bedroomPosition)
  }
  walkToBedroomDoor(){
    this.decorRoom?.exitThroughDoor()
  }
  toggleBedroomInventory(){
    const list=$(this.modal,'.room-list')
    list.hidden=!list.hidden
    $(this.modal,'[data-action=room-inventory]').setAttribute('aria-expanded',String(!list.hidden))
    for(const marker of this.modal.querySelectorAll<HTMLButtonElement>('[data-room-slot]'))marker.hidden=list.hidden
  }
  updateBedroom(progress:Progress,selected:DecorSlot|null){
    this.decorRoom?.update(progress.decoration??emptyDecoration)
    const container=$(this.modal,'.room-list')
    container.innerHTML=roomInventory(progress,selected)
    for(const marker of this.modal.querySelectorAll<HTMLButtonElement>('[data-room-slot]'))
      marker.setAttribute('aria-pressed',String(marker.dataset.value===selected))
  }
  private stopDecorRoom(){
    if(this.decorRoom)this.bedroomPosition=this.decorRoom.position()
    this.decorRoom?.dispose()
    this.decorRoom=undefined
  }
  private stopShop(){
    if(!this.shopWorld)return
    this.shopPosition=this.shopWorld.position()
    this.shopWorld.dispose()
    this.shopWorld=undefined
  }
  private walkableShop(progress:Progress,entering:boolean){
    this.stopShop()
    if(entering)this.shopPosition=null
    this.panel('home',shopTheme(progress.region).name,shopRoomMarkup(progress,progress.region),'arcade-panel shop-world-panel',false)
    this.shopWorld=new ShopWorld(this.modal,this.shopPosition,entering,(stop:ShopStop)=>this.actions.arcade(stop,''))
  }
  cottage(progress:Progress){
    this.panel('home','La botiga del camí',`
      <img class="cottage-portrait" src="${asset('illustrat/botiga-exterior.webp')}" alt="">
      <p>Aquí podràs comprar coses per a la Bruna quan obri la botigueta.</p>
      <div class="reward-row"><span>${icon('wallet',20)} ${stats(progress).coins} monedes a la cartera</span></div>
      <button class="primary" data-action="resume">Surt de la botiga ${icon('arrow',19)}</button>`,'cottage-panel',false)
  }

  wallet(progress:Progress) {
    const {coins}=stats(progress)
    this.panel('wallet','El meu moneder',`
      <div class="wallet-pouch">
        <div class="wallet-coins-art" aria-hidden="true">
          <span>${catalogCoin()}</span><span>${catalogCoin()}</span><span>${catalogCoin()}</span>
        </div>
        <p class="wallet-total"><strong>${coins}</strong><span>${coins===1?'moneda':'monedes'}</span></p>
      </div>
      <button class="primary" data-action="resume">Torna a jugar ${icon('arrow',19)}</button>`,'wallet-panel',false)
  }
  private updateFullscreen(){
    const button=this.fullscreen
    const active=!!document.fullscreenElement
    const available=document.fullscreenEnabled&&typeof document.documentElement.requestFullscreen==='function'
      &&typeof document.exitFullscreen==='function'
    button.hidden=!active&&!available
    button.disabled=false
    button.setAttribute('aria-pressed',String(active))
    const label=active?'Surt de la pantalla completa':'Pantalla completa'
    button.setAttribute('aria-label',label)
    button.title=label
    button.innerHTML=icon(active?'fullscreen-exit':'fullscreen',16)
  }
  private async toggleFullscreen(){
    this.fullscreen.disabled=true
    try {
      if(document.fullscreenElement)await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      this.notify('El navegador no ha pogut canviar el mode de pantalla.')
    } finally {
      this.updateFullscreen()
    }
  }
  pause(page:MenuPage,progress:Progress,region:NewChapter|null,message:string,testing:boolean,inAdventure=false) {
    this.bookDispose?.()
    this.bookDispose=undefined
    const chapters=page==='book'?unlockedBookChapters(progress):[]
    this.modal.className=chapters.length?'panel adventure-book-view':
      page==='main'?'panel game-menu forest-menu':'panel game-menu'
    this.modal.dataset.page=page
    this.modal.innerHTML=gameMenu(page,progress,region?regions[region].name:'El bosc dels nombres',message,testing,inAdventure)
    this.modal.scrollTop=0
    if(chapters.length){
      const prev=$<HTMLButtonElement>(this.modal,'.book-prev')
      const next=$<HTMLButtonElement>(this.modal,'.book-next')
      const spreads=bookSpreads(chapters)
      let index=spreads.length-1
      const show=()=>{
        this.bookDispose?.()
        this.bookDispose=mountAdventureSpread($(this.modal,'.adventure-book'),spreads[index]).dispose
        prev.hidden=index<=0
        next.hidden=index>=spreads.length-1
      }
      prev.onclick=()=>{if(index>0){index--;show()}}
      next.onclick=()=>{if(index<spreads.length-1){index++;show()}}
      show()
    }
    this.modal.oninput=this.modal.onchange=this.modal.ondragstart=this.modal.ondragend=this.modal.ondragover=this.modal.ondrop=null
    if(page==='options'){
      this.modal.oninput=event=>{
        const input=event.target
        if(input instanceof HTMLInputElement&&input.hasAttribute('data-music-volume')){
          $(this.modal,'.menu-volume-value').textContent=`${input.value}%`
          this.actions.menu('menu-music-volume-live',input.value)
        }
      }
      this.modal.onchange=event=>{
        const input=event.target
        if(input instanceof HTMLInputElement&&input.hasAttribute('data-music-volume'))this.actions.menu('menu-music-volume',input.value)
      }
    }
    if(page==='admin')this.modal.onchange=event=>{
      const input=event.target
      if(input instanceof HTMLInputElement&&input.dataset.valleyAmbient)setComparisonFlag(input.dataset.valleyAmbient,input.checked)
    }
    if(page==='admin-games')bindGameAssignmentMenu(this.modal,()=>this.pause(page,progress,region,message,testing))
  }
  gameLab(id:NewGameId,onExit:()=>void,page:MenuPage='admin-games') {
    this.modal.className='panel game-menu lab-game'
    this.modal.dataset.page=page
    this.modal.scrollTop=0
    mountGameLab(this.modal,id,onExit)
  }
  fieldCatalog(progress:Progress,scope:FieldScope,preview=false) {
    this.panel('leaf',preview?'Prova els vuit minijocs':'Jocs del camí',fieldCatalog(progress,scope,preview),'field-catalog-panel',false)
    this.modal.scrollTop=0
  }
  fieldGame(id:FieldId,preview:boolean,getProgress:()=>Progress,finish:(entry:FieldAttempt)=>number|null,play:()=>void,exit:()=>void) {
    this.panel('leaf','Jocs del camí','<div class="field-game-host"></div>','field-game-panel',false)
    this.modal.scrollTop=0
    this.modal.focus({preventScroll:true})
    return mountFieldGame($(this.modal,'.field-game-host'),{id,preview,getProgress,finish,play,exit})
  }
  gameLabPreviewExit() {
    this.modal.querySelectorAll<HTMLButtonElement>('[data-action="resume"]').forEach(button=>{button.textContent='Torna als jocs'})
  }
  menuStatus(message:string) {
    $(this.modal,'.menu-status').textContent=message
  }
  menuMusic(selected:string,message:string) {
    this.modal.querySelectorAll<HTMLButtonElement>('[data-action="menu-music"]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.value===selected)))
    $(this.modal,'.music-status').textContent=message
  }
  menuMusicVolume(volume:number,musicActive?:boolean) {
    const slider=this.modal.querySelector<HTMLInputElement>('[data-music-volume]')
    if(slider)slider.value=String(volume)
    const readout=this.modal.querySelector<HTMLElement>('.menu-volume-value')
    if(readout)readout.textContent=`${volume}%`
    if(musicActive!==undefined){
      const toggle=this.modal.querySelector<HTMLButtonElement>('[data-action="menu-music-toggle"]')
      if(toggle){
        toggle.setAttribute('aria-pressed',String(musicActive))
        toggle.innerHTML=`${icon(musicActive?'sound':'mute',21)}<span>Música ${musicActive?'activada':'desactivada'}</span>`
      }
    }
  }
  menuSound(muted:boolean) {
    const button=$<HTMLButtonElement>(this.modal,'[data-action="menu-mute"]')
    button.setAttribute('aria-pressed',String(!muted))
    button.innerHTML=`${icon(muted?'mute':'sound',21)}<span>So ${muted?'desactivat':'activat'}</span>`
  }
  clearNotice() {
    window.clearTimeout(this.toastTimer)
    this.toast.textContent=''
    this.toast.classList.remove('visible')
  }
  notify(message:string) {
    window.clearTimeout(this.toastTimer)
    this.toast.textContent=message
    this.toast.classList.add('visible')
    this.toastTimer=window.setTimeout(()=>this.toast.classList.remove('visible'),4300)
  }
}
