import { answerSeal } from './answer-seal'
import { asset } from './assets'
import { icon } from './icons'
import type { NewChapter } from './chapters'
import { stageAvailable, stageName } from './interstage'
import type { Progress } from './progress'
import { prepareStorybook, storybookTitle, trialSkipButton } from './storybook-game'
import { dealField, fieldGames, fieldIds, fieldLevelNames, suggestedFieldLevel,
  type FieldAttempt, type FieldId, type FieldLevel, type FieldRound } from './field-games'
import { detectiveBoard, factoryBoard, glassBoard, jumpsBoard, prop, sprite, type FieldBoard } from './field-play'
import { boxBoard, marketBoard, robotBoard, surveyBoard } from './field-play-more'

export type FieldScope='all'|'forest'|NewChapter
export const availableField=(scope:FieldScope,p:Progress,preview=false)=>fieldIds.filter(id=>
  (scope==='all'||scope===fieldGames[id].region)&&(preview||stageAvailable(fieldGames[id].region,p)))

const art=(id:FieldId)=>asset('illustrat/field-scene-'+id+'.webp')
export function fieldCatalog(p:Progress,scope:FieldScope,preview:boolean){
  return '<div class="field-directory"><ul>'+fieldIds.filter(id=>scope==='all'||scope===fieldGames[id].region).map(id=>{
    const game=fieldGames[id],open=preview||stageAvailable(game.region,p)
    const earned=p.fieldLearning?.earned[id]??0
    return '<li><button type="button" data-action="field-play" data-value="'+id+'" '+(open?'':'disabled')+'>'+
      '<img src="'+art(id)+'" alt="" draggable="false"><span><strong>'+game.name+'</strong><small>'+game.concept+'</small>'+
      '<small>'+stageName(game.region,p)+(earned?' · ✓ Jugat':'')+(open?'':' · Pendent')+'</small></span></button></li>'
  }).join('')+'</ul>'+ (preview?fieldReport(p):'')+
    '<button class="secondary" data-action="field-exit">'+icon('back',18)+(preview?' Torna a Administració':scope==='all'?' Torna al menú':' Torna al camí')+'</button></div>'
}
function fieldReport(progress:Progress){
  const log=(progress.fieldLearning?.history??[]).filter(entry=>!entry.skipped)
  const rows=fieldIds.flatMap(id=>{
    const attempts=log.filter(entry=>entry.game===id)
    if(!attempts.length)return []
    const solved=attempts.filter(row=>row.solved)
    const comfortable=attempts.slice(-3).filter(row=>row.solved&&row.attempts<=2&&!row.hints).length>=2
    return ['<li><strong>'+fieldGames[id].concept+'</strong> · '+solved.length+'/'+attempts.length+' resolts · '+
      (comfortable?'Bon domini recent':'Pot practicar amb ajuda')+' · '+fieldLevelNames[suggestedFieldLevel(log,id)]+'</li>']
  })
  return '<details class="field-report"><summary>Seguiment educatiu</summary>'+
    (rows.length?'<ul>'+rows.join('')+'</ul>':'<p>El resum s’omplirà quan la Bruna faci activitats en una partida normal.</p>')+'</details>'
}

type FieldOptions={
  id:FieldId
  preview:boolean
  getProgress:()=>Progress
  finish:(entry:FieldAttempt)=>number|null
  play:()=>void
  exit:()=>void
}

function boardFor(round:FieldRound,level:FieldLevel):FieldBoard{
  switch(round.id){
    case 'factory':return factoryBoard(round)
    case 'jumps':return jumpsBoard(round,level)
    case 'box':return boxBoard(round)
    case 'detective':return detectiveBoard(round)
    case 'glass':return glassBoard(round)
    case 'marketList':return marketBoard(round)
    case 'robot':return robotBoard(round)
    case 'survey':return surveyBoard(round,level)
  }
}

