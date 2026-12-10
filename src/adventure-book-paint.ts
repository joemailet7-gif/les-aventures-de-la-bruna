type Particle={x:number;y:number;at:number;vx:number;vy:number;r:number;glint:boolean}
type Puff={x:number;y:number;at:number;phase:number}
type Point=readonly [number,number]
type Stop=readonly [number,string]

const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const ease=(x:number)=>x*x*(3-2*x);
const spellSeconds=4.02,arrivalSeconds=1.16;
const rightArtOrigin=[440.3,346.97] as const;
const leftArtOrigin=[50.15,346.97] as const;
export type BookSide='left'|'right';

const dustClouds=[
  [.17,.42,.55],[.34,.14,.67],[.78,.17,.76],[.91,.54,.87],
  [.68,.82,.96],[.23,.87,1.05],[.45,.49,1.19]
];

function flight(seconds:number,exitPoint:Point):Point{
  if(seconds>2.66){
    const from=flight(2.66,exitPoint);
    const t=ease(clamp((seconds-2.66)/.76));
    const bow=Math.sin(t*Math.PI);
    return [from[0]+(exitPoint[0]-from[0])*t+.14*bow,from[1]+(exitPoint[1]-from[1])*t-.08*bow];
  }
  const theta=2.80+seconds*5.72+.21*Math.sin(seconds*8);
  return [
    .49+(.405+.04*Math.sin(seconds*5.1))*Math.cos(theta)+.027*Math.sin(theta*3),
    .49+(.438+.054*Math.sin(seconds*4.4))*Math.sin(theta)+.035*Math.sin(theta*2)
  ];
}

function cubic(t:number,a:number,b:number,c:number,d:number){
  const inv=1-t;
  return inv**3*a+3*inv**2*t*b+3*inv*t*t*c+t**3*d;
}
function fairyPosition(at:number,w:number,h:number,exitPoint:Point,side:BookSide='right'):Point{
  const origin=side==='left'?leftArtOrigin:rightArtOrigin;
  if(at>=arrivalSeconds){
    const p=flight(at-arrivalSeconds,exitPoint);
    return [p[0]*w,p[1]*h];
  }
  const landing=flight(0,exitPoint);
  const end=[(origin[0]+landing[0]*w)/850,(origin[1]+landing[1]*h)/850-.18];
  const entry=side==='left'?[
    [[1-.12,-.16],[1-.41,-.14],[1-.19,.21],[1-.32,.37]],
    [[1-.32,.37],[1-.43,.50],[1-.62,.45],end]
  ]:[
    [[.12,-.16],[.41,-.14],[.19,.21],[.32,.37]],
    [[.32,.37],[.43,.50],[.62,.45],end]
  ];
  const beat=at/arrivalSeconds*2,part=Math.min(1,Math.floor(beat));
  const [x,y]=[0,1].map(axis=>cubic(beat-part,entry[part][0][axis],entry[part][1][axis],entry[part][2][axis],entry[part][3][axis]));
  return [x*850-origin[0],(y+.18)*850-origin[1]];
}

function glowSprite(size:number,stops:readonly Stop[]){
  const sprite=document.createElement('canvas');
  sprite.width=sprite.height=size;
  const c=sprite.getContext('2d')!,r=size/2;
  const glow=c.createRadialGradient(r,r,0,r,r,r);
  stops.forEach(([at,color])=>glow.addColorStop(at,color));
  c.fillStyle=glow;
  c.fillRect(0,0,size,size);
  return sprite;
}

function dustMask(){
  const grain=document.createElement('canvas');
  const w=grain.width=264,h=grain.height=396;
  const ctx=grain.getContext('2d')!,pixels=ctx.createImageData(w,h);
  const arrival=new Float32Array(w*h),softness=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=x/w,v=y/h,i=y*w+x;
    let seed=Math.imul(i+1,0x7feb352d);
    seed=Math.imul(seed^(seed>>>15),0x846ca68b);
    const random=((seed^(seed>>>16))>>>0)/4294967296;
    const swirl=.14*Math.sin(u*19+v*13)+.11*Math.sin(v*33-u*12)+.07*Math.cos(u*58+v*61);
    let wave=Infinity;
    for(const [a,b,delay] of dustClouds){
      const distance=Math.hypot((u-a)*1.12,(v-b)*1.36);
      wave=Math.min(wave,delay+distance*3.1);
    }
    arrival[i]=wave+swirl+(random-.48)*.53;
    softness[i]=.32+random*.24;
  }
  return (seconds:number)=>{
    for(let i=0;i<arrival.length;i++)pixels.data[i*4+3]=255*ease(clamp((seconds-arrival[i])/softness[i]));
    ctx.putImageData(pixels,0,0);
    return grain;
  };
}

