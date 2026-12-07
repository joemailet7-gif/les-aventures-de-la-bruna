import { characterVariant, isNewCharacter, type CharacterVariant } from './character-variants'
import { brunaImage } from './bruna-appearance'
import { asset } from './assets'
import { companionFrame, type Companion, type CompanionPose } from './companions'

export const glaArtPath=(variant:CharacterVariant=characterVariant('gla'))=>
  asset('illustrat/gla'+(variant==='current'?'':'-'+variant)+'.webp')
export const rocArtPath=()=>asset('illustrat/'+(isNewCharacter('roc')?'roc-nou-0':'roc')+'.webp')
export function rocPortrait(fallback:HTMLImageElement,attentive=false){
  if(!isNewCharacter('roc'))return fallback
  const image=brunaImage(attentive?'roc-nou-atent':'roc-nou-0')
  return image.complete&&image.naturalWidth?image:fallback
}

const images:Partial<Record<Companion, HTMLImageElement[]>>={}

export function companionImage(id:Companion,pose:CompanionPose,fallback:HTMLImageElement) {
  if(id==='roc'&&isNewCharacter('roc')){
    const direction=companionFrame(pose.heading)
    const suffix=pose.moving?'-pas-'+Math.floor(pose.distance/.75*4)%4:''
    const frame=brunaImage('roc-nou-'+direction+suffix)
    return frame.complete&&frame.naturalWidth?frame:rocPortrait(fallback)
  }
  const views=images[id]??=Array.from({length:8},(_,i)=>{
    const img=new Image()
    img.src=asset(`illustrat/${id}-camina-${i}.webp`)
    return img
  })
  const frame=views[companionFrame(pose.heading)]
  return frame.complete&&frame.naturalWidth?frame:fallback
}
