import { sceneSample } from './scene-sample'
import { LightwoodWorld } from './lightwood-world'
import { RegionWorld } from './region-world'
import { chapterSize } from './chapters'
import { chooseBruna } from './character-variants'
import { prepareNewBruna } from './imported-characters'
import './lightwood.css'

const ui=sceneSample('El Sender de Mitjanit','night-passage',()=>location.reload())
let guideStarted=false
let ready=false
let scene:LightwoodWorld|RegionWorld|undefined
let pending:'exit'|'back'|undefined
const follow=()=>guideStarted
const end=()=>ui.end('Cap a la Vall dels Fanalets','Has seguit les cuques fins als primers fanalets apagats.')
const back=()=>ui.end('Cap al Bosc dels Nombres','Aquest cartell torna al bosc, a l’inici del Sender.')

function useSign(which:'exit'|'back'){
  if(!(scene instanceof RegionWorld)||ui.busy)return
  const point=which==='exit'?scene.exit():scene.entrance()
  if(scene.near(...point,1.3))(which==='exit'?end:back)()
  else{pending=which;scene.walkTo(...point)}
}

async function openSender(){
  chooseBruna('new',false)
  ui.host.classList.add('lightwood-active')
  ui.open('El Sender de Mitjanit','<p>El bosc es desperta…</p>','',true)
  const invite=(moving:boolean)=>{
    if(!ready||!moving||guideStarted||ui.busy||!scene?.nearPassageFlies())return
    ui.talk([['Bruna','On van? Seguim-les!']],()=>{guideStarted=true})
  }
  function illustrated(){
    const updateBack=ui.sign('← Torna al bosc',()=>useSign('back'))
    const updateExit=ui.sign('Entra a la vall →',()=>useSign('exit'))
    const fallback=new RegionWorld(ui.host,'words','south',()=>chapterSize.words,moving=>{
      const [x0,y0]=fallback.entrance(),[x1,y1]=fallback.exit()
      updateBack(fallback.signBounds('entrance',x0,y0),fallback.near(x0,y0,1.3))
      updateExit(fallback.signBounds('exit',x1,y1),fallback.near(x1,y1,1.3))
      if(pending&&!ui.busy){
        const point=pending==='exit'?fallback.exit():fallback.entrance()
        if(fallback.near(...point,1.3)){
          const which=pending;pending=undefined
          ;(which==='exit'?end:back)()
        }
      }
      invite(moving)
    },()=>undefined,{nightPassage:true,passagePreview:true,followFireflies:follow})
    fallback.setCompanions(['roc'])
    scene=fallback
    ui.setWorld(fallback)
  }
  try{
    await prepareNewBruna()
    const wood=await LightwoodWorld.create(ui.host,()=>0,['roc'],{
      challenge:()=>{},exit:end,frame:invite,error:()=>{
        if(scene!==wood)return
        scene=undefined
        wood.dispose()
        queueMicrotask(illustrated)
      },
    },{arrival:'south',back,follow,preview:true})
    scene=wood
    ui.setWorld(wood)
  }catch{illustrated()}
  ui.talk([['Roc','Mira, Bruna, cuques de llum!']],()=>{ready=true})
}
void openSender()
