import { asset } from './assets'
import { characterVariant } from './character-variants'
import { companionFrame } from './companions'
import { glaAtlasColumns, glaClips, glaFrames, glaIdle } from './gla-motion'
import { spriteReady, type SpriteImage } from './roc-idle-sprite'

const atlases=new Map<string,HTMLImageElement>()

export class GlaSprite{
  private tile?:HTMLCanvasElement
  private previous=''

  image(fallback:HTMLImageElement,pose:{heading:number;moving:boolean;distance:number},seconds:number,reduced:boolean,gesture?:number):SpriteImage{
    const variant=characterVariant('gla')
    if(variant==='current')return fallback
    let atlas=atlases.get(variant)
    if(!atlas){
      atlas=new Image()
      atlas.src=asset('illustrat/gla-moviments-'+variant+'.webp')
      atlases.set(variant,atlas)
    }
    if(!spriteReady(atlas))return fallback
    const {clip,phase}=reduced?{clip:'repos',phase:0} as const:gesture!==undefined?{clip:'gest',phase:gesture} as const:
      pose.moving?{clip:'saltiro',phase:(pose.distance%.79)/.79} as const:glaIdle(seconds)
    const direction=companionFrame(pose.heading)
    const frame=Math.min(glaFrames-1,Math.floor(phase*glaFrames))
    const index=(direction*glaClips.length+glaClips.indexOf(clip))*glaFrames+frame
    const key=variant+index
    if(!this.tile){
      this.tile=document.createElement('canvas')
      this.tile.width=this.tile.height=atlas.naturalWidth/glaAtlasColumns
    }
    if(key!==this.previous){
      const side=this.tile.width
      const context=this.tile.getContext('2d')!
      context.clearRect(0,0,side,side)
      context.drawImage(atlas,index%glaAtlasColumns*side,Math.floor(index/glaAtlasColumns)*side,side,side,0,0,side,side)
      this.previous=key
    }
    return this.tile
  }
}
