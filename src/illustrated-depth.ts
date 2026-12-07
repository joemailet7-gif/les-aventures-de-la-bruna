export class IllustratedDepth {
  private layer=document.createElement('canvas')
  private mask=document.createElement('canvas')
  private paint=this.layer.getContext('2d')!
  private maskPaint=this.mask.getContext('2d')!
  private pixels:ImageData

  constructor(private depth:ImageData) {
    this.layer.width=this.layer.height=this.mask.width=this.mask.height=112
    this.pixels=this.maskPaint.createImageData(this.mask.width,this.mask.height)
  }

  draw(context:CanvasRenderingContext2D, left:number, top:number, size:number,
    island:{left:number;top:number;width:number;height:number},
    footY:number, footDepth:number, rise:number, paint:(target:CanvasRenderingContext2D)=>void) {
    const resolution=this.mask.width
    const {data}=this.pixels
    const {data:terrain,width,height}=this.depth
    const pixel=size/resolution
    const step=width*pixel/island.width
    const first=(left+.5*pixel-island.left)*width/island.width
    let hidden=false
    for(let y=0;y<resolution;y++){
      const screenY=top+(y+.5)*pixel
      const row=Math.floor((screenY-island.top)*height/island.height)
      const actorDepth=(footDepth+(footY-screenY)*rise+16)*8
      let position=first
      for(let x=0;x<resolution;x++,position+=step){
        const column=Math.floor(position)
        const ahead=row>=0 && row<height && column>=0 && column<width?
          terrain[(row*width+column)*4]-actorDepth : -Infinity
        const alpha=ahead<=.75?255:ahead>=2.25?0:Math.round(255*(2.25-ahead)/1.5)
        data[(y*resolution+x)*4+3]=alpha
        hidden ||= alpha!==255
      }
    }
    if(!hidden){paint(context);return}

    const target=this.paint
    target.clearRect(0,0,resolution,resolution)
    target.save()
    target.scale(1/pixel,1/pixel)
    target.translate(-left,-top)
    paint(target)
    target.restore()
    this.maskPaint.putImageData(this.pixels,0,0)
    target.globalCompositeOperation='destination-in'
    target.drawImage(this.mask,0,0)
    target.globalCompositeOperation='source-over'
    context.drawImage(this.layer,left,top,size,size)
  }
}

export async function loadIllustratedDepth(url:string) {
  const image=new Image()
  image.src=url
  await image.decode()
  const canvas=document.createElement('canvas')
  canvas.width=image.naturalWidth
  canvas.height=image.naturalHeight
  const context=canvas.getContext('2d')!
  context.drawImage(image,0,0)
  return new IllustratedDepth(context.getImageData(0,0,canvas.width,canvas.height))
}
