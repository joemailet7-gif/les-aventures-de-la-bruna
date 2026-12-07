import { sceneSample } from './scene-sample'
import { chooseBruna } from './character-variants'
import { millArrival,millChapterEnding } from './mill-repair'
import { hillRounds,MillHillProgress } from './mill-hill-progress'
import { MillHillScenery } from './mill-hill-scenery'
import { RegionWorld } from './region-world'
import { mountHillPuzzle } from './mill-hill-puzzle'
import { bookMarkup,mountAdventureBook } from './adventure-book'
import { mapGestureSeconds } from './map-gesture'
import { mountMillShop } from './mill-sample-shop'
import './mill-hill.css'
import './adventure-book.css'

const mill=new MillHillProgress()
const ui=sceneSample('El turó dels molins','workshop',()=>{mill.reset();location.reload()})
ui.host.classList.add('mill-hill')
chooseBruna('new',false)
const hill=new MillHillScenery(mill)
const openShop=mountMillShop(ui,mill)
type Target=number|'exit'|'shop'
let pending:Target|undefined
let celebrating=false
const active=()=>mill.state.running?undefined:Math.min(2,Math.floor(mill.state.solved/3))
const routeTarget=(target:Target):readonly [number,number]=>{
  if(target==='shop')return scene.shopDoor()
  const point=target==='exit'?hill.exit:hill.stop[target]
  return [point.x,point.y]
}
const near=(target:Target)=>scene.near(...routeTarget(target),target==='shop'?.72:.90)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const bookButton=ui.addControl('scroll','El meu llibre d’aventures',()=>showBook(false))
bookButton.hidden=!mill.state.bookUnlocked

function showBook(premiere:boolean){
  if(premiere){
    if(!mill.unlockBook())return
    bookButton.hidden=false
  }
  const content=ui.open('El meu llibre d’aventures',`${bookMarkup()}
    <div class="book-actions">
      <button class="secondary book-skip" type="button" ${premiere?'':'hidden'}>Mostra la pàgina</button>
      <button class="primary book-close" type="button" ${premiere?'hidden':''}>Torna al camí</button>
    </div>`,'adventure-book-view',true)
  const skip=content.querySelector<HTMLButtonElement>('.book-skip')!
  const close=content.querySelector<HTMLButtonElement>('.book-close')!
  const book=mountAdventureBook(content.querySelector<HTMLElement>('.adventure-book')!,'mill',premiere,()=>{
    skip.hidden=true;close.hidden=false
    if(document.activeElement===skip)close.focus()
  })
  close.onclick=()=>{book.dispose();scene.endMapReading();ui.close();bookButton.focus()}
  skip.onclick=book.skip
}

function takeBook(){
  if(reduced){showBook(true);return}
  celebrating=true
  scene.setPaused(true);scene.readAdventureBook()
  window.setTimeout(()=>{celebrating=false;showBook(true)},mapGestureSeconds*1000)
}

function finale(){
  ui.talk([['Bruna','Ja està arreglat! Mira com gira!'],...millChapterEnding.slice(1)],()=>{mill.readClue();takeBook()})
}

function start(){
  if(!mill.start())return
  scene.setPaused(true);celebrating=true
  window.setTimeout(()=>{celebrating=false;finale()},reduced?320:1350)
}

function openRound(){
  const content=ui.open('El taller del molí','', 'chapter-panel chapter-workshop')
  mountHillPuzzle(content,mill,ui.close,()=>{
    if(mill.state.solved%3!==0){openRound();return}
    ui.close()
    scene.setPaused(true)
    celebrating=true
    hill.reveal(()=>{
      celebrating=false
      if(!ui.busy)scene.setPaused(false)
      if(mill.state.solved===hillRounds.length&&!ui.busy)start()
    })
  })
}

function interact(target:Target){
  if(ui.busy||celebrating)return
  if(!near(target)){pending=target;scene.walkTo(...routeTarget(target));return}
  pending=undefined
  if(target==='shop'){openShop();return}
  if(target==='exit'){
    if(mill.state.running)ui.end('Cap a la Plaça de les Parades','La farina és a punt per portar al mercat.')
    return
  }
  if(target!==active())return
  if(mill.state.solved===hillRounds.length)start()
  else openRound()
}

const setStop=ui.sign('Obre la parada',()=>{
  const station=active()
  if(station!==undefined)interact(station)
})
const setExit=ui.sign('Espiga · Plaça de les Parades',()=>interact('exit'))
const setShop=ui.sign('Entra a la botiga dels molins',()=>interact('shop'))
const scene=new RegionWorld(ui.host,'workshop','south',()=>0,()=>{
  const station=active()
  setStop(station===undefined||celebrating?undefined:scene.hillBounds(station),
    station!==undefined&&near(station),
    station===undefined?'':mill.state.solved===hillRounds.length?'Engega el molí':`Obre la parada ${station+1}`)
  setExit(mill.state.running&&!celebrating?scene.hillBounds(3):undefined,near('exit'))
  const p=scene.point(...scene.shopDoor())
  setShop({x:p.x-30,y:p.y-56,width:60,height:68},near('shop'))
  if(pending!==undefined&&near(pending))interact(pending)
},()=>undefined,{hill,hillResume:mill.state.solved>0?hill.stop[Math.min(2,Math.floor(mill.state.solved/3))]:undefined})
scene.setCompanions(['roc'])
ui.setWorld(scene)
if(!mill.state.welcomed)ui.talk(millArrival,()=>{mill.welcome()})
else if(mill.state.running&&!mill.state.bookUnlocked){
  if(mill.state.clueSeen)takeBook()
  else finale()
}
else if(mill.state.solved===hillRounds.length&&!mill.state.running)start()
