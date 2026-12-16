import { asset } from './assets'
import { icon } from './icons'

const tools=['Canya curta','Canya mitjana','Canya llarga']
export const rescueSteps=['En Marc es posa a punt per agafar-la','La Bruna remou la branca amb la canya, des de terra','En Marc atrapa la pilota']

export const measureLimit=140
export const measureStep=10
const sweep=270

type Lengths={known:number[];goal:number}
type Round={
  question:string; answer:number; options:number[]; hint:string; unit?:string; tools?:number[];
  sketch?:'canopy'|'equipment'; measure?:Lengths;
}

export function footballRound(index:number,variant:number):Round{
  const shift=variant*10
  const cases=[
    {known:[80],goal:120+shift,story:'un pal de pràctica'},
    {known:[120],goal:180+shift,story:'la branca baixa'},
    {known:[100,40],goal:200+shift,story:'la marca de la corda'},
    {known:[110,50],goal:230+shift,story:'la branca de la pilota'},
    {known:[130],goal:210+shift,story:'una canya llarga'},
    {known:[120,50],goal:260+shift,story:'el punt del rescat'},
  ]
  const round=cases[index],base=round.known.reduce((a,b)=>a+b,0),answer=round.goal-base
  return {question:`Per arribar a ${round.story} calen ${round.goal} cm. Tenim ${round.known.join(' + ')} cm. Quant falta?`,
    answer,options:[],unit:'cm',hint:`Comença a ${base} cm. Cada toc de + afegeix 10 cm. Arriba a ${round.goal} cm.`,measure:{known:round.known,goal:round.goal}}
}

export function footballOption(round:Round,n:number) {
  return round.tools?`${tools[n]} · ${round.tools[n]} cm`:`${n} ${round.unit}`
}

function illustration(name:string,description:string){
  return `<img class="marc-illustration" src="${asset('illustrat/marc-quadern-'+name+'.webp')}" alt="${description}" draggable="false">`
}

function notebookMeasure(measure:Lengths){
  const {known,goal}=measure
  const scale=goal+20
  const base=known.reduce((sum,value)=>sum+value,0)
  const percent=(value:number)=>100*value/scale
  const ticks=Array.from({length:measureLimit/measureStep+1},(_,i)=>{
    const angle=sweep*(i*measureStep/measureLimit-.5)
    return `<span class="marc-tick" style="--tick:${angle}deg;--upright:${-angle}deg"><i></i>${i%2?'':`<b>${i*measureStep}</b>`}</span>`
  }).join('')
  return `<div class="marc-board">
    <div class="marc-measure-illustrations" style="--goal:${percent(goal)}%">
      <img class="marc-with-stick" src="${asset('illustrat/marc-quadern-pal.png')}" alt="En Marc aixeca un pal cap a la pilota atrapada a la branca." draggable="false">
      <span class="marc-branch" aria-hidden="true"></span>
      <span class="marc-ball" aria-hidden="true">${icon('ball',24)}</span>
    </div>
    <div class="marc-measure-plot" data-scale="${scale}" data-base="${base}" style="--goal:${percent(goal)}%">
      <div class="marc-goal-line" aria-hidden="true"></div>
      <div class="marc-measure-stack">${known.map((value,i)=>`<span class="marc-length marc-length-${i}" style="height:${percent(value)}%">${value}</span>`).join('')}<span class="marc-guess" aria-hidden="true"></span></div>
      <span class="marc-goal-value">${goal} cm</span>
      <div class="marc-measure-ground">Terra</div>
    </div>
  </div>
  <p class="marc-guide">Estira la barra, gira el metre o toca − i +.</p>
  <div class="marc-instrument">
    <button type="button" class="marc-adjust" data-measure-adjust="-1" aria-label="Resta 10 centímetres">−</button>
    <div class="marc-dial" data-measure-dial>
      <input class="marc-measure-input" type="range" min="0" max="${measureLimit}" step="${measureStep}" value="0" aria-label="Tram que falta, en centímetres">
      <span class="marc-ticks" aria-hidden="true">${ticks}</span>
      <span class="marc-needle" aria-hidden="true"></span>
      <output class="marc-reading" aria-live="polite">0 <small>cm</small></output>
    </div>
    <button type="button" class="marc-adjust" data-measure-adjust="1" aria-label="Suma 10 centímetres">+</button>
  </div>`
}

