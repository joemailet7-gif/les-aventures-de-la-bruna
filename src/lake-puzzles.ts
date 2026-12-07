import { glaArtPath, rocArtPath } from './companion-images'
import { asset } from './assets'
import { brunaFrame,brunaImagePath } from './bruna-appearance'
import { answerSeal } from './answer-seal'
import { icon } from './icons'
import { storybookTitle } from './storybook-game'
import { compassDirections,compassLayout,compassMove,compassVariants,finalLockClues,gateGlyphs,gatePhrase,lockCombination,lockSymbols,startingLockSymbols } from './lake-story'
import { stageName,stagePath,stagePoint,storyStages } from './interstage'

function footer(enabled:boolean){
  return `<footer class="lab-actions storybook-actions">
  <button class="lab-btn" type="button" data-action="resume">${icon('back',20)} <span>Torna al camí</span></button>
  ${answerSeal('lake-submit',enabled?'ready':'waiting').replace('data-action="lake-submit"','data-lake="submit"')}
  </footer>`
}


export function forestCipherPuzzle(host:HTMLElement,validate:(answer:string)=>boolean){
  const words:number[]=[]
  let feedback='',done=false
  const draw=()=>{
    host.innerHTML=`${storybookTitle('📜','El cartell xifrat','La porta del bosc · Repte 1 de 2')}
    <div class="lake-puzzle-board">
      <p class="storybook-inset">Fes servir la llegenda per llegir els símbols d’esquerra a dreta.</p>
      <div class="gate-inscription" aria-label="Símbols del cartell">${gateGlyphs.map(g=>`<span>${g}</span>`).join('')}</div>
      <div class="gate-legend" aria-label="Llegenda">${[2,4,1,0,3].map(i=>`<button type="button" class="lab-btn" data-lake="word" data-value="${i}" ${words.includes(i)?'disabled':''}><b>${gateGlyphs[i]}</b> ${gatePhrase[i]}</button>`).join('')}</div>
      <div class="gate-phrase" aria-label="Missatge desxifrat">${gatePhrase.map((_,i)=>words[i]!==undefined?`<button type="button" class="lab-btn" data-lake="word-remove" data-value="${i}" aria-label="Treu ${gatePhrase[words[i]]}">${gatePhrase[words[i]]}</button>`:'<span>···</span>').join('')}</div>
      <p class="storybook-feedback" role="status">${feedback}</p>
    </div>${footer(words.length===5&&!done)}`
  }
  host.onclick=event=>{
    const b=(event.target as HTMLElement).closest<HTMLButtonElement>('[data-lake]')
    if(!b||b.disabled||done)return
    const value=Number(b.dataset.value)
    if(b.dataset.lake==='word'&&words.length<5&&!words.includes(value))words.push(value)
    if(b.dataset.lake==='word-remove')words.splice(value,1)
    if(b.dataset.lake==='submit'){
      done=validate(words.join(','))
      feedback=done?'Segueix la llum per començar':'Comprova els símbols en ordre.'
    }
    draw()
    host.querySelector<HTMLButtonElement>(`[data-lake="${b.dataset.lake}"][data-value="${b.dataset.value}"]`)?.focus({preventScroll:true})
  }
  draw()
}

const lockNames={star:'Estrella',leaf:'Fulla',moon:'Lluna',acorn:'Gla',lantern:'Fanalet',firefly:'Cuca de llum',sun:'Sol',snow:'Floc',mushroom:'Bolet',feather:'Ploma',drop:'Gota',flower:'Flor'}

const shacklePath='M36 116V58C36 32 61 12 100 12s64 20 64 46v42'
const lockShackle=`<svg class="lock-shackle" viewBox="0 0 200 122" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="forest-shackle-metal" x2="1" y2=".64">
    <stop stop-color="#4f3927"/><stop offset=".18" stop-color="#ad875a"/><stop offset=".34" stop-color="#f4d9a1"/>
    <stop offset=".54" stop-color="#9d764d"/><stop offset=".72" stop-color="#f0ca91"/><stop offset="1" stop-color="#6c4a31"/>
  </linearGradient></defs>
  <path d="${shacklePath}" fill="none" stroke="#483124" stroke-width="23"/>
  <path d="${shacklePath}" fill="none" stroke="url(#forest-shackle-metal)" stroke-width="19"/>
  <path d="M32 98V58c0-25 23-45 63-48s63 16 70 40" fill="none" stroke="#ffe8b9" stroke-opacity=".66" stroke-width="2.1" stroke-linecap="round"/>
</svg>`

