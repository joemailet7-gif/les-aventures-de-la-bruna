import { asset } from './assets'
import { icon } from './icons'
import { campaignSelector, setCampaignArt } from './campaign-art'

/** A single compact frame around the original challenge markup. Original action nodes stay
 * in their existing DOM scope so their own event handlers, state, validation and progress
 * keep working. The accessible toolbar proxies only navigation/support actions, not answers. */
const challengeSelector='.valley-sparks-panel,.chapter-panel:has(.market-scale-game),.sudoku-panel:has(.sudoku-storybook),.chapter-panel:has(.native-storybook.storybook-words),.chapter-panel:has(.native-storybook.storybook-music),.chapter-panel:has(.native-storybook.storybook-pattern),.chapter-panel:has(.native-storybook.storybook-share),.chapter-panel:has(.native-storybook.storybook-market:not(.market-scale-game)),.chapter-panel:has(.native-storybook.storybook-shapes),.storybook-panel:has(.rest-b-game),.storybook-panel.rest-b-game,.chapter-panel:has(.native-storybook.storybook-measure),.chapter-panel:has(.native-storybook.storybook-series),.chapter-panel:has(.native-storybook.storybook-multiple),.basket-panel:has(.basket-storybook),.field-game-panel:has(.field-page)'
const backSelector='[data-action="resume"],[data-action="arcade-room"],[data-lab="exit"],[data-special="exit"],[data-field="exit"],[data-spark-leave],[data-market-scale="exit"],[data-mill-close],[data-demo-leave],[data-leave],[data-lake="exit"],.chapter-exit,.lock-return,[data-basket="exit"]'
const hintSelector='[data-compact-hint],[data-hint],[data-spark-hint],[data-market-scale="hint"],[data-action="hint"],[data-action="shape-hint"],[data-action="sudoku-hint"],[data-field="hint"],[data-lab="hint"],[data-special="hint"],[data-hill-hint],[data-mill-hint],.hint-toggle,.ladder-hint,[data-help="hint"],[data-action$="-hint"]'
const optionSelector='.trial-skip,[data-action="music-reset"],[data-spark-skip],[data-hill-skip],[data-lab="reset"],[data-market-scale="reset"],[data-special="reset"],[data-field="reset"],[data-grove-reset],[data-lake="reset"],[data-action="sudoku-reset"],[data-action$="-reset"],[data-action="lab-repeat"],[data-action="sudoku-repeat"],.ladder-reset,[data-help="instructions"],[data-compact-info],[data-lab="next"],[data-special="next"],[data-field="next"],[data-action="mute"],[data-action="chapter-repeat"],[data-action="maze-reset"],[data-action="ribbon-reset"]'
const primarySelector='.answer-seal,.market-check-btn,.lock-submit:not([hidden]),[data-mill-tap]:not([hidden]),.table-next,[data-field="next"]:not([hidden])'
const controlClass='compact-original-control'
const progressSelectors=['.spark-heading span','.market-scale-game .storybook-header small','.trivial-status span','.field-page .storybook-header small','.storybook-header small','.lab-header small','.chapter-counter','.ladder-head','.mill-station strong','.lock-progress','.story-progress']
const titleSelector='.storybook-header,.lab-header'
const isElement=(value:Element|null):value is HTMLElement=>value instanceof HTMLElement
const isButton=(el:HTMLElement)=>el instanceof HTMLButtonElement
const unavailable=(el:HTMLElement):boolean=>!!el.hidden||!!el.closest('[hidden]')||el.style.visibility==='hidden'||(isButton(el)&&el.disabled)||el.getAttribute('aria-disabled')==='true'
const visibleSource=(el:HTMLElement)=>!el.hidden&&!el.closest('[hidden]')&&el.style.visibility!=='hidden'&&(el.classList.contains(controlClass)||getComputedStyle(el).display!=='none')
const cleanLabel=(el:HTMLElement)=> (el.getAttribute('aria-label')||el.innerText||el.textContent||el.title||'').trim().replace(/^[\s←↶↻→»✓💡📖]+|[\s←↶↻→»✓]+$/gu,'').replace(/\s+/g,' ')
const isNext=(el:HTMLElement)=>/^(next|lab-repeat|sudoku-repeat|chapter-repeat)$/.test(el.dataset.lab??el.dataset.special??el.dataset.field??el.dataset.action??'')
const isStamped=(el:HTMLElement)=>el.dataset.sealState==='stamped'

