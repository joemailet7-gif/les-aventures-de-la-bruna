import { asset } from './assets'
import { chapterSize } from './chapters'
import { forestGateOpen } from './lake-story'
import type { Progress } from './progress'
import { paintBookPage } from './adventure-book-paint'
import { drawMillTrailEmblem,millBookClue } from './mill-trail-emblem'
import { drawMarketTrailEmblem,marketBookClue } from './market-trail-emblem'

export type BookChapter='forest'|'valley'|'mill'|'market'
type Page={title:string;line?:string;art?:string;description?:string}
type PageId=BookChapter|'beginning'|'bridge'|'meeting'|'valley-entry'
const pages:Record<PageId,Page>={
  beginning:{title:'El conte de la Bruna',line:'Tot va començar amb un conte sense final.'},
  bridge:{title:'El pont del bosc',art:'promo-riu.webp',description:'La Bruna travessa el pont que ha reconstruït.'},
  meeting:{title:'En Roc i el fanalet',art:'promo-cuques.webp',description:'La Bruna coneix en Roc i surten junts amb el fanalet.'},
  forest:{title:'El pont i la porta',art:'llibre-capitol-bosc.webp',description:'La Bruna i en Roc travessen el pont de fusta. La porta és oberta i el fanalet els mostra el camí.'},
  valley:{title:'Les llums de la vall',art:'vall-llibre-llums.webp',description:'Els fanalets encesos guien la Bruna i en Roc fins al cartell de la mitja lluna.'},
  'valley-entry':{title:'La vall dels fanalets',line:'Les cuques de llum ens van guiar fins a la vall.'},
  mill:{title:'El molí torna a girar',art:'llibre-capitol-molins.jpg',description:'La Bruna i en Roc van tornar a posar en marxa el molí. Al costat del sac i la closca, el cartell de l’espiga indica el camí cap a la plaça.'},
  market:{title:'El carregament del mercat',art:'llibre-capitol-mercat.jpg',description:'La Bruna i en Roc van ajudar en Josep a pesar fruites, verdures i sacs fins a omplir el carro. A la vora del camí, el cartell de l’aglà indica el nord cap a l’hort dels conills.'},
}
const history:Record<BookChapter,readonly [PageId,PageId]>={forest:['beginning','forest'],valley:['meeting','valley'],mill:['valley','mill'],market:['mill','market']}
const arrivals:Record<BookChapter,readonly [number,number]>={forest:[.475,.301],valley:[.827,.356],mill:millBookClue,market:marketBookClue}

function paintMillDetail(c:CanvasRenderingContext2D,w:number,h:number,alpha:number){
  if(alpha<=0)return
  c.save();c.globalAlpha=alpha
  drawMillTrailEmblem(c,w*millBookClue[0],h*millBookClue[1],w*.082)
  c.restore()
}
function paintMarketDetail(c:CanvasRenderingContext2D,w:number,h:number,alpha:number){
  if(alpha<=0)return
  c.save();c.globalAlpha=alpha
  drawMarketTrailEmblem(c,w*marketBookClue[0],h*marketBookClue[1],w*.095)
  c.restore()
}

export function unlockedBookChapters(progress:Progress):BookChapter[]{
  const chapters:BookChapter[]=[]
  if(forestGateOpen(progress))chapters.push('forest')
  if(progress.garden===chapterSize.garden)chapters.push('valley')
  if(progress.mill?.bookUnlocked||!progress.mill&&progress.workshop===chapterSize.workshop)chapters.push('mill')
  if(progress.marketMission?.bookUnlocked||!progress.marketMission&&progress.market===chapterSize.market)chapters.push('market')
  return chapters
}

export function bookMarkup(){
  return `<div class="adventure-book">
    <img class="book-binding" src="${asset('illustrat/vall-llibre-obert.webp')}" alt="">
    <article class="book-leaf book-left"></article><article class="book-leaf book-right"></article>
    <div class="book-turn" hidden aria-hidden="true"><div class="book-leaf book-front"></div><div class="book-leaf book-back"></div></div>
    <div class="book-fairy" hidden aria-hidden="true"><canvas width="850" height="1003"></canvas></div>
  </div>`
}