export function forestLockPuzzle(host:HTMLElement,validate:(answer:string)=>boolean,sound:(index:number)=>void){
  host.innerHTML=`${storybookTitle('🔒','El candau de la porta','La porta del bosc · Repte 2 de 2')}
    <div class="lake-puzzle-board forest-lock-board">
      <p class="storybook-inset">Fes lliscar cada roda amunt o avall. Quan el símbol brilli, quedarà encaixat.</p>
      <div class="lock-board">
        ${lockShackle}
        <div class="lock-case">
          <div class="lock-engraving" aria-hidden="true">${icon('leaf',18)}<i></i>${icon('star',18)}<i></i>${icon('leaf',18)}</div>
          <div class="lock-wheels">${lockCombination.map((_,i)=>`<div class="lock-wheel" ${i===3?'data-waiting':''}>
            <button type="button" class="lock-arrow up" ${i===3?'disabled':''} aria-label="Roda ${i+1}: símbol anterior">${icon('chevron',15)}</button>
            <div class="lock-wheel-window" tabindex="${i===3?-1:0}" role="button" ${i===3?'aria-disabled="true"':''}><div class="lock-wheel-strip" aria-hidden="true"></div></div>
            <button type="button" class="lock-arrow down" ${i===3?'disabled':''} aria-label="Roda ${i+1}: símbol següent">${icon('chevron',15)}</button>
            <span class="lock-pin" aria-hidden="true">${icon('check',13)}</span>
          </div>`).join('')}</div>
          <div class="lock-medallion" aria-hidden="true"><i class="lock-keyhole"></i></div>
        </div>
      </div>
      <p class="lock-progress" role="status">0 de 4 símbols encaixats</p>
      <div class="lock-clues" hidden>
        <p>Quin símbol surt a les dues files?</p>
        <div class="lock-clue-rows">${finalLockClues.map((row,i)=>`<div class="lock-clue-row" aria-label="Pista ${i+1}: ${row.map(id=>lockNames[id]).join(', ')}">${row.map(id=>icon(id,26)).join('')}</div>`).join('')}</div>
        <button type="button" class="lab-btn lock-submit">Prova el símbol</button>
      </div>
    </div>
    <footer class="lab-actions storybook-actions"><button class="lab-btn lock-return" type="button" data-action="resume">${icon('back',20)} <span>Torna al camí</span></button></footer>`
  const board=host.querySelector<HTMLElement>('.lock-board')!
  const status=host.querySelector<HTMLElement>('.lock-progress')!
  const exit=host.querySelector<HTMLButtonElement>('.lock-return')!
  const clues=host.querySelector<HTMLElement>('.lock-clues')!
  const submit=host.querySelector<HTMLButtonElement>('.lock-submit')!
  const selection=startingLockSymbols()
  let count=0
  const symbol=(value:number)=>lockSymbols[(value+lockSymbols.length)%lockSymbols.length]

  host.querySelectorAll<HTMLElement>('.lock-wheel').forEach((wheel,i)=>{
    const window=wheel.querySelector<HTMLElement>('.lock-wheel-window')!
    const strip=wheel.querySelector<HTMLElement>('.lock-wheel-strip')!
    const up=wheel.querySelector<HTMLButtonElement>('.up')!
    const down=wheel.querySelector<HTMLButtonElement>('.down')!
    let fixed=false
    let pointer:{id:number;y:number;offset:number}|undefined
    const render=()=>{
      const current=symbol(selection[i])
      strip.innerHTML=[-1,0,1].map((d)=>`<span class="lock-symbol">${icon(symbol(selection[i]+d),28)}</span>`).join('')
      window.setAttribute('aria-label',`Roda ${i+1}: ${lockNames[current]}${fixed?', encaixada':''}`)
    }
    const movable=()=>!fixed&&(i!==3||!clues.hidden)
    const fix=()=>{
      fixed=true
      render()
      wheel.dataset.fixed='true'
      window.setAttribute('aria-disabled','true')
      up.disabled=down.disabled=true
      strip.style.setProperty('--roll','0px')
      sound(i)
      count++
    }
    const turn=(step:number)=>{
      if(!movable())return
      selection[i]=(selection[i]+step+lockSymbols.length)%lockSymbols.length
      render()
      if(i===3){status.textContent='Compara les dues files.';return}
      if(symbol(selection[i])!==lockCombination[i])return
      fix()
      status.textContent=count+' de 4 símbols encaixats'
      if(count===3){
        clues.hidden=false
        board.closest<HTMLElement>('.forest-lock-board')!.dataset.deduction='true'
        const last=host.querySelector<HTMLElement>('.lock-wheel[data-waiting]')!
        last.removeAttribute('data-waiting')
        last.querySelectorAll<HTMLButtonElement>('button').forEach(button=>button.disabled=false)
        const control=last.querySelector<HTMLElement>('.lock-wheel-window')!
        control.tabIndex=0
        control.removeAttribute('aria-disabled')
      }
    }
    if(i===3)submit.onclick=()=>{
      if(!movable())return
      if(!validate(selection.map(symbol).join(','))){status.textContent='Busca el mateix símbol a les dues files.';return}
      fix()
      board.dataset.unlocked='true'
      status.textContent='El candau s’ha obert!'
      submit.disabled=exit.disabled=true
    }
    const release=(event:PointerEvent,commit:boolean)=>{
      if(pointer?.id!==event.pointerId)return
      const offset=pointer.offset
      pointer=undefined
      wheel.removeAttribute('data-dragging')
      strip.style.setProperty('--roll','0px')
      if(commit&&!fixed&&Math.abs(offset)>10)turn(offset<0?1:-1)
    }
    window.addEventListener('pointerdown',event=>{
      if(!movable()||pointer||event.button!==0)return
      pointer={id:event.pointerId,y:event.clientY,offset:0}
      wheel.dataset.dragging='true'
      window.setPointerCapture(event.pointerId)
    })
    window.addEventListener('pointermove',event=>{
      if(fixed||pointer?.id!==event.pointerId)return
      const distance=event.clientY-pointer.y
      pointer.y=event.clientY
      pointer.offset+=distance
      const cell=strip.firstElementChild!.getBoundingClientRect().height*.75
      if(cell<=0)return
      while(!fixed&&Math.abs(pointer.offset)>=cell){
        const direction=Math.sign(pointer.offset)
        pointer.offset-=direction*cell
        turn(-direction)
      }
      if(!fixed)strip.style.setProperty('--roll',pointer.offset+'px')
    })
    window.addEventListener('pointerup',event=>release(event,true))
    window.addEventListener('pointercancel',event=>release(event,false))
    window.addEventListener('lostpointercapture',event=>release(event,false))
    window.addEventListener('keydown',event=>{
      if(!['ArrowUp','ArrowDown','Enter',' '].includes(event.key))return
      event.preventDefault()
      turn(event.key==='ArrowUp'?-1:1)
    })
    up.onclick=()=>turn(-1)
    down.onclick=()=>turn(1)
    render()
  })
}

