type Drag = {
  id:number
  from:number
  pointer:number
  piece:HTMLButtonElement
  x:number
  y:number
  lift:number
  ghost?:HTMLElement
}

export class AcornDrag {
  private drag?:Drag
  private highlight?:HTMLElement
  private suppressClick=false

  constructor(private panel:HTMLElement,private place:(id:number,to:number)=>void) {
    panel.addEventListener('pointerdown',this.down)
    panel.addEventListener('pointermove',this.move)
    panel.addEventListener('pointerup',this.up)
    panel.addEventListener('pointercancel',this.cancel)
    panel.addEventListener('lostpointercapture',this.cancel)
    panel.addEventListener('click',event=>{
      if(this.suppressClick && event.detail!==0){
        event.stopImmediatePropagation()
        event.preventDefault()
      }
      this.suppressClick=false
    },true)
    window.addEventListener('blur',()=>this.reset())
  }

  reset() {
    const drag=this.drag
    if(!drag)return
    this.drag=undefined
    this.mark(undefined)
    drag.piece.classList.remove('acorn-origin')
    drag.ghost?.remove()
    if(drag.piece.hasPointerCapture(drag.pointer))drag.piece.releasePointerCapture(drag.pointer)
  }

  private down=(event:PointerEvent)=>{
    if(this.drag || !event.isPrimary || event.button!==0)return
    this.suppressClick=false
    const piece=(event.target as Element).closest<HTMLButtonElement>('.acorn-piece')
    if(!piece)return
    this.drag={id:Number(piece.dataset.value),from:Number(piece.dataset.from),pointer:event.pointerId,
      piece,x:event.clientX,y:event.clientY,lift:event.pointerType==='touch'?23:0}
    piece.setPointerCapture(event.pointerId)
  }

  private zoneAt(drag:Drag,x:number,y:number) {
    for(const offset of drag.lift?[0,-drag.lift]:[0]){
      const zone=document.elementFromPoint(x,y+offset)?.closest<HTMLElement>('[data-drop]')
      if(zone && this.panel.contains(zone) && Number(zone.dataset.drop)!==drag.from)return zone
    }
    return undefined
  }

  private mark(zone:HTMLElement|undefined) {
    if(this.highlight===zone)return
    this.highlight?.classList.remove('acorn-over')
    zone?.classList.add('acorn-over')
    this.highlight=zone
  }

  private move=(event:PointerEvent)=>{
    const drag=this.drag
    if(!drag || drag.pointer!==event.pointerId)return
    if(!drag.ghost){
      if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<7)return
      const ghost=document.createElement('div')
      ghost.className='acorn-ghost'
      ghost.setAttribute('aria-hidden','true')
      ghost.innerHTML=drag.piece.innerHTML
      const art=getComputedStyle(drag.piece).getPropertyValue('--rest-acorn').trim()
      if(art)ghost.style.setProperty('--rest-acorn',art)
      document.body.append(ghost)
      drag.ghost=ghost
      drag.piece.classList.add('acorn-origin')
      this.suppressClick=true
    }
    drag.ghost.style.left=event.clientX+'px'
    drag.ghost.style.top=(event.clientY-drag.lift)+'px'
    this.mark(this.zoneAt(drag,event.clientX,event.clientY))
  }

  private up=(event:PointerEvent)=>{
    const drag=this.drag
    if(!drag || event.pointerId!==drag.pointer)return
    const zone=drag.ghost && this.zoneAt(drag,event.clientX,event.clientY)
    this.reset()
    if(zone)this.place(drag.id,Number(zone.dataset.drop))
  }

  private cancel=(event:PointerEvent)=>{
    if(this.drag?.pointer===event.pointerId)this.reset()
  }
}
