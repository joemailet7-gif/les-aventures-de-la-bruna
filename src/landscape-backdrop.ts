import type { NewChapter } from './chapters'
import { senderParallax } from './sender-parallax'

const day=['#5c9ebf','#acd7e6','#e8edd0','#86a777','#6b8c62'] as const
const night=['#172845','#384e77','#797aa4','#526d79','#304b55'] as const
const winter=['#6099bb','#bcdfed','#eff4ed','#9ebdbc','#72999a'] as const
const cave=['#192a49','#304a69','#6784a2','#4a646d','#2b4852'] as const

const summits=[[-.16,.38],[-.06,.78],[.025,.46],[.15,1],[.25,.52],[.32,.83],[.44,.31],[.59,.91],[.70,.54],[.82,.98],[.94,.60],[1.07,.87],[1.18,.43]]
type LandscapeExit={x:number;y:number;dx:number;dy:number}
type TrailEdge={x:number;y:number;dx:number;dy:number;width:number}
// The older panoramic illustrations have visible paving at these canvas edges.
const openTrails:Partial<Record<NewChapter,readonly TrailEdge[]>>={
  skating:[{x:1,y:.319,dx:.96,dy:-.27,width:.052},{x:.544,y:1,dx:-.10,dy:1,width:.365}],
  trial:[{x:.107,y:1,dx:-.47,dy:.88,width:.212}],
  serpent:[{x:.993,y:.073,dx:.9,dy:-.44,width:.073},{x:.49,y:1,dx:0,dy:1,width:.254}],
}

