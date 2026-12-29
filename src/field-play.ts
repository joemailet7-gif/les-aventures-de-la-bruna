import { asset } from './assets'
import { icon } from './icons'
import { candidateFacts, detectiveSolutions, paneFits, type Detective, type Factory, type Glass, type Jumps, type Pane } from './field-games'

export interface FieldBoard {
  task:string
  hint:()=>string
  success:string
  html:()=>string
  ready:()=>boolean
  valid:()=>boolean
  act:(action:string,value:number)=>string|void
  retry?:()=>void
  win?:()=>void
  step?:()=>boolean|null
  drag?:(piece:number,slot:number)=>string|void
}
export const sprite=(name:string,className='')=>'<img class="field-object '+className+'" src="'+asset('illustrat/'+name)+'" alt="" draggable="false">'
export const prop=(name:string,className='')=>sprite(name==='cube'?'rest-a-cube.webp':'field-'+name+'.webp',className)
export const button=(action:string,body:string,value=0,attrs='')=>'<button type="button" data-field="'+action+'" data-v="'+value+'" '+attrs+'>'+body+'</button>'
export const pressed=(yes:boolean)=>'aria-pressed="'+yes+'"'
export const off=(yes:boolean)=>yes?'disabled':''
export const label=(text:string)=>'aria-label="'+text+'"'
export const units=(count:number,name='fitxa')=>Array.from({length:count},()=>prop(name)).join('')
export const bundle=(count:number)=>Array.from({length:count},()=>'<span>'+prop('paquet')+'<b>10</b></span>').join('')
export const positive=(n:number)=>n>=0?'+'+n:'−'+Math.abs(n)

export function toyTray(count:number,name:string,action:string,limit:number){
  return '<div class="field-toy-tray">'+Array.from({length:count},(_,i)=>
    button(action,prop(name),-1,'class="field-toy-token" '+label('Treu la peça '+(i+1)))).join('')+
    button(action,prop(name)+'<b>+</b>',1,'class="field-toy-token field-toy-add" '+label('Afegeix una peça')+' '+off(count>=limit))+'</div>'
}

export function factoryBoard(round:Factory):FieldBoard{
  let loose=round.start%10,packs=Math.floor(round.start/10)
  let effect=''
  const total=()=>loose+packs*10
  return {
    task:round.order+' Toca el + per afegir una fitxa. Amb deu, toca la màquina.',
    hint:()=>loose>=10?'Compta deu peces soltes. La màquina les pot convertir en un paquet.':total()>round.total?'Obre un paquet si necessites més peces soltes per retirar-ne.':'Cada paquet val deu. Mira el total abans d’afegir cap peça.',
    success:'Comanda lliurada! La cinta porta els paquets al taller.',
    ready:()=>total()>0,valid:()=>total()===round.total&&loose<10,
    html:()=>'<div class="field-score"><span>Tens <b>'+total()+'</b></span><span>Comanda <b>'+round.total+'</b></span></div>'+
      '<div class="field-factory field-art" data-effect="'+effect+'">'+
      button('pack',prop('maquina')+icon('settings',40)+icon('settings',26)+'<span class="field-belt"></span><strong>Fes un paquet de 10</strong>',0,
        'class="field-machine field-machine-control" '+off(loose<10))+
      '<div class="field-bins"><section><b>Unitats · '+loose+'</b>'+toyTray(loose,'cube','add',100-packs*10)+'</section>'+
      '<section><b>Desenes · '+packs+'</b><div class="field-packs">'+Array.from({length:packs},(_,i)=>button('unpack',
        '<span class="rest-pack-cubes" aria-hidden="true">'+Array.from({length:10},()=>prop('cube')).join('')+'</span><b>10</b>',0,'class="field-toy-token field-toy-pack" '+label('Obre el paquet '+(i+1)))).join('')+'</div></section></div></div>'+
      '<p class="field-small">Toca una fitxa per treure-la o un paquet per obrir-lo.</p>',
    act(action,value){
      effect=''
      if(action==='add'&&loose+value>=0&&total()+value<=100&&Math.abs(value)===1)loose+=value
      if(action==='pack'&&loose>=10){loose-=10;packs++;effect='pack'}
      if(action==='unpack'&&packs){loose+=10;packs--;effect='unpack'}
    },
  }
}

