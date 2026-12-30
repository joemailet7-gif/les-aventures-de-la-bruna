/** Recover from a failed image request without resetting an adventure. These
 * are only critical scene illustrations, not every decorative sprite. */
const maxAttempts=3
const attemptTimeout=12_000
type State='pending'|'ready'|'failed'
type Watched={image:HTMLImageElement;original:string;attempts:number;state:State;timer?:number}

export function monitorSceneImages(host:HTMLElement,images:readonly HTMLImageElement[],signal:AbortSignal){
  const notice=document.createElement('div')
  notice.className='scene-image-status';notice.hidden=true
  const label=document.createElement('span');label.setAttribute('role','status')
  const retry=document.createElement('button');retry.type='button';retry.textContent='Reintenta'
  retry.hidden=true
  notice.append(label,retry);host.append(notice)
  const items:Watched[]=[...new Set(images)].map(image=>({image,original:image.src,attempts:1,state:'pending'}))
  let canShow=false
  const clear=(item:Watched)=>{window.clearTimeout(item.timer);item.timer=undefined}

  function refresh(){
    if(signal.aborted)return
    const failed=items.some(item=>item.state==='failed')
    const pending=items.some(item=>item.state==='pending')
    if(failed||canShow&&pending){
      notice.hidden=false
      notice.dataset.state=failed?'failed':'loading'
      label.textContent=failed?'No s’ha carregat tot el decorat.':'Carregant el paisatge…'
      retry.hidden=!failed
    }else notice.hidden=true
  }
  const reveal=window.setTimeout(()=>{canShow=true;refresh()},650)

  const ready=(item:Watched)=>{
    clear(item);item.state='ready';refresh()
  }
  const timed=(item:Watched)=>{
    clear(item);item.timer=window.setTimeout(()=>fail(item),attemptTimeout)
  }
  const start=(item:Watched)=>{
    if(signal.aborted)return
    clear(item);item.state='pending';item.attempts++
    const url=new URL(item.original,document.baseURI)
    // Keep the published version and use a unique URL only for a retry.
    if(url.protocol==='http:'||url.protocol==='https:')url.searchParams.set('bruna_retry',String(Date.now())+'-'+item.attempts)
    item.image.src=url.href
    timed(item);refresh()
  }
  function fail(item:Watched){
    if(signal.aborted||item.state==='ready')return
    clear(item)
    if(item.attempts<maxAttempts){
      item.timer=window.setTimeout(()=>start(item),item.attempts===1?350:950)
    }else{
      item.state='failed'
      refresh()
    }
  }

  for(const item of items){
    item.image.addEventListener('load',()=>{if(item.image.naturalWidth)ready(item)},{signal})
    item.image.addEventListener('error',()=>fail(item),{signal})
    if(item.image.complete){
      if(item.image.naturalWidth)ready(item)
      else fail(item)
    }else timed(item)
  }
  retry.addEventListener('click',()=>{
    for(const item of items)if(item.state==='failed'){item.attempts=0;start(item)}
  },{signal})
  signal.addEventListener('abort',()=>{
    window.clearTimeout(reveal);for(const item of items)clear(item);notice.remove()
  },{once:true})
}