/** Horizon and meadow sit behind the scenery and move a little less than the path. */
export function paintLandscapeBackdrop(c:CanvasRenderingContext2D,region:NewChapter,w:number,h:number,x:number,y:number,edge:number,exit:LandscapeExit,serpentPark=false,daylight=1,nightPassage=false,passagePreview=false){
  if(nightPassage){
    const horizon=Math.max(h*.19,Math.min(h*.36,h*.34+(y-edge*.5)*.11))
    const drift=passagePreview?senderParallax((w*.5-x)*17.5/edge,(h*.54-y)*17.5/edge,w/h):undefined
    const skyLine=drift?h*.34:horizon
    const sky=c.createLinearGradient(0,0,0,skyLine)
    sky.addColorStop(0,'#09162e');sky.addColorStop(1,'#243552')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    c.fillStyle='#e3edff9d'
    for(let i=0;i<35;i++){
      const u=i*.618-(drift?.stars[0]??0)
      c.fillRect(w*(u-Math.floor(u)),skyLine*(.08+(i*.431)% .77)+(drift?.stars[1]??0)*h,i%7===0?2:1,1)
    }
    if(drift){
      const cx=w*(.17-drift.moon[0]),cy=h*(.175-drift.moon[1])
      const glow=c.createRadialGradient(cx,cy,h*.02,cx,cy,h*.091)
      glow.addColorStop(0,'#9bbaff58');glow.addColorStop(1,'#9bbaff00')
      c.fillStyle=glow;c.fillRect(cx-h*.1,cy-h*.1,h*.2,h*.2)
      c.fillStyle='#cedbf3'
      c.beginPath();c.arc(cx,cy,h*.021,0,Math.PI*2);c.fill()
    }
    const ridge=(foot:number,amplitude:number,shift:number,color:string,parallax:number)=>{
      c.fillStyle=color;c.beginPath();c.moveTo(0,h)
      for(let i=0;i<=72;i++){
        const u=i/72+parallax,notch=Math.exp(-((u-.56)**2)*28)
        const height=foot-amplitude*(.55+.24*Math.sin(u*13+shift)+.16*Math.sin(u*35+shift)-.5*notch)
        c.lineTo(i/72*w,height)
      }
      c.lineTo(w,h);c.fill()
    }
    ridge(drift?h*(.36-drift.far[1]):horizon,h*.15,.8,drift?'#506782':'#465977',drift?.far[0]??0)
    ridge(drift?h*(.51-drift.near[1]):horizon+h*.066,h*.138,2.7,drift?'#293b55':'#253950',drift?.near[0]??0)
    const soil=c.createLinearGradient(0,horizon,0,h)
    soil.addColorStop(0,'#303e47');soil.addColorStop(1,'#364c43')
    c.fillStyle=soil;c.fillRect(0,drift?h*.53:horizon+h*.056,w,h)
    return
  }
  const nightSky=region==='garden'||nightPassage
  const blend=(a:string,b:string)=>'rgb('+[1,3,5].map(i=>{
    const start=parseInt(a.slice(i,i+2),16),end=parseInt(b.slice(i,i+2),16)
    return Math.round(start+(end-start)*daylight)
  }).join(',')+')'
  const colors=region==='caves'?cave:nightSky?night.map((color,i)=>blend(color,day[i])):region==='skating'?winter:day
  const horizon=Math.max(h*.24,Math.min(h*.49,(y-edge*.5)*.4+h*.32))
  const drift=(x-w*.5)*.19
  const sky=c.createLinearGradient(0,0,0,horizon)
  sky.addColorStop(0,colors[0])
  sky.addColorStop(.65,colors[1])
  sky.addColorStop(1,colors[2])
  c.fillStyle=sky
  c.fillRect(0,0,w,h)

  c.save()
  if(region!=='caves'&&(!nightSky||daylight>0)){
    if(nightSky)c.globalAlpha=daylight
    const light=c.createRadialGradient(w*.29,horizon*.34,0,w*.29,horizon*.34,h*.36)
    light.addColorStop(0,'#fff1c452')
    light.addColorStop(1,'#fff1c400')
    c.fillStyle=light
    c.fillRect(0,0,w,horizon)
    const size=Math.max(35,Math.min(w*.18,h*.15))
    for(const [u,v,s] of [[.15,.39,1],[.44,.23,.56],[.76,.33,1.15],[.94,.63,.63],[-.035,.74,.76]]){
      const cx=w*u+drift*.6,cy=horizon*v,r=size*s
      const shade=c.createLinearGradient(0,cy-r*.23,0,cy+r*.20)
      shade.addColorStop(0,'#fff8e8d9')
      shade.addColorStop(1,'#d8e8e55e')
      c.fillStyle=shade
      c.beginPath()
      c.ellipse(cx-r*.31,cy+r*.052,r*.35,r*.116,0,0,Math.PI*2)
      c.ellipse(cx-r*.04,cy-r*.025,r*.29,r*.195,0,0,Math.PI*2)
      c.ellipse(cx+r*.23,cy+.004*r,r*.27,r*.154,0,0,Math.PI*2)
      c.ellipse(cx+r*.41,cy+r*.078,r*.27,r*.097,0,0,Math.PI*2)
      c.fill()
    }
  }
  if(nightSky&&daylight<1){
    c.globalAlpha=1-daylight
    c.fillStyle='#f4edcfa8'
    for(let i=0;i<23;i++){
      const sx=w*((i*.618)%1)+drift*.2,sy=horizon*(.12+(i*.397)% .70)
      c.fillRect(sx,sy,i%5===0?2:1,i%5===0?2:1)
    }
  }
  c.restore()

  if(region!=='caves'){
    const foot=horizon+h*.11
    const span=Math.max(w,h*.98)
    const ridgePoints=(shift:number,scale:number)=>summits.map(([u,height])=>[
      w*.5+span*(u-.5+shift)+drift*.31,
      Math.max(h*.065,foot-h*(.075+.31*height)*scale),
    ] as const)
    const outline=(points:ReturnType<typeof ridgePoints>)=>{
      c.moveTo(-w,foot)
      for(let i=1;i<points.length;i++){
        const [a,b]=points[i-1],[x,y]=points[i]
        c.lineTo(a,b)
        c.bezierCurveTo(a+(x-a)*.45,b,a+(x-a)*.74,y+(b-y)*.2,x,y)
      }
      c.lineTo(w*2,foot)
      c.closePath()
    }
    c.fillStyle=region==='space'?'#8794ac66':region==='garden'||region==='market'?'#a5a1c599':'#8bb8c7a6'
    c.beginPath()
    outline(ridgePoints(-.073,1.10))
    c.fill()
    const silhouette=ridgePoints(0,1)
    const rock=c.createLinearGradient(0,foot-h*.39,0,foot)
    rock.addColorStop(0,region==='space'?'#7288a6':region==='garden'||region==='market'?'#8786ad':'#709cae')
    rock.addColorStop(1,colors[3])
    c.fillStyle=rock
    c.beginPath()
    outline(silhouette)
    c.fill()
    c.save()
    c.clip()
    const shade=c.createLinearGradient(0,foot-h*.39,0,foot)
    shade.addColorStop(0,'#263e6c41')
    shade.addColorStop(1,'#263e6c00')
    c.fillStyle=shade
    for(const index of [1,3,5,7,9,11]){
      const [px,py]=silhouette[index],[sx,sy]=silhouette[index+1]
      c.beginPath()
      c.moveTo(px,py)
      c.lineTo(sx,sy)
      c.quadraticCurveTo(sx-span*.015,sy+h*.09,sx+span*.035,foot)
      c.quadraticCurveTo(px+span*.042,foot-h*.13,px,py)
      c.closePath()
      c.fill()
    }
    c.restore()
  }

  const ridge=(level:number,amplitude:number,shift:number)=>{
    c.beginPath()
    c.moveTo(-w,level)
    for(let i=-2;i<6;i++){
      const px=w*i*.36+shift
      c.quadraticCurveTo(px+w*.18,level-amplitude*(1+(i%2)*.35),px+w*.36,level)
    }
    c.lineTo(w*2,h)
    c.lineTo(-w,h)
    c.closePath()
    c.fill()
  }
  c.fillStyle=colors[3]
  c.globalAlpha=.65
  ridge(horizon+h*.012,h*.17,drift*.4)
  c.globalAlpha=1
  const meadow=c.createLinearGradient(0,horizon-h*.07,0,h)
  meadow.addColorStop(0,colors[3])
  meadow.addColorStop(1,colors[4])
  c.fillStyle=meadow
  ridge(horizon+h*.064,h*.18,drift)

  if(serpentPark)paintSerpentApproach(c,x-edge/2,y-edge/2,edge)
  else{
    paintExitGround(c,w,h,edge,exit,colors[3],colors[4])
    for(const trail of openTrails[region]??[])paintTrailEdge(c,x-edge/2,y-edge/2,edge,trail,region==='skating'?'#cbb49f':'#dfba87')
  }

  // Soft contact with the ground beyond the lowest visible part of the illustration.
  const foot=y+edge*.45
  if(foot>-edge*.10&&foot<h+edge*.10){
    c.save()
    c.translate(x,foot)
    c.scale(1,.25)
    const shade=c.createRadialGradient(0,0,0,0,0,edge*.53)
    shade.addColorStop(0,'#263d3360')
    shade.addColorStop(1,'#263d3300')
    c.fillStyle=shade
    c.fillRect(-edge*.53,-edge*.53,edge*1.06,edge*1.06)
    c.restore()
  }
}

