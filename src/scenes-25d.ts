import { Vector2 } from 'three'
import { findGridPath } from './navigation'
import { parseAmbient, type AmbientConfig } from './ambient-25d-config'
import { depthScale,valleyDepth } from './illustrated-camera'

export type UV=[number,number]
export type Polygon=UV[]
export type Layer={id:string;depth:number;shapes:Polygon[];enabled:boolean}
export type Scene25DId='valley'|'market'
export type SceneMarker={id:string;label:string;point:UV}
export type Scene25D={walk:Polygon[];obstacles:Polygon[];layers:Layer[];scale:{y:number;factor:number}[];ambient?:AmbientConfig;markers?:SceneMarker[];fireflyPath?:UV[][]}
type Point={x:number;y:number}
export const sceneWidth=17.5
export const worldUV=(x:number,y:number):UV=>[x/sceneWidth+.5,y/sceneWidth+.5]
const trace=(points:Polygon):Polygon=>points.map(([x,y])=>[x/850,y/850])
const traceMarket=(points:Polygon):Polygon=>points.map(([x,y])=>[x/1254,y/1254])
export const valley25D:Scene25D={
  walk:[
    trace([[390,101],[469,99],[485,120],[481,165],[521,170],[525,202],[514,233],[550,235],[532,259],[547,298],[571,319],[599,333],[609,353],[627,361],[602,385],[556,405],[523,419],[430,479],[345,500],[318,519],[339,548],[360,575],[382,592],[427,600],[458,624],[493,638],[501,661],[481,693],[458,724],[403,729],[351,715],[323,684],[292,671],[271,657],[261,620],[250,579],[226,548],[183,523],[175,482],[180,446],[233,430],[299,418],[366,411],[386,396],[431,373],[474,357],[489,342],[481,317],[450,294],[431,268],[419,235],[402,203],[375,182],[366,138]]),
    trace([[178,436],[188,407],[217,402],[235,417],[265,411],[292,421],[304,445],[256,475],[179,475]]),
    trace([[476,131],[501,142],[516,176],[503,201],[517,215],[557,226],[533,254],[489,242],[460,206],[453,165]]),
  ],
  obstacles:[
    trace([[318,637],[336,637],[337,653],[318,653]]),
    trace([[484,154],[506,154],[506,174],[486,174]]),
    trace([[529,197],[570,198],[571,224],[550,235],[525,226]]),
    trace([[366,393],[506,338],[510,352],[374,408]]),
    trace([[408,466],[524,414],[545,410],[557,420],[541,442],[416,483]]),
  ],
  layers:[
    {id:'Arbre del revolt',depth:668/850,enabled:true,shapes:[trace([[151,613],[159,600],[173,591],[180,578],[197,575],[205,563],[222,561],[229,552],[249,552],[267,560],[281,570],[293,584],[294,599],[285,610],[278,621],[266,624],[255,634],[243,629],[241,650],[250,666],[226,669],[208,662],[220,642],[220,627],[206,633],[197,628],[183,630],[167,625]])]},
    {id:'Arbre del pont',depth:387/850,enabled:true,shapes:[trace([[604,313],[614,300],[631,297],[640,281],[658,275],[669,266],[689,267],[702,261],[719,269],[730,281],[741,292],[742,307],[730,316],[720,333],[710,344],[685,354],[674,353],[672,372],[677,388],[651,389],[657,365],[648,353],[634,353],[624,345],[613,343],[603,331]])]},
    {id:'Barana del pont',depth:477/850,enabled:true,shapes:[trace([[407,451],[415,447],[419,454],[519,408],[519,400],[528,397],[532,403],[532,425],[525,430],[524,420],[418,468],[419,475],[409,481]])]},
  ],
  scale:[...valleyDepth],
}