export function mountFieldGame(host:HTMLElement,opts:FieldOptions){
  const meta=fieldGames[opts.id]
  const progress=opts.getProgress()
  const practice:FieldAttempt[]=[]
  const difficulty=()=>suggestedFieldLevel([...(opts.getProgress().fieldLearning?.history??[]),...practice],opts.id)
  let level=difficulty()
  let serial=progress.fieldLearning?.next[opts.id]??0
  let round=dealField(opts.id,level,serial,progress.variant)
  let board=boardFor(round,level),tries=0,hints=0,interacted=false,settled=false,complete=false,feedback='',retry=false
  prepareStorybook(host,'field')
  host.classList.add('field-page')
  host.dataset.fieldGame=opts.id
  host.style.setProperty('--field-art','url("'+art(opts.id)+'")')
  host.innerHTML=storybookTitle(icon(meta.symbol,24),meta.name,'')+
    '<div class="field-instruction"><p class="field-task"></p><button type="button" class="secondary" data-field="hint">'+icon('help',21)+' Pista</button></div>'+
    '<div class="field-stage" tabindex="0" aria-label="Tauler"></div><div class="field-result" aria-live="polite"></div>'+
    '<footer class="field-footer storybook-actions"><button type="button" class="secondary" data-field="exit">'+icon('back',19)+' <span>Torna als jocs</span></button>'+
    '<div class="field-validation"></div>'+
    '<button type="button" class="secondary" data-field="reset">'+icon('restart',19)+' <span>Reinicia</span></button>'+
    '<button type="button" class="secondary" data-field="next" hidden><span>Un altre repte</span> '+icon('arrow',19)+'</button></footer>'+trialSkipButton('data-field')
  const stage=host.querySelector<HTMLElement>('.field-stage')!
  const live=host.querySelector<HTMLElement>('.field-result')!
  const counter=host.querySelector<HTMLElement>('.storybook-header small')!
  const task=host.querySelector<HTMLElement>('.field-task')!
  const validation=host.querySelector<HTMLElement>('.field-validation')!
  const resetButton=host.querySelector<HTMLButtonElement>('[data-field=reset]')!
  const nextButton=host.querySelector<HTMLButtonElement>('[data-field=next]')!
  const hintButton=host.querySelector<HTMLButtonElement>('[data-field=hint]')!
  const skipButton=host.querySelector<HTMLButtonElement>('[data-field=skip]')!
  const status=()=>{live.textContent=feedback;live.classList.toggle('field-win',complete)}
  function save(solved:boolean,skipped=false){
    if(settled)return 0
    const entry={...record(),solved,...(skipped?{skipped:true}:{})}
    if(opts.preview){settled=true;if(practice.length===32)practice.shift();practice.push(entry);return 0}
    const coins=opts.finish(entry)
    settled=coins!==null
    return coins
  }
  function record():FieldAttempt{
    return {game:opts.id,concept:meta.concept,level,serial,solved:false,attempts:tries,hints,date:new Date().toISOString().slice(0,10)}
  }
  function newRound(){
    if(!settled)save(false)
    const saved=opts.getProgress()
    serial=opts.preview?serial+1:saved.fieldLearning?.next[opts.id]??0
    level=difficulty()
    round=dealField(opts.id,level,serial,saved.variant)
    board=boardFor(round,level)
    tries=hints=0;complete=settled=interacted=retry=false;feedback=''
    stage.scrollTop=0
  }
  function reset(){
    board=boardFor(round,level)
    retry=false
    feedback='Pots tornar a provar-ho amb les mateixes peces.'
  }
  function render(){
    const scene=complete&&(round.id==='detective'?'<div class="field-treasure">'+sprite(round.treasure)+'</div>':
      round.id==='survey'||round.id==='marketList'?'<div class="field-treasure field-picnic">'+prop('berenar')+'</div>':'')
    stage.innerHTML=board.html()+(scene||'')
    host.classList.toggle('field-complete',complete)
    stage.inert=complete
    task.textContent=board.task
    counter.textContent='Repte '+(serial+1)
    validation.innerHTML=answerSeal('validate',complete?'stamped':!board.ready()?'waiting':retry?'retry':'ready').replace('data-action=','data-field=')
    resetButton.hidden=complete
    hintButton.disabled=complete
    skipButton.hidden=complete
    nextButton.hidden=!complete
    status()
    requestAnimationFrame(()=>stage.toggleAttribute('data-scrollable',stage.scrollHeight>stage.clientHeight+2))
  }
  function correct(){
    const step=board.step?.()??null
    if(step===true){feedback='Exacte! Continua llegint el gràfic.';retry=false;return}
    tries=Math.min(tries+1,99)
    if(step===false||!board.valid()){
      feedback=board.hint();retry=true
      board.retry?.()
      return
    }
    board.win?.()
    complete=true
    const coins=save(true)
    opts.play()
    feedback=board.success+(opts.preview?'':coins===null?' El navegador no ha pogut desar la ronda.':
      coins>0?' +'+coins+(coins===1?' moneda.':' monedes.'):' Repte resolt i desat.')
  }
  const exit=()=>{
    window.removeEventListener('pagehide',recordLeaving)
    recordLeaving()
    opts.exit()
  }
  function recordLeaving(){
    if(interacted&&!settled)save(false)
  }
  window.addEventListener('pagehide',recordLeaving,{once:true})

  host.addEventListener('click',event=>{
    const target=(event.target as Element).closest<HTMLButtonElement>('button[data-field]')
    if(!target||target.disabled)return
    const action=target.dataset.field,value=Number(target.dataset.v??0)
    if(action==='exit'){exit();return}
    if(action==='next'&&complete)newRound()
    else if(complete)return
    else if(action==='skip'){
      complete=save(true,true)!==null
      feedback=complete?'Prova completada.':'No s’ha pogut desar la prova. Torna-ho a provar.'
    }
    else if(action==='reset'){interacted=true;reset()}
    else if(action==='hint'){interacted=true;hints=Math.min(hints+1,99);feedback=board.hint();status();return}
    else if(action==='validate'&&board.ready()){interacted=true;correct()}
    else if(action){
      interacted=true
      feedback=board.act(action,value)??''
      retry=false
    }
    render()
    if(document.activeElement===document.body&&event.detail===0){
      host.querySelector<HTMLButtonElement>('[data-field="'+action+'"]'+(target.dataset.v===undefined?'':'[data-v="'+value+'"]')+':not([disabled])')?.focus({preventScroll:true})
    }
  })

  type Drag={id:number;piece:number;x:number;y:number;source:HTMLElement;ghost:HTMLElement|null}
  let carry:Drag|undefined
  const clear=()=>{carry?.ghost?.remove();carry=undefined}
  stage.addEventListener('pointerdown',event=>{
    const source=(event.target as Element).closest<HTMLElement>('[data-field-drag]:not([disabled])')
    if(!source||!event.isPrimary||event.button!==0||!board.drag||complete)return
    carry={id:event.pointerId,piece:Number(source.dataset.fieldDrag),x:event.clientX,y:event.clientY,source,ghost:null}
  })
  stage.addEventListener('pointermove',event=>{
    if(!carry||event.pointerId!==carry.id)return
    if(!carry.ghost&&Math.hypot(event.clientX-carry.x,event.clientY-carry.y)>9){
      stage.setPointerCapture(event.pointerId)
      carry.ghost=carry.source.cloneNode(true) as HTMLElement
      carry.ghost.className='field-ghost'
      carry.ghost.setAttribute('aria-hidden','true')
      carry.ghost.setAttribute('tabindex','-1')
      document.body.appendChild(carry.ghost)
    }
    if(carry.ghost){carry.ghost.style.left=event.clientX+'px';carry.ghost.style.top=event.clientY+'px'}
  })
  stage.addEventListener('pointerup',event=>{
    if(!carry||event.pointerId!==carry.id)return
    const drag=carry
    clear()
    if(!drag.ghost)return
    const target=document.elementFromPoint(event.clientX,event.clientY)?.closest<HTMLElement>('[data-field-drop]')
    if(!target||!board.drag)return
    interacted=true
    feedback=board.drag(drag.piece,Number(target.dataset.fieldDrop))??''
    render()
  })
  stage.addEventListener('pointercancel',clear)
  stage.addEventListener('lostpointercapture',event=>{if(event.target===stage)clear()})
  render()
  return {exit:()=>{clear();exit()}}
}
