import { decorateRestB } from './rest-b-art'
import { mountMemory, mountTrivial, tableAnswer } from './game-table'
import { prepareStorybook, storybookHeader, storybookFooter } from './storybook-game'
import { isSpecial, mountSpecial, type AdventureGameOptions } from './game-special'
import { newGames, type NewGameId } from './game-library'
import { liquidAnswer, liquidColors, liquidPour, liquidPuzzle, liquidSolved, liquidStart } from './liquid-game'
import { scaleEmptyLabel } from './market-mission'
import { scaleAnswer, scalePuzzle } from './scale-game'
export { liquidStart } from './liquid-game'

const clockTargets=[[3,0],[7,30],[10,15],[4,45],[9,0],[11,30]] as const
const scaleTilt=(target:number,total:number)=>Math.max(-12,Math.min(12,(total-target)*2))
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export type AdventureLabId='clock'|'scale'|'liquid'|'trivial'|'memory'
export function labAnswer(id:AdventureLabId,round:number,value:string){
 if(id==='clock'){const [h,m]=clockTargets[round%clockTargets.length];return value===`${h}|${m}`}
 if(id==='scale')return scaleAnswer(round,value)
 if(id==='trivial'||id==='memory')return tableAnswer(id,round,value)
 return liquidAnswer(round,value)
}
export function mountGameLab(host:HTMLElement,id:NewGameId,onExit:()=>void,adventure?:AdventureGameOptions){
 if(isSpecial(id)){mountSpecial(host,id,onExit,adventure);return}
 if(id==='trivial'){mountTrivial(host,onExit,adventure);return}
 if(id==='memory'){mountMemory(host,onExit,adventure);return}
 prepareStorybook(host,id)
 decorateRestB(host)
 let round=adventure?.round??0, hour=12,minute=0, weights:number[]=[], selected=-1, tubes:number[][]=liquidStart(round), feedback='', complete=false,previousTilt=scaleTilt(scalePuzzle(round).target,0), scaleChanged=false, poured=-1,pourSource=-1,pourColor=0
 let help:string|undefined, nextTimer:number|undefined
 const reset=()=>{help=undefined;hour=12;minute=0;weights=[];selected=-1;tubes=liquidStart(round);feedback='';complete=false;previousTilt=scaleTilt(scalePuzzle(round).target,0);scaleChanged=false;poured=-1;pourSource=-1}
 const game=newGames.find(g=>g.id===id)!
 const btn=(action:string,label:string,value='')=>`<button type="button" class="lab-btn" data-lab="${action}" data-value="${value}">${label}</button>`
 function draw(){
  let content=''
  if(id==='clock'){
   const [h,m]=clockTargets[round%clockTargets.length], hr=(hour%12)*30+minute*.5, min=minute*6
   const clockNumbers=Array.from({length:12},(_,i)=>{const number=i+1,angle=number*Math.PI/6;return `<span class="clock-num" aria-hidden="true" style="left:${(50+39*Math.sin(angle)).toFixed(2)}%;top:${(50-39*Math.cos(angle)).toFixed(2)}%">${number}</span>`}).join('')

   const controls=(kind:'hour'|'minute',label:string,value:string,step:number)=>`<div class="clock-stepper" aria-label="${label}"><strong>${label} · ${value}</strong><span>${[-step,step].map(n=>`<button type="button" class="lab-btn" data-lab="${kind}" data-value="${n}" aria-label="${n>0?'Augmenta':'Redueix'} ${kind==='hour'?'l’hora':'els minuts'}">${n>0?'+':'−'}</button>`).join('')}</span></div>`
   content=`<div class="storybook-inset clock-target">Posa el rellotge a les <strong>${h}:${String(m).padStart(2,'0')}</strong>.</div>
    <div class="clock-stage">
      <div class="lab-clock" role="img" aria-label="El rellotge marca les ${hour}:${String(minute).padStart(2,'0')}"><span class="clock-marks" aria-hidden="true"></span>${clockNumbers}<i class="clock-hour" style="transform:rotate(${hr}deg)"></i><i class="clock-minute" style="transform:rotate(${min}deg)"></i><b></b></div>
      <span class="clock-robin storybook-sprite sprite-robin" aria-hidden="true"></span>
    </div>
    <div class="clock-help">
      <details name="clock-help"${help==='instructions'?' open':''}><summary data-help="instructions"><span aria-hidden="true">📖</span> Instruccions</summary><div>Toca <b>+</b> o <b>−</b> per moure cada agulla. Quan marquin l’hora demanada, valida.</div></details>
      <details name="clock-help"${help==='hint'?' open':''}><summary data-help="hint"><span aria-hidden="true">💡</span> Pista</summary><div>L’agulla <b>curta</b> marca l’hora. La <b>llarga</b> marca els minuts, de cinc en cinc al dial.</div></details>
    </div>
    <div class="lab-clock-controls">${controls('hour','Hora',String(hour),1)}${controls('minute','Minuts',String(minute).padStart(2,'0'),15)}</div>`
  }else if(id==='scale'){
   const {target,count,stock,hidden}=scalePuzzle(round),total=weights.reduce((a,b)=>a+b,0),tilt=scaleTilt(target,total)
   const pieces=weights.length?weights.map(n=>`<span class="scale-piece scale-piece-${n}">${n}</span>`).join(''):`<span class="scale-empty">${scaleEmptyLabel(count)}</span>`
   const basket=hidden?'? kg':`${target} kg`
   const reading=total===target?'✨ Equilibrada!':total<target?'Pesa més la cistella':'Pesen més les peces'
   content=`<p class="storybook-inset scale-question">${hidden?'El pes de la cistella és un misteri. Mira quin plat baixa.':`La cistella pesa <strong>${basket}</strong>.`} Equilibra la bàscula amb <strong>exactament ${count} peces</strong>.</p><div class="balance-scene ${scaleChanged?'is-moving':''}" role="img" aria-label="Cistella: ${hidden?'pes desconegut':basket}. ${weights.length} de ${count} peces. ${reading}">
     <div class="balance-badge">${reading}</div><div class="balance-gauge" style="--gauge-angle:${tilt*3}deg" aria-hidden="true"><i></i><b></b></div><div class="balance-base"></div><div class="balance-column"></div>
     <div class="balance-beam" style="--tilt-before:${previousTilt}deg;--tilt-after:${tilt}deg"><div class="balance-arm"></div><div class="balance-pivot"></div>
       <div class="balance-pan balance-left" style="--pan-before:${-previousTilt}deg;--pan-after:${-tilt}deg"><div class="balance-string"></div><div class="balance-load"><span class="balance-fruit b-scale-rocks" aria-hidden="true"><i></i><i></i></span><b>${basket}</b></div><div class="balance-dish"></div></div>
       <div class="balance-pan balance-right" style="--pan-before:${-previousTilt}deg;--pan-after:${-tilt}deg"><div class="balance-string"></div><div class="balance-load balance-weights">${pieces}</div><div class="balance-dish"></div></div></div>
     </div><div class="balance-reading" aria-live="polite"><strong>${weights.length}/${count} peces</strong></div>
    <div class="scale-tools"><p class="lab-hint">Cada pes és una peça. Toca-la per posar-la al plat o per treure-la.</p><div class="weight-tray">${stock.map(n=>`<button type="button" class="weight-button" data-lab="weight" data-value="${n}" aria-pressed="${weights.includes(n)}" aria-label="${weights.includes(n)?'Treu':'Afegeix'} ${n} quilos"><span>${n}</span><small>kg</small></button>`).join('')}</div></div>`
  }else if(id==='liquid'){
   const {capacity}=liquidPuzzle(round)
   content=`<div class="potion-heading workshop-mission"><div><strong>El taller de pocions</strong><p>Una ampolla per a cada color</p></div><span class="activity-sprite sprite-potion" aria-hidden="true"></span></div><p class="potion-instruction">Tria una ampolla i després una altra per abocar-hi el color de dalt.</p>
   <div class="potion-workbench" style="--layers:${capacity}"><div class="potion-stars" aria-hidden="true">✦ · ✧ · ✦</div><div class="potion-bottles" data-count="${tubes.length}">${tubes.map((tube,i)=>`<button type="button" class="potion-bottle ${selected===i?'selected':''} ${poured===i?'receiving':''} ${pourSource===i?(poured>i?'pour-right':'pour-left'):''}" data-lab="tube" data-value="${i}" aria-label="Ampolla ${i+1}: ${tube.length?tube.map(x=>liquidColors[x].name).join(', ') + ' de baix a dalt':'buida'}" aria-pressed="${selected===i}"><span class="potion-neck"></span><span class="potion-glass"><span class="potion-liquid">${Array.from({length:capacity},(_,j)=>`<i class="potion-layer ${tube[j]===undefined?'empty':liquidColors[tube[j]].css} ${poured===i&&j===tube.length-1?'arriving':''}"></i>`).join('')}</span>${pourSource===i?`<i class="potion-ghost ${liquidColors[pourColor].css}" style="bottom:${tube.length*100/capacity}%"></i>`:''}<span class="potion-shine"></span></span><span class="potion-label">${i+1}</span></button>`).join('')}</div><div class="potion-shelf"></div></div>
   <p class="lab-hint">Pots posar colors diferents a la mateixa ampolla si hi queda espai. Després separa’ls: cada ampolla plena ha de tenir un sol color.</p>`
  }
  host.innerHTML=`${storybookHeader(game.icon,game.name,round,adventure)}<section class="storybook-board">${content}</section><p class="storybook-feedback" role="status">${esc(feedback)}</p>${storybookFooter('data-lab',complete,adventure,(id==='liquid'&&!complete?btn('reset','↶ Torna a començar'):'')+(!complete&&id!=='clock'?btn('hint','💡 Pista'):''))}`
  scaleChanged=false
 }
 function check(skipped=false){
  let correct=false,hint=''
  if(id==='clock'){const [h,m]=clockTargets[round%clockTargets.length];correct=hour===h&&minute===m;hint='L’agulla curta indica l’hora i la llarga els minuts.'}
  else if(id==='scale'){
   const {count,hidden}=scalePuzzle(round)
   correct=scaleAnswer(round,weights.join(','))
   hint=weights.length!==count?`Has de posar exactament ${count} peces.`:hidden?'Mira quin plat baixa i canvia una peça.':'Suma els pesos del plat i compara’ls amb la cistella.'
  }
  else if(id==='liquid'){correct=liquidSolved(tubes,liquidPuzzle(round).capacity);hint='Agrupa els colors iguals en una mateixa ampolla.'}
  if(correct||skipped){
   const answer=id==='clock'?`${hour}|${minute}`:id==='scale'?weights.join(','):JSON.stringify(tubes)
   if(adventure&&!adventure.onCorrect(answer,skipped)){feedback='No s’ha pogut desar el repte. Torna-ho a provar.';draw();return}
   complete=true;feedback=skipped?'Prova completada.':'Molt bé! Ho has aconseguit! 🌟';draw()
   if(!adventure)nextTimer=window.setTimeout(()=>{if(host.isConnected&&host.querySelector('.lab-header,.storybook-header')){round++;reset();draw();host.scrollTop=0}},1600)
  }else {if(adventure)adventure.onWrong();feedback=`Gairebé! ${hint}`;draw()}
 }
 host.onclick=event=>{
  const button=(event.target as HTMLElement).closest<HTMLButtonElement>('[data-lab]');if(!button)return
  const action=button.dataset.lab!, value=button.dataset.value??''
  if(id==='clock')help=host.querySelector<HTMLElement>('.clock-help details[open] summary')?.dataset.help
  if(action==='exit'){if(nextTimer)clearTimeout(nextTimer);host.onclick=null;onExit();return}
  if(action==='next'){if(nextTimer)clearTimeout(nextTimer);round++;reset();draw();host.scrollTop=0;return}
  if(action==='reset'){reset();draw();return}
  if(action==='hint'){feedback=id==='scale'?'Observa quin plat baixa i tria el nombre exacte de peces.':'Tria una ampolla amb líquid i aboca el color de dalt en una altra amb espai.';draw();return}
  if(complete)return
  if(action!=='tube'){poured=-1;pourSource=-1}
  if(action==='hour')hour=((hour-1+Number(value)+12)%12)+1
  if(action==='minute')minute=(minute+Number(value)+60)%60
  if(action==='weight'){
   const {target,count,stock}=scalePuzzle(round), weight=Number(value)
   if(!(stock as readonly number[]).includes(weight))return
   if(!weights.includes(weight)&&weights.length===count){feedback='Treu una peça abans d’afegir-ne una altra.';draw();return}
   scaleChanged=true
   previousTilt=scaleTilt(target,weights.reduce((a,b)=>a+b,0))
   weights=weights.includes(weight)?weights.filter(n=>n!==weight):[...weights,weight]
  }
   if(action==='tube'){
   const i=Number(value)
   if(!Number.isInteger(i)||i<0||i>=tubes.length)return
   poured=-1;pourSource=-1
   if(selected<0){if(tubes[i].length)selected=i;else feedback='Tria una ampolla que tingui líquid.'}
   else if(selected===i)selected=-1
   else {const source=selected,result=liquidPour(tubes,source,i,liquidPuzzle(round).capacity)
    if(result){tubes=result.tubes;selected=-1;poured=i;pourSource=source;pourColor=result.color;feedback='';if(liquidSolved(tubes,liquidPuzzle(round).capacity))feedback='Colors separats! Toca «Comprova la resposta».'}
    else{selected=-1;feedback='Aquesta ampolla és plena. Tria’n una que tingui espai.'}
   }
  }
  if(action==='check'||action==='skip'){check(action==='skip');return}
  if(action!=='tube')feedback=''
  draw()
 }
 draw()
}
