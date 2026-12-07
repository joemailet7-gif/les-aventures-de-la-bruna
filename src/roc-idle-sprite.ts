import { asset } from './assets'
import { characterVariant } from './character-variants'
import { companionFrame } from './companions'
import { RocIdleClock, rocAtlasColumns, rocIdleFrames, rocIdlePose, rocSniffFrames } from './roc-idle'

export type SpriteImage=HTMLImageElement|HTMLCanvasElement
export const spriteReady=(image:SpriteImage)=>image instanceof HTMLCanvasElement
  ?image.width>0:image.complete&&image.naturalWidth>0

const atlases=new Map<string,HTMLImageElement>()
export class RocIdleSprite{
  private clock=new RocIdleClock()
  private tile?:HTMLCanvasElement
  private previous=''
  update(dt:number,moving:boolean,reduced:boolean){this.clock.update(dt,moving,reduced)}

  image(fallback:HTMLImageElement,heading:number,reduced:boolean):SpriteImage{
    if(reduced)return fallback
    const source=characterVariant('roc')
    let atlas=atlases.get(source)
    if(!atlas){
      atlas=new Image()
      atlas.src=asset('illustrat/roc-espera-'+source+'.webp')
      atlases.set(source,atlas)
    }
    if(!atlas.complete||!atlas.naturalWidth)return fallback
    const {wag,sniff}=rocIdlePose(this.clock.seconds)
    const local=sniff===undefined?Math.floor(wag*rocIdleFrames):
      rocIdleFrames+Math.min(rocSniffFrames-1,Math.round(sniff*(rocSniffFrames-1)))
    const index=companionFrame(heading)*(rocIdleFrames+rocSniffFrames)+local
    const key=source+index
    if(!this.tile)this.tile=document.createElement('canvas')
    if(key!==this.previous){
      const side=atlas.naturalWidth/rocAtlasColumns
      this.tile.width=this.tile.height=side
      this.tile.getContext('2d')?.drawImage(atlas,index%rocAtlasColumns*side,Math.floor(index/rocAtlasColumns)*side,side,side,0,0,side,side)
      this.previous=key
    }
    return this.tile
  }
}
