/** Màscares de primer pla de la tanca frontal de la pista d’hoquei (1254 × 1254).
 * La profunditat és la línia inferior on cada tram de tanca toca la gespa.
 */
type Vertex=readonly [number,number]
export type HockeyForegroundPiece={id:string;depth:number;shapes:readonly (readonly Vertex[])[]}
export const hockeyArtPixels=1254
export const hockeyForeground:readonly HockeyForegroundPiece[]=[
  {id:'tanca-esquerra',depth:543,shapes:[
    [[250,452],[268,474],[300,493],[350,518],[350,543],[295,517],[260,493],[249,474]],
  ]},
  {id:'tanca-centre',depth:568,shapes:[
    [[350,518],[405,538],[450,542],[505,533],[505,562],[450,568],[400,561],[350,543]],
  ]},
  {id:'tanca-centre-dreta',depth:562,shapes:[
    [[505,533],[558,512],[605,490],[605,518],[560,541],[505,562]],
  ]},
  {id:'tanca-dreta',depth:518,shapes:[
    [[605,490],[652,462],[688,430],[702,398],[703,428],[690,456],[650,490],[605,518]],
  ]},
]

export function hockeyDepth(pixelY:number,worldWidth=17.5){return (pixelY/hockeyArtPixels-.5)*worldWidth}

/** Redibuixa només les formes de la tanca frontal perquè tapin els patins quan s’hi acosten. */
export function drawHockeyForeground(ctx:CanvasRenderingContext2D,image:HTMLImageElement,piece:HockeyForegroundPiece,left:number,top:number,edge:number){
  if(!image.complete||!image.naturalWidth)return
  const scale=edge/hockeyArtPixels
  let minX=hockeyArtPixels,minY=hockeyArtPixels,maxX=0,maxY=0
  for(const shape of piece.shapes)for(const [x,y] of shape){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)}
  ctx.save();ctx.beginPath()
  for(const shape of piece.shapes){
    shape.forEach(([x,y],i)=>i?ctx.lineTo(left+x*scale,top+y*scale):ctx.moveTo(left+x*scale,top+y*scale))
    ctx.closePath()
  }
  ctx.clip()
  ctx.drawImage(image,minX,minY,maxX-minX,maxY-minY,left+minX*scale,top+minY*scale,(maxX-minX)*scale,(maxY-minY)*scale)
  ctx.restore()
}