export const market25D:Scene25D={
  walk:[
    traceMarket([[545,152],[760,152],[848,255],[845,355],[805,445],[818,525],[815,695],[772,745],[785,840],[718,915],[698,1065],[555,1065],[455,975],[360,900],[365,715],[408,655],[388,525],[418,455],[465,455],[465,505],[560,505],[715,440],[732,330],[695,295],[545,275]]),
  ],
  obstacles:[
    traceMarket([[585,738],[655,738],[655,792],[585,792]]),
    traceMarket([[825,485],[1006,485],[1006,640],[825,640]]),
    traceMarket([[205,390],[410,390],[410,535],[205,535]]),
    traceMarket([[832,315],[1002,315],[1002,422],[832,422]]),
    traceMarket([[608,210],[722,210],[722,268],[608,268]]),
    traceMarket([[458,315],[722,315],[722,495],[458,495]]),
    traceMarket([[225,745],[355,745],[355,825],[225,825]]),
  ],
  layers:[
    {id:'Arbre de la plaça',depth:800/1254,enabled:true,shapes:[
      traceMarket([[550,702],[556,690],[568,678],[583,668],[593,654],[610,646],[622,635],[638,637],[652,644],[668,646],[680,655],[693,660],[704,671],[712,689],[714,708],[710,726],[699,740],[687,748],[671,747],[660,741],[650,744],[636,736],[624,744],[610,740],[599,745],[587,739],[576,738],[564,731],[555,722],[550,712]]),
      traceMarket([[603,735],[632,735],[631,755],[626,771],[628,784],[639,797],[624,803],[612,800],[600,795],[608,783],[609,765]]),
    ]},
    {id:'Parada de fruites',depth:622/1254,enabled:true,shapes:[
      traceMarket([[853,429],[973,429],[1001,438],[1001,484],[994,492],[983,503],[973,505],[963,500],[954,506],[941,505],[930,499],[920,506],[907,505],[895,498],[885,505],[872,504],[861,497],[850,503],[838,500],[831,493],[831,485],[840,470],[849,450]]),
      traceMarket([[850,498],[993,498],[1006,506],[1006,612],[986,622],[850,613]]),
    ]},
    {id:'Cistell de fruita',depth:640/1254,enabled:true,shapes:[
      traceMarket([[835,586],[839,572],[849,566],[862,566],[872,573],[877,585],[882,590],[881,623],[876,634],[866,639],[840,638],[829,633],[825,621],[825,592]]),
    ]},
    {id:'Parada blava',depth:416/1254,enabled:true,shapes:[
      traceMarket([[865,250],[982,250],[994,254],[995,298],[992,317],[985,325],[971,326],[960,321],[948,326],[937,326],[925,320],[915,326],[901,325],[890,319],[879,325],[866,325],[854,319],[844,326],[842,316],[842,298],[853,276]]),
      traceMarket([[855,320],[990,320],[991,404],[984,416],[855,410]]),
    ]},
    {id:'Parada de verdures',depth:525/1254,enabled:true,shapes:[
      traceMarket([[215,332],[392,332],[408,358],[405,408],[210,408],[205,360]]),
      traceMarket([[212,412],[404,412],[406,522],[212,522]]),
    ]},
  ],
  scale:[{y:.12,factor:.72},{y:.34,factor:.84},{y:.52,factor:.94},{y:.74,factor:1.05},{y:.92,factor:1.14}],
  markers:[
    {id:'fruites',label:'Parada de les fruites',point:[722/1254,744/1254]},
    {id:'verdures',label:'Parada de les verdures',point:[495/1254,616/1254]},
    {id:'carro',label:'El carro del mercat',point:[736/1254,422/1254]},
  ],
  fireflyPath:[
    traceMarket([[722,744],[675,606],[565,585],[495,616]]),
    traceMarket([[495,616],[565,536],[685,526],[778,465],[736,422]]),
    traceMarket([[736,422],[742,300],[585,175]]),
  ],
}

export const scene25DDefaults:Record<Scene25DId,Scene25D>={valley:valley25D,market:market25D}

function contains(poly:Polygon,x:number,y:number){
  let inside=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [a,b]=poly[i],[c,d]=poly[j]
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside
  }
  return inside
}

export function sceneWalkable(scene:Scene25D,x:number,y:number,blocked?:(x:number,y:number)=>boolean){
  const [u,v]=worldUV(x,y)
  return scene.walk.some(poly=>contains(poly,u,v))&&!scene.obstacles.some(poly=>contains(poly,u,v))&&!blocked?.(x,y)
}

export function sceneStep(scene:Scene25D,from:Point,dx:number,dy:number,blocked?:(x:number,y:number)=>boolean){
  const ok=(next:Point)=>sceneWalkable(scene,next.x,next.y,blocked)&&sceneWalkable(scene,(from.x+next.x)/2,(from.y+next.y)/2,blocked)
  const direct={x:from.x+dx,y:from.y+dy}
  if(ok(direct))return direct
  const distance=Math.hypot(dx,dy)
  if(distance>0){
    const base=Math.atan2(dy,dx)
    for(const deg of [15,30,45,60,72]){
      const rad=deg*Math.PI/180
      const slide=distance*Math.cos(rad)
      for(const sign of [1,-1]){
        const angle=base+sign*rad
        const next={x:from.x+Math.cos(angle)*slide,y:from.y+Math.sin(angle)*slide}
        if(ok(next))return next
      }
    }
  }
  const axes=[{x:from.x+dx,y:from.y},{x:from.x,y:from.y+dy}]
  for(const next of axes)if(ok(next))return next
  if(distance>0){
    for(const scale of [.5,.25]){
      const next={x:from.x+dx*scale,y:from.y+dy*scale}
      if(ok(next))return next
    }
  }
  if(!sceneWalkable(scene,from.x,from.y,blocked)){
    for(const next of [direct,...axes]){
      if(sceneWalkable(scene,next.x,next.y,blocked))return next
    }
  }
  if(blocked?.(from.x,from.y)){
    for(const next of [direct,...axes]){
      if(sceneWalkable(scene,next.x,next.y)&&(!blocked(next.x,next.y)||Math.hypot(next.x-from.x,next.y-from.y)>0)){
        return next
      }
    }
  }
  return from
}

