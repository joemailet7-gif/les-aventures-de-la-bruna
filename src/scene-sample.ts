import '@fontsource-variable/nunito'
import '@fontsource/fraunces/latin-700.css'
import './style.css'
import './regions.css'
import './valley-mission.css'
import './scene-sample.css'
import { icon } from './icons'
import { brunaFrame, brunaImagePath } from './bruna-appearance'
import { rocArtPath } from './companion-images'
import type { ValleyLine } from './valley-story'

type Controls={setPaused:(paused:boolean)=>void;setJoystick:(x:number,y:number)=>void}

export function sceneSample(title:string,region:string,reset:()=>void){
  const game=document.querySelector<HTMLElement>('#app')!
  game.className='game scene-sample'
  game.dataset.region=region
  game.innerHTML=`
    <div class="world region-world"></div>
    <header class="topbar">
      <div class="brand"><div><span>LES AVENTURES DE</span><h1>la Bruna</h1></div></div>
      <div class="location">${icon('compass',17)} <span>${title}</span></div>
      <div class="sample-controls"><button class="control sample-reset" type="button" aria-label="Reinicia la prova" title="Reinicia la prova">${icon('rotate',20)}</button></div>
    </header>
    <div class="joystick" aria-label="Joystick tàctil"><i></i><b></b></div>
    <div class="overlay"><section class="panel" role="dialog" aria-modal="true" aria-labelledby="sample-title" tabindex="-1"></section></div>`

  const host=game.querySelector<HTMLElement>('.world')!
  const overlay=game.querySelector<HTMLElement>('.overlay')!
  overlay.setAttribute('aria-hidden','true')
  const panel=game.querySelector<HTMLElement>('.panel')!
  const stick=game.querySelector<HTMLElement>('.joystick')!
  const knob=stick.querySelector('b')!
  let world:Controls|undefined
  let pointer:number|undefined
  let modal=false
  const stop=()=>{
    pointer=undefined
    world?.setJoystick(0,0)
    knob.style.removeProperty('transform')
  }
  const move=(event:PointerEvent)=>{
    if(event.pointerId!==pointer)return
    const rect=stick.getBoundingClientRect()
    const x=(event.clientX-rect.x-rect.width*.5)/(rect.width*.3)
    const y=(event.clientY-rect.y-rect.height*.5)/(rect.height*.3)
    const range=Math.max(1,Math.hypot(x,y))
    world?.setJoystick(x/range,y/range)
    knob.style.transform=`translate(${x/range*rect.width*.26}px,${y/range*rect.height*.26}px)`
  }
  stick.addEventListener('pointerdown',event=>{
    if(modal||pointer!==undefined)return
    event.preventDefault()
    pointer=event.pointerId;stick.setPointerCapture(pointer);move(event)
  })
  stick.addEventListener('pointermove',move)
  for(const name of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(name,stop)

  function close(){
    modal=false;game.classList.remove('dialog-open');game.removeAttribute('data-mode')
    overlay.setAttribute('aria-hidden','true');panel.className='panel'
    panel.replaceChildren();world?.setPaused(false)
  }
  function open(heading:string,body:string,kind='',center=false){
    modal=true;stop();world?.setPaused(true);game.classList.add('dialog-open')
    overlay.setAttribute('aria-hidden','false')
    if(center)game.dataset.mode='pause'
    else game.removeAttribute('data-mode')
    panel.className='panel '+kind
    panel.setAttribute('aria-labelledby','sample-title')
    panel.innerHTML=`<div class="panel-glyph">${icon('leaf',26)}</div><div class="panel-content"><h2 id="sample-title">${heading}</h2>${body}</div>`
    panel.focus()
    return panel.querySelector<HTMLElement>('.panel-content')!
  }
  function talk(lines:readonly ValleyLine[],finish:()=>void){
    const content=open(title,`<button class="valley-bubble" type="button">
      <img class="valley-speaker-portrait" alt="">
      <span class="valley-bubble-text"><strong></strong><span class="valley-line"></span><span class="valley-next">Continua →</span></span>
    </button>`,'valley-talk')
    const button=content.querySelector('button')!
    let index=0
    const show=()=>{
      const [speaker,line]=lines[index]
      button.querySelector('img')!.src=speaker==='Roc'?rocArtPath():brunaImagePath(brunaFrame(0))
      button.querySelector('strong')!.textContent=speaker==='Roc'?'En Roc':'La Bruna'
      button.querySelector('.valley-line')!.textContent=line
    }
    show()
    button.onclick=()=>{if(++index<lines.length)show();else {close();finish()}}
  }
  function end(heading:string,message:string){
    const content=open(heading,`<p>${message}</p><button class="primary" type="button">Torna a l’escena</button>`,'',true)
    content.querySelector('button')!.onclick=close
  }
  const retry=game.querySelector<HTMLButtonElement>('.sample-reset')!
  function addControl(symbol:string,label:string,action:()=>void){
    const button=document.createElement('button')
    button.className='control'
    button.type='button';button.title=label;button.setAttribute('aria-label',label)
    button.innerHTML=icon(symbol,20)
    button.onclick=()=>{if(!modal)action()}
    retry.before(button)
    return button
  }
  retry.onclick=()=>{
    if(modal)return
    const content=open('Reinicia la prova','<div class="sample-actions"><button class="secondary" type="button">Continua</button><button class="primary" type="button">Reinicia</button></div>','',true)
    content.querySelector<HTMLButtonElement>('.secondary')!.onclick=close
    content.querySelector<HTMLButtonElement>('.primary')!.onclick=reset
  }
  function sign(label:string,action:()=>void){
    const button=document.createElement('button')
    button.className='marker region-marker sample-hit'
    button.type='button';button.hidden=true;button.setAttribute('aria-label',label)
    const caption=document.createElement('span')
    caption.className='action-label';caption.textContent=label
    button.append(caption);button.onclick=action;host.append(button)
    return (bounds:{x:number;y:number;width:number;height:number}|undefined,near=false,text=label)=>{
      button.hidden=modal||!bounds||bounds.x+bounds.width<0||bounds.x>host.clientWidth||
        bounds.y+bounds.height<0||bounds.y>host.clientHeight
      if(button.hidden||!bounds)return
      button.dataset.near=String(near)
      if(caption.textContent!==text){caption.textContent=text;button.setAttribute('aria-label',text)}
      if(button.style.getPropertyValue('--x')!==`${bounds.x}px`)button.style.setProperty('--x',`${bounds.x}px`)
      if(button.style.getPropertyValue('--y')!==`${bounds.y}px`)button.style.setProperty('--y',`${bounds.y}px`)
      button.style.width=`${bounds.width}px`
      button.style.height=`${bounds.height}px`
    }
  }
  return {host,close,open,talk,end,sign,addControl,
    setWorld(controls:Controls){world=controls;world.setPaused(modal)},
    get busy(){return modal},
  }
}