export function mountAdventureBook(host:HTMLElement,chapter:BookChapter,premiere=false,onRevealed=()=>{}){
  const left=host.querySelector<HTMLElement>('.book-left')!,right=host.querySelector<HTMLElement>('.book-right')!
  const sheet=host.querySelector<HTMLElement>('.book-turn')!,front=sheet.querySelector<HTMLElement>('.book-front')!,back=sheet.querySelector<HTMLElement>('.book-back')!
  const fairy=host.querySelector<HTMLElement>('.book-fairy')!,lights=fairy.querySelector('canvas')!
  const [previous,next]=history[chapter]
  if(chapter==='mill'||chapter==='market')host.dataset.chapter=chapter
  else delete host.dataset.chapter
  let active=true,settled=false,turn:Animation|undefined
  const art=new Image()
  art.src=asset('illustrat/'+pages[next].art)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const write=(node:HTMLElement,id:PageId,blank=false)=>{
    const page=pages[id]
    node.classList.toggle('book-paper',id==='bridge'||id==='meeting'||id==='valley-entry'||chapter==='mill'||chapter==='market')
    node.innerHTML=`<h3${blank?' hidden':''}>${page.title}</h3>${page.line?`<p>${page.line}</p>`:''}`
    if(blank){
      node.insertAdjacentHTML('beforeend','<figure class="book-art book-new-art"><canvas aria-hidden="true" width="360" height="540"></canvas></figure>')
    }else if(page.art){
      const figure=document.createElement('figure')
      figure.className='book-art '+(id===next?'book-new-art':id)
      const image=document.createElement('img')
      image.src=asset('illustrat/'+page.art)
      image.alt=page.description??''
      figure.append(image)
      if(id==='mill'||id==='market'){
        const detail=document.createElement('canvas')
        detail.className='book-mill-detail';detail.width=360;detail.height=540
        detail.setAttribute('aria-hidden','true')
        ;(id==='mill'?paintMillDetail:paintMarketDetail)(detail.getContext('2d')!,360,540,1)
        figure.append(detail)
      }
      node.append(figure)
    }
  }
  const skip=()=>{
    if(!active||settled)return
    active=false
    turn?.cancel()
    sheet.hidden=true
    fairy.hidden=true
    write(left,previous)
    write(right,next)
    settled=true
    host.dataset.painted='true'
    if(premiere)onRevealed()
  }

  if(!premiere||reduced){skip();return {skip,dispose:()=>{}}}

  host.dataset.painted='false'
  write(left,chapter==='market'?'valley':'beginning')
  write(right,chapter==='market'?'mill':chapter==='mill'?'forest':chapter==='valley'?'bridge':next,chapter==='forest')
  const flip=async(frontPage:PageId,backPage:PageId,rightPage:PageId,blank:boolean)=>{
    write(front,frontPage)
    write(back,backPage)
    sheet.hidden=false
    turn=sheet.animate([{transform:'rotateY(0)'},{transform:'rotateY(-180deg)'}],{
      duration:820,easing:'cubic-bezier(.35,.15,.43,.98)',fill:'forwards'
    })
    write(right,rightPage,blank)
    await turn.finished.catch(()=>{})
    if(!active)return
    write(left,backPage)
    sheet.hidden=true
    turn.cancel()
  }
  void (async()=>{
    try {await art.decode()} catch {skip();return}
    if(chapter==='valley'){
      await new Promise(resolve=>window.setTimeout(resolve,1450))
      if(!active)return
      await flip('bridge',previous,next,true)
      if(!active)return
    }else if(chapter==='mill'){
      await new Promise(resolve=>window.setTimeout(resolve,670))
      if(!active)return
      await flip('forest','meeting','valley-entry',false)
      await new Promise(resolve=>window.setTimeout(resolve,350))
      if(!active)return
      await flip('valley-entry',previous,next,true)
      if(!active)return
    }else if(chapter==='market'){
      await new Promise(resolve=>window.setTimeout(resolve,670))
      if(!active)return
      await flip('mill',previous,next,true)
      if(!active)return
    }
    await new Promise(resolve=>window.setTimeout(resolve,380))
    if(!active)return
    const canvas=right.querySelector('canvas')!
    const title=right.querySelector('h3')!
    fairy.hidden=false
    const drawDetail=chapter==='mill'?paintMillDetail:chapter==='market'?paintMarketDetail:undefined
    await paintBookPage(canvas,lights,art,arrivals[chapter],()=>active,()=>{title.hidden=false},drawDetail)
    if(!active)return
    canvas.setAttribute('role','img')
    canvas.setAttribute('aria-label',pages[next].description??'')
    canvas.removeAttribute('aria-hidden')
    settled=true
    host.dataset.painted='true'
    onRevealed()
  })()
  return {skip,dispose:()=>{active=false;turn?.cancel()}}
}
