/** Màscares de primer pla sobre el decorat de patinatge (1254 × 1254).
 * Les coordenades descriuen parts del mateix fons, no objectes 3D ni col·lisions.
 * La profunditat és el punt on cada objecte toca el terra o la neu.
 */
type Vertex=readonly [number,number]
export type ForegroundPiece={id:string;depth:number;shapes:readonly (readonly Vertex[])[]}
export const skatingArtPixels=1254
export const skatingForeground:readonly ForegroundPiece[]=[
 {id:'farola',depth:876,shapes:[
  [[276,684],[284,668],[312,668],[325,686],[320,702],[318,864],[325,876],[286,876],[291,860],[291,702]],
  [[308,686],[336,686],[352,704],[352,744],[334,756],[316,748],[312,718]],
 ]},
 {id:'banc',depth:965,shapes:[
  [[332,860],[342,842],[486,888],[486,936],[462,965],[444,965],[444,936],[360,910],[356,938],[334,934]],
 ]},
 {id:'barana-esquerra',depth:810,shapes:[
  [[254,715],[278,715],[286,772],[380,806],[382,770],[402,770],[404,824],[492,844],[494,795],[512,795],[512,848],[492,848],[380,828],[264,782]],
 ]},
 {id:'barana-centre',depth:860,shapes:[
  [[492,795],[514,795],[514,826],[620,836],[622,812],[644,812],[644,840],[748,832],[748,804],[766,804],[766,856],[746,856],[620,865],[492,848]],
 ]},
 {id:'barana-dreta',depth:835,shapes:[
  [[748,804],[768,804],[768,832],[862,796],[864,762],[884,762],[884,816],[766,856]],
 ]},
]
export function skatingDepth(pixelY:number,worldWidth=17.5){return (pixelY/skatingArtPixels-.5)*worldWidth}
/** Redibuixa només les formes de l'objecte, amb la mateixa posició i escala del fons. */
export function drawSkatingForeground(ctx:CanvasRenderingContext2D,image:HTMLImageElement,piece:ForegroundPiece,left:number,top:number,edge:number){
  if(!image.complete||!image.naturalWidth)return
  const scale=edge/skatingArtPixels
  let minX=skatingArtPixels,minY=skatingArtPixels,maxX=0,maxY=0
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
