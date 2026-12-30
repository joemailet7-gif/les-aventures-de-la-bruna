import { liquidColors } from './liquid-game'

/** Decorative, non-interactive cavern, independent of puzzle state. */
const cavern=`<svg class="potion-cavern" viewBox="0 0 640 280" preserveAspectRatio="none" aria-hidden="true" focusable="false">
 <defs>
  <linearGradient id="pcRock" x2=".4" y2="1"><stop stop-color="#334376"/><stop offset="1" stop-color="#131e42"/></linearGradient>
  <linearGradient id="pcGem" x2="1" y2="1"><stop stop-color="#e2ffff"/><stop offset=".35" stop-color="#72e9f8"/><stop offset="1" stop-color="#365bb1"/></linearGradient>
  <linearGradient id="pcViolet" x2="1" y2="1"><stop stop-color="#ffeeff"/><stop offset=".4" stop-color="#bf7af0"/><stop offset="1" stop-color="#6240b0"/></linearGradient>
  <radialGradient id="pcGlow"><stop stop-color="#7eece9" stop-opacity=".36"/><stop offset="1" stop-color="#58b8ee" stop-opacity="0"/></radialGradient>
 </defs>
 <path fill="url(#pcRock)" d="M0 0H640V75L574 26 541 41 502 15 476 41 440 15 404 45 365 19 338 39 305 16 269 42 233 20 192 46 159 14 120 33 91 19 55 42 0 87Z"/>
 <path fill="#182c52" opacity=".8" d="M0 280V46L45 79 25 139 60 196 85 245 170 280ZM640 280V47l-36 32 10 54-41 62-14 40-67 45Z"/>
 <path fill="#27406a" opacity=".65" d="M0 237l54-51 49 69 67 25H0Zm640 0-51-51-52 69-69 25h172Z"/>
 <ellipse cx="37" cy="183" rx="115" ry="119" fill="url(#pcGlow)"/><ellipse cx="610" cy="182" rx="108" ry="104" fill="url(#pcGlow)"/>
 <g opacity=".95"><path fill="url(#pcGem)" stroke="#9af4ff" d="M11 231 3 165 17 130 34 162 25 237Z"/><path fill="#d5ffff" opacity=".8" d="M17 130v85l-14-50Z"/><path fill="url(#pcViolet)" stroke="#e9b5ff" d="M28 247 37 200 55 183 64 207 46 248Z"/><path fill="#fbe1ff" d="m55 183-11 60-7-43Z"/>
 <path fill="url(#pcViolet)" stroke="#efb9ff" d="m609 227 3-76-17-33-19 34 11 77Z"/><path fill="#f6d2ff" opacity=".7" d="m595 118-2 105 19-72Z"/><path fill="url(#pcGem)" stroke="#a0f4ff" d="m616 262 4-49 14-21 7 28-11 44Z"/><path fill="#deffff" d="m634 192-6 63-8-42Z"/></g>
 <g fill="#d0fcff"><circle cx="86" cy="86" r="1.7"/><circle cx="130" cy="45" r="1.3"/><circle cx="211" cy="71" r="1.2"/><circle cx="381" cy="41" r="1.4"/><circle cx="524" cy="100" r="1.7"/><circle cx="584" cy="71" r="1.1"/><circle cx="46" cy="107" r="1.2"/><circle cx="605" cy="109" r="1.4"/></g>
 </svg>`

export function mineralPotions(tubes:readonly (readonly number[])[],capacity:number,selected:number,poured:number,pourSource:number,pourColor:number){
 return `<div class="potion-workbench mineral-potions" style="--layers:${capacity}">${cavern}<div class="potion-bottles" data-count="${tubes.length}">${tubes.map((tube,i)=>{
  const receiving=poured===i,pouring=pourSource===i
  return `<button type="button" class="potion-bottle ${selected===i?'selected':''} ${receiving?'receiving':''} ${pouring?(poured>i?'pour-right':'pour-left'):''}" data-lab="tube" data-value="${i}" aria-label="Ampolla ${i+1}: ${tube.length?tube.map(x=>liquidColors[x].name).join(', ') + ' de baix a dalt':'buida'}" aria-pressed="${selected===i}"><span class="potion-neck" aria-hidden="true"><i></i></span><span class="potion-glass" aria-hidden="true"><span class="potion-liquid">${Array.from({length:capacity},(_,j)=>{
   const color=tube[j],arrives=receiving&&j===tube.length-1,leaves=pouring&&j===tube.length
   const liquid=leaves?pourColor:color
   const colorClass=liquid===undefined?'empty':liquidColors[liquid].css
   return `<i class="potion-layer ${colorClass}${arrives?' arriving':''}${leaves?' departing':''}${j===tube.length-1||leaves?' top-surface':''}">${liquid===undefined?'':'<span class="potion-surface"></span><span class="potion-specks"></span>'}</i>`
  }).join('')}</span><span class="potion-shine"></span><span class="potion-foot"></span></span><span class="potion-label">${i+1}</span></button>`
 }).join('')}</div><div class="potion-shelf" aria-hidden="true"></div></div>`
}


