import { parseScene25D, saveScene25D, scene25DDefaults, sceneWidth, type Polygon, type Scene25D, type Scene25DId, type UV } from './scenes-25d'
import { mountAmbientEditor } from './ambient-25d-editor'

type SceneEditorOptions = {
  id?: Scene25DId
  onSwitchScene?: (id: Scene25DId) => void
}

function edgeProjection(p:UV,a:UV,b:UV):UV{
  const dx=b[0]-a[0],dy=b[1]-a[1]
  const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
  return [a[0]+dx*t,a[1]+dy*t]
}
const distance=(a:UV,b:UV)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function hits(poly:Polygon,p:UV,tolerance:number){
  let inside=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j]
    if(distance(p,edgeProjection(p,a,b))<=tolerance)return true
    if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside
  }
  return inside
}

export function mountSceneEditor(host:HTMLElement,canvas:HTMLCanvasElement,scene:Scene25D,toUV:(x:number,y:number)=>UV,onChange:()=>void,signal:AbortSignal,options:SceneEditorOptions={}){
  const sceneId:Scene25DId=options.id??'valley'
  const panel=document.createElement('details')
  panel.className='scene-editor'
  panel.open=true
  panel.innerHTML=`<summary>Editor 2.5D</summary><div class="scene-editor-controls">
    ${options.onSwitchScene?`<label>Escenari <select data-scene-switch><option value="valley"${sceneId==='valley'?' selected':''}>Vall dels Fanalets</option><option value="market"${sceneId==='market'?' selected':''}>Mercat del bosc</option></select></label>`:''}
    <div class="scene-editor-viewport" role="group" aria-label="Vista de l’escenari">
      <button data-zoom-out aria-label="Redueix el zoom">−</button><output data-zoom>100%</output>
      <button data-zoom-in aria-label="Amplia el zoom">+</button>
      <button data-zoom-reset>100%</button><button data-fit>Ajusta</button>
      <button data-pan aria-pressed="false">Mou la vista</button>
      <small data-current-mode></small>
    </div>
    <label>Edita <select data-mode><option value="play">Mou la Bruna</option><option value="walk">Camins</option><option value="obstacles">Obstacles</option><option value="layers">Oclusió</option><option value="scale">Perspectiva</option>${scene.markers?.length?'<option value="markers">Punts de missió</option>':''}</select></label>
    <label><input type="checkbox" data-guides checked> Mostra les guies</label>
    <div class="scene-editor-legend" role="group" aria-label="Capes de la vista">
      <label class="guide-walk"><input type="checkbox" data-guide="walk" checked>Camins</label>
      <label class="guide-obstacles"><input type="checkbox" data-guide="obstacles" checked>Obstacles</label>
      <label class="guide-layers"><input type="checkbox" data-guide="layers" checked>Oclusió</label>
      <label class="guide-depth"><input type="checkbox" data-guide="depth" checked>Profunditat</label>
      <label class="guide-scale"><input type="checkbox" data-guide="scale" checked>Escala</label>
    </div>
    <label data-picker>Element <select data-selection></select></label>
    <label data-position>Profunditat <input type="number" min="0" max="1" step=".01"></label>
    <label data-factor>Escala <input type="number" min=".55" max="1.4" step=".01"></label>
    <label data-active><input type="checkbox"> Mostra la capa</label>
    <div><button data-new>Nou polígon</button> <button data-finish>Tanca el polígon</button> <button data-cancel>Cancel·la dibuix</button> <button data-delete>Elimina</button>
      <button data-duplicate>Duplica obstacle</button> <button data-insert aria-pressed="false">Afegeix vèrtex</button> <button data-remove-vertex>Treu vèrtex</button></div>
    <div><button data-undo>Desfés</button> <button data-redo>Refés</button></div>
    <div><button data-save>Desa</button> <button data-export>Exporta JSON</button> <button data-import>Importa JSON</button> <button data-reset>Recupera l’original</button></div>
    <input type="file" accept=".json,application/json" hidden><output role="status"></output>
    <details class="scene-ambient-editor"><summary>Animacions ambientals</summary><div data-ambient-editor></div></details>
  </div>`
  host.append(panel)
  const query=<T extends HTMLElement>(s:string)=>panel.querySelector<T>(s)!
  const switcher=panel.querySelector<HTMLSelectElement>('[data-scene-switch]')
  if(switcher&&options.onSwitchScene){
    const switchScene=options.onSwitchScene
    switcher.onchange=()=>switchScene(switcher.value as Scene25DId)
  }
  const mode=query<HTMLSelectElement>('[data-mode]'),select=query<HTMLSelectElement>('[data-selection]')
  const position=query<HTMLInputElement>('[data-position] input'),factor=query<HTMLInputElement>('[data-factor] input')
  const active=query<HTMLInputElement>('[data-active] input'),file=query<HTMLInputElement>('[type=file]')
  const status=(value:string)=>{query('[role=status]').textContent=value}
  let draft:Polygon|undefined,drag:{point:UV;id:number;moved:boolean}|undefined
  let vertex:UV|undefined,hover=-1,adding=false
  let gesture:{id:number;x:number;y:number}|undefined
  let zoom=1,edge=1
  let pan={x:0,y:0}
  const panButton=query<HTMLButtonElement>('[data-pan]')
  const undo:string[]=[],redo:string[]=[]
  const remember=()=>{
    undo.push(JSON.stringify(scene))
    if(undo.length>40)undo.shift()
    redo.length=0
    updateHistory()
  }
  function updateHistory(){
    query<HTMLButtonElement>('[data-undo]').disabled=!undo.length
    query<HTMLButtonElement>('[data-redo]').disabled=!redo.length
  }
  function setZoom(value:number,anchor?:UV){
    const next=Math.max(1,Math.min(5,value))
    if(anchor&&next!==zoom){
      const world=anchor.map(n=>(n-.5)*sceneWidth)
      pan={x:world[0]+(pan.x-world[0])*zoom/next,y:world[1]+(pan.y-world[1])*zoom/next}
    }
    zoom=next
    query('[data-zoom]').textContent=Math.round(zoom*100)+'%'
  }
  query('[data-zoom-in]').onclick=()=>setZoom(zoom*1.35)
  query('[data-zoom-out]').onclick=()=>setZoom(zoom/1.35)
  query('[data-zoom-reset]').onclick=()=>setZoom(1)
  query('[data-fit]').onclick=()=>{pan={x:0,y:0};setZoom(1)}
  const syncTools=()=>{
    panel.dataset.editing=String(mode.value!=='play'||panButton.getAttribute('aria-pressed')==='true'||ambient.active())
  }
  const ambient=mountAmbientEditor(query('[data-ambient-editor]'),scene,remember,syncTools)
  panButton.onclick=()=>{
    panButton.setAttribute('aria-pressed',String(panButton.getAttribute('aria-pressed')!=='true'))
    syncTools()
  }
  canvas.addEventListener('wheel',event=>{
    if(!panel.open||mode.value==='play')return
    event.preventDefault()
    setZoom(zoom*(event.deltaY<0?1.2:1/1.2),toUV(event.clientX,event.clientY))
  },{signal,passive:false})
  const polygons=()=>mode.value==='walk'?scene.walk:mode.value==='obstacles'?scene.obstacles:[]
  const index=()=>Number(select.value)
  const drawButton=query<HTMLButtonElement>('[data-new]'),finish=query<HTMLButtonElement>('[data-finish]')
  function refresh(selected=0){
    syncTools()
    query('[data-current-mode]').textContent=mode.selectedOptions[0].text
    const shapeMode=['walk','obstacles'].includes(mode.value)
    const isLayer=mode.value==='layers',isScale=mode.value==='scale',isMarker=mode.value==='markers'
    const items=isLayer?scene.layers.map(l=>l.id):isMarker?(scene.markers??[]).map(m=>m.label):Array.from({length:isScale?scene.scale.length:polygons().length},(_,i)=>String(i+1))
    select.replaceChildren(...items.map((name,i)=>new Option(name,String(i))))
    select.selectedIndex=Math.min(selected,items.length-1)
    query('[data-picker]').hidden=!items.length
    drawButton.hidden=!shapeMode&&!isScale
    drawButton.textContent=isScale?'Nou punt':mode.value==='obstacles'?'Nou obstacle':'Nou camí'
    finish.hidden=!shapeMode||!draft
    query('[data-cancel]').hidden=!draft
    query('[data-duplicate]').hidden=mode.value!=='obstacles'||!items.length||!!draft
    query('[data-insert]').hidden=!shapeMode||!items.length||!!draft
    query('[data-remove-vertex]').hidden=!shapeMode||!items.length||!!draft
    query<HTMLButtonElement>('[data-remove-vertex]').disabled=!vertex||(polygons()[index()]?.length??0)<=3
    query('[data-delete]').hidden=(!shapeMode&&!isScale)||!items.length||!!draft
    readFields()
  }
  function readFields(){
    const layer=mode.value==='layers'?scene.layers[index()]:undefined
    const point=mode.value==='scale'?scene.scale[index()]:undefined
    query('[data-position]').hidden=!layer&&!point
    query('[data-factor]').hidden=!point
    query('[data-active]').hidden=!layer
    if(layer){position.value=String(layer.depth);active.checked=layer.enabled}
    if(point){position.value=String(point.y);factor.value=String(point.factor)}
  }
  function selectElement(i:number){vertex=undefined;refresh(i)}
  mode.onchange=()=>{draft=undefined;hover=-1;adding=false;query('[data-insert]').setAttribute('aria-pressed','false');selectElement(0)}
  select.onchange=()=>selectElement(index())
  position.onchange=()=>{
    if(!position.checkValidity()||position.value==='')return readFields()
    if(mode.value==='layers'){remember();scene.layers[index()].depth=position.valueAsNumber}
    if(mode.value==='scale'){
      const point=scene.scale[index()]
      if(scene.scale.some(p=>p!==point&&p.y===position.valueAsNumber))return readFields()
      remember();point.y=position.valueAsNumber
      scene.scale.sort((a,b)=>a.y-b.y)
      refresh(scene.scale.indexOf(point))
    }
    onChange()
  }
  factor.onchange=()=>{if(factor.checkValidity()&&factor.value){remember();scene.scale[index()].factor=factor.valueAsNumber}}
  active.onchange=()=>{remember();scene.layers[index()].enabled=active.checked}
  drawButton.onclick=()=>{
    if(mode.value==='scale'){
      const y=Array.from({length:99},(_,i)=>(i+1)/100).find(y=>scene.scale.every(p=>p.y!==y))
      if(y===undefined||scene.scale.length>=24)return
      const point={y,factor:1}
      remember();scene.scale.push(point);scene.scale.sort((a,b)=>a.y-b.y);refresh(scene.scale.indexOf(point));return
    }
    draft=[];refresh(index());status('Toca els vèrtexs i tanca el polígon.')
  }
  finish.onclick=()=>{
    if(!draft||draft.length<3){status('Calen almenys tres vèrtexs.');return}
    const list=polygons()
    if(list.length>=36)return
    remember();list.push(draft);draft=undefined;selectElement(list.length-1);onChange();status('Polígon afegit.')
  }
  query('[data-cancel]').onclick=()=>{draft=undefined;refresh(index());status('Dibuix cancel·lat.')}
  query('[data-delete]').onclick=()=>{
    const list=mode.value==='scale'?scene.scale:polygons()
    if(list.length>1||mode.value==='obstacles'){remember();list.splice(index(),1);selectElement(0);onChange()}
  }
  query('[data-duplicate]').onclick=()=>{
    const list=polygons(),poly=list[index()]
    if(!poly||list.length>=36)return
    remember()
    const dx=poly.some(p=>p[0]>.978)?-.02:.02
    list.push(poly.map(([x,y])=>[Math.max(0,Math.min(1,x+dx)),y]))
    selectElement(list.length-1);onChange()
  }
  const insert=query<HTMLButtonElement>('[data-insert]')
  insert.onclick=()=>{
    adding=!adding;insert.setAttribute('aria-pressed',String(adding))
    status(adding?'Toca un costat del polígon seleccionat.':'')
  }
  query('[data-remove-vertex]').onclick=()=>{
    const poly=polygons()[index()]
    if(!vertex||!poly||poly.length<=3)return
    remember();poly.splice(poly.indexOf(vertex),1);vertex=undefined;refresh(index());onChange()
  }
  query('[data-save]').onclick=()=>{try{saveScene25D(sceneId,parseScene25D(JSON.stringify(scene)));status('Configuració desada.')}catch{status('El navegador no ha pogut desar la configuració.')}}
  query('[data-export]').onclick=()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(scene,null,2)],{type:'application/json'}))
    const link=document.createElement('a');link.href=url;link.download=sceneId==='market'?'mercat-25d.json':'vall-25d.json';link.click()
    setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  query('[data-import]').onclick=()=>file.click()
  const replace=(config:Scene25D)=>{
    if(!config.ambient)delete scene.ambient
    Object.assign(scene,config)
    draft=undefined;ambient.sync();selectElement(0);onChange()
  }
  function restore(from:string[],to:string[]){
    const entry=from.pop()
    if(entry===undefined)return
    to.push(JSON.stringify(scene));replace(parseScene25D(entry));updateHistory()
  }
  query('[data-undo]').onclick=()=>restore(undo,redo)
  query('[data-redo]').onclick=()=>restore(redo,undo)
  file.onchange=async()=>{
    try{if(!file.files?.[0])return;const config=parseScene25D(await file.files[0].text());remember();replace(config);status('Configuració importada.')}
    catch{status('El JSON no té una configuració 2.5D vàlida.')}
    file.value=''
  }
  query('[data-reset]').onclick=()=>{remember();replace(structuredClone(scene25DDefaults[sceneId]));status('Configuració original recuperada. Desa-la per conservar-la.')}
  const point=(event:PointerEvent):UV=>toUV(event.clientX,event.clientY).map(v=>Math.max(0,Math.min(1,v))) as UV
  const hitPolygon=(p:UV)=>{
    const list=polygons()
    for(let i=list.length-1;i>=0;i--)if(hits(list[i],p,6/edge))return i
    return -1
  }
  canvas.addEventListener('pointermove',event=>{
    if(!panel.open)return
    if(gesture?.id===event.pointerId){
      const limit=sceneWidth*.75
      const bound=(n:number)=>Math.max(-limit,Math.min(limit,n))
      pan.x=bound(pan.x-(event.clientX-gesture.x)*sceneWidth/edge)
      pan.y=bound(pan.y-(event.clientY-gesture.y)*sceneWidth/edge)
      gesture={id:event.pointerId,x:event.clientX,y:event.clientY}
    }else if(drag?.id===event.pointerId){
      const [x,y]=point(event)
      if(!drag.moved&&distance(drag.point,[x,y])<1/edge)return
      if(!drag.moved){remember();drag.moved=true}
      drag.point[0]=x;drag.point[1]=y
    }else if(event.pointerType==='mouse'){
      hover=hitPolygon(point(event))
      canvas.style.cursor=hover>=0?'crosshair':''
    }
  },{signal})
  canvas.addEventListener('pointerleave',()=>{hover=-1;canvas.style.cursor=''},{signal})
  const release=(event:PointerEvent)=>{
    if(gesture?.id===event.pointerId)gesture=undefined
    if(drag?.id===event.pointerId){if(drag.moved)onChange();drag=undefined}
  }
  canvas.addEventListener('lostpointercapture',release,{signal})
  canvas.addEventListener('pointerup',release,{signal})
  canvas.addEventListener('pointercancel',release,{signal})
  signal.addEventListener('abort',()=>panel.remove(),{once:true})
  refresh()
  updateHistory()
  return {
    ambientPreview:()=>ambient.preview(),
    view(fit:number,height:number){
      if(!panel.open)return undefined
      const scale=Math.max(1,fit)*zoom
      edge=scale*sceneWidth
      return {x:pan.x,y:pan.y+height*.09/scale,scale}
    },
    pointer(event:PointerEvent){
      if(!panel.open)return false
      if(event.button!==0&&event.button!==1)return false
      if(panButton.getAttribute('aria-pressed')==='true'||event.button===1){
        event.preventDefault()
        gesture={id:event.pointerId,x:event.clientX,y:event.clientY}
        canvas.setPointerCapture(event.pointerId)
        return true
      }
      if(ambient.active()){
        event.preventDefault()
        return ambient.pointer(point(event))
      }
      if(mode.value==='markers'&&scene.markers?.length){
        event.preventDefault()
        const p=point(event),tolerance=(event.pointerType==='touch'?26:16)/edge
        const idx=scene.markers.findIndex(m=>distance(p,m.point)<=tolerance)
        if(idx>=0){
          drag={point:scene.markers[idx].point,id:event.pointerId,moved:false}
          selectElement(idx)
          canvas.setPointerCapture(event.pointerId)
        }else{
          const current=scene.markers[index()]
          if(current){remember();current.point[0]=p[0];current.point[1]=p[1];onChange();status(`${current.label} mogut.`)}
        }
        return true
      }
      if(!['walk','obstacles'].includes(mode.value))return false
      event.preventDefault()
      const p=point(event)
      if(draft){if(draft.length<120)draft.push(p)}
      else{
        const selected=polygons()[index()]
        if(adding&&selected){
          let min=22/edge,at=-1,projected:UV|undefined
          for(let i=0;i<selected.length;i++){
            const next=edgeProjection(p,selected[i],selected[(i+1)%selected.length])
            const d=distance(p,next)
            if(d<min){min=d;at=i;projected=next}
          }
          if(projected&&selected.length<120&&selected.every(v=>distance(v,projected!)>2/edge)){
            remember();selected.splice(at+1,0,projected);vertex=projected
            adding=false;insert.setAttribute('aria-pressed','false')
            refresh(index());onChange();status('Vèrtex afegit.')
          }
          return true
        }
        const tolerance=(event.pointerType==='touch'?20:12)/edge
        const nearest=selected?.reduce<UV|undefined>((best,v)=>distance(p,v)<(best?distance(p,best):tolerance)?v:best,undefined)
        if(nearest){
          vertex=nearest;drag={point:nearest,id:event.pointerId,moved:false};refresh(index())
          canvas.setPointerCapture(event.pointerId)
        }else{
          const i=hitPolygon(p)
          if(i>=0)selectElement(i)
        }
      }
      return true
    },
    draw(c:CanvasRenderingContext2D,left:number,top:number,edge:number){
      if(!panel.open)return
      ambient.draw(c,left,top,edge)
      if(!query<HTMLInputElement>('[data-guides]').checked)return
      const visible=(name:string)=>query<HTMLInputElement>('[data-guide="'+name+'"]').checked
      const draw=(poly:Polygon,color:string,selected=false,dashed=false,fill=.23)=>{
        if(!poly.length)return
        c.save()
        c.beginPath()
        poly.forEach(([x,y],i)=>{if(i)c.lineTo(left+x*edge,top+y*edge);else c.moveTo(left+x*edge,top+y*edge)})
        c.closePath()
        c.globalAlpha=fill;c.fillStyle=color;c.fill()
        c.globalAlpha=1;c.lineWidth=selected?5:3;c.strokeStyle='#182022'
        if(dashed)c.setLineDash([7,4])
        c.stroke();c.strokeStyle=color;c.lineWidth=selected?2.8:1.5;c.stroke()
        c.setLineDash([])
        if(selected)for(const p of poly){
          c.beginPath();c.arc(left+p[0]*edge,top+p[1]*edge,p===vertex?7:5,0,Math.PI*2)
          c.fillStyle=p===vertex?'#fff':color;c.fill();c.lineWidth=2;c.strokeStyle='#132022';c.stroke()
        }
        c.restore()
      }
      const guide=(y:number,color:string,x:number,label:string,dash:number[])=>{
        c.save();c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=1.4
        c.beginPath();c.moveTo(left,top+edge*y);c.lineTo(left+edge,top+edge*y);c.stroke()
        c.setLineDash([]);c.fillStyle='#17211e';c.fillRect(left+x*edge-10,top+edge*y-9,20,18)
        c.fillStyle=color;c.font='bold 11px sans-serif';c.textAlign='center';c.textBaseline='middle'
        c.fillText(label,left+x*edge,top+edge*y);c.restore()
      }
      if(visible('walk'))for(const [i,p] of scene.walk.entries())draw(p,'#51faad',mode.value==='walk'&&(index()===i||hover===i),false,mode.value==='obstacles'?.09:.23)
      if(visible('obstacles'))for(const [i,p] of scene.obstacles.entries())draw(p,'#ff7054',mode.value==='obstacles'&&(index()===i||hover===i),true,mode.value==='walk'?.16:.56)
      for(const [i,l] of scene.layers.entries())if(l.enabled){
        if(visible('layers'))for(const p of l.shapes)draw(p,'#d8adff',mode.value==='layers'&&index()===i,true,.08)
        if(visible('depth'))guide(l.depth,'#87d9ff',.22,'P'+(i+1),[9,5])
      }
      if(visible('scale'))for(const [i,p] of scene.scale.entries())guide(p.y,'#ffe676',.70,'E'+(i+1),[2,5])
      if(scene.markers?.length&&(mode.value==='markers'||visible('walk'))){
        for(const [i,m] of scene.markers.entries()){
          const mx=left+m.point[0]*edge,my=top+m.point[1]*edge
          c.save();c.beginPath();c.arc(mx,my,mode.value==='markers'&&index()===i?9:6.5,0,Math.PI*2)
          c.fillStyle=mode.value==='markers'&&index()===i?'#ffe076':'#ff9d42';c.fill()
          c.lineWidth=2;c.strokeStyle='#182022';c.stroke()
          c.fillStyle='#fff';c.font='700 11px sans-serif';c.fillText(m.label,mx+10,my+4);c.restore()
        }
      }
      if(draft)draw(draft,'#ffe470',true)
    },
  }
}