/** Continue paving only where it already meets the edge of the illustration. */
function paintTrailEdge(c:CanvasRenderingContext2D,left:number,top:number,edge:number,trail:TrailEdge,color:string){
  const x=left+trail.x*edge,y=top+trail.y*edge
  const dx=trail.dx*edge,dy=trail.dy*edge
  const half=trail.width*.5
  const fade=c.createLinearGradient(x-dx*.04,y-dy*.04,x+dx*.21,y+dy*.21)
  fade.addColorStop(0,color)
  fade.addColorStop(.22,color)
  fade.addColorStop(1,'transparent')
  c.fillStyle=fade
  c.beginPath()
  c.moveTo(x-dx*.04-dy*half,y-dy*.04+dx*half)
  c.lineTo(x-dx*.04+dy*half,y-dy*.04-dx*half)
  c.quadraticCurveTo(x+dx*.11+dy*half,y+dy*.11-dx*half,x+dx*.22+dy*half*.72,y+dy*.22-dx*half*.72)
  c.lineTo(x+dx*.22-dy*half*.72,y+dy*.22+dx*half*.72)
  c.quadraticCurveTo(x+dx*.11-dy*half,y+dy*.11+dx*half,x-dx*.04-dy*half,y-dy*.04+dx*half)
  c.closePath()
  c.fill()
}