type Point={x:number,y:number}
type BottleGeometry={w:number,h:number,n:number,nw:number,points:Point[],outline:string,inner:string}
const SVG_NS='http://www.w3.org/2000/svg'
const palettes={red:['#81133b','#ed4778','#ffa4bb','#ffe6ed'],blue:['#174ca5','#24a9ee','#a4f6ff','#e5feff'],yellow:['#a35b05','#edbb17','#fff1a0','#fffbd3'],green:['#176e48','#27c97b','#b3ffb7','#edffe0'],purple:['#6228a2','#b461f0','#f3beff','#fef0ff']} as const
const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const clamp01=(x:number)=>Math.max(0,Math.min(1,x))
const smooth=(t:number)=>{const n=clamp01(t);return n*n*(3-2*n)}
const round=(v:number)=>Number(v.toFixed(2))
let flightNumber=0
function svgEl<K extends keyof SVGElementTagNameMap>(tag:K,attrs:Record<string,string|number>={}){
 const e=document.createElementNS(SVG_NS,tag)
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v))
 return e
}
function geometry(w:number,h:number,n:number,nw:number):BottleGeometry{
 const a=w/2,k=nw/2,y=n+h,r=Math.min(w*.16,h*.08),shoulder=Math.min(w*.38,h*.15)
 const outline=`M ${-k} 0 L ${-k} ${n} Q ${-a} ${n+shoulder*.18} ${-a} ${n+shoulder} V ${y-r} Q ${-a} ${y} ${-a+r} ${y} H ${a-r} Q ${a} ${y} ${a} ${y-r} V ${n+shoulder} Q ${a} ${n+shoulder*.18} ${k} ${n} V 0 Z`
 const p=3,ia=a-p,ik=Math.max(2,k-p),iy=y-p
 const inner=`M ${-ik} 1 V ${n+1} Q ${-ia} ${n+shoulder*.35} ${-ia} ${n+shoulder} V ${iy-r} Q ${-ia} ${iy} ${-ia+r} ${iy} H ${ia-r} Q ${ia} ${iy} ${ia} ${iy-r} V ${n+shoulder} Q ${ia} ${n+shoulder*.35} ${ik} ${n+1} V 1 Z`
 const points=[{x:-ik,y:1},{x:ik,y:1},{x:ik,y:n+1},{x:ia*.83,y:n+shoulder*.42},{x:ia,y:n+shoulder},{x:ia,y:iy-r},{x:ia-r*.3,y:iy-r*.3},{x:ia-r,y:iy},{x:-ia+r,y:iy},{x:-ia+r*.3,y:iy-r*.3},{x:-ia,y:iy-r},{x:-ia,y:n+shoulder},{x:-ia*.83,y:n+shoulder*.42},{x:-ik,y:n+1}]
 return {w,h,n,nw,points,outline,inner}
}
function rotate(p:Point,angle:number,scale:number):Point{
 const a=angle*Math.PI/180,c=Math.cos(a)*scale,s=Math.sin(a)*scale
 return {x:p.x*c-p.y*s,y:p.x*s+p.y*c}
}
function area(p:Point[]){let a=0;for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length];a+=u.x*v.y-v.x*u.y}return Math.abs(a/2)}
function areaBelow(poly:Point[],line:number){
 const result:Point[]=[]
 for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length],ain=a.y>=line,bin=b.y>=line
  if(ain)result.push(a)
  if(ain!==bin)result.push({x:mix(a.x,b.x,(line-a.y)/(b.y-a.y)),y:line})
 }
 return area(result)
}
function cutForArea(poly:Point[],amount:number,lo:number,hi:number){
 if(amount<=0)return hi
 for(let n=0;n<12;n++){const m=(lo+hi)/2;if(areaBelow(poly,m)>amount)lo=m;else hi=m}
 return (lo+hi)/2
}
function bounds(g:BottleGeometry,angle:number,scale:number){
 const pts=g.points.map(p=>rotate(p,angle,scale))
 return {minX:Math.min(...pts.map(p=>p.x))-4,maxX:Math.max(...pts.map(p=>p.x))+4,minY:Math.min(...pts.map(p=>p.y))-4,maxY:Math.max(...pts.map(p=>p.y))+4}
}
function pouringPose(g:BottleGeometry,bw:number,bh:number,dest:Point,sourceX:number){
 let best={score:-Infinity,x:dest.x,y:dest.y-12,angle:104,scale:.6}
 const preferred=sourceX<dest.x?1:-1
 for(const sign of [preferred,-preferred])for(const a of [104,110,116,100])for(const gap of [26,21,16,12]){
  const angle=sign*a,x=dest.x-sign*8,y=dest.y-gap,k=bounds(g,angle,1),margin=5
  const available=[1,k.minX<0?(x-margin)/-k.minX:1,k.maxX>0?(bw-margin-x)/k.maxX:1,k.minY<0?(y-margin)/-k.minY:1,k.maxY>0?(bh-margin-y)/k.maxY:1]
  const scale=Math.max(.35,Math.min(...available)),score=scale*100+gap*.22-(Math.abs(a-110)*.12)+(sign===preferred?2:0)
  if(score>best.score)best={score,x,y,angle,scale}
 }
 return best
}
/** Lift the source bottle over the recipient, invert its open neck, and let the liquid fall.
 * The decorative flight uses a real-time SVG timeline. The state transition remains the
 * original synchronous puzzle operation; a redraw or reduced-motion always settles safely. */
