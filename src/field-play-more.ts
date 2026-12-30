import { icon } from './icons'
import { shoppingValid, type Box, type MarketList, type Robot, type Survey } from './field-games'
import { bundle, button, label, off, positive, pressed, prop, sprite, toyTray, units, type FieldBoard } from './field-play'

const euro=(price:number)=>price%100?(price/100).toFixed(2).replace('.',',')+' €':price/100+' €'

export function boxBoard(round:Box):FieldBoard{
  let chosen=0,shown=false,experiment:number|null=null
  const name=round.thing==='aglans'?'agla':'fitxa'
  const [before,moved,after]=round.values
  const fact=(i:number,n:number)=>i===round.unknown&&!shown?'?':String(n)
  const other=round.second?' Després '+(round.second<0?'en surten ':'n’hi entren ')+Math.abs(round.second)+'.':''
  const question=['Quants n’hi havia al principi?','Quants '+(round.inward?'n’hi han entrat':'n’han sortit')+'?','Quants n’hi queden?'][round.unknown]
  return {
    task:question+' Fes servir el + per afegir '+round.thing+' al plat.',
    hint:()=>round.unknown===0?'Comença amb el que queda. Fes els moviments a l’inrevés, de l’últim al primer.':
      round.unknown===1?'Representa el principi i el final. Quant han canviat amb el primer moviment?':'Comença amb les peces inicials i fes els moviments en ordre.',
    success:'La capsa s’obre i mostra el que hi havia amagat.',
    ready:()=>chosen>0,valid:()=>chosen===round.values[round.unknown],
    html:()=>'<div class="field-box field-art"><div class="field-flow"><span>Al principi <b>'+fact(0,before)+'</b></span><span>'+ (round.inward?'Entren':'Surten')+' <b>'+fact(1,moved)+'</b></span>'+
      (round.second?'<span>Després <b>'+positive(round.second)+'</b></span>':'')+'<span>Al final <b>'+fact(2,after)+'</b></span></div>'+
      button('estimate',(shown?prop('capsa-oberta'):sprite('rest-a-chest.webp'))+(!shown&&chosen?'<strong>Prova</strong>':''),0,
        'class="field-chest field-chest-control" data-open="'+shown+'" '+label('Prova amb la capsa')+' '+off(shown||!chosen))+'</div>'+
      '<div class="field-hypothesis"><div class="field-pick-tray"><b>'+(shown?'A dins, al final':'Al plat')+' · '+(shown?after:chosen)+'</b>'+
      (shown?'<div class="field-units">'+units(after,name)+'</div>':toyTray(chosen,name,'token',30))+'</div>'+
      (!shown&&experiment!==null&&experiment>=0?'<div class="field-pick-tray field-experiment"><b>Quedarien aquestes peces</b><div class="field-units">'+units(experiment,name)+'</div></div>':'')+
      '<p class="field-small">'+(shown?'Ara veiem el que quedava a la capsa.':other+' Toca una peça del plat per treure-la.')+'</p></div>',
    act(action,value){
      if(action==='token'&&Math.abs(value)===1){chosen=Math.max(0,Math.min(30,chosen+value));experiment=null;return}
      if(action!=='estimate')return
      const starting=round.unknown===0?chosen:before
      const motion=round.unknown===1?chosen:moved
      const predicted=starting+(round.inward?motion:-motion)+round.second
      experiment=predicted
      if(round.unknown===2)return 'Fes els moviments sobre les '+before+' peces del principi i compara-ho amb el teu plat.'
      if(predicted<0)return 'Amb aquesta idea no hi ha prou peces per fer el moviment.'
      return 'Compara les peces de la prova amb les '+after+' que es van trobar a dins.'
    },
    win:()=>{shown=true},
  } satisfies FieldBoard & {win:()=>void}
}

