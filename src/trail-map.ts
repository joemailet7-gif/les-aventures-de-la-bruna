import { asset } from './assets'
import { brunaFrame, brunaImagePath } from './bruna-appearance'
import { icon } from './icons'
import { stageAvailable, stageName, storyStages, type Stage } from './interstage'
import { mapCurve, mapLayout, mapScrollTop } from './map-layout'
import type { Progress } from './progress'

type MapOptions={target?:Stage;going?:boolean;fromMenu?:boolean}
const toward=(name:string)=>'Cap '+name.replace(/^El /,'al ').replace(/^La /,'a la ').replace(/^L’/,'a l’')

export function trailMap(p:Progress,current:Stage,{target,going=false,fromMenu=false}:MapOptions={}){
  const {stops,height}=mapLayout(storyStages(p))
  const origin=stops.find(stop=>stop.id===current)??stops[0]
  const focus=origin.y
  const plaque=target?toward(stageName(target,p)):'Mapa d’aventures'
  const returnText=fromMenu?'Torna al menú':'Torna'
  const trail=stops.slice(1).map((stop,i)=>{
    const path=mapCurve(stops[i],stop)
    return '<path d="'+path+'" class="route-bed"/><path d="'+path+'" class="route-stones '+(stageAvailable(stop.id,p)?'open':'')+'"/>'
  }).join('')
  const signs=stops.map(({id,side,x,y})=>{
    const here=id===current,name=stageName(id,p)
    return '<button type="button" class="route-stop '+side+(here?' here':'')+(id===target?' selected':'')+'" style="--x:'+x+'%;--y:'+y+'px" data-value="'+id+'" '+(!going?'data-action="travel"':'disabled')+' aria-label="'+name+(here?' · Ets aquí':'')+'"'+(here?' aria-current="location"':'')+'>'+
      '<span class="route-sign">'+name+'</span><span class="route-pin" aria-hidden="true">'+icon('leaf',16)+'</span></button>'
  }).join('')
  const lightwoodText=(p.transformations?.lightwood?.completed.length??0)+' de 3 fanalets encesos'
  const mapArt=asset('illustrat/mapa-vall-panoramic.webp')
  return '<header class="route-heading"><img class="route-crest" src="'+asset('illustrat/mapa-corona.webp')+'" alt=""><h2 id="panel-title">'+plaque+'</h2></header>'+
    '<button type="button" class="route-lightwood" data-action="lightwood-enter" '+(!going?'':'disabled')+'>'+
    '<span><strong>El Bosc de la Llum</strong><small>'+lightwoodText+'</small></span></button>'+
    '<div class="trail-window" tabindex="0" role="region" aria-label="Camí d’aventures. Desplaça’l amunt o avall." data-focus-y="'+focus+'">'+
    '<div class="trail-chart" style="height:'+height+'px;--map-art:url(\''+mapArt+'\')">'+
    '<svg class="route-lines" viewBox="0 0 100 '+height+'" preserveAspectRatio="none" aria-hidden="true">'+trail+'</svg>'+signs+
    '<span class="route-token" style="--x:'+origin.x+'%;--y:'+origin.y+'px"><img src="'+brunaImagePath(brunaFrame(0))+'" alt="'+(going?'':'Bruna: ets aquí')+'"></span>'+
    '</div></div>'+
    '<footer class="route-footer">'+(going?
      '<p role="status">La Bruna camina cap a la destinació.</p>':
      '<p>Llisca el mapa i toca una destinació.</p><div class="route-actions">'+
      '<button type="button" class="route-back" data-action="resume">'+icon('back',19)+returnText+'</button>'+
      '<button type="button" class="route-forward" data-action="journal-progress">'+icon('scroll',19)+' El meu progrés</button>'+
      '</div>')+'</footer>'
}

export function bindTrailMap(panel:HTMLElement){
  const view=panel.querySelector<HTMLElement>('.trail-window')!
  const chart=view.querySelector<HTMLElement>('.trail-chart')!
  const center=(y:number)=>{view.scrollTop=mapScrollTop(y,view.clientHeight,chart.offsetHeight)}
  requestAnimationFrame(()=>{if(view.isConnected)center(Number(view.dataset.focusY))})
  let drag:{id:number;y:number;scroll:number;moving:boolean}|undefined
  view.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse'&&event.button===0)drag={id:event.pointerId,y:event.clientY,scroll:view.scrollTop,moving:false}
  })
  view.addEventListener('pointermove',event=>{
    if(!drag||drag.id!==event.pointerId||!event.buttons)return
    const delta=event.clientY-drag.y
    if(!drag.moving&&Math.abs(delta)>6){
      drag.moving=true
      view.setPointerCapture(event.pointerId)
    }
    if(drag.moving)view.scrollTop=drag.scroll-delta
  })
  view.addEventListener('pointerup',()=>{drag=undefined})
  view.addEventListener('pointercancel',()=>{drag=undefined})
  return {view,center,token:chart.querySelector<HTMLElement>('.route-token')!}
}