export function jumpsBoard(round:Jumps,level:number):FieldBoard{
  const path=[round.start]
  const at=()=>path.at(-1)!
  let moving=0
  const left=()=>round.limit-path.length+1
  return {
    task:'Porta en Roc de la pedra '+round.start+' a la '+round.target+'. '+(level===1?'Tria la llargada de cada salt.':'Tens fins a '+round.limit+' salts.'),
    hint:()=>at()===round.target?'Ja sou a l’altra riba. Toca «Comprova la resposta».':'Mira si l’objectiu és més gran o més petit. Quantes pedres hi ha de diferència?',
    success:'En Roc ha travessat el rierol!',
    ready:()=>path.length>1,valid:()=>at()===round.target,
    html:()=>{
      const count=Math.min(11,round.max-round.min+1),first=Math.max(round.min,Math.min(round.max-count+1,at()-3))
      const stones=Array.from({length:count},(_,i)=>first+i)
      return '<div class="field-score"><span>On és en Roc <b>'+at()+'</b></span><span>Arribada <b>'+round.target+'</b></span><span>Salts <b>'+left()+'</b></span></div>'+
        '<div class="field-stream field-art"><div class="field-river"><div class="field-ripples"></div>'+stones.map(n=>'<div class="field-stone '+(n===round.target?'target':'')+'">'+prop('pedra')+'<span>'+n+'</span>'+
        (n===at()?'<figure class="field-fox" data-jumping="'+Math.sign(moving)+'" style="--jump-from:'+Math.max(-3,Math.min(3,-moving))+'">'+sprite('roc-nou-0.webp')+'</figure>':'')+'</div>').join('')+'</div></div>'+
        '<div class="field-trail" aria-label="Camí recorregut">'+path.slice(-8).join(' → ')+'</div><div class="field-tools jump-actions">'+
        round.deltas.map(n=>button('jump',positive(n),n,off(left()<=0||at()+n<round.min||at()+n>round.max||at()===round.target))).join('')+
        button('undo','↶ Desfés',0,off(path.length===1))+'</div>'
    },
    act(action,value){
      moving=0
      if(action==='undo'&&path.length>1){path.pop();return}
      if(action!=='jump'||!round.deltas.includes(value)||left()===0||at()===round.target)return
      const next=at()+value
      if(next<round.min||next>round.max)return
      moving=value
      path.push(next)
      if(next===round.target)return 'En Roc ha arribat! Comprova el recorregut.'
      if(left()===0)return 'Ja no queden salts. Desfés l’últim i prova un altre camí.'
    },
  }
}

export function detectiveBoard(round:Detective):FieldBoard{
  let visible=1,selected=-1
  const excluded=new Set<number>()
  return {
    task:'Obre les tres pistes de la llibreta i troba qui encaixa amb totes.',
    hint:()=>visible<3?'Obre una altra pista. Fixa’t en els detalls de les fitxes.':'Agafa una pista cada vegada i marca les fitxes que la contradiuen.',
    success:'Misteri resolt! La pista ens ha portat al tresor.',
    ready:()=>visible===3&&selected>=0,valid:()=>detectiveSolutions(round).includes(selected),
    html:()=>'<div class="field-notebook field-art"><strong>'+round.caseName+'</strong><ol>'+
      round.prompts.map((p,i)=>'<li>'+(i<visible?p:button('clue',icon('scroll',18)+' Obre la pista '+(i+1),i,off(i!==visible)))+'</li>').join('')+
      '</ol></div><div class="field-suspects" data-count="'+round.candidates.length+'">'+round.candidates.map((c,i)=>
        '<section class="field-suspect" data-excluded="'+excluded.has(i)+'">'+button('pick',sprite(c.art)+'<strong>'+c.name+'</strong>',i,pressed(selected===i)+
        ' '+off(excluded.has(i)))+
        '<details><summary>Detalls</summary><small>'+candidateFacts(c,round.caseName).join(' · ')+'</small></details>'+
        button('exclude',excluded.has(i)?'↶ Recupera':'× Descarta',i,pressed(excluded.has(i)))+'</section>').join('')+'</div>',
    act(action,value){
      if(action==='clue'&&value===visible&&visible<3){visible++;return}
      if(!round.candidates[value])return
      if(action==='exclude'){
        if(excluded.has(value))excluded.delete(value)
        else {excluded.add(value);if(selected===value)selected=-1}
      }
      if(action==='pick'&&!excluded.has(value))selected=value
    },
  }
}

