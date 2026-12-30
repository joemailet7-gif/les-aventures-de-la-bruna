/** Shared pointer placement for mouse, touch and pen; taps and keyboard are unchanged. */
export type PlacementRule={
 source:string
 target:string
 canStart?:(source:HTMLElement)=>boolean
 canDrop?:(source:HTMLElement,target:HTMLElement)=>boolean
 drop:(source:HTMLElement,target:HTMLElement)=>void
}
type Held={rule:PlacementRule;source:HTMLElement;pointer:number;x:number;y:number;ghost?:HTMLElement;target?:HTMLElement;lift:number}

const installations=new WeakMap<HTMLElement,Map<string,()=>void>>()
export function installPlacementDrag(root:HTMLElement,rules:readonly PlacementRule[]){
 const key=rules.map(rule=>rule.source).join('|')
 let scopes=installations.get(root)
 if(!scopes){scopes=new Map();installations.set(root,scopes)}
 scopes.get(key)?.()
 const events=new AbortController()
 const signal=events.signal
 let held:Held|undefined,swallow=false
 const cleanup=()=>{
  const drag=held;if(!drag)return
  held=undefined
  drag.source.classList.remove('placement-origin')
  drag.target?.classList.remove('placement-target')
  drag.ghost?.remove()
  if(drag.source.hasPointerCapture(drag.pointer))drag.source.releasePointerCapture(drag.pointer)
 }
 const targetAt=(drag:Held,x:number,y:number)=>{
  for(const offset of drag.lift?[0,-drag.lift]:[0]){
   const target=document.elementFromPoint(x,y+offset)?.closest<HTMLElement>(drag.rule.target)
   if(target&&root.contains(target)&&!target.closest('[hidden]')&&
      !target.matches('[disabled],[aria-disabled="true"]')&&(!drag.rule.canDrop||drag.rule.canDrop(drag.source,target)))return target
  }
  return undefined
 }
 const mark=(drag:Held,target:HTMLElement|undefined)=>{
  if(drag.target===target)return
  drag.target?.classList.remove('placement-target')
  target?.classList.add('placement-target');drag.target=target
 }
 root.addEventListener('pointerdown',event=>{
  if(held||!event.isPrimary||event.button!==0)return
  swallow=false
  for(const rule of rules){
   const source=(event.target as Element|null)?.closest<HTMLElement>(rule.source)
   if(!source||!root.contains(source)||source.matches('[disabled],[aria-disabled="true"]')||rule.canStart&&!rule.canStart(source))continue
   held={rule,source,pointer:event.pointerId,x:event.clientX,y:event.clientY,lift:event.pointerType==='touch'?22:0}
   try{source.setPointerCapture(event.pointerId)}catch{}
   break
  }
 },{signal})
 root.addEventListener('pointermove',event=>{
  const drag=held
  if(!drag||drag.pointer!==event.pointerId)return
  if(!drag.source.isConnected){cleanup();return}
  if(!drag.ghost){
   if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<7)return
   const rect=drag.source.getBoundingClientRect(),style=getComputedStyle(drag.source)
   const ghost=drag.source.cloneNode(true) as HTMLElement
   ghost.removeAttribute('id');ghost.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'))
   ghost.classList.add('placement-ghost');ghost.setAttribute('aria-hidden','true');ghost.setAttribute('inert','')
   Object.assign(ghost.style,{width:Math.min(140,rect.width)+'px',height:Math.min(100,rect.height)+'px',
    background:style.background,borderRadius:style.borderRadius,border:style.border,color:style.color,font:style.font,
    display:style.display,alignItems:style.alignItems,justifyContent:style.justifyContent,padding:style.padding})
   document.body.append(ghost);drag.ghost=ghost;drag.source.classList.add('placement-origin');swallow=true
  }
  if(event.cancelable)event.preventDefault()
  drag.ghost.style.left=event.clientX+'px';drag.ghost.style.top=(event.clientY-drag.lift)+'px'
  mark(drag,targetAt(drag,event.clientX,event.clientY))
 },{passive:false,signal})
 root.addEventListener('pointerup',event=>{
  const drag=held;if(!drag||drag.pointer!==event.pointerId)return
  const destination=drag.ghost&&drag.source.isConnected?targetAt(drag,event.clientX,event.clientY):undefined
  cleanup()
  if(destination){drag.rule.drop(drag.source,destination)}
 },{signal})
 const cancel=(event:PointerEvent)=>{if(held?.pointer===event.pointerId)cleanup()}
 root.addEventListener('pointercancel',cancel,{signal})
 root.addEventListener('lostpointercapture',cancel,{signal})
 root.addEventListener('click',event=>{
  if(swallow&&event.detail!==0){event.preventDefault();event.stopImmediatePropagation();swallow=false}
 },{capture:true,signal})
 root.addEventListener('dragstart',event=>{
  if(rules.some(rule=>(event.target as Element)?.closest(rule.source)))event.preventDefault()
 },{signal})
 const dispose=()=>{cleanup();events.abort();if(scopes?.get(key)===dispose)scopes.delete(key)}
 scopes.set(key,dispose)
 return dispose
}

/** Place a unique numbered piece at the actual requested position. Occupied positions
 * swap when moving a piece already on the board, otherwise return the old piece to its tray. */
export function placeUnique(slots:readonly number[],piece:number,to:number){
 if(!Number.isInteger(piece)||piece<0||!Number.isInteger(to)||to<0||to>=slots.length)return [...slots]
 const next=[...slots],from=next.indexOf(piece)
 if(from===to)return next
 if(from>=0)next[from]=next[to]
 next[to]=piece
 return next
}