export function compassPuzzle(host:HTMLElement,initial:number,validate:(answer:string)=>boolean){
  let variant=initial%compassVariants,layout=compassLayout(variant)
  let trace=[{cell:layout.route[0],checkpoint:0}],moves:string[]=[],feedback='',done=false
  const portraits=[brunaImagePath(brunaFrame(0)),rocArtPath(),glaArtPath()]
  const coord=(value:number,size=54)=>[27+size*(value%6),27+size*Math.floor(value/6)]
  const icons=['🍄','🌿','🪨','🪵']
  function draw(){
    const {cell,checkpoint}=trace.at(-1)!
    const points=new Set(layout.links.flat())
    const [x,y]=coord(cell)
    host.innerHTML=`${storybookTitle('🧭','La brúixola del mapa perdut','La clariana · Repte 2 de 2')}
     <div class="lake-puzzle-board lost-map-board">
      <p class="storybook-inset">${checkpoint===4?'Heu arribat a la soca. Busqueu-hi el pergamí!':'Pista '+(checkpoint+1)+' de 4 · '+layout.clue(checkpoint)+'.'}</p>
      <div class="lost-map-layout">
        <svg class="lost-map" viewBox="0 0 324 324" role="img" aria-label="Mapa de camins amb obstacles i quatre fites">
          <defs><pattern id="map-field" width="54" height="54" patternUnits="userSpaceOnUse"><rect width="54" height="54" fill="#a7ba77"/><path d="M0 0H54V54" fill="none" stroke="#718c5b" opacity=".34"/></pattern></defs>
          <rect width="324" height="324" rx="20" fill="url(#map-field)"/>
          ${layout.links.map(([a,b])=>{const [x,y]=coord(a),[u,v]=coord(b);return `<path d="M${x} ${y}L${u} ${v}" stroke="#ebd397" stroke-width="25" stroke-linecap="round"/>`}).join('')}
          ${Array.from({length:36},(_,i)=>{const [x,y]=coord(i);return points.has(i)?'':`<text x="${x}" y="${y+9}" text-anchor="middle" font-size="22">${['🌲','🪵','🌳'][i%3]}</text>`}).join('')}
          ${layout.checkpoints.map((at,i)=>{const [x,y]=coord(at);return `<g opacity="${i<checkpoint?.52:1}"><circle cx="${x}" cy="${y}" r="18" fill="${i===checkpoint?'#ffe278':'#d9cc9e'}" stroke="#6d6b4a"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="19">${i<checkpoint?'✓':icons[i]}</text></g>`}).join('')}
          <g transform="translate(${x} ${y})">${portraits.map((src,i)=>`<image href="${src}" x="${-22+i*12}" y="${i===0?-32:-10}" width="${i===0?34:26}" height="${i===0?34:26}"/>`).join('')}</g>
        </svg>
        <div class="lost-compass" aria-label="Brúixola">
           <div class="lost-rose" aria-hidden="true"><b>N</b><span>O</span><i>▲</i><span>E</span><b>S</b></div>
           <div class="lost-controls">${compassDirections.map(d=>`<button type="button" class="lab-btn" data-lake="${d.id}" ${checkpoint===4?'disabled':''}>${d.arrow} ${d.name}</button>`).join('')}</div>
        </div>
      </div>
      <div class="lost-tools"><button class="lab-btn" type="button" data-lake="undo" ${moves.length?'':'disabled'}>↶ Desfés</button>
      <button class="lab-btn" type="button" data-lake="reset">Un altre recorregut</button></div>
      <p class="storybook-feedback" role="status">${feedback}</p>
     </div>${footer(checkpoint===4&&!done)}`
  }
  function use(action:string){
    if(done)return
    const before=trace.at(-1)!
    if(action==='reset'){
      variant=(variant+1)%compassVariants;layout=compassLayout(variant);trace=[{cell:layout.route[0],checkpoint:0}];moves=[];feedback=''
    }else if(action==='undo'&&moves.length){trace.pop();moves.pop();feedback=''}
    else if(action==='submit'&&before.checkpoint===4){
      done=validate([variant,...moves].join(','));feedback=done?'Heu trobat el mapa!':'Torna a comprovar el camí.'
    }else{
      const direction=compassDirections.find(d=>d.id===action)
      if(!direction||before.checkpoint===4||moves.length>=200)return
      const cell=compassMove(before.cell,direction.id,layout.links)
      if(cell===before.cell)feedback='Per aquí el camí està tallat. Tria una altra direcció.'
      else{
        const checkpoint=before.checkpoint+Number(cell===layout.checkpoints[before.checkpoint])
        trace.push({cell,checkpoint});moves.push(direction.id);feedback=''
      }
    }
    draw()
    host.querySelector<HTMLButtonElement>('[data-lake="'+action+'"]')?.focus({preventScroll:true})
  }
  host.onclick=event=>{
    const b=(event.target as HTMLElement).closest<HTMLButtonElement>('[data-lake]')
    if(b&&!b.disabled)use(b.dataset.lake!)
  }
  host.onkeydown=event=>{
    const direction={ArrowUp:'N',ArrowRight:'E',ArrowDown:'S',ArrowLeft:'O'}[event.key]
    if(direction){event.preventDefault();use(direction)}
  }
  draw()
}