/** Extend the hillside behind the end of the illustrated path in its own direction. */
function paintExitGround(c:CanvasRenderingContext2D,w:number,h:number,edge:number,exit:LandscapeExit,crest:string,base:string){
  const x=exit.x+exit.dx*edge*.15
  const y=exit.y+exit.dy*edge*.07
  const span=edge*.46
  if(y>h+edge*.1||x+span<0||x-span>w)return
  const grass=c.createLinearGradient(0,y-edge*.08,0,y+edge*.30)
  grass.addColorStop(0,crest)
  grass.addColorStop(.48,base)
  grass.addColorStop(1,'transparent')
  c.fillStyle=grass
  c.beginPath()
  c.moveTo(x-span,y+edge*.15)
  c.bezierCurveTo(x-span*.6,y+edge*.09,x-span*.32,y-edge*.065,x,y-edge*.06)
  c.bezierCurveTo(x+span*.32,y-edge*.055,x+span*.60,y+edge*.07,x+span,y+edge*.16)
  c.lineTo(x+span,y+edge*.30)
  c.lineTo(x-span,y+edge*.30)
  c.closePath()
  c.fill()
}

/** Distant verge and trail align with the northwest cut in the Serpent art. */
function paintSerpentApproach(c:CanvasRenderingContext2D,left:number,top:number,edge:number){
  c.save()
  c.translate(left,top)
  c.scale(edge/1254,edge/1254)
  const verge=c.createLinearGradient(0,55,0,385)
  verge.addColorStop(0,'#a9bc77')
  verge.addColorStop(.32,'#91ac63')
  verge.addColorStop(1,'#91ac6300')
  c.fillStyle=verge
  c.beginPath()
  c.moveTo(-60,241)
  c.bezierCurveTo(20,156,137,105,226,80)
  c.bezierCurveTo(305,58,368,61,435,87)
  c.bezierCurveTo(508,115,593,123,700,197)
  c.lineTo(700,385)
  c.lineTo(-60,385)
  c.closePath()
  c.fill()

  const trail=c.createLinearGradient(217,91,385,150)
  trail.addColorStop(0,'#e3c28c00')
  trail.addColorStop(.46,'#e8c58ebf')
  trail.addColorStop(1,'#efc088')
  c.fillStyle=trail
  c.beginPath()
  c.moveTo(217,91)
  c.bezierCurveTo(254,95,290,104,322,116)
  c.bezierCurveTo(347,125,370,132,408,149)
  c.lineTo(381,171)
  c.bezierCurveTo(357,147,337,136,313,126)
  c.bezierCurveTo(276,110,248,100,217,91)
  c.closePath()
  c.fill()
  c.restore()
}

/** Fade only the margins of the raster. Render once, leaving the played scene intact. */
export function softenLandscapeEdges(image:HTMLImageElement,daylight=false){
  const canvas=document.createElement('canvas')
  canvas.width=image.naturalWidth
  canvas.height=image.naturalHeight
  const c=canvas.getContext('2d')
  if(!c)return image
  const {width:w,height:h}=canvas
  if(daylight)c.filter='brightness(1.20) saturate(.78)'
  c.drawImage(image,0,0)
  c.filter='none'
  if(daylight){
    c.globalCompositeOperation='source-atop'
    const warmth=c.createLinearGradient(0,0,w*.75,h)
    warmth.addColorStop(0,'#ffdc7d39')
    warmth.addColorStop(1,'#adb9a01a')
    c.fillStyle=warmth;c.fillRect(0,0,w,h)
  }
  // Some illustrations already contain transparent margins of different heights.
  // Find the bottom of the painted ground so the fade also reaches those edges.
  let groundBottom=1
  try{
    const band=Math.floor(h*.25)
    const {data}=c.getImageData(0,h-band,w,band)
    for(let row=band-1;row>=0;row--){
      let painted=0
      for(let col=0;col<w;col+=4)if(data[(row*w+col)*4+3]>210)painted++
      if(painted>w*.018){groundBottom=(h-band+row+1)/h;break}
    }
  }catch{
    // A remote source may allow drawing but disallow reading pixels.
  }
  c.globalCompositeOperation='destination-in'
  const vertical=c.createLinearGradient(0,0,0,h)
  vertical.addColorStop(0,'transparent')
  vertical.addColorStop(.035,'black')
  vertical.addColorStop(groundBottom-.06,'black')
  vertical.addColorStop(groundBottom-.022,'#000b')
  vertical.addColorStop(groundBottom,'transparent')
  c.fillStyle=vertical
  c.fillRect(0,0,w,h)
  const horizontal=c.createLinearGradient(0,0,w,0)
  horizontal.addColorStop(0,'transparent')
  horizontal.addColorStop(.024,'black')
  horizontal.addColorStop(.976,'black')
  horizontal.addColorStop(1,'transparent')
  c.fillStyle=horizontal
  c.fillRect(0,0,w,h)
  return canvas
}
