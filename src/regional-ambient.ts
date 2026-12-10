import type { NewChapter } from './chapters'
import { paintValleyFlower, paintValleyGrass, valleyFlowers, valleyGrass } from './valley-vegetation'
const water:Partial<Record<NewChapter,readonly (readonly [number,number])[]>>={garden:[[.43,.42],[.70,.34],[.54,.62]],festival:[[.46,.44],[.52,.62]],serpent:[[.25,.21],[.48,.15]],trial:[[.82,.12]]}
const nocturnal=new Set<NewChapter>(['garden','words','caves','space'])
/** Petites partícules i reflexos acotats al decorat, sense cap interacció. */
export function paintRegionalAmbient(c:CanvasRenderingContext2D,region:NewChapter,left:number,top:number,edge:number,time:number,reduced:boolean,renovatedGarden=false,renovatedMarket=false,renovatedWorkshop=false,renovatedOrchard=false,renovatedFootball=false,renovatedTower=false,renovatedSerpent=false){
 if(reduced)return
 c.save()
 for(const [i,[x,y]] of (renovatedSerpent?[[.807,.472],[.831,.483],[.801,.510],[.859,.540]]:water[region]??[]).entries()){
  const phase=time*.85+i*1.7,alpha=.13+.07*(1+Math.sin(phase))
  c.strokeStyle=`rgba(238,255,255,${renovatedSerpent?alpha+.17:alpha})`;c.lineWidth=Math.max(.6,edge*.0012)
  for(let j=0;j<2;j++){const px=left+edge*(x+.018*j+.008*Math.sin(phase+j)),py=top+edge*(y+.012*j);c.beginPath();c.ellipse(px,py,edge*(.014+.003*j),edge*.002,0,0,Math.PI*2);c.stroke()}
 }
 const night=nocturnal.has(region)
 for(let i=0;i<3;i++){
  const t=time*.35+i*2.4,x=.32+i*.15+.025*Math.sin(t*.7+i),y=.43+i*.085+.012*Math.sin(t*1.3)
  const px=left+edge*x,py=top+edge*y
  if(night){c.fillStyle=`rgba(255,240,171,${.3+.15*(1+Math.sin(t))})`;c.beginPath();c.arc(px,py,Math.max(1,edge*.0023),0,Math.PI*2);c.fill()}
  else{const wing=Math.max(.3,Math.abs(Math.sin(time*4+i)));c.fillStyle='rgba(252,220,161,.72)';c.beginPath();c.ellipse(px-edge*.003,py,edge*.003*wing,edge*.004,-.5,0,Math.PI*2);c.ellipse(px+edge*.003,py,edge*.003*wing,edge*.004,.5,0,Math.PI*2);c.fill()}
 }
 if(region==='garden'){
  if(renovatedGarden){
   // Reflexos limitats a l'interior dels estanys: mai no travessen el camí.
   for(const [i,[cx,cy,rx,ry]] of ([[.459,.394,.075,.034],[.715,.327,.068,.032],[.526,.632,.045,.032]] as const).entries()){
    c.save();c.beginPath();c.ellipse(left+edge*cx,top+edge*cy,edge*rx,edge*ry,0,0,Math.PI*2);c.clip()
    for(let j=0;j<7;j++){
     const t=time*.65+i*2+j*.9,x=cx-rx*.8+(j%4)*rx*.46+.008*Math.sin(t),y=cy-ry*.65+Math.floor(j/4)*ry*.65
     c.strokeStyle=`rgba(209,251,246,${.38+.20*(.5+.5*Math.sin(t))})`;c.lineWidth=Math.max(1,edge*.0018)
     c.beginPath();c.ellipse(left+edge*x,top+edge*y,edge*(.013+.003*Math.sin(t)),edge*.0022,0,Math.PI*.05,Math.PI*.95);c.stroke()
    }
    c.restore()
   }
   // Tiges petites sobre els parterres: els caps de les flors es balancegen.
   for(const [positions,paint] of [[valleyFlowers,paintValleyFlower],[valleyGrass,paintValleyGrass]] as const){
    for(const [i,[x,y]] of positions.entries()){
     c.save();c.translate(left+edge*x,top+edge*y);c.scale(edge,edge)
     paint(c,time,i,1,1/edge);c.restore()
    }
   }
  }
  // Cuques sobre la vegetació i els estanys, amb llum suau i trajectòries lentes.
  for(let i=0;i<8;i++){
   const t=time*.55+i*1.9,x=.24+(i%4)*.16+.014*Math.sin(t),y=.32+Math.floor(i/4)*.29+.012*Math.cos(t*1.2)
   const px=left+edge*x,py=top+edge*y,glow=.22+.25*(.5+.5*Math.sin(t*1.5))
   c.save();c.shadowColor='#ffdd78';c.shadowBlur=edge*.012;c.fillStyle=`rgba(255,238,159,${glow})`;c.beginPath();c.arc(px,py,Math.max(1,edge*.0025),0,Math.PI*2);c.fill();c.restore()
  }
  for(let i=0;i<4;i++){
   const t=(time*.035+i*.23)%1,x=.18+t*.62,y=.31+i*.12+t*.10
   c.save();c.translate(left+edge*x,top+edge*y);c.rotate(time*.6+i);c.fillStyle='rgba(194,190,100,.86)';c.beginPath();c.ellipse(0,0,edge*.007,edge*.003,0,0,Math.PI*2);c.fill();c.restore()
  }
 }
 if((region==='market'&&renovatedMarket)||(region==='workshop'&&renovatedWorkshop)||(region==='orchard'&&renovatedOrchard)||(region==='football'&&renovatedFootball)||(region==='tower'&&renovatedTower)||renovatedSerpent){
  // Els detalls vius se situen als parterres del nou dibuix, fora del camí.
  const flowers=renovatedSerpent?[[.314,.903],[.709,.845],[.520,.501],[.468,.643],[.787,.571]] as const:region==='market'?[[.70,.75],[.745,.71],[.825,.62]] as const:region==='orchard'?[[.18,.66],[.32,.85],[.70,.80],[.84,.64]] as const:region==='football'?[[.20,.66],[.25,.79],[.78,.81],[.87,.58]] as const:region==='tower'?[[.22,.74],[.31,.81],[.77,.81],[.86,.64]] as const:[[.26,.75],[.33,.82],[.73,.82],[.82,.70],[.22,.58]] as const
  for(const [i,[x,y]] of flowers.entries()){
   const px=left+edge*x,py=top+edge*y,sway=Math.sin(time*1.2+i*1.8)*edge*.005
   c.strokeStyle='#5f984c';c.lineWidth=Math.max(1,edge*.0014);c.lineCap='round'
   c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+sway*.4,py-edge*.008,px+sway,py-edge*.018);c.stroke()
   c.save();c.translate(px+sway,py-edge*.018);c.fillStyle=i%2?'#f4b1c5':'#fff0ce'
   for(let j=0;j<5;j++){const a=j*Math.PI*2/5;c.beginPath();c.ellipse(Math.cos(a)*edge*.003,Math.sin(a)*edge*.003,edge*.003,edge*.002,a,0,Math.PI*2);c.fill()}
   c.fillStyle='#edc553';c.beginPath();c.arc(0,0,edge*.0016,0,Math.PI*2);c.fill();c.restore()
  }
  for(let i=0;i<3;i++){
   const phase=(time*.045+i*.32)%1,x=.2+phase*.60,y=.27+i*.17+phase*.12+.012*Math.sin(time+i)
   c.save();c.translate(left+edge*x,top+edge*y);c.rotate(time*.6+i);c.fillStyle=i%2?'#d5bc6dbb':'#a5b96bbb';c.beginPath();c.ellipse(0,0,edge*.006,edge*.0027,0,0,Math.PI*2);c.fill();c.restore()
  }
 }
 if(region==='serpent'&&!renovatedSerpent){
  // Reflexos confinats al riu, perquè no travessin les ribes ni el pont.
  c.save();c.beginPath()
  const river=[[.00,.20],[.13,.18],[.29,.14],[.43,.105],[.57,.08],[.63,.105],[.58,.145],[.46,.19],[.30,.24],[.15,.30],[.00,.27]]
  river.forEach(([x,y],i)=>i?c.lineTo(left+edge*x,top+edge*y):c.moveTo(left+edge*x,top+edge*y))
  c.closePath();c.clip()
  for(let i=0;i<16;i++){
   const x=.02+(i*.089+time*.008)% .56,y=.13+(i%6)*.018
   const alpha=.16+.17*(.5+.5*Math.sin(time*1.15+i*2))
   c.strokeStyle=`rgba(238,255,245,${alpha})`;c.lineWidth=Math.max(.7,edge*.0011)
   c.beginPath();c.moveTo(left+edge*x,top+edge*y);c.bezierCurveTo(left+edge*(x+.008),top+edge*(y-.002),left+edge*(x+.018),top+edge*(y+.003),left+edge*(x+.028),top+edge*y);c.stroke()
  }
  c.restore()
  // Brillos amplis i lents sobre el riu, situats a la làmina d'aigua.
  for(const [i,[x,y]] of ([[.22,.225],[.34,.20],[.48,.16],[.58,.14]] as const).entries()){
   const t=time*.8+i*1.3
   c.strokeStyle=`rgba(233,255,250,${.37+.13*Math.sin(t)})`;c.lineWidth=Math.max(1,edge*.002)
   c.beginPath();c.ellipse(left+edge*(x+.007*Math.sin(t)),top+edge*y,edge*.025,edge*.0026,0,Math.PI*.08,Math.PI*.92);c.stroke()
  }
  // Herbes pròpies amb tiges flexibles; el fons es manté intacte.
  for(const [i,[x,y]] of ([[.065,.70],[.245,.77],[.67,.755],[.93,.73]] as const).entries()){
   const px=left+edge*x,py=top+edge*y,sway=Math.sin(time*1.3+i*1.9)*edge*.009
   c.strokeStyle='rgba(48,112,57,.85)';c.lineWidth=Math.max(1,edge*.0022);c.lineCap='round'
   for(let j=-1;j<=1;j++){c.beginPath();c.moveTo(px+j*edge*.003,py);c.quadraticCurveTo(px+sway*.5+j*edge*.004,py-edge*.015,px+sway+j*edge*.006,py-edge*.032);c.stroke()}
   c.fillStyle='rgba(137,180,70,.92)';c.beginPath();c.ellipse(px+sway,py-edge*.032,edge*.005,edge*.0025,-.6,0,Math.PI*2);c.fill()
  }
  // Petites flors sobre parterres ja existents; el moviment surt de la tija.
  for(const [i,[x,y]] of ([[.275,.943],[.302,.918],[.753,.932],[.778,.91],[.317,.68],[.634,.718],[.928,.566],[.719,.322]] as const).entries()){
   const sway=Math.sin(time*1.35+i*1.6)*edge*.0035
   const px=left+edge*x,py=top+edge*y,head=py-edge*.012
   c.strokeStyle='rgba(58,113,54,.9)';c.lineWidth=Math.max(.9,edge*.0012);c.lineCap='round'
   c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+sway*.35,py-edge*.006,px+sway,head);c.stroke()
   c.save();c.translate(px+sway,head);c.rotate(sway/edge*14)
   c.fillStyle=i%3===0?'#f3d39d':i%3===1?'#ef91aa':'#e9b1c0'
   for(let j=0;j<5;j++){const a=j*Math.PI*2/5;c.beginPath();c.ellipse(Math.cos(a)*edge*.003,Math.sin(a)*edge*.003,edge*.0032,edge*.0024,a,0,Math.PI*2);c.fill()}
   c.fillStyle='#f3d46d';c.beginPath();c.arc(0,0,edge*.0016,0,Math.PI*2);c.fill();c.restore()
  }
  // Fulles grans, amb desplaçament perceptible i traç suau.
  for(let i=0;i<5;i++){
   const phase=(time*.055+i*.19)%1,x=.09+phase*.80,y=.27+i*.075+phase*.22+Math.sin(time*1.1+i)*.012
   c.save();c.translate(left+edge*x,top+edge*y);c.rotate(time*.7+i);c.fillStyle=i%2?'rgba(118,164,60,.88)':'rgba(211,171,72,.88)';c.beginPath();c.ellipse(0,0,edge*.008,edge*.0032,0,0,Math.PI*2);c.fill();c.restore()
  }
  // Papallones de dues ales que aletegen mentre volen per la plaça.
  for(let i=0;i<3;i++){
   const t=time*.5+i*2.1,x=.22+i*.23+.045*Math.sin(t*.7),y=.48+i*.08+.018*Math.sin(t*1.25),wing=.35+.65*Math.abs(Math.sin(time*5+i))
   const px=left+edge*x,py=top+edge*y;c.save();c.translate(px,py);c.fillStyle=['#f6b3c4','#f9d575','#a2c8ed'][i]
   c.beginPath();c.ellipse(-edge*.005,0,edge*.006*wing,edge*.008,-.5,0,Math.PI*2);c.ellipse(edge*.005,0,edge*.006*wing,edge*.008,.5,0,Math.PI*2);c.fill();c.fillStyle='#6f554c';c.fillRect(-edge*.001,-edge*.005,edge*.002,edge*.012);c.restore()
  }
 }
 if(region==='skating'){
  // Resplendor càlid suau sobre els fanals de la pista catalana.
  for(const [i,[lx,ly]] of ([[294/1254,845/1254],[592/1254,198/1254]] as const).entries()){
   const gx=left+edge*lx,gy=top+edge*ly,r=edge*(.044+.005*Math.sin(time*1.8+i))
   const glow=c.createRadialGradient(gx,gy,0,gx,gy,r)
   glow.addColorStop(0,'rgba(255,236,155,.32)');glow.addColorStop(1,'rgba(255,220,120,0)')
   c.fillStyle=glow;c.beginPath();c.arc(gx,gy,r,0,Math.PI*2);c.fill()
  }
  // Herbes que es balancegen suaument als marges verds del camí.
  for(const [i,[x,y]] of ([[.395,.665],[.455,.725],[.715,.715],[.22,.79]] as const).entries()){
   const px=left+edge*x,py=top+edge*y,sway=Math.sin(time*1.4+i*1.7)*edge*.007
   c.strokeStyle='rgba(76,132,54,.82)';c.lineWidth=Math.max(1,edge*.0018);c.lineCap='round'
   for(let j=-1;j<=1;j++){c.beginPath();c.moveTo(px+j*edge*.003,py);c.quadraticCurveTo(px+sway*.5+j*edge*.003,py-edge*.012,px+sway+j*edge*.005,py-edge*.025);c.stroke()}
  }
  // Flors animades sobre els parterres florits del dibuix.
  const blooms=[[125,535],[120,710],[230,390],[670,125],[985,865],[318,1020],[505,865],[555,880],[885,865],[990,800],[575,1145],[820,1105],[330,325]] as const
  for(const [i,[bx,by]] of blooms.entries()){
   const sway=Math.sin(time*1.35+i*1.4)*edge*.004
   const px=left+edge*(bx/1254),py=top+edge*(by/1254),head=py-edge*.014
   c.strokeStyle='rgba(66,120,52,.88)';c.lineWidth=Math.max(1,edge*.0013);c.lineCap='round'
   c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+sway*.4,py-edge*.007,px+sway,head);c.stroke()
   c.save();c.translate(px+sway,head);c.rotate(sway/edge*12)
   c.fillStyle=['#f59ec0','#fff3d4','#f8d968','#c8a2ee'][i%4]
   for(let j=0;j<5;j++){const a=j*Math.PI*2/5;c.beginPath();c.ellipse(Math.cos(a)*edge*.0034,Math.sin(a)*edge*.0034,edge*.0035,edge*.0024,a,0,Math.PI*2);c.fill()}
   c.fillStyle='#f4c84c';c.beginPath();c.arc(0,0,edge*.0018,0,Math.PI*2);c.fill();c.restore()
  }
  // Cinc papallones de colors aletejant entre els arbres, flors i la pista.
  const butterflies=[[.24,.52,'#f7a8c4'],[.68,.40,'#fbe072'],[.52,.78,'#8ecaf5'],[.78,.66,'#f6a088'],[.36,.33,'#d2b0f6']] as const
  for(const [i,[bx,by,col]] of butterflies.entries()){
   const t=time*.58+i*1.7,x=bx+.055*Math.sin(t*.75+i),y=by+.028*Math.cos(t*1.15)
   const wing=.32+.68*Math.abs(Math.sin(time*5.8+i*1.3))
   const px=left+edge*x,py=top+edge*y
   c.save();c.translate(px,py);c.rotate(Math.sin(t)*.28)
   c.fillStyle=col
   c.beginPath();c.ellipse(-edge*.0055,0,edge*.0068*wing,edge*.0088,-.45,0,Math.PI*2);c.ellipse(edge*.0055,0,edge*.0068*wing,edge*.0088,.45,0,Math.PI*2);c.fill()
   c.fillStyle='#5c453e';c.fillRect(-edge*.001,-edge*.005,edge*.002,edge*.012);c.restore()
  }
  // Fulles i pètals suaus arrossegats per la brisa.
  for(let i=0;i<4;i++){
   const phase=(time*.048+i*.25)%1,x=.16+phase*.72,y=.22+i*.15+phase*.18+Math.sin(time*1.2+i)*.014
   c.save();c.translate(left+edge*x,top+edge*y);c.rotate(time*.8+i)
   c.fillStyle=i%2?'rgba(145,192,76,.84)':'rgba(246,184,198,.84)'
   c.beginPath();c.ellipse(0,0,edge*.0065,edge*.0028,0,0,Math.PI*2);c.fill();c.restore()
  }
 }
 c.restore()
}
