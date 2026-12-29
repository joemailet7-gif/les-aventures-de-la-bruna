import { asset } from './assets'
import { answerSeal } from './answer-seal'
import { valleyExercise, valleyStage, valleyStages, type SparkResponse } from './valley-mission'

export function mountValleySparks(host:HTMLElement,step:number,variant:number,finish:(value:SparkResponse,skip?:boolean)=>boolean,leave:()=>void){
  const task=valleyExercise(step,variant),stage=valleyStage(step)
  const partition=task.kind==='share'
  const addsToLantern=task.kind==='missing'||task.kind==='compare'
  let locked=false,activeBasket=0
  const pieces=Array.from({length:task.limit},(_,i)=>
    `<button type="button" class="spark-piece" aria-label="Prepara l’espurna ${i+1}" aria-pressed="false" data-spark="${i+1}"><span class="spark-fire" aria-hidden="true"></span></button>`).join('')
  const equation=task.equation.replaceAll('?','<span class="spark-unknown" data-spark-answer>?</span>')
  const answerHelp=partition?'Tria un cistell i toca una espurna, o arrossega-l’hi.':'Toca les espurnes o arrossega-les a la safata.'
  host.classList.remove('spark-charged')
  host.dataset.sparkCharge=String(step%3)
  host.innerHTML=`
    <header class="spark-heading"><b>${valleyStages[stage].title}</b><span>Etapa ${stage+1} de 3 · ${step%3+1} de 3</span></header>
    <div class="spark-equation" aria-label="${task.equation}">${equation}</div>
    <p class="spark-prompt" aria-label="${task.prompt}">${step===0?"Prepara el total d’espurnes.":task.prompt}</p>
    <div class="spark-scene${partition?' spark-scene-compact':''}">
      <img class="spark-lantern" src="${asset('illustrat/vall-fanalet-magic.webp')}" alt="Fanalet màgic de la Bruna" draggable="false">
      ${partition?'':`<strong class="spark-plaque" data-spark-lantern>${task.start===0?'Llum per al fanalet':`Al fanalet: ${task.start}`}</strong>`}
    </div>
    <div class="spark-reserve">
      <strong class="spark-plaque">Espurnes disponibles</strong>
      <div class="spark-pieces${task.limit<=8?' spark-pieces-small':''}" data-spark-reserve role="group" aria-label="Espurnes disponibles">${pieces}</div>
    </div>
    ${partition?`<div class="spark-baskets">
      ${[1,2].map(n=>`<div class="spark-basket" data-basket-card>
        <button type="button" class="spark-basket-pick" data-spark-basket="${n}" aria-pressed="${n===1}">
          <img src="${asset('illustrat/shop-cistell-vimet.webp')}" alt="" draggable="false">
          <span>Cistell ${n}</span><b data-spark-count aria-live="polite">0</b>
        </button>
        <div class="spark-pieces" data-spark-tray role="group" aria-label="Espurnes del cistell ${n}"></div>
      </div>`).join('')}
    </div>`:`<div class="spark-tray" style="--spark-tray:url('${asset('illustrat/vall-safata-espurnes.webp')}')">
      <div class="spark-tray-well">
        <div class="spark-pieces" data-spark-tray role="group" aria-label="Espurnes preparades"></div>
      </div>
      <div class="spark-tray-label"><strong class="spark-plaque">Preparades: <span data-spark-count aria-live="polite">0</span></strong></div>
    </div>`}
    <p class="spark-help" role="status">${answerHelp}</p>
    <footer class="spark-actions storybook-actions">
      <button type="button" class="lab-btn" data-spark-leave>← Torna al camí</button>
      ${answerSeal('valley-spark','waiting')}
      <button type="button" class="lab-btn" data-spark-hint>Vull una pista</button>
    </footer>
    <button type="button" class="trial-skip" data-spark-skip>Salta la prova</button>`
  const lantern=host.querySelector<HTMLImageElement>('.spark-lantern')!
  const lanternLabel=host.querySelector<HTMLElement>('[data-spark-lantern]')!
  const reserve=host.querySelector<HTMLElement>('[data-spark-reserve]')!
  const trays=Array.from(host.querySelectorAll<HTMLElement>('[data-spark-tray]'))
  const counts=Array.from(host.querySelectorAll<HTMLElement>('[data-spark-count]'))
  const baskets=Array.from(host.querySelectorAll<HTMLButtonElement>('[data-spark-basket]'))
  const help=host.querySelector<HTMLElement>('.spark-help')!
  const validation=host.querySelector<HTMLButtonElement>('.answer-seal')!
  const skip=host.querySelector<HTMLButtonElement>('[data-spark-skip]')!
  const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches

  function fly(piece:HTMLElement,index:number){
    if(!animate||typeof piece.animate!=='function')return
    const pieceRect=piece.getBoundingClientRect(),lanternRect=lantern.getBoundingClientRect(),frame=host.getBoundingClientRect()
    const pieceX=pieceRect.x+pieceRect.width/2-frame.x,pieceY=pieceRect.y+pieceRect.height/2-frame.y
    const flameX=lanternRect.x+lanternRect.width/2-frame.x,flameY=lanternRect.y+lanternRect.height*.64-frame.y
    const x=pieceX,y=pieceY,dx=flameX-x,dy=flameY-y
    const light=document.createElement('span')
    light.className='spark-flight spark-fire'
    light.setAttribute('aria-hidden','true')
    light.style.left=x+'px';light.style.top=y+'px'
    host.append(light)
    const animation=light.animate([
      {transform:'translate(-50%,-50%) scale(1)',opacity:1},
      {transform:`translate(calc(-50% + ${dx*.5+(index%3-1)*15}px),calc(-50% + ${dy*.36}px)) scale(1.05)`,opacity:1},
      {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.25)`,opacity:.1},
    ],{duration:480,delay:index%4*35,easing:'ease-in-out',fill:'both'})
    animation.onfinish=()=>light.remove()
  }

  function selectBasket(index:number){
    activeBasket=index
    baskets.forEach((button,j)=>button.setAttribute('aria-pressed',String(index===j)))
  }
  baskets.forEach((basket,i)=>basket.onclick=()=>{
    if(locked)return
    selectBasket(i)
    help.textContent=`Cistell ${i+1} seleccionat. Toca una espurna de la reserva.`
  })
  function movePiece(piece:HTMLButtonElement,target:HTMLElement,fromTap:boolean){
    if(locked||target===piece.parentElement)return
    const before=animate&&fromTap?piece.getBoundingClientRect():undefined
    const prepared=target!==reserve
    if(prepared){
      selectBasket(trays.indexOf(target))
      target.append(piece)
    }else{
      const next=Array.from(reserve.children).find(button=>Number((button as HTMLElement).dataset.spark)>Number(piece.dataset.spark))
      reserve.insertBefore(piece,next??null)
    }
    const token=piece.firstElementChild
    if(before&&token&&typeof token.animate==='function'){
      const after=piece.getBoundingClientRect()
      token.getAnimations().forEach(animation=>animation.cancel())
      token.animate([{transform:`translate(${before.x-after.x}px,${before.y-after.y}px)`},{transform:'translate(0,0)'}],
        {duration:185,easing:'ease-out'})
    }
    piece.setAttribute('aria-pressed',String(prepared))
    piece.setAttribute('aria-label',`${prepared?'Torna l’espurna a la reserva':'Prepara l’espurna'} ${piece.dataset.spark}`)
    trays.forEach((tray,i)=>counts[i].textContent=String(tray.childElementCount))
    validation.disabled=partition?reserve.childElementCount>0:trays[0].childElementCount===0
    validation.dataset.sealState=validation.disabled?'waiting':'ready'
    help.textContent=partition?
      (reserve.childElementCount?`Toca el cistell que vols omplir. En queden ${reserve.childElementCount} per repartir.`:'Pots tocar una espurna d’un cistell per tornar-la a la reserva.'):
      (prepared?'Toca una espurna de la safata o arrossega-la a la reserva.':answerHelp)
  }
  for(const piece of Array.from(reserve.querySelectorAll<HTMLButtonElement>('.spark-piece'))){
    let press:{id:number;x:number;y:number;ghost?:HTMLElement}|undefined
    let dragged=false
    piece.onclick=event=>{
      if(dragged&&event.detail!==0)return
      movePiece(piece,piece.parentElement===reserve?trays[activeBasket]:reserve,true)
      if(event.detail===0)piece.focus({preventScroll:true})
    }
    piece.onpointerdown=event=>{
      if(locked||!event.isPrimary||event.button!==0)return
      dragged=false
      press={id:event.pointerId,x:event.clientX,y:event.clientY}
      piece.setPointerCapture(event.pointerId)
    }
    piece.onpointermove=event=>{
      if(!press||event.pointerId!==press.id||locked)return
      if(!press.ghost){
        if(Math.hypot(event.clientX-press.x,event.clientY-press.y)<8)return
        dragged=true
        const ghost=document.createElement('span')
        ghost.className='spark-fire spark-dragged'
        ghost.setAttribute('aria-hidden','true')
        host.append(ghost)
        press.ghost=ghost
        piece.classList.add('spark-drag-origin')
      }
      const bounds=host.getBoundingClientRect()
      press.ghost.style.left=event.clientX-bounds.left+'px'
      press.ghost.style.top=event.clientY-bounds.top+'px'
    }
    function endDrag(event:PointerEvent,drop:boolean){
      if(!press||event.pointerId!==press.id)return
      press.ghost?.remove()
      press=undefined
      piece.classList.remove('spark-drag-origin')
      if(!drop||!dragged)return
      const hit=document.elementFromPoint(event.clientX,event.clientY)
      const zone=hit?.closest('.spark-reserve,.spark-tray,[data-basket-card]')
      if(!zone||!host.contains(zone))return
      const target=zone.contains(reserve)?reserve:zone.querySelector<HTMLElement>('[data-spark-tray]')
      if(target)movePiece(piece,target,false)
    }
    piece.onpointerup=event=>endDrag(event,true)
    piece.onpointercancel=piece.onlostpointercapture=event=>endDrag(event,false)
  }
  function check(skipped:boolean){
    if(locked||(!skipped&&validation.disabled))return
    const first=trays[0].childElementCount,second=trays[1]?.childElementCount??0
    if(!finish(partition?[first,second]:first,skipped)){
      help.textContent=partition?'Revisa el repartiment. Els dos cistells han de tenir el mateix nombre d’espurnes.':`Revisa el càlcul. ${task.hint}`
      validation.dataset.sealState='retry'
      return
    }
    locked=true;validation.disabled=true;skip.disabled=true
    validation.dataset.sealState='stamped'
    validation.querySelector<HTMLElement>('.seal-label')!.textContent=skipped?'Fet':'Ben fet!'
    for(const piece of host.querySelectorAll<HTMLButtonElement>('.spark-piece'))piece.disabled=true
    baskets.forEach(basket=>basket.disabled=true)
    if(skipped){help.textContent='Prova saltada.';return}

    if(!partition){
      Array.from(trays[0].children).forEach((piece,i)=>{fly(piece as HTMLElement,i);piece.classList.add('spark-sent')})
      help.textContent='Les espurnes viatgen juntes al fanalet.'
    }
    window.setTimeout(()=>{
      if(!host.isConnected)return
      const answers=Array.from(host.querySelectorAll<HTMLElement>('[data-spark-answer]'))
      answers.forEach((field,i)=>field.textContent=String(i===0?first:second))
      host.querySelector('.spark-equation')?.setAttribute('aria-label',
        task.equation.replace('?',String(first)).replace('?',String(second)))
      if(!partition)lanternLabel.textContent=`Al fanalet: ${addsToLantern?task.start+first:first}`
      host.dataset.sparkCharge=String(step%3+1)
      host.classList.add('spark-charged')
      help.textContent=partition?`Ben repartit! Hi ha ${first} espurnes a cada cistell.`:
        step%3===2?'El fanalet ja està encès!':'El fanalet brilla més. Seguim!'
    },animate&&!partition?575:0)
  }
  validation.onclick=()=>check(false)
  skip.onclick=()=>check(true)
  host.querySelector<HTMLButtonElement>('[data-spark-hint]')!.onclick=()=>{if(!locked)help.textContent=task.hint}
  host.querySelector<HTMLButtonElement>('[data-spark-leave]')!.onclick=()=>{if(!locked)leave()}
}

