import type { NewChapter } from './chapters'
/** Coordenades relatives al fons; cada retall té el peu com a profunditat. */
type Shape=readonly (readonly [number,number])[]
type Piece={id:string;depth:number;shapes:readonly Shape[]}
const lamp=(id:string,x:number,top:number,bottom:number,w:number):Piece=>({id,depth:bottom,shapes:[[
 [x-w*.62,top+w*.75],[x-w*.56,top+w*.27],[x,top],[x+w*.56,top+w*.27],[x+w*.62,top+w*.75],
 [x+w*.40,top+w*1.08],[x+w*.21,top+w*1.08],[x+w*.21,bottom],[x-w*.21,bottom],[x-w*.21,top+w*1.08],[x-w*.40,top+w*1.08],
]]})
const sign=(id:string,x:number,top:number,bottom:number,w:number):Piece=>({id,depth:bottom,shapes:[[
 [x-w/2,top],[x+w/2,top],[x+w/2,top+(bottom-top)*.64],[x-w/2,top+(bottom-top)*.64],
],[[x-w*.38,top+(bottom-top)*.58],[x-w*.24,top+(bottom-top)*.58],[x-w*.24,bottom],[x-w*.38,bottom]],[[x+w*.24,top+(bottom-top)*.58],[x+w*.38,top+(bottom-top)*.58],[x+w*.38,bottom],[x+w*.24,bottom]]]})
const masks:Partial<Record<NewChapter,readonly Piece[]>>={
 workshop:[sign('banc del taller',.574,.636,.690,.066)],
 market:[sign('tauleta del mercat',.257,.635,.681,.066)],
 orchard:[sign('taula de l’hort',.616,.464,.518,.064)],
 football:[sign('banc de les eines',.405,.430,.481,.064)],
 tower:[sign('banc de la placeta',.552,.637,.678,.063)],
 trial:[{id:'pal de la tanca',depth:.933,shapes:[[[.252,.835],[.266,.829],[.278,.834],[.279,.928],[.270,.937],[.255,.934]]]}],
 serpent:[{id:'pal del gronxador',depth:.48,shapes:[[[.550,.399],[.554,.395],[.564,.398],[.566,.477],[.561,.481],[.553,.478]]]},
 {id:'segon pal del gronxador',depth:.449,shapes:[[[.648,.372],[.656,.368],[.660,.374],[.660,.446],[.653,.450],[.648,.446]]]},
 {id:'cistella del gronxador',depth:.460,shapes:[[[.574,.431],[.580,.423],[.594,.416],[.612,.411],[.627,.413],[.638,.420],[.643,.432],[.639,.446],[.629,.454],[.614,.458],[.595,.456],[.582,.449],[.575,.440]]]},
 {id:'botigueta del parc',depth:.594,shapes:[[[.680,.563],[.680,.520],[.693,.483],[.707,.454],[.725,.430],[.748,.414],[.763,.395],[.798,.377],[.834,.370],[.875,.370],[.914,.378],[.947,.393],[.969,.415],[.977,.444],[.976,.539],[.962,.558],[.944,.565],[.930,.584],[.903,.592],[.819,.590],[.789,.585],[.741,.587],[.716,.584],[.697,.586]]]},
 {id:'arbre esquerre del davant',depth:.915,shapes:[[[.000,.684],[.025,.678],[.057,.680],[.080,.688],[.103,.704],[.118,.724],[.130,.749],[.132,.777],[.121,.798],[.102,.808],[.094,.832],[.086,.866],[.091,.904],[.069,.916],[.024,.914],[.027,.889],[.035,.854],[.032,.824],[.014,.813],[.000,.807]]]},
 {id:'arbre dret del davant',depth:.916,shapes:[[[.893,.736],[.900,.705],[.919,.687],[.944,.677],[.975,.679],[1,.691],[1,.914],[.949,.915],[.946,.887],[.949,.851],[.942,.824],[.916,.815],[.898,.796],[.888,.771]]]},
 {id:'balancí',depth:.555,shapes:[[[.412,.480],[.420,.479],[.538,.525],[.539,.534],[.532,.538],[.415,.491]],[[.425,.494],[.438,.497],[.438,.521],[.429,.522]],[[.501,.523],[.514,.526],[.514,.548],[.501,.552]]]}],
 garden:[lamp('fanal del camí',.397,.701,.751,.023)],
 mountain:[lamp('fanal de muntanya',.390,.683,.735,.023)],
 words:[lamp('fanal del bosc',.538,.611,.670,.029)],
 caves:[lamp('fanal de la cova',.268,.589,.650,.029)],
 festival:[lamp('fanal del prat',.389,.681,.741,.027)],
 space:[lamp('fanal del taller',.535,.604,.666,.028)],
}
export function foregroundFor(region:NewChapter,renovatedGarden=false,renovatedMarket=false,renovatedWorkshop=false,renovatedOrchard=false,renovatedFootball=false,renovatedTower=false,renovatedSerpent=false):readonly Piece[]{
 if(region==='serpent'&&renovatedSerpent){
  const piece=(id:string,base:number,shapes:readonly Shape[]):Piece=>({
   id,depth:base/1254,shapes:shapes.map(shape=>shape.map(([x,y])=>[x/1254,y/1254] as const)),
  })
  return [
   piece('banc de l’entrada',1073,[
    [[306,950],[331,934],[378,915],[438,912],[448,923],[452,961],[482,973],[489,984],[488,1005],[459,1017],[479,1011],[482,1037],[466,1045],[451,1041],[445,1020],[383,1035],[386,1070],[372,1077],[359,1072],[355,1033],[345,1031],[339,1053],[326,1057],[317,1048],[321,1022],[313,1004]],
   ]),
   piece('fanal de l’entrada',1084,[
    [[266,1068],[274,1049],[277,1006],[272,996],[278,982],[279,855],[281,836],[290,818],[305,812],[323,814],[338,825],[342,839],[337,852],[327,856],[335,858],[357,868],[359,878],[351,885],[345,913],[333,924],[327,936],[319,925],[307,918],[301,887],[296,875],[303,865],[314,859],[324,850],[329,839],[324,830],[311,828],[301,835],[297,855],[296,985],[303,997],[301,1007],[305,1057],[313,1068],[307,1078],[294,1085],[279,1084],[267,1078]],
   ]),
   piece('portes de la botiga',423,[
    [[838,400],[838,303],[843,290],[853,285],[866,292],[879,306],[883,381],[873,392],[849,402]],
    [[923,388],[925,316],[933,307],[946,312],[953,326],[950,414],[946,421],[938,417]],
   ]),
   piece('fanal de la botiga',349,[
    [[811,279],[811,270],[818,255],[828,250],[837,252],[846,262],[842,272],[835,274],[829,285],[839,291],[835,299],[831,320],[824,332],[817,327],[811,317],[807,296],[803,291]],
   ]),
  ]
 }
 if(region==='tower'&&renovatedTower)return [
  {id:'banc de baix de la placeta',depth:870/1254,shapes:[
   [[636,790],[728,790],[731,795],[731,840],[636,840]].map(([x,y])=>[x/1254,y/1254] as const),
   [[642,839],[656,839],[656,868],[642,870]].map(([x,y])=>[x/1254,y/1254] as const),
   [[710,839],[724,839],[724,868],[710,870]].map(([x,y])=>[x/1254,y/1254] as const),
  ]},
  {id:'banc superior de la placeta',depth:638/1254,shapes:[
   [[785,562],[873,562],[876,567],[876,611],[785,611]].map(([x,y])=>[x/1254,y/1254] as const),
   [[790,610],[804,610],[804,636],[790,638]].map(([x,y])=>[x/1254,y/1254] as const),
   [[856,610],[870,610],[870,636],[856,638]].map(([x,y])=>[x/1254,y/1254] as const),
  ]},
  {id:'pal de les banderoles',depth:529/1254,shapes:[[[339,442],[342,438],[349,438],[352,442],[351,526],[347,529],[340,526]].map(([x,y])=>[x/1254,y/1254] as const)]},
 ]
 if(region==='football'&&renovatedFootball)return [
  {id:'travesser i pals',depth:.329,shapes:[
    [[.61,.279],[.728,.279],[.728,.329],[.72,.329],[.72,.29],[.618,.29],[.618,.329],[.61,.329]],
  ]},
  {id:'banc de les canyes',depth:.737,shapes:[
    [[.207,.667],[.287,.667],[.288,.706],[.28,.706],[.28,.735],[.27,.735],[.27,.706],[.224,.706],[.224,.735],[.215,.735],[.215,.706],[.207,.706]],
  ]},
  {id:'roure del camp',depth:.771,shapes:[
    [[.488,.602],[.54,.544],[.6,.511],[.663,.502],[.705,.555],[.784,.55],[.819,.632],[.766,.677],[.688,.685],[.664,.707],[.703,.766],[.592,.765],[.625,.706],[.6,.669],[.532,.662]],
  ]},
  {id:'banc de la clariana',depth:583/1254,shapes:[
   [[440,503],[527,503],[528,508],[528,555],[440,555]].map(([x,y])=>[x/1254,y/1254] as const),
   [[449,554],[462,554],[462,582],[449,583]].map(([x,y])=>[x/1254,y/1254] as const),
   [[509,554],[522,554],[522,582],[509,583]].map(([x,y])=>[x/1254,y/1254] as const),
  ]},
  {id:'banc superior del camp',depth:333/1254,shapes:[
   [[567,260],[650,260],[652,264],[652,306],[567,306]].map(([x,y])=>[x/1254,y/1254] as const),
   [[575,305],[588,305],[588,331],[575,333]].map(([x,y])=>[x/1254,y/1254] as const),
   [[633,305],[646,305],[646,331],[633,333]].map(([x,y])=>[x/1254,y/1254] as const),
  ]},
 ]
 if(region==='orchard'&&renovatedOrchard)return [
  {id:'banc de l’hort',depth:632/1254,shapes:[
   [[726,562],[812,562],[815,566],[815,578],[797,585],[788,600],[782,610],[726,610]].map(([x,y])=>[x/1254,y/1254] as const),
   [[734,609],[748,609],[748,630],[734,632]].map(([x,y])=>[x/1254,y/1254] as const),
  ]},
 ]
 if(region==='workshop'&&renovatedWorkshop)return [
  {id:'banc superior del turó',depth:638/1254,shapes:[
   [[702,565],[780,565],[783,569],[783,611],[780,614],[701,614],[700,610],[700,571]].map(([x,y])=>[x/1254,y/1254] as const),
   [[708,613],[721,613],[721,635],[708,638]].map(([x,y])=>[x/1254,y/1254] as const),
   [[766,613],[779,613],[779,635],[766,638]].map(([x,y])=>[x/1254,y/1254] as const),
  ]},
  {id:'banc inferior del turó',depth:870/1254,shapes:[
   [[675,794],[755,794],[758,799],[758,844],[754,847],[674,847],[674,800]].map(([x,y])=>[x/1254,y/1254] as const),
   [[680,846],[694,846],[694,868],[680,870]].map(([x,y])=>[x/1254,y/1254] as const),
   [[739,846],[753,846],[753,868],[739,870]].map(([x,y])=>[x/1254,y/1254] as const),
  ]},
 ]
 if(region==='market'&&renovatedMarket)return [
 {
  id:'parada vermella',depth:622/1254,shapes:[
   [[853,429],[973,429],[1001,438],[1001,484],[994,492],[983,503],[973,505],[963,500],[954,506],[941,505],[930,499],[920,506],[907,505],[895,498],[885,505],[872,504],[861,497],[850,503],[838,500],[831,493],[831,485],[840,470],[849,450]].map(([x,y])=>[x/1254,y/1254] as const),
   [[850,498],[993,498],[1006,506],[1006,612],[986,622],[850,613]].map(([x,y])=>[x/1254,y/1254] as const),
   [[837,496],[843,496],[845,506],[850,511],[851,531],[846,542],[835,546],[826,541],[825,532],[826,513],[831,506]].map(([x,y])=>[x/1254,y/1254] as const),
  ]
 },
 {id:'cistell de la parada',depth:640/1254,shapes:[[[835,586],[839,572],[849,566],[862,566],[872,573],[877,585],[882,590],[881,623],[876,634],[866,639],[840,638],[829,633],[825,621],[825,592]].map(([x,y])=>[x/1254,y/1254] as const)]},
 {id:'parada blava',depth:416/1254,shapes:[
  [[865,250],[982,250],[994,254],[995,298],[992,317],[985,325],[971,326],[960,321],[948,326],[937,326],[925,320],[915,326],[901,325],[890,319],[879,325],[866,325],[854,319],[844,326],[842,316],[842,298],[853,276]].map(([x,y])=>[x/1254,y/1254] as const),
  [[855,320],[990,320],[991,404],[984,416],[855,410]].map(([x,y])=>[x/1254,y/1254] as const),
  [[843,316],[850,316],[850,328],[854,335],[854,352],[849,361],[837,362],[831,355],[832,334],[837,327]].map(([x,y])=>[x/1254,y/1254] as const),
 ]},
 {
  id:'arbre de la plaça',depth:800/1254,
  shapes:[
   [[550,702],[556,690],[568,678],[583,668],[593,654],[610,646],[622,635],[638,637],[652,644],[668,646],[680,655],[693,660],[704,671],[712,689],[714,708],[710,726],[699,740],[687,748],[671,747],[660,741],[650,744],[636,736],[624,744],[610,740],[599,745],[587,739],[576,738],[564,731],[555,722],[550,712]].map(([x,y])=>[x/1254,y/1254] as const),
   [[603,735],[632,735],[631,755],[626,771],[628,784],[639,797],[624,803],[612,800],[600,795],[608,783],[609,765]].map(([x,y])=>[x/1254,y/1254] as const),
  ],
 }]
 if(region==='garden'&&renovatedGarden)return [
  {id:'fanal del camí renovat',depth:956/1254,shapes:[[[482,869],[486,869],[505,882],[505,887],[499,891],[499,915],[502,918],[502,921],[491,928],[491,944],[494,947],[494,952],[484,956],[474,953],[474,947],[476,944],[476,927],[466,922],[466,918],[469,915],[469,891],[461,887],[461,882]].map(([x,y])=>[x/1254,y/1254] as const)]},
  lamp('fanal del pont esquerre',.608,.443,.480,.027),
  lamp('fanal del pont dret',.642,.443,.497,.027),
  lamp('fanal baix del pont',.626,.471,.509,.027),
  lamp('fanal de la plaça esquerre',.522,.231,.278,.026),
  lamp('fanal de la plaça dret',.558,.233,.278,.026),
  lamp('fanal de la plaça central',.538,.263,.305,.025),
 ]
 return masks[region]??[]
}
export function foregroundDepth(piece:Piece,width:number){return (piece.depth-.5)*width}
export function drawForeground(c:CanvasRenderingContext2D,img:HTMLImageElement,piece:Piece,left:number,top:number,edge:number,
 shade?:(bounds:readonly [number,number,number,number])=>void){
 if(!img.complete||!img.naturalWidth)return
 let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity
 c.save();c.beginPath()
 for(const path of piece.shapes){
  path.forEach(([x,y],i)=>{
   const px=left+x*edge,py=top+y*edge
   if(i)c.lineTo(px,py);else c.moveTo(px,py)
   if(shade){minX=Math.min(minX,px);minY=Math.min(minY,py);maxX=Math.max(maxX,px);maxY=Math.max(maxY,py)}
  });c.closePath()
 }
 c.clip();c.drawImage(img,left,top,edge,edge)
 shade?.([minX,minY,maxX,maxY])
 c.restore()
}
