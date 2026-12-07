import { resolveAmbient, type AmbientConfig, type AmbientDefinition, type AmbientElement, type AmbientFlags, type AmbientPoint } from './ambient-25d-config'
import { paintValleyFlower, paintValleyGrass } from './valley-vegetation'

const TAU=Math.PI*2
const fraction=(n:number)=>n-Math.floor(n)
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t
const bounds=(path:AmbientPoint[])=>path.reduce(([minX,minY,maxX,maxY],[x,y])=>
  [Math.min(minX,x),Math.min(minY,y),Math.max(maxX,x),Math.max(maxY,y)], [Infinity,Infinity,-Infinity,-Infinity])
function polygon(path:AmbientPoint[]){
  const outline=new Path2D()
  path.forEach(([x,y],i)=>{if(i)outline.lineTo(x,y);else outline.moveTo(x,y)})
  outline.closePath()
  return outline
}
function follow(path:AmbientPoint[],phase:number,closed=true):AmbientPoint{
  if(path.length===1)return path[0]
  const position=fraction(phase)*(closed?path.length:path.length-1)
  const i=Math.floor(position),t=fraction(position)
  const a=path[i],b=path[(i+1)%path.length]
  if(!closed)return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
  const p=path[(i+path.length-1)%path.length],q=path[(i+2)%path.length]
  return [0,1].map(k=>{
    const m=(b[k]-p[k])*.5,n=(q[k]-a[k])*.5
    return a[k]+m*t+(3*(b[k]-a[k])-2*m-n)*t*t+(2*(a[k]-b[k])+m+n)*t*t*t
  }) as AmbientPoint
}
function ellipse(c:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,angle=0){
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fill()
}
type Sprite={canvas:HTMLCanvasElement;outline:Path2D;crop:number[];halo:HTMLCanvasElement}
type Prepared={item:AmbientElement;area:number[];outline?:Path2D;exclusions?:Path2D[];sprite?:Sprite}

export class Ambient25D {
  private prepared:Prepared[]=[]
  private input?:AmbientConfig
  private source?:HTMLImageElement
  constructor(private definition:AmbientDefinition,private flags?:AmbientFlags){}

