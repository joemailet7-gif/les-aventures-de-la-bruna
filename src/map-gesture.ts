import { isNewCharacter } from './character-variants'
import { brunaImage } from './bruna-appearance'

export const mapGestureSeconds=1.26
const columns=6
const frameCount=12

export interface MapReader {
  readMap():void
  endMapReading():void
}

/** Pre-rendered from the game's Bruna rig, including her hands and the parchment. */
export class MapGesture {
  private start:number|undefined
  private readonly model=isNewCharacter('bruna')?'nova':'explorer'
  private readonly parchment=brunaImage('bruna-mapa-'+this.model)
  private atlas=this.parchment

  prepareBook(){brunaImage('bruna-llibre-'+this.model)}
  play(prop:'map'|'book'='map'){
    this.atlas=prop==='book'?brunaImage('bruna-llibre-'+this.model):this.parchment
    this.start=performance.now()
  }
  stop(){this.start=undefined}

  draw(ctx:CanvasRenderingContext2D,x:number,y:number,size:number){
    if(this.start===undefined)return false
    const elapsed=performance.now()-this.start
    const atlas=this.atlas
    if(!atlas.complete||!atlas.naturalWidth)return false
    const side=atlas.naturalWidth/columns
    const frame=Math.min(frameCount-1,Math.floor(elapsed/(mapGestureSeconds*1000/frameCount)))
    ctx.drawImage(atlas,frame%columns*side,Math.floor(frame/columns)*side,side,side,x,y,size,size)
    return true
  }
}
