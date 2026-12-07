import { asset } from './assets'

const scenes=[
  {file:'nit',at:0,focus:[.51,.49],zoom:[1.04,1.15],pan:[.02,-.035],tint:'#ffd49a',
    text:'Tot comença amb una pàgina més.',leaf:false},
  {file:'riu',at:7.4,focus:[.53,.49],zoom:[1.13,1.02],pan:[-.038,.035],tint:'#fff0b0',
    text:'Travessa el Bosc dels Nombres.',leaf:true},
  {file:'cuques',at:15.3,focus:[.54,.51],zoom:[1.03,1.13],pan:[.02,-.03],tint:'#e7ffc0',
    text:'Fes amics a la llum dels fanalets.',leaf:true},
  {file:'serpent',at:23.8,focus:[.54,.50],zoom:[1.08,1.15],pan:[-.03,.025],tint:'#ffdfa3',
    text:'Cada camí amaga un repte.',leaf:true},
  {file:'llac',at:31.8,focus:[.53,.52],zoom:[1.14,1.025],pan:[.025,-.013],tint:'#ffe4a7',
    text:'Vine a explorar amb la Bruna.',leaf:true},
] as const
const duration=42
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const smooth=(n:number)=>{const x=clamp(n);return x*x*(3-2*x)}
const file=(name:string)=>asset(`illustrat/promo-${name}.webp`)
const sparkles=Array.from({length:46},(_,i)=>({
  x:(i*.618034)%1,y:(i*.414214+.14)%1,near:i%4===0,phase:i*1.9,size:1+(i%7)*.32,
}))

type PromoControls={
  stage:HTMLElement;caption:HTMLElement;title:HTMLElement;play:HTMLButtonElement;skip:HTMLButtonElement
}

function loadArt(src:string){
  const img=new Image()
  img.src=src
  return img.decode().then(()=>img,()=>undefined)
}

