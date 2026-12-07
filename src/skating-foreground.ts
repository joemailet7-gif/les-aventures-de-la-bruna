/** Màscares de primer pla sobre el decorat de patinatge (1254 × 1254).
 * Les coordenades descriuen parts del mateix fons, no objectes 3D ni col·lisions.
 * La profunditat és el punt on cada objecte toca el terra o la neu.
 */
type Vertex=readonly [number,number]
export type ForegroundPiece={id:string;depth:number;shapes:readonly (readonly Vertex[])[]}
export const skatingArtPixels=1254
export const skatingForeground:readonly ForegroundPiece[]=[
 {id:'farola',depth:844,shapes:[
  [[215,594],[216,584],[222,576],[232,572],[242,575],[249,583],[250,591],[246,599],[243,605],[243,797],[249,804],[254,833],[252,842],[239,845],[218,843],[209,837],[211,824],[216,805],[221,797],[221,602]],
  [[237,610],[243,600],[254,594],[267,592],[279,591],[287,596],[289,604],[286,610],[276,612],[263,613],[253,621],[245,634],[240,636]],
  [[266,607],[274,607],[276,620],[284,627],[291,632],[293,638],[288,642],[285,669],[279,681],[269,685],[255,682],[249,675],[246,643],[241,638],[246,632],[255,626],[264,620]],
 ]},
 {id:'banc',depth:940,shapes:[
  [[266,810],[268,801],[273,795],[280,791],[289,792],[298,799],[300,807],[299,819],[301,854],[305,873],[300,895],[291,899],[275,893],[278,876],[276,857],[271,838]],
  [[288,802],[405,839],[417,844],[424,850],[424,866],[412,863],[294,826]],
  [[294,826],[414,864],[419,868],[419,882],[410,880],[296,846]],
  [[296,848],[414,884],[420,889],[419,902],[408,899],[298,865]],
  [[403,857],[405,849],[410,842],[417,840],[425,843],[432,850],[434,859],[435,881],[441,905],[437,930],[425,939],[409,934],[411,911],[406,892]],
  [[426,852],[438,853],[460,859],[469,865],[474,873],[473,882],[466,886],[444,881],[430,876]],
  [[432,880],[467,887],[472,891],[469,906],[460,913],[451,913],[449,930],[435,935],[432,918],[424,913]],
 ]},
 {id:'barana-esquerra',depth:773,shapes:[
  [[303,681],[307,675],[315,672],[326,675],[333,681],[330,688],[327,692],[327,725],[318,730],[306,726],[305,693],[301,688]],
  [[327,691],[348,699],[393,716],[440,731],[480,743],[486,747],[487,760],[478,759],[438,754],[391,739],[344,724],[325,716]],
  [[477,742],[479,733],[485,730],[493,731],[504,735],[507,743],[502,751],[501,781],[494,788],[481,784],[479,752]],
 ]},
 {id:'barana-centre',depth:819,shapes:[
  [[502,748],[530,757],[579,770],[624,779],[649,784],[655,789],[656,805],[644,808],[621,803],[575,795],[526,783],[500,767]],
  [[645,779],[648,770],[656,766],[665,767],[674,771],[676,779],[671,788],[671,819],[664,825],[650,824],[647,788]],
  [[671,786],[702,788],[747,787],[794,784],[830,776],[835,780],[835,797],[794,811],[747,814],[702,813],[670,806]],
  [[820,782],[825,778],[838,776],[840,802],[835,807],[825,807],[822,803]],
 ]},
 {id:'barana-dreta',depth:790,shapes:[
  [[831,776],[859,774],[891,763],[924,750],[937,744],[941,751],[938,761],[923,769],[895,785],[861,798],[835,802]],
  [[927,740],[929,731],[935,727],[944,727],[953,731],[957,738],[954,746],[952,780],[945,787],[932,784],[929,749]],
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