export function foundMap(){
  const nodes=['forest','night-passage','garden','market','branques','mountain','serpent'] as const
  const route=stagePath('forest','serpent',storyStages({story:['fil-del-llac']})).map(p=>p.join(',')).join(' ')+' 32,-12'
  const landmarks={forest:'🌉','night-passage':'🌙',garden:'🏮',market:'🍎',branques:'🐿️',mountain:'⛰️',serpent:'🐍'}
  return `<div class="found-map" aria-label="Mapa del bosc fins a la caseta del llac">
    <div class="map-party"><img src="${brunaImagePath(brunaFrame(0))}" alt="La Bruna"><img src="${rocArtPath()}" alt="En Roc"><img src="${glaArtPath()}" alt="La Gla"></div>
    <svg viewBox="0 -23 100 163" role="img" aria-label="El recorregut real de les aventures des del pont fins al llac">
      <rect x="1" y="-22" width="98" height="161" rx="9" fill="#f7dda2" stroke="#b17c44"/>
      <path d="M5 65Q20 52 38 64T92 52M10 108Q29 94 62 106T92 100M8 23Q26 12 57 22T91 14" fill="none" stroke="#b1bc88" stroke-width="8" opacity=".52"/>
      <ellipse cx="32" cy="-12" rx="16" ry="7" fill="#87afb0" stroke="#648e98"/>
      <polyline class="discovered-route-back" points="${route}"/><polyline class="discovered-route" points="${route}" pathLength="1"/>
      ${nodes.map((stage,i)=>{const [x,y]=stagePoint(stage);return `<g><circle cx="${x}" cy="${y}" r="3.3" fill="#fce8a4" stroke="#86683c"/><text x="${x+(i%2?4:-4)}" y="${y+i%2*3-2}" font-size="5" text-anchor="${i%2?'start':'end'}">${landmarks[stage]}</text><title>${stageName(stage)}</title></g>`}).join('')}
      <text x="32" y="-12" font-size="5" text-anchor="middle">🏡</text><text x="50" y="-13" font-size="4.4" fill="#563d26" font-weight="800">El llac</text>
    </svg>
  </div>`
}