export function sceneRoute(scene:Scene25D,from:Point,to:Point,blocked?:(x:number,y:number)=>boolean){
  const valid=(x:number,y:number)=>sceneWalkable(scene,x,y,blocked)
  let start=from
  if(!valid(from.x,from.y)){
    for(let r=.14;r<=1.2&&start===from;r+=.14)for(let i=0;i<24;i++){
      const a=i*Math.PI/12
      const point={x:from.x+r*Math.cos(a),y:from.y+r*Math.sin(a)}
      if(valid(point.x,point.y)){start=point;break}
    }
  }
  let target=to
  if(!valid(to.x,to.y)){
    for(let r=.12;r<=1.32&&target===to;r+=.12)for(let i=0;i<24;i++){
      const a=i*Math.PI/12
      const point={x:to.x+r*Math.cos(a),y:to.y+r*Math.sin(a)}
      if(valid(point.x,point.y)){target=point;break}
    }
    if(target===to)return []
  }
  return findGridPath(new Vector2(start.x,start.y),new Vector2(target.x,target.y),valid,
    {step:.22,width:81,depth:81,originX:-sceneWidth/2,originZ:-sceneWidth/2,precision:.045})
}

export function sceneScale(scene:Scene25D,y:number){
  return depthScale(worldUV(0,y)[1],scene.scale)
}

const sceneKeys:Record<Scene25DId,string>={valley:'bruna-vall-25d-v1',market:'bruna-mercat-25d-v1'}
export function parseScene25D(json:string):Scene25D{
  const s=JSON.parse(json) as Scene25D
  const unit=(n:number)=>Number.isFinite(n)&&n>=0&&n<=1
  const point=(v:UV)=>Array.isArray(v)&&v.length===2&&v.every(unit)
  const polygons=(v:Polygon[])=>Array.isArray(v)&&v.length<=36&&v.every(p=>Array.isArray(p)&&p.length>=3&&p.length<=120&&p.every(point))
  if(!s||!polygons(s.walk)||!s.walk.length||!polygons(s.obstacles)||!Array.isArray(s.layers)||s.layers.length>32||
    !s.layers.every(l=>l&&typeof l.id==='string'&&unit(l.depth)&&polygons(l.shapes)&&typeof l.enabled==='boolean')||
    !Array.isArray(s.scale)||!s.scale.length||s.scale.length>24||
    !s.scale.every((p,i)=>p&&unit(p.y)&&p.factor>=.55&&p.factor<=1.4&&(!i||s.scale[i-1].y<p.y)))throw Error('Configuració 2.5D incorrecta.')
  if(s.ambient!==undefined)parseAmbient(s.ambient)
  if(s.markers!==undefined&&(!Array.isArray(s.markers)||s.markers.length>24||
    !s.markers.every(m=>m&&typeof m.id==='string'&&typeof m.label==='string'&&point(m.point))))throw Error('Punts de missió 2.5D incorrectes.')
  if(s.fireflyPath!==undefined&&(!Array.isArray(s.fireflyPath)||s.fireflyPath.length>12||
    !s.fireflyPath.every(path=>Array.isArray(path)&&path.length<=32&&path.every(point))))throw Error('Ruta de cuques 2.5D incorrecta.')
  return s
}
export function readScene25D(id:Scene25DId):Scene25D{
  try{const value=localStorage.getItem(sceneKeys[id]);if(value)return parseScene25D(value)}catch{}
  return structuredClone(scene25DDefaults[id])
}
export function saveScene25D(id:Scene25DId,scene:Scene25D){localStorage.setItem(sceneKeys[id],JSON.stringify(scene))}
export function readValley(){return readScene25D('valley')}
export function saveValley(scene:Scene25D){saveScene25D('valley',scene)}