  update(config:AmbientConfig|undefined,source:HTMLImageElement){
    if(source===this.source&&config===this.input&&this.prepared.length)return
    this.input=config;this.source=source
    this.prepared=resolveAmbient(this.definition,config).map(item=>({
      item,area:item.path.length?bounds(item.path):[item.anchor[0]-.08,item.anchor[1]-.08,item.anchor[0]+.08,item.anchor[1]+.08],
      outline:item.path.length>=3?polygon(item.path):undefined,
      exclusions:item.cutouts?.map(([x,y,rx,ry])=>{
        const mask=new Path2D();mask.rect(-2,-2,5,5)
        mask.moveTo(x+rx,y);mask.ellipse(x,y,rx,ry,0,0,TAU)
        return mask
      }),
    }))
  }
  entries(c:CanvasRenderingContext2D,left:number,top:number,edge:number,time:number,reduced:boolean,width:number,height:number){
    if(reduced)return []
    return this.prepared.flatMap((p,i)=>{
      const e=p.item
      if(this.flags?.[e.group]===false||this.input?.flags[e.group]===false||!e.strength)return []
      const [x,y,r,b]=p.area
      const leftEdge=left+edge*(e.x+(x-e.anchor[0])*e.scale-.045)
      const rightEdge=left+edge*(e.x+(r-e.anchor[0])*e.scale+.045)
      const topEdge=top+edge*(e.y+(y-e.anchor[1])*e.scale-.045)
      const bottomEdge=top+edge*(e.y+(b-e.anchor[1])*e.scale+.045)
      if(rightEdge<0||leftEdge>width||bottomEdge<0||topEdge>height)return []
      return [{depth:e.depth,draw:()=>{
        c.save()
        c.translate(left+edge*(e.x-e.anchor[0]*e.scale),top+edge*(e.y-e.anchor[1]*e.scale))
        c.scale(edge*e.scale,edge*e.scale)
        this.paint(c,p,time*e.speed,i,1/(edge*e.scale))
        c.restore()
      }}]
    })
  }
  private sprite(p:Prepared){
    if(p.sprite)return p.sprite
    const source=this.source,outline=p.outline
    if(!source?.naturalWidth||!outline)return
    const [x,y,r,b]=p.area,w=r-x,h=b-y
    if(w<=0||h<=0)return
    const canvas=document.createElement('canvas')
    canvas.width=Math.max(12,Math.round(w*850));canvas.height=Math.max(12,Math.round(h*850))
    const pad=Math.max(w,h)*.31
    const crop=[Math.max(0,x-pad),Math.max(0,y-pad),Math.min(1,r+pad),Math.min(1,b+pad)]
    const halo=document.createElement('canvas')
    halo.width=canvas.width;halo.height=canvas.height
    const mask=halo.getContext('2d')!
    mask.translate(halo.width/2,halo.height/2);mask.scale(halo.width/2,halo.height/2)
    const gradient=mask.createRadialGradient(0,0,.31,0,0,.97)
    gradient.addColorStop(0,'white');gradient.addColorStop(1,'#ffffff00')
    mask.fillStyle=gradient;mask.fillRect(-1,-1,2,2)
    return p.sprite={canvas,outline,crop,halo}
  }
  private paint(c:CanvasRenderingContext2D,p:Prepared,t:number,index:number,pixel:number){
    const e=p.item,[x,y,r,b]=p.area,amount=e.strength
    switch(e.kind){
      case 'flower':
      case 'grass':{
        c.translate(...e.anchor)
        const paint=e.kind==='flower'?paintValleyFlower:paintValleyGrass
        paint(c,t,e.variant??index,amount,pixel)
        return
      }
      case 'leaf':{
        if(e.path.length<2)return
        const phase=fraction(t*.041+index*.23)
        const [u,v]=follow(e.path,phase,false)
        c.globalAlpha=Math.min(1,Math.sin(phase*Math.PI)*.9*amount)
        c.fillStyle=index%2?'#c6ad63':'#aebf66'
        ellipse(c,u,v+.006*Math.sin(t+index),.007,.003,t*.6+index)
        return
      }
      case 'glint':{
        const phase=t*.55+index*1.9
        const [u,v]=e.anchor
        const x=u+.014*Math.sin(phase),y=v+.012*Math.cos(phase*1.2)
        c.fillStyle='#ffe89f'
        c.globalAlpha=Math.min(.4,(.09+.16*(.5+.5*Math.sin(phase*1.5)))*amount)
        ellipse(c,x,y,.0042,.0042)
        c.globalAlpha=Math.min(.7,(.22+.25*(.5+.5*Math.sin(phase*1.5)))*amount)
        ellipse(c,x,y,.00165,.00165)
        return
      }
      case 'water':{
        if(!p.outline)return
        c.clip(p.outline)
        for(const exclusion of p.exclusions??[])c.clip(exclusion,'evenodd')
        const width=r-x,height=b-y
        c.lineCap='round'
        for(let i=0;i<19;i++){
          const flow=fraction(i*.618+t*.117),lane=fraction(i*.387)
          const u=x+width*(lane+flow*.09),v=y+height*flow
          const length=(.007+fraction(i*.313)*.024)*(1+flow*.35)
          const opacity=Math.sin(flow*Math.PI)*(.5+.5*Math.sin(t*1.8+i*3))
          c.globalAlpha=Math.min(.57,opacity*.6*amount)
          c.strokeStyle=i%5===0?'#ffeaae':i%3===0?'#72dbee':'#d2faff'
          c.lineWidth=i%4===0?.0018:.001
          c.beginPath();c.moveTo(u-length*.5,v)
          c.quadraticCurveTo(u,v-.004,u+length*.5,v+.0005);c.stroke()
          if(i%5===0){
            c.fillStyle='#e8ffff';ellipse(c,u-length*.6,v+.003,.0014,.0009)
          }
        }
        return
      }
      case 'glass':{
        if(!p.outline)return
        c.clip(p.outline)
        const u=(x+r)/2+.001*Math.sin(t*3+index),v=(y+b)/2+.0015*Math.sin(t*2.7)
        const glow=c.createRadialGradient(u,v,0,u,v,.011)
        glow.addColorStop(0,'#fffcd6');glow.addColorStop(.35,'#ffd270');glow.addColorStop(1,'#ff901800')
        c.globalAlpha=Math.min(.96,(.47+.19*Math.sin(t*4+index)+.095*Math.sin(t*6.7))*amount)
        c.fillStyle=glow;c.fillRect(x,y,r-x,b-y)
        c.fillStyle='#fff9ce';ellipse(c,u,v,.0022,.0048+.0006*Math.sin(t*5.9),Math.sin(t*3)*.16)
        return
      }
      case 'sway':
      case 'rotate':{
        const sprite=this.sprite(p)
        if(!sprite)return
        const [ax,ay]=e.anchor
        const sway=(Math.sin(t*1.6+index*2)+.32*Math.sin(t*3.1+index))*amount
        // Composite into the same footprint with soft edges. No rigid trunks or
        // second copy outside the original foliage silhouette.
        const cache=sprite.canvas.getContext('2d')!
        const w=r-x,h=b-y
        cache.save();cache.setTransform(1,0,0,1,0,0)
        cache.clearRect(0,0,sprite.canvas.width,sprite.canvas.height)
        cache.scale(sprite.canvas.width/w,sprite.canvas.height/h);cache.translate(-x,-y)
        cache.translate(ax,ay)
        if(e.kind==='sway')cache.transform(1,0,sway*.14,1,0,0)
        else cache.rotate(t*amount)
        cache.translate(-ax,-ay)
        const [sx,sy,sr,sb]=sprite.crop,source=this.source!
        cache.drawImage(source,sx*source.naturalWidth,sy*source.naturalHeight,(sr-sx)*source.naturalWidth,
          (sb-sy)*source.naturalHeight,sx,sy,sr-sx,sb-sy)
        cache.setTransform(1,0,0,1,0,0);cache.globalCompositeOperation='destination-in'
        cache.drawImage(sprite.halo!,0,0);cache.restore()
        c.clip(sprite.outline);c.drawImage(sprite.canvas,x,y,w,h)
        return
      }
      case 'frames':{
        if(!this.source||!e.frames?.length)return
        const [x,y,w,h]=e.frames[Math.floor(t*10)%e.frames.length]
        const source=this.source,[u,v]=e.anchor
        c.globalAlpha=Math.min(1,amount)
        c.drawImage(source,x*source.naturalWidth,y*source.naturalHeight,w*source.naturalWidth,h*source.naturalHeight,u-w/2,v-h,w,h)
        return
      }
      case 'butterfly':{
        if(e.path.length<2)return
        const phase=t*.09+Math.sin(t*.47+index)*.035+index*.81
        const [u,v]=follow(e.path,phase)
        const [nx,ny]=follow(e.path,phase+.01)
        c.translate(u,v+Math.sin(t*4.6)*.0038*amount)
        c.rotate(Math.atan2(ny-v,nx-u)+Math.PI/2)
        const spread=.19+.81*Math.abs(Math.sin(t*19+index))
        for(const side of [-1,1]){
          c.fillStyle=index%2?'#e57aaf':'#77cdeb';ellipse(c,side*.0072*spread,-.0021,.0088*spread,.0058,side*.43)
          c.fillStyle=index%2?'#fff0ce':'#d0f7f5';ellipse(c,side*.0048*spread,.0017,.0053*spread,.0042,-side*.32)
        }
        c.fillStyle='#54364e';ellipse(c,0,0,.0013,.005)
        return
      }
      case 'smoke':
      case 'pollen':{
        if(e.path.length<2)return
        const smoke=e.kind==='smoke'
        for(let i=0;i<(smoke?5:9);i++){
          const phase=fraction(t*(smoke?.47:.125)+i*.381)
          const [u,v]=follow(e.path,phase,!smoke)
          c.globalAlpha=Math.min(1,Math.sin(phase*Math.PI)*(smoke?.21:.54)*amount)
          if(smoke){
            const radius=.004+phase*.012
            const haze=c.createRadialGradient(u,v,0,u,v,radius)
            haze.addColorStop(0,'#fff2db');haze.addColorStop(1,'#fff2db00');c.fillStyle=haze
            ellipse(c,u,v,radius,radius)
          }else{
            c.fillStyle=i%2?'#fff4be':'#edf4d2'
            ellipse(c,u+.019*Math.sin(t+i*53),v+.014*Math.cos(i*42+t*.8),.0014,.0011)
          }
        }
        return
      }
      case 'light':{
        const [u,v]=e.anchor
        const gradient=c.createRadialGradient(0,0,.005,0,0,.077)
        gradient.addColorStop(0,'#fff5bc');gradient.addColorStop(.55,'#ffe7a664');gradient.addColorStop(1,'#ffe7a600')
        c.translate(u+.008*Math.sin(t+index),v)
        c.scale(1,.41)
        c.globalAlpha=Math.min(.28,(.12+.04*Math.sin(t+index))*amount)
        c.globalCompositeOperation='screen'
        c.fillStyle=gradient;c.fillRect(-.08,-.08,.16,.16)
      }
    }
  }
}
