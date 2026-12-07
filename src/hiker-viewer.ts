import { hikerActions, hikers, hikerPose, type HikerAction, type HikerId } from './hiker-motion'
import { HikerRig } from './hiker-rig'

export function mountHikerViewer(host:HTMLElement){
  const canvas=host.querySelector<HTMLCanvasElement>('.hiker-stage')
  const actions=host.querySelector<HTMLSelectElement>('#hiker-action')
  const replay=host.querySelector<HTMLButtonElement>('.hiker-replay')
  if(!canvas||!actions||!replay)return
  const c=canvas.getContext('2d')
  if(!c)return
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const buttons=[...host.querySelectorAll<HTMLButtonElement>('[data-hiker]')]
  const rigs={marti:new HikerRig('marti'),martina:new HikerRig('martina')}
  let selected:HikerId='marti'
  let started=performance.now()
  const choices:readonly HikerAction[]=['idle','look','greet','cheer']
  const begin=()=>{started=performance.now()}
  const choose=(id:HikerId)=>{
    selected=id
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.hiker===id))
    actions.replaceChildren(...[...choices,...hikers[id].actions].map(key=>new Option(hikerActions[key].label,key)))
    canvas.setAttribute('aria-label',hikers[id].name)
    begin()
  }
  buttons.forEach(button=>button.onclick=()=>choose(button.dataset.hiker==='martina'?'martina':'marti'))
  actions.onchange=begin
  replay.onclick=begin
  choose('marti')
  const frame=(now:number)=>{
    if(!canvas.isConnected)return
    const action=actions.value as HikerAction
    const age=Math.max(0,(now-started)/1000)
    const elapsed=(now/1000)%145
    const selectedAction=age<hikerActions[action].seconds||reduced?action:'idle'
    c.clearRect(0,0,canvas.width,canvas.height)
    const pose=hikerPose(selected,selectedAction,reduced?1.1:age,elapsed,0,reduced)
    rigs[selected].draw(c,canvas.width/2,canvas.height*.93,canvas.height*.82,pose)
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