export function marketBoard(round:MarketList):FieldBoard{
  const cart=new Set<number>()
  const amount=()=>[...cart].reduce((total,i)=>total+round.products[i].price,0)
  const have=(line:string)=>[...cart].some(i=>[round.products[i].name,round.products[i].category].includes(line))
  return {
    task:'Toca o arrossega un producte al cistell. Compra el que diu la llista.',
    hint:()=>amount()>round.budget?'Busca un producte més barat. Toca els que vols treure dins del cistell.':'Mira si hi ha un producte de cada línia. Toca dins del cistell per treure’n algun.',
    success:'Comanda a punt! La parada pot preparar el berenar.',
    ready:()=>cart.size>0,valid:()=>shoppingValid(round,[...cart]),
    html:()=>'<div class="rest-market-stall"><div class="field-market field-art"><ul class="field-shopping-list">'+round.list.map(line=>'<li data-checked="'+have(line)+'">'+(have(line)?icon('check',15):'<i></i>')+line+'</li>').join('')+'</ul></div>'+
      '<div class="field-price"><span>Pressupost <b>'+euro(round.budget)+'</b></span><span>Al cistell <b>'+euro(amount())+'</b></span><span data-over="'+(amount()>round.budget)+'">'+(amount()>round.budget?'De més ':'Et queden ')+'<b>'+euro(Math.abs(round.budget-amount()))+'</b></span></div>'+
      '<div class="field-products" data-field-drop="1">'+round.products.map((p,i)=>button('goods',prop(p.picture)+'<strong>'+p.name+'</strong><small>'+
        (round.list.includes(p.category)?p.category+' · ':'')+euro(p.price)+'</small>',i,pressed(cart.has(i))+(cart.has(i)?'':' data-field-drag="'+i+'"'))).join('')+'</div></div>'+
      '<div class="field-cart" data-field-drop="0" aria-label="Contingut del cistell">'+icon('basket',24)+(cart.size?
        [...cart].map(i=>button('basket-remove',prop(round.products[i].picture)+'<b>×</b>',i,label('Treu: '+round.products[i].name)+' data-field-drag="'+i+'"')).join(''):
        '<span>El cistell és buit.</span>')+'</div>',
    drag(piece,slot){
      if(!round.products[piece])return
      if(slot===0)cart.add(piece)
      else if(slot===1)cart.delete(piece)
    },
    act(action,i){
      if(action==='basket-remove'){cart.delete(i);return}
      if(action!=='goods'||!round.products[i])return
      if(cart.has(i))cart.delete(i)
      else cart.add(i)
    },
  }
}

const compareSign=(n:number)=>n<0?'&lt;':n>0?'&gt;':'='
export function robotBoard(round:Robot):FieldBoard{
  const markedTokens=Array<boolean>(round.a).fill(false)
  let answer=round.wrong,selected=false,marked=0,expression='',happy=false
  const equation=()=>round.method==='compare'?round.a+' '+compareSign(answer)+' '+round.b:
    round.method==='group'?'<span>Nombre del robot</span> '+answer:round.a+(round.method==='add'?' + ':' − ')+round.b+' = '+answer
  const blocks=(n:number)=>'<div class="field-units field-robot-count">'+units(n)+'</div>'
  return {
    task:'Inspecciona la màquina d’en Bot. Toca la peça que vols corregir i arregla el càlcul.',
    hint:()=>round.method==='series'?'Compara dues parelles que ja estan bé. Cada salt ha de ser igual.':
      round.method==='compare'?'Compta cada safata. La part oberta del signe mira sempre cap a la quantitat més gran.':
      round.method==='group'?'Cada paquet val deu. La primera xifra ha de dir quants paquets hi ha.':
      round.method==='subtract'?'Marca les peces que en surten. Quantes en queden de clares?':'Junts, els dos grups fan el total. Toca el resultat del robot i ajusta’l comptant les peces.',
    success:round.mistake+' Ara la màquina funciona.',
    ready:()=>selected,valid:()=>answer===round.answer&&(round.method!=='subtract'||marked===round.b),
    retry:()=>{expression=''},
    html:()=>'<div class="rest-error-lab"><div class="field-robot field-art">'+prop('robot',happy?'robot-happy':'')+'<p>'+(happy?'Gràcies! Ja ho veig!':expression||'Diria que ja ho tinc… M’ho mires?')+'</p></div>'+
      (round.method==='series'?'<div class="field-equation field-series">'+round.items.map((n,i)=>button('inspect',String(i===2?answer:n),i,pressed(selected&&i===2))).join('')+'</div>':
      '<div class="field-equation">'+button('inspect',equation(),2,pressed(selected))+'</div>')+'</div>'+
      (round.method==='subtract'?'<p class="field-small">Marca les '+round.b+' peces que treus de la safata.</p><div class="field-removed">'+
        Array.from({length:round.a},(_,i)=>button('counter',prop('fitxa'),i,pressed(Boolean(markedTokens[i]))+' '+label('Peça '+(i+1)))).join('')+'</div>':
        round.method==='series'?'':round.method==='group'?'<div class="field-count-groups"><section><strong>Desenes</strong><div class="field-packs">'+
          bundle(round.a)+'</div></section><section><strong>Unitats</strong>'+blocks(round.b)+'</section></div>':
          '<div class="field-count-groups"><section>'+blocks(round.a)+'</section><section>'+blocks(round.b)+'</section></div>')+
      '<div class="field-tools">'+(round.method==='compare'?[-1,0,1].map(n=>button('sign',compareSign(n),n,off(!selected)+' '+label(n<0?'Menor que':n>0?'Més gran que':'Igual a'))).join(''):
      round.method==='group'?button('swap','Intercanvia les xifres',0,off(!selected)):
      button('adjust','− Treu 1',-1,off(!selected))+button('adjust','+ Afegeix 1',1,off(!selected)))+'</div>',
    act(action,value){
      if(action==='inspect'&&value===2){selected=true;expression='Ara podem provar una correcció.'}
      else if(action==='inspect')return 'Compara aquesta peça amb les del costat. Tots els salts haurien de ser iguals.'
      if(action==='counter'&&round.method==='subtract'&&value>=0&&value<round.a){
        markedTokens[value]=!markedTokens[value];marked=markedTokens.filter(Boolean).length
      }
      if(action==='adjust'&&selected&&Math.abs(value)===1)answer=Math.max(0,Math.min(50,answer+value))
      if(action==='sign'&&selected&&[-1,0,1].includes(value))answer=value
      if(action==='swap'&&selected&&round.method==='group')answer=answer%10*10+Math.floor(answer/10)
    },
    win:()=>{happy=true},
  } satisfies FieldBoard & {win:()=>void}
}

