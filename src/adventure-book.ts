import { asset } from './assets'
import { basketRounds } from './baskets'
import { chapterSize } from './chapters'
import { forestGateOpen } from './lake-story'
import type { Progress } from './progress'
import { paintBookPage } from './adventure-book-paint'
import { drawMillTrailEmblem,millBookClue } from './mill-trail-emblem'
import { drawMarketTrailEmblem,marketBookClue } from './market-trail-emblem'
import { drawOrchardTrailEmblem,orchardBookClue } from './orchard-trail-emblem'

export type BookChapter='forest'|'valley'|'mill'|'market'|'orchard'|'football'
export type BookPageId=BookChapter|'beginning'
export type BookSpread={readonly left:BookPageId;readonly right:BookPageId|null}
export interface BookChapterPlacement{
  readonly chapter:BookChapter
  readonly index:number
  readonly spreadIndex:number
  readonly side:'left'|'right'
  readonly spread:BookSpread
  readonly previousSpread?:BookSpread
  readonly turnsPage:boolean
}
type Page={title:string;line?:string;art?:string;description?:string}
const pages:Record<BookPageId,Page>={
  beginning:{title:'El conte de la Bruna',line:'Tot va començar amb un conte sense final.'},
  forest:{title:'El pont i la porta',art:'llibre-capitol-bosc.webp',description:'La Bruna i en Roc travessen el pont de fusta. La porta és oberta i el fanalet els mostra el camí.'},
  valley:{title:'Les llums de la vall',art:'vall-llibre-llums.webp',description:'Els fanalets encesos guien la Bruna i en Roc fins al cartell de la mitja lluna.'},
  mill:{title:'El molí torna a girar',art:'llibre-capitol-molins.jpg',description:'La Bruna i en Roc van tornar a posar en marxa el molí. Al costat del sac i la closca, el cartell de l’espiga indica el camí cap a la plaça.'},
  market:{title:'El carregament del mercat',art:'llibre-capitol-mercat.jpg',description:'La Bruna i en Roc van ajudar en Josep a pesar fruites, verdures i sacs fins a omplir el carro. A la vora del camí, el cartell de l’aglà indica el nord cap a l’hort dels conills.'},
  football:{title:'L’escala d’en Marc',art:'llibre-marc.jpg',line:'Vam lligar tres trams d’escala. La Gla hi va pujar i va fer baixar la pilota!',description:'En Marc fa tocs amb la pilota recuperada. La Bruna, en Roc i la Gla ho celebren.'},
  orchard:{title:'Les pistes de la Gla',art:'llibre-capitol-hort.jpg',description:'La Bruna i en Roc segueixen les pistes pels bancals dels conills i es retroben amb la Gla. Al cartell del camí, la pilota assenyala la sortida cap a la clariana.'},
}
const bookOrder:readonly BookPageId[]=['beginning','forest','valley','mill','market','orchard','football']
const arrivals:Record<BookChapter,readonly [number,number]>={forest:[.475,.301],valley:[.827,.356],mill:millBookClue,market:marketBookClue,orchard:orchardBookClue,football:[.49,.62]}

export function bookChapterPlacement(chapter:BookChapter):BookChapterPlacement{
  const index=bookOrder.indexOf(chapter)
  const spreadIndex=Math.floor(index/2)
  const side:BookChapterPlacement['side']=index%2===0?'left':'right'
  const left=bookOrder[spreadIndex*2]
  const right=side==='right'?bookOrder[index]:null
  const previousSpread=spreadIndex>0
    ?{left:bookOrder[(spreadIndex-1)*2],right:bookOrder[(spreadIndex-1)*2+1]}
    :undefined
  return {
    chapter,
    index,
    spreadIndex,
    side,
    spread:{left,right},
    previousSpread,
    turnsPage:side==='left'&&spreadIndex>0,
  }
}

export function bookSpreads(unlocked:readonly BookChapter[]):BookSpread[]{
  const seq:BookPageId[]=['beginning',...unlocked]
  const spreads:BookSpread[]=[]
  for(let i=0;i<seq.length;i+=2){
    spreads.push({left:seq[i],right:seq[i+1]??null})
  }
  return spreads
}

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
function paintOrchardDetail(c:CanvasRenderingContext2D,w:number,h:number,alpha:number){
  if(alpha<=0)return
  c.save();c.globalAlpha=alpha
  drawOrchardTrailEmblem(c,w*orchardBookClue[0],h*orchardBookClue[1],w*.095)
  c.restore()
}