export function paintBookPage(canvas:HTMLCanvasElement,fairyCanvas:HTMLCanvasElement,art:HTMLImageElement,exitPoint:Point,active:()=>boolean,showTitle:()=>void,detail?:(c:CanvasRenderingContext2D,w:number,h:number,alpha:number)=>void,side:BookSide='right'){
  const w=canvas.width,h=canvas.height;
  const origin=side==='left'?leftArtOrigin:rightArtOrigin;
  const picture=canvas.getContext('2d')!,lights=fairyCanvas.getContext('2d')!;
  const fade=dustMask();
  const mist=glowSprite(96,[[0,'#ffecb987'],[.46,'#ffdf9a55'],[1,'#ffefb200']]);
  const heat=glowSprite(64,[[0,'#fff5b9'],[.23,'#ffd56ddd'],[1,'#ffc75200']]);
  const motes:Particle[]=[],haze:Puff[]=[];
  let start:number|undefined,emitted=-1,previous:Point|undefined,titled=false;

  function release(x:number,y:number,at:number){
    if(at-emitted<.052)return;
    emitted=at;
    const n=Math.floor(at*1030);
    haze.push({x,y,at,phase:Math.sin(n*.8)});
    for(let i=0;i<8;i++){
      const tilt=n*.37+i*2.39,speed=8+((n+i*31)%39);
      motes.push({x,y,at,vx:Math.cos(tilt)*speed,vy:Math.sin(tilt)*speed-21,r:1+(i%4)*.69,glint:i%4===0});
    }
  }

  return new Promise<void>(resolve=>{
    function frame(now:number){
      if(!active()){resolve();return}
      start??=now;
      const at=Math.min(spellSeconds+arrivalSeconds,(now-start)/1000);
      const seconds=Math.max(0,at-arrivalSeconds);
      if(!titled&&seconds>.36){showTitle();titled=true;}
      const [x,y]=fairyPosition(at,w,h,exitPoint,side);
      const tilt=previous&&seconds<3.41?Math.atan2(y-previous[1],x-previous[0]):-.4;
      previous=[x,y];
      if(seconds<3.39)release(x,y,at);
      if(at>=arrivalSeconds){
        picture.clearRect(0,0,w,h);
        picture.drawImage(art,0,0,w,h);
        picture.globalCompositeOperation='destination-in';
        picture.drawImage(fade(seconds),0,0,w,h);
        picture.globalCompositeOperation='source-over';
        detail?.(picture,w,h,ease(clamp((seconds-3.36)/.47)));
      }

      const settle=1-ease(clamp((seconds-3.23)/.78));
      lights.setTransform(1,0,0,1,0,0);
      lights.clearRect(0,0,fairyCanvas.width,fairyCanvas.height);
      lights.translate(origin[0],origin[1]);
      while(haze.length&&at-haze[0].at>1.18)haze.shift();
      for(const puff of haze){
        const life=clamp((at-puff.at)/1.18),size=53+life*102;
        lights.globalAlpha=Math.sin(Math.PI*life)*.46*settle;
        lights.drawImage(mist,puff.x+life*20*puff.phase-size/2,puff.y-life*31-size/2,size,size);
      }
      lights.globalCompositeOperation='lighter';
      while(motes.length&&at-motes[0].at>.87)motes.shift();
      for(const [i,p] of motes.entries()){
        const age=at-p.at,blink=.64+.36*Math.sin(now*.023+i*1.78);
        lights.globalAlpha=(1-age/.87)**1.7*blink*settle;
        const xx=p.x+age*p.vx,yy=p.y+age*p.vy,r=p.r*(.75+age*.3);
        lights.fillStyle=p.glint?'#fffbd1':'#ffd170';
        lights.beginPath();
        if(p.glint){
          lights.moveTo(xx-r*2,yy);lights.quadraticCurveTo(xx,yy-1,xx,yy-r*2.8);
          lights.quadraticCurveTo(xx+1,yy,xx+r*2,yy);lights.quadraticCurveTo(xx,yy+1,xx,yy+r*2.8);
          lights.quadraticCurveTo(xx-1,yy,xx-r*2,yy);
        }else lights.arc(xx,yy,r,0,Math.PI*2);
        lights.fill();
      }
      lights.globalAlpha=.87;
      lights.drawImage(heat,x-28,y-28,56,56);
      lights.globalAlpha=1;
      lights.save();
      lights.translate(x,y);
      lights.rotate(tilt);
      lights.fillStyle='#fffbda';
      lights.beginPath();lights.ellipse(0,0,6.4,3.8,0,0,Math.PI*2);lights.fill();
      const wings=4.5+3.1*Math.abs(Math.sin(now*.062));
      lights.fillStyle='#fff7bd91';
      lights.beginPath();
      lights.ellipse(-3,-4,wings,2.4,.61,0,Math.PI*2);
      lights.ellipse(-3,4,wings,2.4,-.61,0,Math.PI*2);lights.fill();
      lights.restore();
      lights.globalCompositeOperation='source-over';
      if(seconds<spellSeconds){requestAnimationFrame(frame);return}
      resolve();
    }
    requestAnimationFrame(frame);
  });
}