const polygon:Record<Pane['shape'],string>={
  kite:'42,7 70,32 43,76 17,33',
  slope:'14,13 67,13 56,65 21,57',
  petal:'44,7 67,23 69,46 30,70 16,35',
}
const hues=['#f2b352','#56c4d1','#b485df','#ea726a']
let restPaneSerial=0
function pane(p:Pane,outline=false,showColor=true){
  const key='rest-pane-'+(++restPaneSerial)
  const points=polygon[p.shape],texture=asset('illustrat/rest-a-glass.webp')
  return '<svg class="field-pane '+(outline?'field-outline':'')+'" viewBox="0 0 84 84" aria-hidden="true" style="--turn:'+p.turn*90+'deg;--glass:'+hues[p.color]+'">'+
    '<defs><clipPath id="'+key+'"><polygon points="'+points+'"/></clipPath></defs><g><polygon points="'+points+'" '+(outline&&!showColor?'class="uncolored"':'')+'/>'+
    (outline?'':'<image href="'+texture+'" x="10" y="5" width="65" height="75" preserveAspectRatio="xMidYMid slice" clip-path="url(#'+key+')" class="rest-glass-texture" style="--texture-hue:'+([165,345,54,130][p.color])+'deg"/><polygon points="'+points+'" class="rest-glass-bevel"/><polygon class="field-refraction" points="43,14 59,30 43,48 24,33"/><path d="M36 25 43 19 51 25" class="field-shine"/>')+'</g></svg>'
}

export function glassBoard(round:Glass):FieldBoard{
  const slots=round.slots.map(()=>-1),pieces=round.pieces.map(p=>({...p}))
  let selected=-1,flashed=-1
  const place=(piece:number,slot:number)=>{
    if(!pieces[piece]||!round.slots[slot])return
    selected=piece
    if(!paneFits(round,pieces[piece],round.slots[slot])){
      flashed=slot
      return 'Compara les vores de la peça amb el buit. Pots fer-la girar i tornar-ho a provar.'
    }
    const from=slots.indexOf(piece)
    if(from>=0)slots[from]=-1
    slots[slot]=piece
    flashed=-1;selected=-1
  }
  return {
    task:'Encaixa els vidres a la finestra. Arrossega’ls o toca una peça i després un buit.'+(round.usesColor?' Fixa’t també en el color.':''),
    hint:()=>selected>=0?'Mira cap a on apunta la vora més estreta. Fes girar la peça un quart de volta.':'Tria una peça i cerca un buit amb les mateixes vores.',
    success:'La llum ja travessa tots els vidres!',
    ready:()=>slots.every(n=>n>=0),valid:()=>slots.every((n,i)=>n>=0&&paneFits(round,pieces[n],round.slots[i])),
    drag:place,
    html:()=>'<div class="field-window field-art"><div class="field-window-frame" style="--columns:'+round.columns+'">'+
      round.slots.map((p,i)=>button('slot',slots[i]<0?pane(p,true,round.usesColor):pane(pieces[slots[i]]),i,
        label('Buit '+(i+1)+(slots[i]<0?'':' · ocupat. Toca’l per retirar el vidre'))+' data-field-drop="'+i+'" data-flash="'+(flashed===i)+'"')).join('')+
      '</div></div><div class="field-score"><span>Vidres col·locats <b>'+slots.filter(n=>n>=0).length+' / '+slots.length+'</b></span></div>'+
      '<div class="field-panes">'+pieces.map((p,i)=>button('piece',pane(p),i,label('Peça '+(i+1))+' '+pressed(selected===i)+' data-field-drag="'+i+'" '+off(slots.includes(i)))).join('')+
      '</div><div class="field-tools">'+button('rotate',icon('restart',20)+' Gira la peça',0,off(selected<0))+'</div>',
    act(action,value){
      flashed=-1
      if(action==='piece'&&pieces[value]&&!slots.includes(value))selected=selected===value?-1:value
      if(action==='rotate'&&selected>=0)pieces[selected].turn=(pieces[selected].turn+1)%4
      if(action==='slot'&&round.slots[value]){
        if(selected>=0)return place(selected,value)
        if(slots[value]>=0){selected=slots[value];slots[value]=-1}
      }
    },
  }
}
