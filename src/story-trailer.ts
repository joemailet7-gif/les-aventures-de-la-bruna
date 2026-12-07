import { asset } from './assets'

const captions=[
  [0,'Tot comença amb una pàgina més.'],
  [2.2,'Aquella nit, el bosc surt del llibre.'],
  [5.8,'La Bruna fa un pas dins del conte.'],
  [8.1,'El primer repte és travessar el riu.'],
  [10.3,'I pel camí, fa nous amics.'],
  [13.0,''],
] as const
const titleAt=captions.at(-1)![0]
const fadeOutAt=15.0

type TrailerControls={
  stage:HTMLElement;caption:HTMLElement;title:HTMLElement;play:HTMLButtonElement;skip:HTMLButtonElement
}

export function mountTrailer(controls:TrailerControls,muted:boolean,signal:AbortSignal,onEnd:()=>void,autoplay=false){
  const player=document.createElement('video')
  player.className='story-trailer-video'
  player.playsInline=true
  player.muted=muted
  player.preload='metadata'
  player.setAttribute('aria-label','Introducció il·lustrada de Les aventures de la Bruna')
  player.poster=asset('illustrat/bruna-trailer-cartell.jpg')
  player.src=asset('media/bruna-introduccio.mp4')
  const track=document.createElement('progress')
  track.className='story-trailer-progress'
  track.setAttribute('aria-label','Temps de la introducció')
  track.max=16.08;track.value=0
  controls.stage.classList.add('story-trailer')
  controls.stage.append(player,track)
  controls.title.innerHTML='<span>Les aventures de la</span><strong>Bruna</strong>'
  controls.title.classList.add('story-trailer-title')
  controls.play.textContent='Veure la introducció'
  controls.skip.textContent='Comença a jugar'
  let started=false
  let caption=''
  const failed=()=>{
    if(signal.aborted)return
    controls.caption.textContent='El vídeo no es pot reproduir en aquest navegador. Pots començar a jugar.'
    controls.play.hidden=true
  }
  const sync=()=>{
    const t=player.currentTime
    track.value=t
    controls.title.classList.toggle('trailer-title-visible',!started||(t>=titleAt&&t<fadeOutAt))
    let next=''
    for(const [at,line] of captions)if(t>=at)next=line
    if(next!==caption){caption=next;controls.caption.textContent=next}
  }
  controls.play.onclick=()=>{
    if(!player.paused){player.pause();return}
    void player.play().catch(failed)
  }
  player.addEventListener('playing',()=>{
    started=true
    controls.play.textContent='Pausa'
    controls.skip.textContent='Salta la introducció'
    sync()
  },{signal})
  player.addEventListener('pause',()=>{if(!player.ended)controls.play.textContent='Continua la introducció'},{signal})
  player.addEventListener('loadedmetadata',()=>{if(Number.isFinite(player.duration))track.max=player.duration},{signal})
  player.addEventListener('timeupdate',sync,{signal})
  player.addEventListener('ended',onEnd,{signal})
  player.addEventListener('error',failed,{signal})
  signal.addEventListener('abort',()=>{
    player.pause()
    player.removeAttribute('src')
    player.load()
    player.remove()
  },{once:true})
  controls.title.classList.add('trailer-title-visible')
  if(autoplay)void player.play().catch(async(error:unknown)=>{
    if(signal.aborted||!(error instanceof DOMException)||error.name!=='NotAllowedError'||muted)return
    player.muted=true
    try{await player.play()}catch{return}
    if(signal.aborted)return
    const sound=document.createElement('button')
    sound.className='secondary'
    sound.type='button'
    sound.textContent='Activa el so'
    sound.onclick=()=>{player.muted=false;sound.remove()}
    controls.play.before(sound)
  })
}
