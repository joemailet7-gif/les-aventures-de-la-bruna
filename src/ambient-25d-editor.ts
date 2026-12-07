import { ambientFlags, ambientGroups, resolveAmbient, type AmbientGroup, type AmbientMotion, type AmbientPoint } from './ambient-25d-config'
import type { Scene25D } from './scenes-25d'
import { valleyAmbient } from './valley-ambient'

export function mountAmbientEditor(host:HTMLElement,scene:Scene25D,change:()=>void,toolChange:()=>void){
  host.innerHTML=`<div>
    <div class="scene-ambient-toggles">${Object.entries(ambientGroups).map(([group,label])=>
      `<label><input type="checkbox" data-group="${group}"> ${label}</label>`).join('')}
      <label><input type="checkbox" data-preview checked> Previsualitza</label>
    </div>
    <label>Element <select>${valleyAmbient.map(e=>`<option value="${e.id}">${e.name}</option>`).join('')}</select></label>
    <div class="scene-ambient-values">
      <label>X <input type="number" data-prop="x" min="0" max="1" step=".005"></label>
      <label>Y <input type="number" data-prop="y" min="0" max="1" step=".005"></label>
      <label>Escala <input type="number" data-prop="scale" min=".25" max="2" step=".05"></label>
      <label>Profunditat <input type="number" data-prop="depth" min="0" max="1" step=".005"></label>
      <label>Velocitat <input type="number" data-prop="speed" min=".1" max="3" step=".1"></label>
      <label>Intensitat <input type="number" data-prop="strength" min="0" max="2" step=".05"></label>
    </div>
    <div><button data-tool="place">Situa a l’escena</button> <button data-tool="anchor">Tria l’ancoratge</button>
      <button data-tool="path">Redibuixa la màscara</button></div>
    <div><button data-apply>Tanca el traçat</button> <button data-abort>Cancel·la l’eina</button></div>
    <small role="status"></small>
  </div>`
  const q=<T extends HTMLElement>(selector:string)=>host.querySelector<T>(selector)!
  const picker=q<HTMLSelectElement>('select')
  const inputs=Array.from(host.querySelectorAll<HTMLInputElement>('[data-prop]'))
  const toggles=Array.from(host.querySelectorAll<HTMLInputElement>('[data-group]'))
  const tools=Array.from(host.querySelectorAll<HTMLButtonElement>('[data-tool]'))
  const preview=q<HTMLInputElement>('[data-preview]')
  const apply=q<HTMLButtonElement>('[data-apply]'),abort=q<HTMLButtonElement>('[data-abort]')
  const pathTool=q<HTMLButtonElement>('[data-tool=path]')
  let tool='',draft:AmbientPoint[]=[]
  let elements=resolveAmbient(valleyAmbient,scene.ambient)
  const current=()=>elements.find(e=>e.id===picker.value)!
  const isMask=()=>['water','sway','rotate','glass'].includes(current().kind)
  const status=(message:string)=>{q('[role=status]').textContent=message}
  const refresh=()=>{
    const e=current()
    for(const input of inputs)input.value=String(e[input.dataset.prop as 'x'|'y'|'scale'|'depth'|'speed'|'strength'])
    for(const input of toggles)input.checked=scene.ambient?.flags[input.dataset.group as AmbientGroup]??true
    for(const button of tools)button.setAttribute('aria-pressed',String(button.dataset.tool===tool))
    pathTool.textContent=isMask()?'Redibuixa la màscara':'Redibuixa el recorregut'
    pathTool.hidden=!e.path.length
    apply.hidden=tool!=='path';abort.hidden=!tool
  }
  const stop=()=>{tool='';draft=[];status('');refresh();toolChange()}
  const sync=()=>{elements=resolveAmbient(valleyAmbient,scene.ambient);refresh()}
  const edit=(values:Partial<AmbientMotion>)=>{
    change()
    const e=current(),previous=scene.ambient
    const {x,y,depth,scale,speed,strength,anchor,path}={...e,...values}
    scene.ambient={flags:previous?.flags??ambientFlags(),elements:{...previous?.elements,[e.id]:{x,y,depth,scale,speed,strength,anchor,path}}}
    sync()
  }
  for(const input of inputs)input.onchange=()=>{
    if(input.value!==''&&input.checkValidity())edit({[input.dataset.prop!]:input.valueAsNumber})
    else refresh()
  }
  for(const input of toggles)input.onchange=()=>{
    change()
    scene.ambient={elements:scene.ambient?.elements??{},flags:{...scene.ambient?.flags??ambientFlags(),[input.dataset.group!]:input.checked}}
    refresh()
  }
  for(const button of tools)button.onclick=()=>{
    stop();tool=button.dataset.tool!
    status(tool==='path'?'Marca els punts sobre la imatge i tanca el traçat.':'Toca el punt desitjat sobre la imatge.')
    refresh();toolChange()
  }
  picker.onchange=stop
  abort.onclick=stop
  apply.onclick=()=>{
    if(draft.length<(isMask()?3:2)){status(isMask()?'Calen tres punts.':'Calen dos punts.');return}
    const e=current()
    const path=draft.map(([x,y])=>[Math.max(0,Math.min(1,e.anchor[0]+(x-e.x)/e.scale)),
      Math.max(0,Math.min(1,e.anchor[1]+(y-e.y)/e.scale))] as AmbientPoint)
    edit({path});stop()
  }
  refresh()
  return {
    active:()=>!!tool,
    preview:()=>preview.checked,
    sync:()=>{stop();sync()},
    pointer(p:AmbientPoint){
      if(!tool)return false
      const e=current()
      if(tool==='path'){if(draft.length<120)draft.push(p)}
      else{
        if(tool==='place')edit({x:p[0],y:p[1],depth:Math.max(0,Math.min(1,e.depth+p[1]-e.y))})
        else edit({anchor:[Math.max(0,Math.min(1,e.anchor[0]+(p[0]-e.x)/e.scale)),
          Math.max(0,Math.min(1,e.anchor[1]+(p[1]-e.y)/e.scale))],x:p[0],y:p[1]})
        stop()
      }
      return true
    },
    draw(c:CanvasRenderingContext2D,left:number,top:number,edge:number){
      if(!tool)return
      const e=current()
      const path=tool==='path'&&draft.length?draft:e.path.map(([x,y])=>[
        e.x+(x-e.anchor[0])*e.scale,e.y+(y-e.anchor[1])*e.scale] as AmbientPoint)
      c.save();c.strokeStyle='#fff283';c.lineWidth=2;c.fillStyle='#fff283'
      c.beginPath()
      path.forEach(([x,y],i)=>{if(i)c.lineTo(left+x*edge,top+y*edge);else c.moveTo(left+x*edge,top+y*edge)})
      if(isMask()&&path.length>2)c.closePath()
      c.stroke()
      for(const [x,y] of path){c.beginPath();c.arc(left+x*edge,top+y*edge,3,0,Math.PI*2);c.fill()}
      c.beginPath();c.arc(left+e.x*edge,top+e.y*edge,7,0,Math.PI*2);c.stroke()
      c.restore()
    },
  }
}