export function unlockedBookChapters(progress:Progress):BookChapter[]{
  const chapters:BookChapter[]=[]
  if(forestGateOpen(progress))chapters.push('forest')
  if(progress.garden===chapterSize.garden)chapters.push('valley')
  if(progress.mill?.bookUnlocked||!progress.mill&&progress.workshop===chapterSize.workshop)chapters.push('mill')
  if(progress.marketMission?.bookUnlocked||!progress.marketMission&&progress.market===chapterSize.market)chapters.push('market')
  if(progress.orchardMission?.bookUnlocked||!progress.orchardMission&&progress.orchard===chapterSize.orchard&&progress.baskets===basketRounds.length)chapters.push('orchard')
  if(progress.football===chapterSize.football)chapters.push('football')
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

function writeLeaf(node:HTMLElement,id:BookPageId|null,isRight:boolean,blank=false,forcePaper=false){
  node.classList.toggle('book-paper',Boolean(forcePaper||(!isRight&&id!==null&&id!=='beginning')))
  if(!id){node.innerHTML='';return}
  const page=pages[id]
  node.innerHTML=`<h3${blank?' hidden':''}>${page.title}</h3>${page.line?`<p>${page.line}</p>`:''}`
  if(blank){
    node.insertAdjacentHTML('beforeend',`<figure class="book-art book-new-art ${id}"><canvas aria-hidden="true" width="360" height="540"></canvas></figure>`)
  }else if(page.art){
    const figure=document.createElement('figure')
    figure.className=`book-art book-new-art ${id}`
    const image=document.createElement('img')
    image.src=asset('illustrat/'+page.art)
    image.alt=page.description??''
    figure.append(image)
    if(id==='mill'||id==='market'||id==='orchard'){
      const detail=document.createElement('canvas')
      detail.className='book-mill-detail';detail.width=360;detail.height=540
      detail.setAttribute('aria-hidden','true')
      ;(id==='mill'?paintMillDetail:id==='market'?paintMarketDetail:paintOrchardDetail)(detail.getContext('2d')!,360,540,1)
      figure.append(detail)
    }
    node.append(figure)
  }
}

export function mountAdventureSpread(host:HTMLElement,spread:BookSpread){
  const left=host.querySelector<HTMLElement>('.book-left')!,right=host.querySelector<HTMLElement>('.book-right')!
  const sheet=host.querySelector<HTMLElement>('.book-turn')!,fairy=host.querySelector<HTMLElement>('.book-fairy')!
  sheet.hidden=true
  fairy.hidden=true
  delete host.dataset.chapter
  writeLeaf(left,spread.left,false)
  writeLeaf(right,spread.right,true)
  host.dataset.painted='true'
  return {dispose:()=>{}}
}

export function mountAdventureBook(host:HTMLElement,chapter:BookChapter,premiere=false,onRevealed=()=>{}){
  const left=host.querySelector<HTMLElement>('.book-left')!,right=host.querySelector<HTMLElement>('.book-right')!
  const sheet=host.querySelector<HTMLElement>('.book-turn')!,front=sheet.querySelector<HTMLElement>('.book-front')!,back=sheet.querySelector<HTMLElement>('.book-back')!
  const fairy=host.querySelector<HTMLElement>('.book-fairy')!,lights=fairy.querySelector('canvas')!
  const placement=bookChapterPlacement(chapter)
  if(chapter==='mill'||chapter==='market'||chapter==='orchard')host.dataset.chapter=chapter
  else delete host.dataset.chapter
  let active=true,settled=false,turn:Animation|undefined
  const art=new Image()
  art.src=asset('illustrat/'+pages[chapter].art)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches

  const skip=()=>{
    if(!active||settled)return
    active=false
    turn?.cancel()
    sheet.hidden=true
    fairy.hidden=true
    writeLeaf(left,placement.spread.left,false)
    writeLeaf(right,placement.spread.right,true)
    settled=true
    host.dataset.painted='true'
    if(premiere)onRevealed()
  }

  if(!premiere||reduced){skip();return {skip,dispose:()=>{}}}

  host.dataset.painted='false'
  const flip=async(frontPage:BookPageId,backPage:BookPageId)=>{
    writeLeaf(front,frontPage,true,false,true)
    writeLeaf(back,backPage,false,true,true)
    sheet.hidden=false
    turn=sheet.animate([{transform:'rotateY(0)'},{transform:'rotateY(-180deg)'}],{
      duration:820,easing:'cubic-bezier(.35,.15,.43,.98)',fill:'forwards'
    })
    writeLeaf(right,null,true)
    await turn.finished.catch(()=>{})
    if(!active)return
    writeLeaf(left,backPage,false,true)
    sheet.hidden=true
    turn.cancel()
  }

  if(placement.turnsPage&&placement.previousSpread){
    writeLeaf(left,placement.previousSpread.left,false)
    writeLeaf(right,placement.previousSpread.right,true)
  }else{
    writeLeaf(left,placement.spread.left,false)
    writeLeaf(right,chapter,true,true)
  }

  void (async()=>{
    try {await art.decode()} catch {skip();return}
    if(placement.turnsPage&&placement.previousSpread?.right){
      await new Promise(resolve=>window.setTimeout(resolve,720))
      if(!active)return
      await flip(placement.previousSpread.right,chapter)
      if(!active)return
      await new Promise(resolve=>window.setTimeout(resolve,320))
    }else{
      await new Promise(resolve=>window.setTimeout(resolve,420))
    }
    if(!active)return
    const targetLeaf=placement.side==='left'?left:right
    const canvas=targetLeaf.querySelector('canvas')!
    const title=targetLeaf.querySelector('h3')!
    fairy.hidden=false
    const drawDetail=chapter==='mill'?paintMillDetail:chapter==='market'?paintMarketDetail:chapter==='orchard'?paintOrchardDetail:undefined
    await paintBookPage(canvas,lights,art,arrivals[chapter],()=>active,()=>{title.hidden=false},drawDetail,placement.side)
    if(!active)return
    canvas.setAttribute('role','img')
    canvas.setAttribute('aria-label',pages[chapter].description??'')
    canvas.removeAttribute('aria-hidden')
    settled=true
    host.dataset.painted='true'
    onRevealed()
  })()
  return {skip,dispose:()=>{active=false;turn?.cancel()}}
}
