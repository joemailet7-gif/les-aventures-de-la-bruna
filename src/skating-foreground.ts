/** Màscares de primer pla sobre el decorat de patinatge (1254 × 1254).
 * Les coordenades descriuen parts del mateix fons, no objectes 3D ni col·lisions.
 * La profunditat és el punt on cada objecte toca el terra o la neu.
 */
type Vertex=readonly [number,number]
export type ForegroundPiece={id:string;depth:number;shapes:readonly (readonly Vertex[])[]}
export const skatingArtPixels=1254
export const skatingForeground:readonly ForegroundPiece[]=[
 {id:'farola',depth:988,shapes:[
  [[266,842],[276,818],[294,812],[312,818],[320,842],[315,876],[303,888],[303,970],[310,986],[278,988],[285,970],[286,888],[274,876]],
 ]},
 {id:'banc',depth:1055,shapes:[
  [[328,966],[338,935],[455,998],[454,1045],[436,1055],[424,1040],[350,1004],[344,1022],[328,1012]],
 ]},
 {id:'barana-esquerra',depth:790,shapes:[
  [[272,625],[294,625],[302,695],[406,745],[412,718],[436,718],[438,765],[486,775],[486,790],[416,784],[312,732],[276,688]],
 ]},
 {id:'barana-centre',depth:896,shapes:[
  [[498,768],[518,768],[522,812],[608,856],[620,835],[642,835],[646,870],[718,866],[730,846],[730,896],[640,896],[500,832]],
 ]},
 {id:'barana-dreta',depth:860,shapes:[
  [[730,842],[746,842],[750,866],[842,824],[852,796],[870,796],[872,826],[942,742],[950,695],[950,765],[865,856],[740,888]],
 ]},
]
export const skatingExtraForeground:readonly ForegroundPiece[]=[
 {id:'farola-dalt',depth:326,shapes:[
  [[570,192],[582,168],[594,164],[608,170],[615,194],[608,225],[601,234],[601,312],[608,324],[577,326],[584,312],[584,234],[576,224]],
 ]},
 {id:'banc-dalt',depth:365,shapes:[
  [[462,300],[468,274],[560,266],[570,305],[564,344],[550,348],[545,332],[488,354],[482,365],[468,360]],
 ]},
 {id:'arbre-baix',depth:1162,shapes:[
  [[474,1072],[480,1034],[504,1008],[538,1000],[574,1008],[604,1034],[614,1068],[605,1102],[572,1115],[548,1115],[550,1152],[556,1162],[514,1162],[522,1148],[524,1115],[492,1106]],
 ]},
 {id:'arbre-dalt-esquerra',depth:385,shapes:[
  [[352,272],[360,234],[390,214],[432,216],[462,240],[466,282],[444,312],[422,318],[420,375],[428,385],[396,385],[402,370],[402,318],[368,308]],
 ]},
 {id:'botiga',depth:412,shapes:[
  [[716,280],[728,226],[766,184],[830,174],[918,184],[980,224],[1025,280],[1025,365],[982,402],[895,412],[815,402],[742,374],[716,336]],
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
