import { ladderRound } from './ladder'
import { asset } from './assets'
import './ladder.css'

const tasks=[
  'Completa cada graó fins a sumar 10.',
  'Fes tres parelles que sumin 10.',
  'Intercanvia dues fustes perquè cada graó sumi 10.',
  'Fes 10 a cada graó. Sobren dues fustes!',
  'Cada parella ha de sumar el número del costat.',
  'Acaba els quatre graons. Les fustes fosques són fixes.',
]

export function ladderPage(index:number){
  return `<div class="ladder-task">${tasks[index]}</div>
  <div class="ladder-yard ${index>=4?'multi':''}">
    <img class="ladder-grass" src="${asset('illustrat/pantalla-football-renovada.png')}" alt="">
    <img class="ladder-marc" src="${asset('illustrat/marc-assenyala.webp')}" alt="En Marc">
    <div class="ladder-frame"></div>
  </div>
  <div class="ladder-stock"></div>
  <div class="ladder-info"><button class="ladder-reset" aria-label="Reinicia la partida">↶</button>
    <p class="chapter-feedback" role="status"></p></div>`
}

export function mountLadder(root:HTMLElement,index:number,change:(answer:string)=>void,knock:()=>void){
  const seed=crypto.getRandomValues(new Uint32Array(1))[0]
  const {targets,fixed,initial,stock}=ladderRound(index,seed)
  const frame=root.querySelector<HTMLElement>('.ladder-frame')!
  const tray=root.querySelector<HTMLElement>('.ladder-stock')!
  const note=root.querySelector<HTMLElement>('.chapter-feedback')!
  const intro=index===2?'Toca una fusta i després l’altra.':'Arrossega una fusta o toca-la i toca un buit.'
  let slots=initial.slice(),pool=stock.slice(),pick:number|null=null
  const val=(i:number)=>i<0?pool[-i-1]:slots[i]
  const correct=(r:number)=>slots[2*r]&&slots[2*r+1]&&slots[2*r]+slots[2*r+1]===targets[r]
  const tile=(v:number,i:number)=>`<button type="button" class="plank ${fixed[i]?'fixed':!v?'blank':pick===i?'chosen':''}"
    data-plank="${i}" aria-label="${fixed[i]?'Fusta fixa':v?'Fusta':'Buit del graó'} ${v||Math.floor(i/2+1)}" ${fixed[i]?'disabled':''}>${v||'?'}</button>`
  function draw(message:string){
    note.textContent=message
    frame.innerHTML=targets.map((t,r)=>`<div class="rung ${correct(r)?'fits':''}">${tile(slots[2*r],2*r)} + ${tile(slots[2*r+1],2*r+1)}${index>=4?'<b>= '+t+'</b>':''}</div>`).join('')
    tray.style.setProperty('--cols',String(index===3?4:Math.max(3,pool.length)))
    tray.innerHTML=pool.map((v,i)=>tile(v,-1-i)).join('')||'<span>'+(index===2&&!targets.every((_,r)=>correct(r))?'Busca els dos graons que no sumen 10.':'Ja hi són totes!')+'</span>'
    if(index===3)tray.classList.add('eight')
    change(slots.includes(0)||slots.every((v,i)=>v===initial[i])?'':'escala:'+seed+':'+slots.join(''))
  }
  function move(a:number,b:number){
    if(index===2&&targets.every((_,r)=>correct(r)))return
    if(a===b||!val(a)||fixed[a]||fixed[b]||(a<0&&b<0))return
    const before=targets.map((_,r)=>correct(r))
    if(b<0){
      if(index===2)return
      pool.push(slots[a]);slots[a]=0
    }else if(a<0){
      const idx=-a-1,old=slots[b]
      slots[b]=pool[idx]
      if(old)pool[idx]=old
      else pool.splice(idx,1)
    }else{
      ;[slots[a],slots[b]]=[slots[b],slots[a]]
    }
    pick=null
    knock()
    if(index===2&&!targets.every((_,r)=>correct(r))){
      const r=targets.findIndex((_,i)=>!correct(i)),sum=slots[2*r]+slots[2*r+1]
      slots=initial.slice()
      draw(`Un graó faria ${sum} en lloc de 10. Prova un altre canvi.`)
      return
    }
    draw(targets.every((_,r)=>correct(r))?'Tots encaixen! Toca «Comprova la resposta».':'Toca una fusta per canviar-la de lloc.')
    targets.forEach((_,r)=>{if(!before[r]&&correct(r))frame.children[r].classList.add('spark')})
  }
  function tap(i:number){
    if(index===2&&targets.every((_,r)=>correct(r)))return
    if(pick===i){
      if(i>=0&&index!==2)return move(i,-1)
      pick=null;draw(intro)
    }else if(pick!==null&&i>=0)move(pick,i)
    else if(val(i)){
      pick=i
      draw(index===2?'Ara toca l’altra fusta.':i<0?'Ara toca un graó.':'Toca un altre lloc o torna a tocar-la per treure-la.')
    }else note.textContent='Tria primer una fusta.'
  }
  function hint(){
    const r=targets.findIndex((_,i)=>!correct(i))
    if(r<0)return 'Ja encaixa tot. Toca «Comprova la resposta»!'
    if(index===2)return 'Deixa el graó verd com està. Canvia una fusta de cada un dels altres dos.'
    const a=slots[2*r],b=slots[2*r+1],t=targets[r]
    if(a&&b)return `${a} + ${b} fan ${a+b}. Busca una fusta més ${a+b>t?'petita':'gran'}.`
    if(a||b)return `Del ${a||b} al ${t}, quants en falten?`
    const j=fixed.findIndex((v,i)=>v&&!slots[i^1])
    if(j>=0)return `Comença pel ${fixed[j]}. Què hi falta per fer ${targets[j>>1]}?`
    return index===3?'Per fer 10 amb un 5, caldria un altre 5. En tens dos?':`Busca dues fustes que sumin ${t}.`
  }
  const reset=()=>{pick=null;slots=initial.slice();pool=stock.slice();draw(intro)}
  root.querySelector<HTMLButtonElement>('.ladder-reset')!.onclick=reset
  root.querySelector<HTMLButtonElement>('.ladder-hint')!.onclick=()=>note.textContent=hint()
  const selector='button[data-plank]:enabled'
  let drag:{id:number;x:number;y:number;i:number;b:HTMLButtonElement;ghost?:HTMLElement}|undefined
  function cancel(){drag?.ghost?.remove();drag=undefined;root.querySelector('.over')?.classList.remove('over')}
  const under=(e:PointerEvent)=>document.elementFromPoint(e.clientX,e.clientY)
  root.onpointerdown=e=>{
    const b=(e.target as Element).closest<HTMLButtonElement>(selector)
    if(!b||drag||e.button!==0)return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,b,i:Number(b.dataset.plank)}
    b.setPointerCapture(e.pointerId)
  }
  root.onpointermove=e=>{
    const d=drag
    if(!d||e.pointerId!==d.id||!val(d.i))return
    if(!d.ghost&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>6){
      const copy=document.createElement('span')
      copy.className='plank floating-plank'
      copy.textContent=d.b.textContent
      root.append(copy);d.ghost=copy
    }
    if(d.ghost){
      const rect=root.getBoundingClientRect()
      d.ghost.style.left=e.clientX-rect.left+'px'
      d.ghost.style.top=e.clientY-rect.top+'px'
      root.querySelector('.over')?.classList.remove('over')
      under(e)?.closest(selector)?.classList.add('over')
    }
  }
  root.onpointercancel=cancel
  root.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId)return
    const {i,ghost}=drag,el=under(e),dest=el?.closest<HTMLButtonElement>(selector)
    cancel()
    if(!root.isConnected||root.classList.contains('built'))return
    if(!ghost){if(dest&&Number(dest.dataset.plank)===i)tap(i);return}
    if(dest&&Number(dest.dataset.plank)>=0)move(i,Number(dest.dataset.plank))
    else if(i>=0&&el&&tray.contains(el))move(i,-1)
  }
  root.onclick=e=>{
    const b=(e.target as Element).closest<HTMLButtonElement>(selector)
    if(b&&e.detail===0)tap(Number(b.dataset.plank))
  }
  draw(intro)
  return ()=>{if(index===2)reset();note.textContent=hint()}
}