export function bindFootballMeasure(section:HTMLElement,change:(value:number)=>void){
  const dial=section.querySelector<HTMLElement>('[data-measure-dial]')
  if(!dial)return
  const range=dial.querySelector('input')!
  const output=dial.querySelector('output')!
  const plot=section.querySelector<HTMLElement>('.marc-measure-plot')!
  const guess=plot.querySelector<HTMLElement>('.marc-guess')!
  const scale=Number(plot.dataset.scale),base=Number(plot.dataset.base)
  const read=(value:number)=>{
    dial.style.setProperty('--needle',`${sweep*(value/measureLimit-.5)}deg`)
    guess.style.height=`${100*Math.min(value,scale-base)/scale}%`
    output.innerHTML=`${value} <small>cm</small>`
    change(value)
  }
  const adjust=(value:number)=>{
    const current=range.value
    range.value=String(Math.min(measureLimit,Math.max(0,Math.round(value/measureStep)*measureStep)))
    if(current!==range.value)read(range.valueAsNumber)
  }
  range.addEventListener('input',()=>read(range.valueAsNumber))
  for(const button of section.querySelectorAll<HTMLButtonElement>('[data-measure-adjust]'))
    button.addEventListener('click',()=>adjust(range.valueAsNumber+measureStep*Number(button.dataset.measureAdjust)))
  // El tram ratllat també es pot estirar directament amb el dit.
  const stretch=(event:PointerEvent)=>{
    const bounds=plot.getBoundingClientRect()
    adjust((bounds.bottom-event.clientY)*scale/bounds.height-base)
  }
  plot.style.touchAction='none'
  plot.addEventListener('pointerdown',event=>{
    if(!event.isPrimary)return
    plot.setPointerCapture(event.pointerId)
    stretch(event)
  })
  plot.addEventListener('pointermove',event=>{
    if(plot.hasPointerCapture(event.pointerId))stretch(event)
  })
  const aim=(event:PointerEvent)=>{
    const rect=dial.getBoundingClientRect()
    const x=event.clientX-rect.left-rect.width/2,y=event.clientY-rect.top-rect.height/2
    if(Math.hypot(x,y)<rect.width*.12)return
    const angle=Math.atan2(x,-y)*180/Math.PI
    if(Math.abs(angle)<=sweep/2+10)adjust(measureLimit*(.5+angle/sweep))
  }
  dial.addEventListener('pointerdown',event=>{
    if(range.disabled||event.button!==0||!event.isPrimary)return
    event.preventDefault()
    dial.setPointerCapture(event.pointerId)
    aim(event)
  })
  dial.addEventListener('pointermove',event=>{
    if(!range.disabled&&dial.hasPointerCapture(event.pointerId))aim(event)
  })
}

export function footballPage(index:number,variant:number){
  const round=footballRound(index,variant)
  const height=footballRound(0,variant).answer
  const visual=round.sketch==='canopy'?`<div class="marc-board marc-canopy">
    ${illustration('tree','Pilota atrapada a la branca alta d’un roure')}
    <div class="marc-branches"><span>Branca de la pilota <b>${height} cm</b></span><span>Branca baixa <b>${height-40} cm</b></span><span>Terra <b>0 cm</b></span></div>
  </div>`:round.sketch==='equipment'?`<div class="marc-board marc-tools">${illustration('tools','Canyes de rescat de tres llargades i una cinta mètrica')}</div>`:''
  const answers=round.measure?notebookMeasure(round.measure):index===5?`
    <div class="rescue-steps">${[1,2,0].map(id=>`<button type="button" data-action="rescue-step" data-value="${id}"><span>·</span>${rescueSteps[id]}</button>`).join('')}</div>
    <div class="rescue-actions"><button type="button" class="secondary" data-action="rescue-clear">Canvia l’ordre</button></div>`:
    `<div class="chapter-options">${round.options.map(n=>`<button type="button" data-action="football-answer" data-value="${n}">${footballOption(round,n)}</button>`).join('')}</div>`
  return `<div class="chapter-scene football-scene"><p class="storybook-inset measure-question">${round.question}</p>${visual}${answers}
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button></div>`
}

export const marcPortrait=()=>asset('illustrat/marc.webp')
