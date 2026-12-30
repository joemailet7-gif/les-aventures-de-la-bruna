import { installPlacementDrag, placeUnique } from './placement-drag'
import { prepareStorybook, storybookHeader, storybookFooter, trialSkipButton } from './storybook-game'
import { labAnswerSeal } from './answer-seal'
import { decorateRestB, restBMapArt, restBStoryArt } from './rest-b-art'
import { compassAnswer, compassBoard, compassMove, compassScreenIndex, compassStart, compassSteps, type Cardinal } from './compass-game'
export const specialIds=['maze','count','blocks','rescue-plan','directions','number-train'] as const
export type SpecialId=typeof specialIds[number]
export const isSpecial=(id:string):id is SpecialId=>specialIds.includes(id as SpecialId)
const landmarks=[['🔑','la clau'],['🏕️','el refugi'],['🔔','la campana']] as const
const compassLabels={N:'nord',E:'est',S:'sud',O:'oest'} as const
// Cada tauler té ara un únic nombre segur addicional a la fila inferior.
// El 0 del tercer tauler permet iniciar tota la deducció amb regles locals senzilles.
export const mineBoards=[{mines:[1,6,12],clues:[0,2,4,5,10,13]},{mines:[2,7,8],clues:[0,3,4,6,12]},{mines:[3,4,9],clues:[2,5,6,7,8,15]}] as const
export const mineNeighbors=(i:number)=>Array.from({length:16},(_,j)=>j).filter(j=>j!==i&&Math.abs(i%4-j%4)<=1&&Math.abs(Math.floor(i/4)-Math.floor(j/4))<=1)
const towerPuzzles=[
 {symbols:['🌙','⭐','☀️','☁️'],clues:['La lluna és al pis més alt.','L’estrella és just sobre el sol.','El núvol és just sota el sol.']},
 {symbols:['🍃','☀️','☁️','⭐'],clues:['La fulla és al pis més alt.','El sol és just sobre el núvol.','El núvol és just sobre l’estrella.']},
 {symbols:['🦋','🌼','🍄','🌱'],clues:['La papallona és al pis més alt.','La flor és just sobre el bolet.','El brot és just sota el bolet.']},
 {symbols:['🌻','🐝','🍀','🐞'],clues:['El gira-sol és al pis més alt.','L’abella és just sobre el trèvol.','La marieta és just sota el trèvol.']},
 {symbols:['🌈','☀️','🌧️','☁️'],clues:['L’arc de Sant Martí és al pis més alt.','El sol és just sobre la pluja.','El núvol és just sota la pluja.']},
 {symbols:['🚩','🎈','🎁','🧸'],clues:['La bandera és al pis més alt.','El globus és just sobre el regal.','El peluix és just sota el regal.']},
] as const
const stories=[
 {title:'Renta’t les mans',steps:['Mulla’t les mans amb aigua.','Posa-t’hi sabó i frega-les.','Esbandeix el sabó amb aigua.','Eixuga’t les mans amb una tovallola.']},
 {title:'Planta una llavor',steps:['Omple el test de terra.','Fes un forat petit a la terra.','Posa la llavor dins del forat.','Tapa la llavor amb terra.']},
 {title:'Prepara una carta',steps:['Escriu la carta en un paper.','Plega el paper amb la carta escrita.','Posa la carta plegada dins del sobre.','Tanca el sobre amb la carta a dins.']},
 {title:'Prepara la bicicleta',steps:['Revisa que les rodes tinguin aire.','Posa’t el casc i corda-te’l.','Puja a la bicicleta.','Comença a pedalar amb cura.']},
 {title:'Omple una cantimplora',steps:['Obre el tap de la cantimplora.','Omple-la amb aigua.','Tanca bé el tap.','Guarda-la a la motxilla.']},
 {title:'Prepara un entrepà',steps:['Talla el pa per la meitat.','Posa el farciment sobre el pa.','Tanca l’entrepà.','Embolica’l per portar-lo.']},
] as const
const trialStories=[
 {title:'Prepara la bicicleta',steps:['Revisa que les rodes tinguin aire.','Posa’t el casc i corda-te’l.','Puja a la bicicleta.','Comença a pedalar amb cura.']},
 {title:'Prepara una sortida',steps:['Omple la cantimplora amb aigua.','Tanca el tap de la cantimplora.','Guarda-la a la motxilla.','Posa’t la motxilla abans de sortir.']},
 {title:'Neteja la bicicleta',steps:['Mulla l’esponja amb aigua.','Frega suaument el quadre.','Esbandeix el sabó.','Eixuga la bicicleta.']},
 {title:'Revisa el casc',steps:['Agafa el casc amb les dues mans.','Posa-te’l al cap.','Corda la sivella.','Ajusta la corretja sota la barbeta.']},
 {title:'Desa la bicicleta',steps:['Baixa de la bicicleta.','Porta-la fins al suport.','Recolza-la al suport.','Recull i desa el casc.']},
 {title:'Prepara un circuit',steps:['Tria un espai lliure.','Col·loca els cons a terra.','Revisa que el recorregut sigui segur.','Recorre el circuit amb la bicicleta.']},
] as const
const trainRounds=[{target:10,cars:3},{target:12,cars:3},{target:9,cars:2},{target:14,cars:4},{target:7,cars:2},{target:13,cars:4}]
const fireflies=[{count:12,lamps:3},{count:15,lamps:3},{count:16,lamps:4},{count:18,lamps:3},{count:20,lamps:4},{count:21,lamps:3}] as const
const names={maze:['🔎','El jardí de les pistes'],count:['🪲','La clariana de les cuques'],blocks:['🧱','El taller de torres'],'rescue-plan':['🧩','Ordena la història'],directions:['🧭','La brúixola aventurera'],'number-train':['🚂','El tren dels nombres']} as const
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export type AdventureGameOptions={round:number;arcadeRound?:number;kind?:'arcade';onCorrect:(answer:string,skipped?:boolean)=>boolean;onWrong:()=>void}
export type AdventureSpecialId='count'|'blocks'|'directions'|'number-train'|'rescue-plan'|'maze'
export const mineBoard=(round:number)=>{
 const b=mineBoards[round%mineBoards.length]
 if(Math.floor(round/mineBoards.length)%2===0)return b
 const flip=(i:number)=>Math.floor(i/4)*4+3-i%4
 return {mines:b.mines.map(flip),clues:b.clues.map(flip)}
}
type MineClue={index:number;count:number}
export function mineVisibleClues(round:number,revealed:readonly number[]):MineClue[]{
 const {mines}=mineBoard(round)
 return revealed.map(index=>({index,count:mineNeighbors(index).filter(n=>(mines as readonly number[]).includes(n)).length}))
}
const mineNeighborTable=Array.from({length:16},(_,i)=>mineNeighbors(i))
const candidateMines:number[][]=[]
for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)candidateMines.push([a,b,c])
/** Dedueix només a partir dels nombres visibles i el total de tres pedres, mai de la solució amagada. */
export function mineSolutions(clues:readonly MineClue[]){
 return candidateMines.filter(stones=>clues.every(({index,count})=>!stones.includes(index)&&mineNeighborTable[index].filter(n=>stones.includes(n)).length===count))
}
export type MineHint={target?:number;focus?:number;mode?:'open'|'flag';message:string}
const bottomFirst=(a:number,b:number)=>Math.floor(b/4)-Math.floor(a/4)||a%4-b%4
export function mineDeduction(clues:readonly MineClue[],flags:readonly number[]):MineHint{
 const solutions=mineSolutions(clues)
 if(!solutions.length)return {message:'Revisa els nombres del jardí abans de continuar.'}
 const safe=(i:number)=>solutions.every(solution=>!solution.includes(i))
 const certainStone=(i:number)=>solutions.every(solution=>solution.includes(i))
 const wrong=flags.find(safe)
 if(wrong!==undefined){
  const contradiction=clues.find(({index,count})=>mineNeighbors(index).includes(wrong)&&mineNeighbors(index).filter(i=>flags.includes(i)).length>count)
  return {target:wrong,focus:contradiction?.index,mode:'flag',message:contradiction?'Aquest nombre té massa banderetes. Treu la ressaltada.':'Aquesta bandera no encaixa amb les pistes. Treu-la tocant-la.'}
 }
 if(flags.length===3&&solutions.some(solution=>flags.every(i=>solution.includes(i))))return {message:'Les tres banderetes encaixen amb les pistes. Prem Comprova.'}
 const hiddenSafe=Array.from({length:16},(_,i)=>i).filter(i=>safe(i)&&!clues.some(c=>c.index===i)&&!flags.includes(i)).sort(bottomFirst)
 // Primer, una regla senzilla que l’infant també pot comprovar: el zero o un nombre que ja té totes les pedres marcades.
 const simple=hiddenSafe.map(target=>({target,clue:clues.find(({index,count})=>mineNeighbors(index).includes(target)&&mineNeighbors(index).filter(i=>flags.includes(i)&&certainStone(i)).length===count)})).find(c=>c.clue)
 if(simple&&simple.clue){
  const {index,count}=simple.clue
  return {target:simple.target,focus:index,mode:'open',message:count===0?'El 0 no té cap pedra al voltant. Obre la flor ressaltada.':`El ${count} ja té ${count===1?'la seva pedra marcada':'les seves pedres marcades'}. Obre la flor ressaltada.`}
 }
 const target=hiddenSafe[0]
 if(target!==undefined)return {target,mode:'open',message:'Els nombres ens asseguren que aquesta flor és segura. Obre-la amb la lupa.'}
 return {message:'Ja no queden flors segures amagades. Marca les tres pedres amb la bandera.'}
}
export function specialAnswer(id:AdventureSpecialId,round:number,value:string){
 if(id==='blocks')return value==='0,1,2,3'
 if(id==='rescue-plan')return value==='0,1,2,3'
 if(id==='directions')return compassAnswer(round,value)
 if(id==='maze'){
  const flags=value.split(',').map(Number),board=mineBoard(round)
  return flags.length===3&&new Set(flags).size===3&&flags.every(i=>(board.mines as readonly number[]).includes(i))
 }
 if(id==='number-train'){
  const values=value.split(',').map(Number),r=trainRounds[round%trainRounds.length]
  return values.length===r.cars&&new Set(values).size===values.length&&values.every(n=>Number.isInteger(n)&&n>=1&&n<=5)&&values.reduce((a,b)=>a+b,0)===r.target
 }
 const r=fireflies[round%fireflies.length], [groups,rawGuess]=value.split('|'), assignments=groups?.split(',').map(Number)??[],guess=Number(rawGuess)
 return assignments.length===r.count&&assignments.every(n=>Number.isInteger(n)&&n>=0&&n<r.lamps)&&
   Array.from({length:r.lamps},(_,i)=>assignments.filter(n=>n===i).length).every(n=>n===r.count/r.lamps)&&guess===r.count/r.lamps
}
export function mountSpecial(host:HTMLElement,id:SpecialId,onExit:()=>void,adventure?:AdventureGameOptions){
 const storybook=true
 prepareStorybook(host,id)
 decorateRestB(host)
 let round=adventure?.round??0,mineRevealed:number[]=[...mineBoards[0].clues],mineFlags:number[]=[],mineMode:'open'|'flag'='flag',assignments:number[]=Array(fireflies[round%fireflies.length].count).fill(-1),lamp=0,guess=0,train:number[]=[],slots:number[]=Array(4).fill(-1),selected=-1,feedback='',complete=false
 let mineFocus:number|undefined,mineHintTarget:number|undefined
 let heading=compassBoard(round), trail=[compassStart(heading)], route=''
 let timer:number|undefined,ignoreClick=false
 let stepDrag:{id:number;pointer:number;x:number;y:number;source:HTMLElement;ghost?:HTMLElement;target?:HTMLElement}|undefined
 const clearStepDrag=()=>{
  if(!stepDrag)return
  const {source,pointer,ghost,target}=stepDrag
  stepDrag=undefined
  ghost?.remove()
  target?.classList.remove('step-drop-ready')
  source.classList.remove('step-drag-source')
  if(source.hasPointerCapture(pointer))source.releasePointerCapture(pointer)
 }
 const reset=()=>{heading=compassBoard(round);trail=[compassStart(heading)];route='';mineRevealed=[...mineBoard(round).clues];mineFlags=[];mineMode='flag';mineFocus=undefined;mineHintTarget=undefined;assignments=Array(fireflies[round%fireflies.length].count).fill(-1);lamp=0;guess=0;train=Array(trainRounds[round%trainRounds.length].cars).fill(0);slots=Array(4).fill(-1);selected=-1;feedback='';complete=false}
 const btn=(action:string,label:string,value='')=>`<button type="button" class="lab-btn" data-special="${action}" data-value="${value}">${label}</button>`
 const place=(item:number,slot:number)=>{if(complete||!Number.isInteger(item)||item<0||item>3||!Number.isInteger(slot)||slot<0||slot>3)return;const from=slots.indexOf(item);if(from>=0)slots[from]=slots[slot];slots[slot]=item;selected=-1;feedback='';draw()}
 const returnToTray=(item:number)=>{const from=slots.indexOf(item);if(from>=0)slots[from]=-1;selected=-1;feedback='';draw()}
 function draw(){
  let content=''
  if(id==='directions'){
   const point=trail[trail.length-1], finished=point.pos===heading.goal
   const stops=landmarks.slice(0,heading.stops.length)
   const visited=new Set(trail.map(step=>step.pos))
   const cells=Array.from({length:heading.size**2},(_,i)=>{
    const wall=heading.walls.includes(i), stop=heading.stops.indexOf(i)
    const symbol=wall?'🪨':stop>=0?(stop<point.reached?'✓':stops[stop][0]):i===heading.goal?'🧰':''
    const screenIndex=compassScreenIndex(i,heading)
    return `<div class="trail-tile ${i===point.pos?'is-here':''} ${wall?'is-rock':''} ${stop===point.reached?'is-next':''} ${visited.has(i)?'is-visited':''}" style="grid-row:${Math.floor(screenIndex/heading.size)+1};grid-column:${screenIndex%heading.size+1}" title="${stop>=0?stops[stop][1]:wall?'Roca':i===heading.goal?'Cofre':'Camí'}"><span>${restBMapArt(symbol)}</span>${i===point.pos?'<b class="trail-fox b-map-art b-map-roc" aria-label="En Roc és aquí"></b>':''}</div>`
   }).join('')
   const errands=[...stops.map(([icon,label],i)=>`<li class="${i<point.reached?'done':i===point.reached?'current':''}"><span>${i<point.reached?'✓':icon}</span> ${label}</li>`),`<li class="${finished?'done':point.reached===stops.length?'current':''}"><span>${finished?'✓':'🧰'}</span> el cofre</li>`].join('')
   const north=['a dalt','a la dreta','a baix','a l’esquerra'][heading.turns]
   content=`<div class="storybook-inset compass-mission">Porta en Roc a cada lloc en ordre. Mira la punta vermella de la brúixola abans de triar cap on anar.</div>
   <ol class="compass-errands" aria-label="Ordre de les parades">${errands}</ol>
   <div class="treasure-status"><span>👣 Passes disponibles</span><strong>${heading.limit-route.length} / ${heading.limit}</strong></div>
   <div class="compass-expedition">
    <div class="trail-map expedition-map" style="--map-size:${heading.size}" role="group" aria-label="Mapa. El nord és ${north}.">${cells}</div>
    <div class="compass-stand"><div class="compass-rose" style="transform:rotate(${heading.turns*90}deg);--counter-turn:${-heading.turns*90}deg" role="img" aria-label="Brúixola: el nord és ${north}"><span class="rose-n">N</span><span class="rose-e">E</span><span class="rose-s">S</span><span class="rose-o">O</span><i class="rose-needle"></i><b></b></div><span class="storybook-sprite sprite-stone compass-ornament" aria-hidden="true"></span></div>
   </div>
   <div class="expedition-controls" aria-label="Mou en Roc">${(Object.keys(compassSteps) as Cardinal[]).map(n=>`<button type="button" class="compass-key" data-special="move" data-value="${n}" aria-label="Ves cap al ${compassLabels[n]}" ${complete?'disabled':''}>${n}<small>${compassLabels[n]}</small></button>`).join('')}</div>
   <div class="expedition-tools"><button type="button" class="lab-btn" data-special="undo-move" ${route.length&&!complete?'':'disabled'}>↶ Desfés</button>${btn('reset','Reinicia')}</div>`
  }else if(id==='maze'){
   const board=mineBoard(round)
   const surroundings=mineFocus===undefined?[]:mineNeighbors(mineFocus)
   const cells=Array.from({length:16},(_,i)=>{const revealed=mineRevealed.includes(i),flag=mineFlags.includes(i),n=mineNeighbors(i).filter(x=>(board.mines as readonly number[]).includes(x)).length,highlight=mineHintTarget===i;return `<button type="button" class="clue-cell ${revealed?'revealed':'hidden'} ${flag?'flagged':''}${mineFocus===i?' mine-focus':''}${surroundings.includes(i)?' mine-neighbor':''}${highlight?(flag?' mine-hint-remove':' mine-hint-safe'):''}" data-special="mine-cell" data-value="${i}" aria-label="Casella ${Math.floor(i/4)+1}, ${i%4+1}: ${revealed?`${n} ${n===1?'pedra':'pedres'} al voltant`:flag?'marcada com a pedra':'flor amagada'}${highlight?(flag?', pista: treu la bandera':', pista: flor segura'):''}">${revealed?n:flag?'🚩':'✿'}</button>`}).join('')

   content=`<div class="storybook-steps" aria-label="Tauler ${round%3+1} de 3">${[0,1,2].map(i=>`<span class="${i===round%3?'current':''}">${i+1}</span>`).join('')}</div>
    <div class="storybook-inset mine-mission"><div><strong>Troba les 3 pedres màgiques</strong><p>Cada nombre compta les pedres veïnes, també en diagonal. Toca’l per veure-les. Obre flors segures amb la lupa.</p></div><span class="mine-stone storybook-sprite sprite-stone" aria-hidden="true"></span></div>
    <div class="mine-tools">${(['flag','open'] as const).map(mode=>`<button type="button" class="lab-btn" data-special="mine-mode" data-value="${mode}" aria-pressed="${mineMode===mode}"><span aria-hidden="true">${mode==='flag'?'🚩':'🔎'}</span>${mode==='flag'?'Marca pedra':'Obre una flor'}</button>`).join('')}</div>
    <div class="mine-stage"><div class="mine-board" role="group" aria-label="Jardí de pistes, quatre files i quatre columnes">${cells}</div></div>
    <div class="mine-status"><strong>🚩 Marcades: ${mineFlags.length} / 3</strong>${adventure?'':'<span>Sense perdre vides</span>'}<button class="lab-btn" type="button" data-special="reset" aria-label="Torna a començar">↶</button></div>`
  }else if(id==='count'){
   const r=fireflies[round%fireflies.length],bugs=Array.from({length:r.count},(_,i)=>`<button type="button" class="count-bug lamp-group-${assignments[i]+1}" data-special="mark-bug" data-value="${i}" aria-pressed="${assignments[i]>=0}" aria-label="Cuca ${i+1}, ${assignments[i]<0?'sense repartir':`fanalet ${assignments[i]+1}`}"><i class="firefly" aria-hidden="true"></i>${assignments[i]>=0?`<small>${assignments[i]+1}</small>`:''}</button>`).join('')
   content=`<div class="storybook-inset b-count-prompt">Reparteix <strong>${r.count} cuques</strong> en <strong>${r.lamps} fanalets</strong>.</div><div class="b-count-scene"><div class="b-count-total">✨ Total: ${r.count}</div><div class="lantern-choices" style="--b-lamps:${r.lamps}">${Array.from({length:r.lamps},(_,i)=>`<button type="button" class="lantern-choice ${lamp===i?'chosen':''}" data-special="select-lamp" data-value="${i}" aria-pressed="${lamp===i}" aria-label="Fanalet ${i+1}: ${assignments.filter(x=>x===i).length} cuques"><i class="b-lantern-art" aria-hidden="true"></i><small>Fanalet ${i+1}</small><b>${assignments.filter(x=>x===i).length}</b></button>`).join('')}</div></div><p class="firefly-helper">Tria un fanalet i toca les cuques, o arrossega-les. Queden ${assignments.filter(n=>n<0).length} per repartir.</p><div class="counting-glade" role="group" aria-label="Cuques de llum">${bugs}</div><div class="guess-control"><span>Quantes cuques té cada fanalet?</span><div>${btn('guess','−','-1')}<strong>${guess}</strong>${btn('guess','+','1')}</div></div>`
  }else if(id==='blocks'){
   const puzzle=towerPuzzles[round%towerPuzzles.length],order=[2,0,3,1]
   content=`<div class="storybook-steps" aria-label="Repte ${round%2+1} de 2">${[0,1].map(i=>`<span class="${round%2===i?'current':''}">${i+1}</span>`).join('')}</div>
   <div class="storybook-inset workshop-mission"><div><strong>Construeix la torre</strong><p>Arrossega les peces fins al pis que toca, o toca una peça i després un pis.</p></div><span class="chapter-sprite sprite-blocks" aria-hidden="true"></span></div>
   <ul class="tower-clues">${puzzle.clues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
   <div class="tower-workbench">
    <div class="logic-tower"><div class="logic-roof">🏳️</div>${slots.map((piece,i)=>`<button type="button" class="logic-floor floor-${i} ${piece<0?'empty':selected===piece?'chosen':''}" data-special="step-slot" data-value="${i}" aria-pressed="${piece>=0&&selected===piece}" aria-label="Pis ${4-i}: ${piece<0?'buit':puzzle.symbols[piece]}"><span>${piece<0?'?':puzzle.symbols[piece]}</span><small>Pis ${4-i}</small></button>`).join('')}<div class="tower-ground"></div></div>
    <div aria-label="Reserva de peces" class="block-tray tower-reserve" data-tower-tray>${order.filter(i=>!slots.includes(i)).map(i=>`<button type="button" class="logic-piece ${selected===i?'chosen':''}" data-special="step-card" data-value="${i}" aria-pressed="${selected===i}" aria-label="Peça ${puzzle.symbols[i]}">${puzzle.symbols[i]}</button>`).join('')}<button type="button" class="lab-btn" data-special="step-return" ${slots.includes(selected)&&selected>=0?'':'disabled'}>↶ Reserva</button></div></div>`
  }else if(id==='number-train'){
   const r=trainRounds[round%trainRounds.length],sum=train.reduce((x,y)=>x+y,0),attached=train.filter(n=>n>0).length
   const wagon=(n:number)=>`<span class="number-wagon wagon-${n}" aria-label="Vagó de ${n} blocs"><span class="wagon-roof"></span><span class="wagon-carriage"><b class="wagon-number">${n}</b><span class="wagon-window"><span class="wagon-cubes">${Array.from({length:n},()=>'<i></i>').join('')}</span></span></span><span class="wagon-underframe"><i></i><i></i></span></span>`

   content=`<div class="storybook-inset train-mission"><strong>Prepara un tren de <b>${r.target} blocs</b> amb<br> exactament <b>${r.cars} vagons</b>.</strong><p>Toca un vagó o arrossega’l al lloc que toca.</p></div>
    <div class="train-scene" style="--train-cars:${r.cars}">
      <div class="train-line"><span class="train-engine storybook-sprite sprite-engine" role="img" aria-label="Locomotora"></span>${Array.from({length:r.cars},(_,i)=>{
        const n=train[i]
        return n?`<button type="button" class="train-attached" data-special="train-remove" data-value="${i}" data-train-slot="${i}" aria-label="Treu el vagó de ${n} blocs">${wagon(n)}</button>`:`<span class="train-vacant" data-train-slot="${i}" aria-label="Posició ${i+1} del tren"><b>+</b><span class="wagon-underframe"><i></i><i></i></span></span>`
      }).join('')}</div><div class="train-rail" aria-hidden="true"></div>
    </div>
    <div class="train-count" role="status">Blocs: <strong>${sum} / ${r.target}</strong> · Vagons: <strong>${attached} / ${r.cars}</strong></div>
    <div class="number-tray" role="group" aria-label="Tria els vagons">${[1,2,3,4,5].map(n=>`<button type="button" class="number-choice" data-special="train-add" data-value="${n}" aria-label="Afegeix el vagó de ${n} blocs" ${train.includes(n)?'disabled':''}>${wagon(n)}</button>`).join('')}</div>`
  }else{
   const bank=adventure?trialStories:stories,story=bank[round%bank.length],remaining=[2,0,3,1].filter(i=>!slots.includes(i))
   content=`<div class="storybook-inset workshop-mission story-mission"><div><strong>${story.title}</strong><p>Què passa primer, després i al final?</p></div><span class="activity-sprite ${!adventure&&round%bank.length===0?'sprite-soap':'sprite-book'}" aria-hidden="true"></span></div><p class="story-instruction">Arrossega una frase fins a una posició, o toca la frase i després la posició.</p><div class="story-sequence" style="--story-tray-share:${remaining.length}fr"><div class="story-slots">${slots.map((item,i)=>`<button type="button" class="story-slot ${item>=0&&selected===item?'chosen':''}" data-special="step-slot" data-value="${i}" ${item>=0?'draggable="true"':''} aria-pressed="${item>=0&&selected===item}" aria-label="Posició ${i+1}: ${item<0?'buida':esc(story.steps[item])}"><b>${i+1}</b>${item<0?'':restBStoryArt(round,!!adventure,item)}<span>${item<0?'':esc(story.steps[item])}</span></button>`).join('')}</div><div class="story-cards">${remaining.map(i=>`<button type="button" draggable="true" class="story-card ${selected===i?'chosen':''}" data-special="step-card" data-value="${i}" aria-pressed="${selected===i}">${restBStoryArt(round,!!adventure,i)}<span>${esc(story.steps[i])}</span></button>`).join('')}</div></div>`
  }
  if(storybook){
   host.innerHTML=`${storybookHeader(names[id][0],names[id][1],round,adventure)}<section class="storybook-board">${content}</section><p class="storybook-feedback" role="status">${esc(feedback)}</p>${storybookFooter('data-special',complete,adventure,complete?'':btn('hint','💡 Pista'))}`
   return
  }
  host.innerHTML=`<div class="lab-header"><span>${names[id][0]}</span><div><small>${adventure?.kind==='arcade'?'RECREATIVA · RONDA '+((adventure.arcadeRound??0)+1):adventure?`PARADA ${Math.floor(round/2)+1} · REPTE ${round%2+1} DE 2`:`ESPAI DE PROVES · ${round+1}`}</small><h2 id="panel-title">${names[id][1]}</h2></div></div><section class="lab-board">${content}</section><p class="lab-feedback" role="status" aria-live="polite">${esc(feedback)}</p><div class="lab-actions">${btn('exit',adventure?.kind==='arcade'?'← Torna als jocs':adventure?'← Torna al camí':'← Tots els jocs')}${complete?'':labAnswerSeal('data-special')}${adventure?'':btn('next','Un altre repte →')}</div>${complete?'':trialSkipButton('data-special')}`
 }
 function check(skipped=false){
  if(id==='maze'&&!skipped&&mineFlags.length!==3){feedback=mineFlags.length===2?'Encara falta una bandera. Obre una flor segura amb la lupa si et cal una pista.':`Et falten ${3-mineFlags.length} banderetes. Obre flors segures o demana una pista.`;draw();return}
  let ok=false,hint=''
  if(id==='directions'){ok=compassAnswer(round,route);hint='Passa pels llocs marcats en ordre i acaba al cofre. Pots desfer les passes.'}
  else if(id==='maze'){const board=mineBoard(round);ok=mineFlags.length===3&&mineFlags.every(i=>(board.mines as readonly number[]).includes(i));hint='Alguna bandera no encaixa amb els nombres. Toca Pista si et cal ajuda.'}
  else if(id==='count'){const r=fireflies[round%fireflies.length],counts=Array.from({length:r.lamps},(_,i)=>assignments.filter(x=>x===i).length);ok=assignments.every(x=>x>=0)&&counts.every(n=>n===r.count/r.lamps)&&guess===r.count/r.lamps;hint='Reparteix totes les cuques a parts iguals i compta les d’un fanalet.'}
  else if(id==='blocks'){ok=slots.every((n,i)=>n===i);hint='Comença identificant la peça que ha d’anar al pis més alt.'}
  else if(id==='number-train'){const r=trainRounds[round%trainRounds.length];ok=train.length===r.cars&&train.every(n=>n>0)&&train.reduce((a,b)=>a+b,0)===r.target;hint='Compta els blocs de cada vagó i comprova també quants vagons hi ha.'}
  else{ok=slots.every((n,i)=>n===i);hint='Pensa què ha d’estar fet abans de poder fer el pas següent.'}
  if(ok||skipped){
   const answer=id==='count'?`${assignments.join(',')}|${guess}`:id==='maze'?mineFlags.join(','):id==='directions'?route:id==='number-train'?train.join(','):slots.join(',')
   if(adventure&&!adventure.onCorrect(answer,skipped)){feedback='No s’ha pogut desar el repte. Torna-ho a provar.';draw();return}
   complete=true;feedback=skipped?'Prova completada.':'Molt bé! Ho has aconseguit! 🌟';draw()
   if(!adventure)timer=window.setTimeout(()=>{if(host.isConnected&&host.querySelector('.lab-header,.storybook-header')){round++;reset();draw();host.scrollTop=0}},1600)
  }else{if(adventure)adventure.onWrong();feedback=`Gairebé! ${hint}`;draw()}
 }
 host.onclick=event=>{
  const button=(event.target as HTMLElement).closest<HTMLButtonElement>('[data-special]');if(!button)return
  const action=button.dataset.special!,value=button.dataset.value??''
  if(action==='exit'){if(timer)clearTimeout(timer);clearStepDrag();host.onclick=null;host.ondragstart=null;host.ondragover=null;host.ondrop=null;host.onpointerdown=null;host.onpointermove=null;host.onpointerup=null;host.onpointercancel=null;host.onlostpointercapture=null;onExit();return}
  if(action==='next'){if(timer)clearTimeout(timer);round++;reset();draw();host.scrollTop=0;return}
  if(action==='reset'){reset();draw();return}
  if(action==='hint'){
   if(id==='maze'){const hint=mineDeduction(mineVisibleClues(round,mineRevealed),mineFlags);mineFocus=hint.focus;mineHintTarget=hint.target;if(hint.mode)mineMode=hint.mode;feedback=hint.message;draw();return}
   feedback=({maze:'Compta les caselles veïnes, també en diagonal. Marca exactament tres pedres.',count:'Tria un fanalet i reparteix el mateix nombre a cadascun.',blocks:'Llegeix les pistes: comença pel pis més alt.', 'rescue-plan':'Quin pas s’ha de fer abans del següent?', 'number-train':'Suma els blocs i vigila el nombre de vagons.', directions:'La punta vermella de la brúixola indica el nord. Visita les parades en ordre.'} as const)[id]
   draw();return
  }
  if(complete)return
  feedback=''
  if(action==='move'){
   const current=trail[trail.length-1]
   if(current.pos===heading.goal)feedback='Has arribat al cofre! Toca «Comprova la resposta».'
   else if(route.length>=heading.limit)feedback='T’has quedat sense passes. Desfés les últimes o reinicia.'
   else if(Object.hasOwn(compassSteps,value)){
    const next=compassMove(heading,current,value as Cardinal)
    if(!next)feedback='Per aquí no es pot passar. Revisa el mapa i les parades que et falten.'
    else{
     trail.push(next);route+=value
     if(next.pos===heading.goal)feedback='Has arribat al cofre! Toca «Comprova la resposta».'
     else if(route.length===heading.limit)feedback='T’has quedat sense passes. Desfés les últimes o reinicia.'
     else if(next.reached>current.reached)feedback='Parada feta! Ara ves al lloc següent.'
    }
   }
  }
  if(action==='undo-move'&&route.length){trail.pop();route=route.slice(0,-1)}
  if(action==='mine-mode'){mineMode=value==='open'?'open':'flag';mineFocus=undefined;mineHintTarget=undefined}
  if(action==='mine-cell'){
   const n=Number(value),board=mineBoard(round)
   if(Number.isInteger(n)&&n>=0&&n<16){
    mineFocus=undefined;mineHintTarget=undefined
    if(mineRevealed.includes(n)){
     mineFocus=n
     const count=mineVisibleClues(round,[n])[0].count
     feedback=count===0?'El 0 no té pedres a les caselles ressaltades.':`El ${count} compta ${count===1?'una pedra':`${count} pedres`} entre les caselles ressaltades.`
    }else if(mineMode==='flag'){if(mineFlags.includes(n))mineFlags=mineFlags.filter(i=>i!==n);else if(mineFlags.length<3)mineFlags.push(n);else feedback='Ja has posat tres banderetes. Toca’n una per canviar-la.'}
    else if(mineFlags.includes(n))feedback='Treu la bandereta abans de descobrir la casella.'
    else if((board.mines as readonly number[]).includes(n))feedback='Has trobat una pedra! No passa res: marca-la amb una bandereta.'
    else{mineRevealed.push(n);mineFocus=n;const count=mineVisibleClues(round,[n])[0].count;feedback=count===0?'Pista nova: 0. No hi ha cap pedra al voltant.':`Pista nova: ${count} ${count===1?'pedra al voltant':'pedres al voltant'}.`}
   }
  }
  if(action==='select-lamp'){const n=Number(value);if(n>=0&&n<fireflies[round%fireflies.length].lamps)lamp=n}
  if(action==='mark-bug'){const n=Number(value);if(n>=0&&n<assignments.length)assignments[n]=assignments[n]===lamp?-1:lamp}
  if(action==='guess')guess=Math.max(0,Math.min(30,guess+Number(value)))
  if(action==='train-add'){const n=Number(value),slot=train.indexOf(0);if(Number.isInteger(n)&&n>=1&&n<=5&&!train.includes(n)&&slot>=0)train[slot]=n}
  if(action==='train-remove'){const slot=Number(value);if(Number.isInteger(slot)&&slot>=0&&slot<train.length)train[slot]=0}
  if(action.startsWith('step-')&&ignoreClick){ignoreClick=false;return}
  if(action==='step-card')selected=Number(value)
  if(action==='step-slot'){const n=Number(value);if(n>=0&&n<4){if(selected>=0){if(slots[n]===selected)selected=-1;else{place(selected,n);return}}else if(slots[n]>=0)selected=slots[n]}}
  if(action==='step-return'){if(selected>=0)returnToTray(selected);return}
  if(action==='check'||action==='skip'){mineFocus=undefined;mineHintTarget=undefined;check(action==='skip');return}
  draw()
 }
 const dragItem=(target:EventTarget|null)=>{
  const element=(target as HTMLElement|null)?.closest<HTMLElement>('[data-special="step-card"],[data-special="step-slot"]')
  if(!element)return -1
  const value=Number(element.dataset.value)
  if(element.dataset.special==='step-card')return value
  return value>=0&&value<4?slots[value]:-1
 }
 const dropTarget=(event:PointerEvent)=>document.elementFromPoint(event.clientX,event.clientY)?.closest<HTMLElement>('[data-special="step-slot"],[data-tower-tray]')
 host.ondragstart=event=>{const item=dragItem(event.target);if(id==='rescue-plan'&&!stepDrag&&item>=0&&event.dataTransfer)event.dataTransfer.setData('text/plain',String(item));else event.preventDefault()}
 host.ondragover=event=>{if(id==='rescue-plan'&&(event.target as HTMLElement).closest('[data-special="step-slot"]'))event.preventDefault()}
 host.ondrop=event=>{if(id!=='rescue-plan')return;const slot=(event.target as HTMLElement).closest<HTMLElement>('[data-special="step-slot"]');if(!slot||!event.dataTransfer)return;event.preventDefault();const raw=event.dataTransfer.getData('text/plain');if(raw!=='')place(Number(raw),Number(slot.dataset.value))}
 host.onpointerdown=event=>{
  if(complete||!event.isPrimary||event.button!==0)return
  const item=dragItem(event.target)
  if(item<0)return
  if(id!=='blocks'&&id!=='rescue-plan')return
  const source=(event.target as HTMLElement).closest<HTMLElement>('[data-special="step-card"],[data-special="step-slot"]')!
  source.setPointerCapture(event.pointerId)
  stepDrag={id:item,pointer:event.pointerId,x:event.clientX,y:event.clientY,source}
 }
 host.onpointermove=event=>{
  const active=stepDrag
  if(!active||event.pointerId!==active.pointer)return
  if(!active.ghost){
   if(Math.hypot(event.clientX-active.x,event.clientY-active.y)<5)return
   const ghost=document.createElement('span')
   if(id==='blocks'){
    ghost.className='logic-piece tower-drag-ghost'
    ghost.textContent=towerPuzzles[round%towerPuzzles.length].symbols[active.id]
   }else{
    const bank=adventure?trialStories:stories
    ghost.className='story-card story-drag-ghost'
    ghost.textContent=bank[round%bank.length].steps[active.id]
   }
   ghost.setAttribute('aria-hidden','true')
   host.append(ghost)
   active.ghost=ghost
   active.source.classList.add('step-drag-source')
  }
  active.ghost.style.left=`${event.clientX}px`
  active.ghost.style.top=`${event.clientY}px`
  const target=dropTarget(event)??undefined
  if(active.target!==target){
   active.target?.classList.remove('step-drop-ready')
   target?.classList.add('step-drop-ready')
   active.target=target
  }
 }
 host.onpointerup=event=>{
  if(stepDrag?.pointer===event.pointerId){
   const {id:item,ghost}=stepDrag
   const target=ghost?dropTarget(event):undefined
   clearStepDrag()
   if(!ghost)return
   ignoreClick=true
   window.setTimeout(()=>{ignoreClick=false},0)
   if(target?.dataset.special==='step-slot')place(item,Number(target.dataset.value))
   else if(target?.hasAttribute('data-tower-tray'))returnToTray(item)
   return
  }
 }
 host.onpointercancel=host.onlostpointercapture=event=>{if(stepDrag?.pointer===event.pointerId)clearStepDrag()}

 if(id==='count'||id==='number-train')installPlacementDrag(host,[
  {source:'[data-special="mark-bug"]',target:'[data-special="select-lamp"]',
   canStart:()=>!complete,drop:(source,target)=>{
    const bug=Number(source.dataset.value),to=Number(target.dataset.value)
    if(bug>=0&&bug<assignments.length&&to>=0&&to<fireflies[round%fireflies.length].lamps){
      assignments[bug]=to;lamp=to;feedback='';draw()
    }
   }},
  {source:'[data-special="train-add"],[data-special="train-remove"]',target:'[data-train-slot],.number-tray',
   canStart:()=>!complete,
   canDrop:(source,target)=>target.hasAttribute('data-train-slot')||source.dataset.special==='train-remove',
   drop:(source,target)=>{
    const from=Number(source.dataset.value),n=source.dataset.special==='train-add'?from:train[from]
    if(!Number.isInteger(n)||n<1||n>5)return
    if(target.classList.contains('number-tray'))train[from]=0
    else train=placeUnique(train,n,Number(target.dataset.trainSlot))
    feedback='';draw()
   }}
 ])
 reset();draw()
}