export function mountPromo(controls:PromoControls,muted:boolean,signal:AbortSignal){
  const {stage,caption,title,play}=controls
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  const copy=document.createElement('p')
  copy.className='promo-copy'
  const track=document.createElement('progress')
  track.max=duration
  track.className='promo-progress'
  track.setAttribute('aria-label','Temps del tràiler')
  stage.classList.add('promo-stage')
  stage.style.setProperty('--promo-poster',`url("${file('llac')}")`)
  stage.append(canvas,copy,track)
  canvas.setAttribute('aria-hidden','true')
  title.classList.add('promo-title')
  title.textContent='Les aventures de la Bruna'
  play.textContent='Reprodueix el tràiler'
  if(!ctx){
    caption.textContent='El navegador no ha pogut obrir el tràiler.'
    play.hidden=true
    return
  }
  const c=ctx
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const music=new Audio(asset('media/bruna-promo.mp3'))
  music.preload='auto'
  music.muted=muted
  stage.append(music)
  const art:HTMLImageElement[]=[]
  let fern:HTMLImageElement|undefined,branch:HTMLImageElement|undefined,portrait:HTMLImageElement|undefined
  let width=1,height=1,time=0,stamp=0,animation=0,running=false,started=false

  const show=(img:HTMLImageElement,zoom:number,x:number,y:number)=>{
    const scale=Math.max(width/img.naturalWidth,height/img.naturalHeight)*zoom
    const w=img.naturalWidth*scale,h=img.naturalHeight*scale
    c.drawImage(img,Math.min(0,Math.max(width-w,width*.5-x*w)),
      Math.min(0,Math.max(height-h,height*.5-y*h)),w,h)
  }
  function paint(index:number,t:number){
    const img=art[index]
    if(!img)return
    const shot=scenes[index]
    const length=(scenes[index+1]?.at??duration)-shot.at
    const progress=reduced?0:smooth((t-shot.at)/length)
    const shift=shot.pan[0]+(shot.pan[1]-shot.pan[0])*progress
    const tall=width/height<.8
    const alternate=tall&&index===4&&portrait
    show(alternate||img,shot.zoom[0]+(shot.zoom[1]-shot.zoom[0])*progress,
      (alternate?.51:shot.focus[0])+shift*(tall?.53:1),(alternate?.52:shot.focus[1])-.026*progress)

    const glow=c.createRadialGradient(width*(.52+.06*progress),height*.29,0,width*.55,height*.29,height*.56)
    glow.addColorStop(0,`${shot.tint}38`)
    glow.addColorStop(1,`${shot.tint}00`)
    c.fillStyle=glow
    c.fillRect(0,0,width,height)

    if(shot.leaf){
      const size=Math.min(width*.58,height*.83)
      const drift=reduced?0:Math.sin(t*.64)*4+shift*size*1.55
      c.save()
      c.filter='blur(2px) brightness(.76) saturate(.86)'
      if(fern){
        const h=size*fern.naturalHeight/fern.naturalWidth
        c.drawImage(fern,-size*.49+drift,height-h*.68+drift*.22,size,h)
      }
      if(branch&&index!==3){
        const w=size*.91,h=w*branch.naturalHeight/branch.naturalWidth
        c.drawImage(branch,width-w*.64-drift*1.3,-h*.38+drift*.18,w,h)
      }
      c.restore()
    }
    if(!reduced){
      const count=index===0?19:index===2?46:32
      for(let i=0;i<count;i++){
        const {x,y,near,phase,size}=sparkles[i]
        const pace=near?.052:.019
        const screenX=width*((x+t*pace+Math.sin(t*.82+phase)*.027)%1)
        const screenY=height*((2+y-t*(near?.043:.023))%1)
        const radius=size*(near?1.38:.77)*Math.min(1.25,Math.max(.72,width/740))
        const alpha=(near?.47:.33)*(.45+.55*Math.sin(t*(index===2?2.2:1.06)+phase)**2)
        c.globalAlpha=alpha*.3
        c.fillStyle=shot.tint
        c.beginPath();c.arc(screenX,screenY,radius*2.8,0,Math.PI*2);c.fill()
        c.globalAlpha=alpha+.11
        c.beginPath();c.arc(screenX,screenY,radius,0,Math.PI*2);c.fill()
      }
      c.globalAlpha=1
    }
  }
  function render(){
    if(!art.length)return
    const t=started?time:scenes[4].at+3.6
    let index=0
    for(let i=1;i<scenes.length;i++)if(t>=scenes[i].at)index=i
    paint(index,t)
    const elapsed=t-scenes[index].at
    const blend=smooth(elapsed/(index===1?1.14:.65))
    // The previous image and the new one have different camera motion during each dissolve.
    if(index>0&&blend<1&&!reduced){
      c.save();c.globalAlpha=1-blend
      c.globalCompositeOperation='source-over'
      // Render the previous plate without a second set of moving particles.
      const last=scenes[index-1]
      show(art[index-1],last.zoom[1],last.focus[0]+last.pan[1]*(width/height<.8?.53:1),last.focus[1]-.026)
      c.restore()
      if(index===1){
        c.fillStyle=`rgba(255,210,130,${Math.sin(blend*Math.PI)*.29})`
        c.fillRect(0,0,width,height)
      }
    }
    const final=started?smooth((time-36.6)/1.45):1
    title.style.opacity=String(final)
    const end=index===scenes.length-1?36.6:scenes[index+1].at
    const line=started?scenes[index].text:''
    if(copy.textContent!==line)copy.textContent=line
    copy.style.opacity=String(started?smooth((elapsed-.6)/.76)*smooth((end-t)/.68):0)
    if(!reduced)copy.style.translate=`0 ${(1-smooth((elapsed-.4)/1.15))*8}px`
    track.value=Math.floor(time*10)/10
  }
  const resize=()=>{
    width=Math.max(1,stage.clientWidth);height=Math.max(1,stage.clientHeight)
    const ratio=Math.min(devicePixelRatio||1,1.6,1600/width,1440/height)
    canvas.width=Math.ceil(width*ratio);canvas.height=Math.ceil(height*ratio)
    c.setTransform(ratio,0,0,ratio,0,0)
    render()
  }
  const observer=new ResizeObserver(resize)
  observer.observe(stage)
  function stop(){
    running=false
    cancelAnimationFrame(animation)
    music.pause()
  }
  function tick(now:number){
    if(!running||signal.aborted)return
    time=Math.min(duration,(now-stamp)/1000)
    render()
    if(time>=duration){stop();play.textContent='Torna’l a veure';return}
    animation=requestAnimationFrame(tick)
  }
  function pause(){
    stop()
    play.textContent='Continua el tràiler'
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause()},{signal})
  signal.addEventListener('abort',()=>{
    stop()
    observer.disconnect()
    music.removeAttribute('src')
    music.load()
  },{once:true})
  play.disabled=true
  caption.textContent='Carregant el tràiler…'
  void Promise.all([...scenes.map(scene=>loadArt(file(scene.file))),loadArt(file('falguera')),loadArt(file('branca')),loadArt(file('llac-vertical'))]).then(images=>{
    if(signal.aborted)return
    const plates=images.slice(0,scenes.length)
    if(!plates.every(img=>img!==undefined)){
      caption.textContent='Alguna imatge del tràiler no s’ha pogut carregar.'
      play.hidden=true
      return
    }
    art.push(...plates)
    fern=images[scenes.length];branch=images[scenes.length+1]
    portrait=images[scenes.length+2]
    caption.textContent=''
    play.disabled=false
    resize()
  })
  play.onclick=()=>{
    if(running){pause();return}
    if(time>=duration)time=0
    started=true
    running=true
    stamp=performance.now()-time*1000
    if(music.readyState>=1)music.currentTime=time
    void music.play().catch(()=>{})
    play.textContent='Pausa'
    animation=requestAnimationFrame(tick)
  }
}