export function mineralPourStream(host:HTMLElement,source:number,target:number,color:number){
 if(typeof host.querySelector!=='function'||source<0||target<0||typeof document==='undefined')return
 const bench=host.querySelector<HTMLElement>('.mineral-potions'),from=host.querySelector<HTMLElement>(`.potion-bottle[data-value="${source}"]`),to=host.querySelector<HTMLElement>(`.potion-bottle[data-value="${target}"]`)
 if(!bench||!from||!to||typeof bench.getBoundingClientRect!=='function')return
 const fromNeck=from.querySelector<HTMLElement>('.potion-neck'),fromBody=from.querySelector<HTMLElement>('.potion-glass'),toNeck=to.querySelector<HTMLElement>('.potion-neck'),arrival=to.querySelector<HTMLElement>('.potion-layer.arriving'),departure=from.querySelector<HTMLElement>('.potion-layer.departing')
 if(!fromNeck||!fromBody||!toNeck||!arrival||!departure)return
 const settle=()=>{from.classList.remove('potion-source-airborne');arrival.style.animation='none';arrival.style.transform='scaleY(1)';departure.style.animation='none';departure.style.display='none'}
 if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches){settle();return}
 const mount=()=>{
  if(!bench.isConnected||!from.isConnected||!to.isConnected)return
  const b=bench.getBoundingClientRect(),a=fromNeck.getBoundingClientRect(),body=fromBody.getBoundingClientRect(),z=toNeck.getBoundingClientRect()
  if(!b.width||!b.height||!body.width||!body.height||typeof bench.animate!=='function'){settle();return}
  const start={x:a.left+a.width/2-b.left,y:a.top-b.top},dest={x:z.left+z.width/2-b.left,y:z.top+1-b.top}
  const g=geometry(body.width,body.height,Math.max(4,body.top-a.top),a.width)
  const cap=Number(bench.style.getPropertyValue('--layers'))||3
  const colors=Array.from(from.querySelectorAll<HTMLElement>('.potion-layer:not(.empty)')).map(layer=>liquidColors.find(c=>layer.classList.contains(c.css))?.css).filter((c):c is keyof typeof palettes=>Boolean(c))
  if(!colors.length){settle();return}
  const pose=pouringPose(g,b.width,b.height,dest,start.x),dir=Math.sign(pose.angle),id=`mineral-flight-${++flightNumber}`
  const scene=svgEl('svg',{class:`potion-flow potion-gravity-flight ${liquidColors[color].css}`,viewBox:`0 0 ${b.width} ${b.height}`,'aria-hidden':'true',focusable:'false','data-source':source,'data-target':target,'data-pour-angle':pose.angle,'data-pour-scale':round(pose.scale),'data-fall-pixels':round(dest.y-pose.y)})
  const defs=svgEl('defs');scene.append(defs)
  const gl=svgEl('linearGradient',{id:`${id}-glass`,x1:'0%',x2:'100%',y1:'0%',y2:'0%'})
  for(const [offset,c,alpha] of [['0%','#648ec9','.75'],['20%','#cbf8ff','.19'],['44%','#d4f4ff','.09'],['78%','#b5ddff','.22'],['100%','#36518c','.85']])gl.append(svgEl('stop',{offset,'stop-color':c,'stop-opacity':alpha}));defs.append(gl)
  for(const [k,p] of Object.entries(palettes)){
   const gr=svgEl('linearGradient',{id:`${id}-${k}`,x1:'0%',x2:'100%',y1:'0%',y2:'0%'})
   for(const [offset,c] of [['0%',p[0]],['18%',p[1]],['42%',p[2]],['62%',p[1]],['100%',p[0]]])gr.append(svgEl('stop',{offset,'stop-color':c}));defs.append(gr)
  }
  const clip=svgEl('clipPath',{id:`${id}-liquid`,clipPathUnits:'userSpaceOnUse'}),clipPath=svgEl('path',{d:g.inner});clip.append(clipPath);defs.append(clip)
  const back=svgEl('g',{class:'potion-flight-bottle'}),glass=svgEl('path',{d:g.outline,fill:`url(#${id}-glass)`,stroke:'#d6f1ff','stroke-width':1.25,'stroke-linejoin':'round'});back.append(glass);scene.append(back)
  const liquid=svgEl('g',{'clip-path':`url(#${id}-liquid)`}),localBands=svgEl('g'),gravityBands=svgEl('g');liquid.append(localBands,gravityBands);scene.append(liquid)
  const localSlices=colors.map(c=>{const fill=svgEl('rect',{x:-g.w/2,width:g.w,fill:`url(#${id}-${c})`}),edge=svgEl('path',{stroke:palettes[c][3],'stroke-width':1.2,opacity:.8});localBands.append(fill,edge);return {fill,edge}})
  const gravitySlices=colors.slice().reverse().map(c=>{const fill=svgEl('rect',{fill:`url(#${id}-${c})`}),edge=svgEl('path',{stroke:palettes[c][3],'stroke-width':1.2,opacity:.85});gravityBands.append(fill,edge);return {fill,edge}})
  const front=svgEl('g'),highlight=svgEl('path',{d:`M ${-g.w*.32} ${g.n+g.h*.18} V ${g.n+g.h*.82}`,stroke:'#efffff','stroke-width':Math.max(1.7,g.w*.075),'stroke-linecap':'round',opacity:.56}),edgeHighlight=svgEl('path',{d:`M ${g.w*.35} ${g.n+g.h*.29} V ${g.n+g.h*.8}`,stroke:'#deffff','stroke-width':1.5,'stroke-linecap':'round',opacity:.38}),rim=svgEl('ellipse',{cx:0,cy:0,rx:g.nw*.51,ry:Math.max(2,g.nw*.13),fill:'#1a2c50',stroke:'#c8f6ff','stroke-width':1.4}),foot=svgEl('ellipse',{cx:0,cy:g.n+g.h-3,rx:g.w*.32,ry:2,fill:'#b1def5',opacity:.3});front.append(highlight,edgeHighlight,foot,rim);scene.append(front)
  const falling=svgEl('g',{class:'potion-falling-stream',opacity:0}),p=palettes[liquidColors[color].css]
  const d=`M ${round(pose.x)} ${round(pose.y)} Q ${round(pose.x+dir*6)} ${round(pose.y+(dest.y-pose.y)*.15)} ${round(dest.x)} ${round(dest.y)}`
  const streamPaths=[svgEl('path',{d,stroke:p[1],'stroke-width':6.2,opacity:.45}),svgEl('path',{d,stroke:p[2],'stroke-width':3.7}),svgEl('path',{d,stroke:p[3],'stroke-width':1.2,opacity:.9})]
  for(const path of streamPaths){path.setAttribute('fill','none');path.setAttribute('stroke-linecap','round');path.setAttribute('pathLength','1');falling.append(path)}
  // The target stays upright while the jet falls into its mouth. Two small droplets make
  // the stream's start and end feel fluid rather than a solid connector.
  const drop=svgEl('ellipse',{rx:1.9,ry:3.1,fill:p[2],stroke:p[3],'stroke-width':.45,opacity:0});scene.append(falling,drop)
  bench.append(scene);from.classList.add('potion-source-airborne');arrival.style.animation='none';arrival.style.transform='scaleY(0)';departure.style.animation='none';departure.style.display='none'
  const duration=1850,timeline=scene.animate([{opacity:1},{opacity:1}],{duration,fill:'both'});timeline.id='mineral-gravity-timeline'
  const layerH=(g.h-7)/cap,unitArea=areaBelow(g.points,g.n+2)/cap
  const frame=()=>{
   if(!scene.isConnected||!bench.isConnected){timeline.cancel();return}
   const fresh=bench.getBoundingClientRect();if(Math.abs(fresh.width-b.width)>2||Math.abs(fresh.height-b.height)>2){timeline.cancel();scene.remove();settle();return}
   const t=clamp01(Number(timeline.currentTime??0)/duration),travel=t<.29?smooth(t/.29):t>.73?1-smooth((t-.73)/.27):1
   let x=mix(start.x,pose.x,travel),y=mix(start.y,pose.y,travel)-Math.sin(Math.PI*travel)*Math.min(15,Math.abs(pose.x-start.x)*.04+7)
   const angle=pose.angle*travel,scale=mix(1,pose.scale,travel),k=bounds(g,angle,scale)
   x=Math.min(b.width-3-k.maxX,Math.max(3-k.minX,x));y=Math.min(b.height-3-k.maxY,Math.max(3-k.minY,y))
   // At the held pose these are the exact calculated lip coordinates, not an arc over a row.
   const tf=`translate(${round(x)} ${round(y)}) rotate(${round(angle)}) scale(${round(scale)})`
   back.setAttribute('transform',tf);front.setAttribute('transform',tf);clipPath.setAttribute('transform',tf);localBands.setAttribute('transform',tf)
   const drained=smooth((t-.34)/.31),filled=smooth((t-.38)/.31);arrival.style.transform=`scaleY(${round(filled)})`
   const phase=t<.29?'lift':t<.34?'tip':t<.68?'pour':t<.73?'drip':'return';scene.dataset.phase=phase;scene.dataset.progress=String(round(t))
   // As the bottle tips, the free surface settles horizontally in world coordinates.
   // At the pouring angle the color adjacent to the inverted mouth is the one leaving.
   const gravity=smooth((Math.abs(angle)-67)/28);gravityBands.setAttribute('opacity',String(gravity));localBands.setAttribute('opacity',String(1-gravity))
   let bottom=g.n+g.h-4
   for(let j=0;j<localSlices.length;j++){
    const height=layerH*(j===localSlices.length-1?1-drained:1),upper=bottom-height,{fill,edge}=localSlices[j]
    fill.setAttribute('y',String(round(upper)));fill.setAttribute('height',String(Math.max(0,round(height))));edge.setAttribute('d',`M ${-g.w/2} ${round(upper)} Q 0 ${round(upper+2.3)} ${g.w/2} ${round(upper)}`);edge.setAttribute('opacity',height>.3?'.78':'0');bottom=upper
   }
   const poly=g.points.map(point=>{const v=rotate(point,angle,scale);return {x:x+v.x,y:y+v.y}}),minY=Math.min(...poly.map(v=>v.y)),maxY=Math.max(...poly.map(v=>v.y)),minX=Math.min(...poly.map(v=>v.x)),maxX=Math.max(...poly.map(v=>v.x))
   let amount=0,lower=maxY
   for(let j=0;j<gravitySlices.length;j++){
    amount+=unitArea*scale*scale*(j===0?1-drained:1);const upper=cutForArea(poly,amount,minY,maxY),{fill,edge}=gravitySlices[j]
    fill.setAttribute('x',String(round(minX)));fill.setAttribute('width',String(round(maxX-minX)));fill.setAttribute('y',String(round(upper)));fill.setAttribute('height',String(Math.max(0,round(lower-upper))));edge.setAttribute('d',`M ${round(minX)} ${round(upper)} H ${round(maxX)}`);edge.setAttribute('opacity',lower-upper>.3?'.86':'0');lower=upper
   }
   const head=clamp01((t-.31)/.07),tail=clamp01((t-.65)/.069),visible=Math.max(0,head-tail)
   falling.setAttribute('opacity',visible>.001?'1':'0');for(const path of streamPaths){path.setAttribute('stroke-dasharray',`${visible} 1`);path.setAttribute('stroke-dashoffset',String(-tail))}
   const fall=clamp01((t-.68)/.06),dy=dest.y-pose.y
   drop.setAttribute('cx',String(round(mix(pose.x,dest.x,fall))));drop.setAttribute('cy',String(round(pose.y+dy*fall*fall)));drop.setAttribute('opacity',t>.68&&t<.74?'1':'0')
   if(t>=1){timeline.cancel();scene.remove();settle();return}requestAnimationFrame(frame)
  }
  frame()
 }
 // Let compact challenge controls settle before measuring the two bottle mouths.
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(mount))
 else settle()
}
