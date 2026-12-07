import { Vector2 } from 'three'
import { findGridPath } from './navigation'
import { parseAmbient, type AmbientConfig } from './ambient-25d-config'
import { depthScale,valleyDepth } from './illustrated-camera'

export type UV=[number,number]
export type Polygon=UV[]
export type Layer={id:string;depth:number;shapes:Polygon[];enabled:boolean}
export type Scene25D={walk:Polygon[];obstacles:Polygon[];layers:Layer[];scale:{y:number;factor:number}[];ambient?:AmbientConfig}
type Point={x:number;y:number}
export const sceneWidth=17.5
export const worldUV=(x:number,y:number):UV=>[x/sceneWidth+.5,y/sceneWidth+.5]
const trace=(points:Polygon):Polygon=>points.map(([x,y])=>[x/850,y/850])
export const valley25D:Scene25D={
  walk:[
    trace([[390,101],[469,99],[485,120],[481,165],[521,170],[525,202],[514,233],[550,235],[532,259],[547,298],[571,319],[599,333],[609,353],[627,361],[602,385],[556,405],[523,419],[430,479],[345,500],[318,519],[339,548],[360,575],[382,592],[427,600],[458,624],[493,638],[501,661],[481,693],[458,724],[403,729],[351,715],[323,684],[292,671],[271,657],[261,620],[250,579],[226,548],[183,523],[175,482],[180,446],[233,430],[299,418],[366,411],[386,396],[431,373],[474,357],[489,342],[481,317],[450,294],[431,268],[419,235],[402,203],[375,182],[366,138]]),
    trace([[178,436],[188,407],[217,402],[235,417],[265,411],[292,421],[304,445],[256,475],[179,475]]),
    trace([[476,131],[501,142],[516,176],[503,201],[517,215],[557,226],[533,254],[489,242],[460,206],[453,165]]),
  ],
  obstacles:[
    trace([[370,403],[382,397],[387,423],[375,430]]),
    trace([[404,448],[417,442],[421,472],[410,481]]),
    trace([[494,349],[507,343],[512,371],[501,380]]),
    trace([[514,407],[525,399],[532,426],[520,433]]),
    trace([[318,637],[336,637],[337,653],[318,653]]),
    trace([[484,154],[506,154],[506,174],[486,174]]),
    trace([[529,197],[570,198],[571,224],[550,235],[525,226]]),
    trace([[512,402],[540,399],[557,419],[541,442],[521,441]]),
    trace([[366,393],[493,342],[500,350],[374,407]]),
    trace([[408,463],[523,411],[530,426],[415,481]]),
  ],
  layers:[
    {id:'Arbre del revolt',depth:668/850,enabled:true,shapes:[trace([[151,613],[159,600],[173,591],[180,578],[197,575],[205,563],[222,561],[229,552],[249,552],[267,560],[281,570],[293,584],[294,599],[285,610],[278,621],[266,624],[255,634],[243,629],[241,650],[250,666],[226,669],[208,662],[220,642],[220,627],[206,633],[197,628],[183,630],[167,625]])]},
    {id:'Arbre del pont',depth:387/850,enabled:true,shapes:[trace([[604,313],[614,300],[631,297],[640,281],[658,275],[669,266],[689,267],[702,261],[719,269],[730,281],[741,292],[742,307],[730,316],[720,333],[710,344],[685,354],[674,353],[672,372],[677,388],[651,389],[657,365],[648,353],[634,353],[624,345],[613,343],[603,331]])]},
    {id:'Barana del pont',depth:477/850,enabled:true,shapes:[trace([[407,451],[415,447],[419,454],[519,408],[519,400],[528,397],[532,403],[532,425],[525,430],[524,420],[418,468],[419,475],[409,481]])]},
  ],
  scale:[...valleyDepth],
}

function contains(poly:Polygon,x:number,y:number){
  let inside=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [a,b]=poly[i],[c,d]=poly[j]
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside
  }
  return inside
}

export function sceneWalkable(scene:Scene25D,x:number,y:number){
  const [u,v]=worldUV(x,y)
  return scene.walk.some(poly=>contains(poly,u,v))&&!scene.obstacles.some(poly=>contains(poly,u,v))
}

export function sceneStep(scene:Scene25D,from:Point,dx:number,dy:number){
  for(const next of [{x:from.x+dx,y:from.y+dy},{x:from.x+dx,y:from.y},{x:from.x,y:from.y+dy}]){
    if(sceneWalkable(scene,next.x,next.y)&&sceneWalkable(scene,(from.x+next.x)/2,(from.y+next.y)/2))return next
  }
  return from
}

export function sceneRoute(scene:Scene25D,from:Point,to:Point){
  const valid=(x:number,y:number)=>sceneWalkable(scene,x,y)
  let target=to
  if(!valid(to.x,to.y)){
    for(let r=.12;r<=1.32&&target===to;r+=.12)for(let i=0;i<24;i++){
      const a=i*Math.PI/12
      const point={x:to.x+r*Math.cos(a),y:to.y+r*Math.sin(a)}
      if(valid(point.x,point.y)){target=point;break}
    }
    if(target===to)return []
  }
  return findGridPath(new Vector2(from.x,from.y),new Vector2(target.x,target.y),valid,
    {step:.22,width:81,depth:81,originX:-sceneWidth/2,originZ:-sceneWidth/2,precision:.045})
}

export function sceneScale(scene:Scene25D,y:number){
  return depthScale(worldUV(0,y)[1],scene.scale)
}

const key='bruna-vall-25d-v1'
export function parseScene25D(json:string):Scene25D{
  const s=JSON.parse(json) as Scene25D
  const unit=(n:number)=>Number.isFinite(n)&&n>=0&&n<=1
  const polygons=(v:Polygon[])=>Array.isArray(v)&&v.length<=36&&v.every(p=>Array.isArray(p)&&p.length>=3&&p.length<=120&&p.every(v=>Array.isArray(v)&&v.length===2&&v.every(unit)))
  if(!s||!polygons(s.walk)||!s.walk.length||!polygons(s.obstacles)||!Array.isArray(s.layers)||s.layers.length>32||
    !s.layers.every(l=>l&&typeof l.id==='string'&&unit(l.depth)&&polygons(l.shapes)&&typeof l.enabled==='boolean')||
    !Array.isArray(s.scale)||!s.scale.length||s.scale.length>24||
    !s.scale.every((p,i)=>p&&unit(p.y)&&p.factor>=.55&&p.factor<=1.4&&(!i||s.scale[i-1].y<p.y)))throw Error('Configuració 2.5D incorrecta.')
  if(s.ambient!==undefined)parseAmbient(s.ambient)
  return s
}
export function readValley(){
  try{const value=localStorage.getItem(key);if(value)return parseScene25D(value)}catch{}
  return structuredClone(valley25D)
}
export function saveValley(scene:Scene25D){localStorage.setItem(key,JSON.stringify(scene))}
