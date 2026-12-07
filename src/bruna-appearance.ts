import { isNewCharacter } from './character-variants'
import { asset } from './assets'

export const explorerStride=.72
export const explorerSteps=8

export function brunaFrame(direction:number,time?:number,blink=false){
  const prefix=isNewCharacter('bruna')?'bruna-nova-':'bruna-exploradora-'
  const frame=time!==undefined?'-pas-'+Math.floor(time/explorerStride*explorerSteps)%explorerSteps:blink?'-ulls':''
  return prefix+direction+frame
}

export const brunaImagePath=(name:string)=>asset('illustrat/'+name+'.webp')
const spriteCache=new Map<string,HTMLImageElement>()
export function brunaImage(name:string){
  const cached=spriteCache.get(name)
  if(cached)return cached
  const image=new Image()
  image.src=brunaImagePath(name)
  spriteCache.set(name,image)
  return image
}

export function preloadExplorer(){
  for(let direction=0;direction<8;direction++){
    brunaImage(brunaFrame(direction,undefined,false))
    brunaImage(brunaFrame(direction,undefined,true))
    for(let i=0;i<explorerSteps;i++)brunaImage(brunaFrame(direction,(i+.5)*explorerStride/explorerSteps,false))
  }
}

export function explorerSprite(direction:number,time?:number,blink=false){
  const frame=brunaImage(brunaFrame(direction,time,blink))
  if(frame.complete&&frame.naturalWidth)return frame
  return brunaImage(brunaFrame(direction))
}