export function installCompactChallenges(panel:HTMLElement,root:HTMLElement){
  const overlay=panel.closest<HTMLElement>('.overlay')
  let raf=0
  let bar:HTMLElement|undefined, hintProxy:HTMLButtonElement|undefined
  let sources:HTMLElement[]=[]
  let originBack:HTMLElement|undefined,originHint:HTMLElement|undefined
  let optionSources:HTMLElement[]=[]
  let optionSignature=''
  let currentOptions:{el:HTMLElement;label:string}[]=[]
  let progressRaw=''
  const menuOpen=()=>bar?.querySelector<HTMLButtonElement>('.compact-more')?.getAttribute('aria-expanded')==='true'
  function closeMenu(){
    const more=bar?.querySelector<HTMLButtonElement>('.compact-more'),popup=bar?.querySelector<HTMLElement>('.compact-options')
    if(more)more.setAttribute('aria-expanded','false')
    if(popup)popup.hidden=true
  }
  function activate(el:HTMLElement|undefined){if(el&&!unavailable(el)&&el.isConnected)el.click()}
  function proxy(label:string,cls:string,source:()=>HTMLElement|undefined){
    const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label
    b.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();activate(source())})
    return b
  }
  function setupBar(){
    bar=document.createElement('nav');bar.className='compact-challenge-bar';bar.setAttribute('aria-label','Controls del repte')
    bar.innerHTML=`<button type="button" class="compact-back" aria-label="Torna" title="Torna">${icon('back',20)}</button><strong>La Bruna</strong><span class="compact-progress" aria-live="polite"></span><button type="button" class="compact-more" aria-haspopup="true" aria-expanded="false" aria-label="Més opcions" title="Més opcions">⋯</button><div class="compact-options" role="group" aria-label="Més opcions del repte" hidden></div>`
    bar.querySelector<HTMLButtonElement>('.compact-back')!.onclick=event=>{event.stopPropagation();closeMenu();activate(originBack)}
    bar.querySelector<HTMLButtonElement>('.compact-more')!.onclick=event=>{
      event.stopPropagation();const b=event.currentTarget as HTMLButtonElement,popup=bar!.querySelector<HTMLElement>('.compact-options')!,show=popup.hidden
      popup.hidden=!show;b.setAttribute('aria-expanded',String(show));if(show)popup.querySelector<HTMLButtonElement>('button:not([disabled])')?.focus({preventScroll:true})
    }
    bar.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuOpen()){event.preventDefault();event.stopPropagation();closeMenu();bar?.querySelector<HTMLButtonElement>('.compact-more')?.focus({preventScroll:true})}})
    panel.prepend(bar)
  }
  function remove(){
    panel.classList.remove('compact-challenge','compact-native-hint-present','compact-next-three','compact-third-three','campaign-art','compact-rest-a')
    for(const source of sources)source.classList.remove(controlClass)
    sources=[];originBack=originHint=undefined;optionSources=[];optionSignature='';progressRaw=''
    bar?.remove();bar=undefined;hintProxy?.remove();hintProxy=undefined
    panel.querySelectorAll('.compact-context-relocated').forEach(el=>el.classList.remove('compact-context-relocated'))
    panel.querySelectorAll('.compact-stamp-hidden').forEach(el=>el.classList.remove('compact-stamp-hidden'))
  }
  function labelProgress(raw:string){
    const m=raw.match(/(?:repte|comanda|pregunta|ronda|pas|etapa)\s*(\d+)\s*(?:de|\/)\s*(\d+)/iu)
    const all=[...raw.matchAll(/(\d+)\s*(?:de|\/)\s*(\d+)/giu)]
    if(all.length)return `${all.at(-1)![1]} de ${all.at(-1)![2]}`
    if(m)return `${m[1]} de ${m[2]}`
    const n=raw.match(/(\d+)\s*$/u)
    return n?`Repte ${n[1]}`:'Repte'
  }
  const observer=new MutationObserver(records=>{
    const relevant=records.some(r=>{
      const target=r.target instanceof Element?r.target:r.target.parentElement
      if(target===overlay&&r.attributeName==='aria-hidden')return true
      return target&&!target.closest('.compact-challenge-bar,.compact-hint')&&(r.type!=='attributes'||r.attributeName!=='class'||target===panel||target.classList.contains(controlClass)||target.classList.contains('answer-seal'))
    })
    if(relevant)schedule()
  })
  function observe(){
    observer.observe(panel,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','disabled','aria-expanded','aria-pressed','aria-disabled','data-seal-state','open']})
    if(overlay)observer.observe(overlay,{attributes:true,attributeFilter:['aria-hidden']})
  }
  function refresh(){
    observer.disconnect();raf=0
    try{
      // The world may retain this panel in the DOM after resume. Reset only its
      // compact presentation when the overlay is hidden, without touching gameplay.
      if(overlay?.getAttribute('aria-hidden')==='true'||!panel.matches(challengeSelector+','+campaignSelector)||panel.matches('.reward-panel,.small-panel')){remove();return}
      if(!panel.querySelector(primarySelector+',.storybook-game,.lab-board,.lake-puzzle,.valley-sparks,.grove-board,.mill-puzzle,.mill-hill-panel,.field-stage,.chapter-scene,.basket-game,.sudoku-game')){remove();return}
      panel.classList.add('compact-challenge')
      const campaign=setCampaignArt(panel)
      const restA=!!panel.querySelector('.native-storybook:is(.storybook-measure,.storybook-series,.storybook-multiple),.basket-storybook,.field-page')
      panel.classList.toggle('compact-rest-a',restA)
      if(restA){
        for(const [property,file] of Object.entries({
          '--rest-meadow':'rest-a-meadow.webp','--rest-branch':'rest-a-branch.webp',
          '--rest-glade':'rest-a-glade.webp','--rest-lab':'rest-a-lab.webp',
          '--rest-basket':'rest-a-basket.webp','--rest-cube':'rest-a-cube.webp','--rest-chest':'rest-a-chest.webp',
          '--rest-glass':'rest-a-glass.webp','--rest-acorn':'field-agla.webp',
          '--rest-lantern':'vall-fanalet-magic.webp','--rest-wood':'reptes-fusta-clara.webp','--rest-dark-wood':'reptes-fusta-fosca.webp',
          '--rest-market':'reptes-paradeta.webp','--rest-board':'reptes-tauler-fusta.webp',
          '--rest-marti':'marti-excursio.webp','--rest-martina':'martina-excursio.webp'
        }))panel.style.setProperty(property,`url('${asset('illustrat/'+file)}')`)
      }

      const nextThree=!campaign&&!!panel.querySelector('.native-storybook:is(.storybook-words,.storybook-music,.storybook-pattern)')
      const thirdThree=!campaign&&!!panel.querySelector('.native-storybook:is(.storybook-share,.storybook-market,.storybook-shapes)')
      const shareThird=thirdThree&&!!panel.querySelector('.native-storybook.storybook-share')
      panel.classList.toggle('compact-third-three',thirdThree)
      if(thirdThree){
        for(const [property,file] of Object.entries({
          '--reptes-jar-blue':'reptes-pot-blau.webp','--reptes-jar-pink':'reptes-pot-rosa.webp','--reptes-firefly':'reptes-cuca.webp',
          '--reptes-bench':'reptes-tauler-fusta.webp','--reptes-wood':'reptes-fusta-clara.webp','--reptes-dark-wood':'reptes-fusta-fosca.webp',
          '--reptes-coin':'reptes-moneda.webp','--reptes-purse':'reptes-monedero.webp','--reptes-stall':'reptes-paradeta.webp'
        }))panel.style.setProperty(property,`url('${asset('illustrat/'+file)}')`)
      }
      panel.classList.toggle('compact-next-three',nextThree||shareThird)
      if(nextThree){panel.style.setProperty('--challenge-lantern',`url('${asset('illustrat/vall-fanalet-magic.webp')}')`);panel.style.setProperty('--challenge-crystal',`url('${asset('illustrat/shop-llum-cristall.webp')}')`)}
      if(panel.matches('.valley-sparks-panel')){panel.style.setProperty('--storybook-art',`url('${asset('illustrat/jocs-ornaments.png')}')`);panel.closest<HTMLElement>('.overlay')?.style.setProperty('--storybook-woods',`url('${asset('illustrat/menu-bosc.webp')}')`)}
      const headerTitle=panel.matches('.valley-sparks-panel')?'Espurnes màgiques':panel.matches('.sudoku-panel')?'Sudoku de verdures':'Comanda de fruita'
      if(!bar?.isConnected){bar=undefined;hintProxy?.remove();hintProxy=undefined;optionSignature='';progressRaw='';setupBar()}
      bar!.querySelector('strong')!.textContent=campaign||restA?'Les aventures de la Bruna':nextThree||shareThird||(panel.matches('.rest-b-game')||panel.querySelector('.rest-b-game'))?'Les aventures de la Bruna':thirdThree?'La Bruna':panel.querySelector('.market-scale-game')&&!panel.querySelector('.market-scale-game h2')?.textContent?.toLowerCase().includes('fruita')?'Comanda del mercat':headerTitle
      const elements=(s:string)=>Array.from(panel.querySelectorAll<HTMLElement>(s)).filter(visibleSource)
      const back=elements(backSelector).find(el=>!el.classList.contains('primary'))
      const hint=elements(hintSelector).find(el=>!el.closest('.hint,.market-hint-box'))
      const activeCheck=elements(primarySelector).some(el=>!isStamped(el)&&!el.matches('.table-next,[data-field="next"]'))
      const memoryInProgress=!!panel.querySelector('.memory-card:not(.matched)')
      const extras=elements(optionSelector).filter(el=>el!==back&&el!==hint&&((memoryInProgress&&el.classList.contains('table-next'))||((!isNext(el)||activeCheck)&&!el.classList.contains('table-next'))))
      // A completion/next action stays visible as the one primary action, not in the options menu.
      const primaryNext=elements(primarySelector).find(el=>el.matches('.table-next,[data-field="next"]')&&!activeCheck)
      panel.querySelectorAll<HTMLElement>('.answer-seal').forEach(el=>el.classList.toggle('compact-stamp-hidden',!!primaryNext&&isStamped(el)))
      const nextSources=[...new Set([...(back?[back]:[]),...(hint?[hint]:[]),...extras])]
      for(const old of sources)if(!nextSources.includes(old))old.classList.remove(controlClass)
      for(const src of nextSources)src.classList.add(controlClass)
      sources=nextSources;originBack=back;originHint=hint;optionSources=extras
      const backControl=bar!.querySelector<HTMLButtonElement>('.compact-back')!
      backControl.hidden=!back;backControl.disabled=!back||unavailable(back)
      if(back){const label=cleanLabel(back)||'Torna';backControl.setAttribute('aria-label',label);backControl.title=label}
      const raw=progressSelectors.flatMap(selector=>{const el=panel.querySelector<HTMLElement>(selector),value=el?.textContent?.trim();return value?[{el,value}]:[]})[0]
      if(raw&&raw.value!==progressRaw){progressRaw=raw.value;const p=bar!.querySelector<HTMLElement>('.compact-progress')!;p.textContent=labelProgress(progressRaw);p.setAttribute('aria-label',progressRaw);p.title=progressRaw}
      const fraction=raw?.value.match(/(\d+)\s*de\s*(\d+)/gu)?.at(-1)?.match(/(\d+)\s*de\s*(\d+)/u)
      if(nextThree||thirdThree||restA){const p=bar!.querySelector<HTMLElement>('.compact-progress')!;p.classList.toggle('compact-real-fraction',!!fraction);if(fraction)p.style.setProperty('--compact-fraction',String(Math.min(1,Number(fraction[1])/Math.max(1,Number(fraction[2])))*100)+'%')}
      else if(!raw){progressRaw='';bar!.querySelector<HTMLElement>('.compact-progress')!.textContent='Repte'}
      panel.querySelectorAll('.compact-context-relocated').forEach(el=>{if(el!==raw?.el)el.classList.remove('compact-context-relocated')})
      // Only hide duplicated compact header context, not live puzzle counts or coin rewards.
      if(raw?.el?.matches('.storybook-header small,.lab-header small,.spark-heading span,.chapter-counter,.mill-station strong'))raw.el.classList.add('compact-context-relocated')
      const title=panel.querySelector<HTMLElement>(titleSelector)??panel.querySelector<HTMLElement>('.panel-content')
      panel.querySelectorAll<HTMLButtonElement>('.answer-seal:not([data-seal-state=stamped])').forEach(el=>{const label=el.querySelector('.seal-label');if(label&&label.textContent!=='Comprova'){label.textContent='Comprova';el.setAttribute('aria-label','Comprova la resposta')}})
      panel.classList.toggle('compact-native-hint-present',!!hint&&!title?.matches(titleSelector))
      if(hint&&title){
        if(!hintProxy?.isConnected||hintProxy.parentElement!==title){hintProxy?.remove();hintProxy=proxy('💡 Pista','compact-hint',()=>originHint);title.append(hintProxy)}
        hintProxy.disabled=unavailable(hint);hintProxy.classList.toggle('compact-hint-native',!title.matches(titleSelector));hintProxy.title=cleanLabel(hint)||'Pista';hintProxy.setAttribute('aria-label',cleanLabel(hint)||'Pista')
      }else{hintProxy?.remove();hintProxy=undefined}
      const popup=bar!.querySelector<HTMLElement>('.compact-options')!,more=bar!.querySelector<HTMLButtonElement>('.compact-more')!
      const globalMute=root.querySelector<HTMLElement>('.topbar .mute'),full=root.querySelector<HTMLElement>('.fullscreen-corner')
      const extraOptions=[...optionSources.map(el=>({el,label:cleanLabel(el)||'Opció'})),...(globalMute&&!globalMute.hidden?[{el:globalMute,label:globalMute.getAttribute('aria-label')||globalMute.title||'Canvia el so'}]:[]),...(full&&!full.hidden?[{el:full,label:full.getAttribute('aria-label')||full.title||'Pantalla completa'}]:[])]
      // Update the actual proxy targets after each puzzle redraw without closing an open menu.
      currentOptions=extraOptions
      const signature=extraOptions.map(({el,label})=>`${label}|${unavailable(el)}|${el.getAttribute('aria-expanded')??''}`).join(';')
      if(signature!==optionSignature||popup.children.length!==extraOptions.length){
        optionSignature=signature;popup.replaceChildren(...extraOptions.map(({el,label},i)=>{
          const button=proxy(label,'compact-option',()=>currentOptions[i]?.el);button.disabled=unavailable(el);button.addEventListener('click',()=>closeMenu());return button
        }))
      }
      more.hidden=!extraOptions.length
      if(!extraOptions.length)closeMenu()
    }finally{observe()}
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(refresh)}
  root.addEventListener('click',event=>{if(menuOpen()&&!(event.target instanceof Node&&bar?.contains(event.target)))closeMenu()},true)
  observe();schedule()
}