export function surveyBoard(round:Survey,level:number):FieldBoard{
  const values=round.foods.map(()=>0)
  let ballot=0,question=0,choice=-1,difference=0
  const max=()=>values.indexOf(Math.max(...values)),min=()=>values.indexOf(Math.min(...values))
  const questions=level===3?3:2
  const done=()=>ballot===round.votes.length
  const correct=()=>question===0?choice===max():question===1?choice===min():difference===values[round.comparison[0]]-values[round.comparison[1]]
  const speaker=()=>round.speakers[ballot%round.speakers.length]
  return {
    task:'Llegeix què diu cada animal i afegeix el seu vot a la columna. Després, llegeix el gràfic.',
    hint:()=>!done()?'Mira què diu l’animal i busca el mateix dibuix al peu d’una columna.':
      question===0?'Busca la columna més alta.':question===1?'Busca la columna més curta.':'Fes parelles entre les dues columnes. Quantes fitxes queden sense parella?',
    success:'Ja sabem què prefereixen! Els animals preparen el berenar.',
    ready:()=>done()&&(question===2||choice>=0),
    valid:()=>done()&&question===questions-1&&correct(),
    step:()=>{
      if(!done()||question>=questions-1)return null
      if(!correct())return false
      question++;choice=-1
      return true
    },
    html:()=>'<div class="field-survey field-art"><div class="field-speaker">'+sprite((done()?round.speakers[0]:speaker()).art)+
      '<p>'+(done()?question===0?'Quin aliment té més vots?':question===1?'Quin aliment té menys vots?':'Quants vots més té '+round.foods[round.comparison[0]].toLowerCase()+' que '+round.foods[round.comparison[1]].toLowerCase()+'?':
      '<strong>'+speaker().name+'</strong><br>«Jo trio '+round.foods[round.votes[ballot]].toLowerCase()+'.»')+'</p></div>'+
      '<div class="field-graph" style="--categories:'+values.length+'">'+values.map((n,i)=>
        button('bar','<span class="rest-vote-count" aria-hidden="true">'+n+'</span><span class="field-votes" style="--rest-count:'+n+'">'+Array.from({length:n},(_,j)=>'<span class="'+(question===2&&round.comparison.includes(i)&&j<Math.min(values[round.comparison[0]],values[round.comparison[1]])?'paired':'')+'">'+prop(round.pictures[i])+'</span>').join('')+'</span>'+
        '<strong>'+prop(round.pictures[i])+round.foods[i]+'</strong><b>'+n+'</b>',i,pressed(choice===i)+' '+off(question===2))).join('')+'</div></div>'+
      '<div class="field-score"><span>'+(done()?'Lectura del gràfic <b>'+(question+1)+' / '+questions:'Vots recollits <b>'+ballot+' / '+round.votes.length)+'</b></span></div>'+
      (question===2?'<div class="field-tools">'+button('difference','−',-1,off(!difference))+'<b>'+difference+' vots de diferència</b>'+button('difference','+',1,off(difference>=10))+'</div>':''),
    act(action,value){
      if(action==='difference'&&question===2&&Math.abs(value)===1){difference=Math.max(0,Math.min(10,difference+value));return}
      if(action!=='bar'||!round.foods[value])return
      if(done()){choice=value;return}
      if(value!==round.votes[ballot])return 'Mira l’aliment que ha escollit. Encara pots col·locar el vot.'
      values[value]++;ballot++
    },
  } satisfies FieldBoard & {step:()=>boolean|null}
}
