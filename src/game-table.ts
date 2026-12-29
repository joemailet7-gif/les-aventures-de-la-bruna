import { decorateRestB } from './rest-b-art'
import { answerSeal } from './answer-seal'
import { asset } from './assets'
import { icon } from './icons'
import { prepareStorybook, storybookHeader, trialSkipButton } from './storybook-game'
import type { AdventureGameOptions } from './game-special'

type Question={image:string;prompt:string;choices:string[];answer:string;hint:string}
const questions:Record<'seasons'|'months'|'animals',Question[]>={
 seasons:[
  {image:'arbre-quatre-estacions',prompt:'Quan cauen moltes fulles dels arbres?',choices:['Primavera','Tardor','Estiu','Hivern'],answer:'Tardor',hint:'És l’estació entre l’estiu i l’hivern.'},
  {image:'jardi-flors',prompt:'Quan solen florir moltes plantes?',choices:['Hivern','Tardor','Primavera','Estiu'],answer:'Primavera',hint:'Arriba després de l’hivern.'},
  {image:'finestra-estacions',prompt:'Quina estació ve després de la tardor?',choices:['Estiu','Hivern','Primavera','Tardor'],answer:'Hivern',hint:'És quan els dies solen ser més freds.'},
  {image:'motxilla',prompt:'Quina estació arriba després de la primavera?',choices:['Tardor','Hivern','Estiu','Primavera'],answer:'Estiu',hint:'És quan solen començar les vacances llargues.'},
  {image:'roba-estacions',prompt:'Quina estació ve abans de la primavera?',choices:['Estiu','Tardor','Hivern','Primavera'],answer:'Hivern',hint:'És l’estació dels dies més freds.'},
  {image:'cami-estacions',prompt:'Quina estació ve després de l’estiu?',choices:['Tardor','Primavera','Hivern','Estiu'],answer:'Tardor',hint:'Després vindrà l’hivern.'},
  {image:'pomera',prompt:'En quina estació solen florir les pomeres?',choices:['Tardor','Hivern','Primavera','Estiu'],answer:'Primavera',hint:'Primer s’acaba el fred de l’hivern i després surten els brots.'},
  {image:'petjades',prompt:'Quantes estacions té un any?',choices:['Tres','Cinc','Quatre','Sis'],answer:'Quatre',hint:'Pensa en la primavera, l’estiu, la tardor i l’hivern.'},
  {image:'perera',prompt:'Quina estació hi ha entre la tardor i la primavera?',choices:['Hivern','Estiu','Tardor','Primavera'],answer:'Hivern',hint:'És l’estació més freda de l’any.'},
 ],
 months:[
  {image:'calendari-paret',prompt:'Quin mes ve després del març?',choices:['Febrer','Abril','Maig','Juny'],answer:'Abril',hint:'Gener, febrer, març...'},
  {image:'calendari-botiga',prompt:'Quin mes ve abans de l’octubre?',choices:['Setembre','Novembre','Agost','Desembre'],answer:'Setembre',hint:'És el mes en què sol començar l’escola.'},
  {image:'calendari-rellotge',prompt:'Quin és el primer mes de l’any?',choices:['Desembre','Març','Gener','Febrer'],answer:'Gener',hint:'Ve just després del desembre.'},
  {image:'calendari-escriptori',prompt:'Quin mes ve després del juny?',choices:['Maig','Juliol','Agost','Setembre'],answer:'Juliol',hint:'Juny, ... , agost.'},
  {image:'calendari-dotze',prompt:'Quants mesos té un any?',choices:['Nou','Deu','Onze','Dotze'],answer:'Dotze',hint:'Comença al gener i acaba al desembre.'},
  {image:'roda-mesos',prompt:'Si ara som a l’abril, quin mes serà d’aquí a dos mesos?',choices:['Maig','Juny','Juliol','Agost'],answer:'Juny',hint:'El primer pas és passar de l’abril al maig.'},
  {image:'aniversari',prompt:'Si el teu aniversari és al novembre, quin és el mes següent?',choices:['Octubre','Setembre','Gener','Desembre'],answer:'Desembre',hint:'El mes següent al novembre és l’últim de l’any.'},
  {image:'agenda',prompt:'Quin mes hi ha entre l’agost i l’octubre?',choices:['Juliol','Novembre','Setembre','Juny'],answer:'Setembre',hint:'Compta un mes enrere a partir de l’octubre.'},
  {image:'fulls-calendari',prompt:'Quin mes ve abans del març?',choices:['Abril','Febrer','Gener','Maig'],answer:'Febrer',hint:'El març és el tercer mes. Quin és el segon?'},
 ],
 animals:[
  {image:'dofi',prompt:'A quin grup pertany el dofí?',choices:['Peixos','Mamífers','Aus','Rèptils'],answer:'Mamífers',hint:'Respira aire i alleta les cries.'},
  {image:'granota',prompt:'A quin grup pertany la granota?',choices:['Aus','Peixos','Amfibis','Mamífers'],answer:'Amfibis',hint:'Pot viure una part de la vida a l’aigua i una altra a terra.'},
  {image:'aguila',prompt:'A quin grup pertany l’àguila?',choices:['Aus','Mamífers','Peixos','Amfibis'],answer:'Aus',hint:'Té plomes i bec.'},
  {image:'sardina',prompt:'A quin grup pertany la sardina?',choices:['Mamífers','Aus','Peixos','Rèptils'],answer:'Peixos',hint:'Respira a l’aigua amb brànquies.'},
  {image:'tortuga',prompt:'A quin grup pertany la tortuga?',choices:['Aus','Amfibis','Rèptils','Mamífers'],answer:'Rèptils',hint:'Té la pell amb escates.'},
  {image:'guineu',prompt:'A quin grup pertany la guineu?',choices:['Rèptils','Aus','Mamífers','Peixos'],answer:'Mamífers',hint:'Té pèl i les cries beuen la llet de la mare.'},
  {image:'oliba',prompt:'A quin grup pertany l’òliba?',choices:['Mamífers','Aus','Rèptils','Amfibis'],answer:'Aus',hint:'Té plomes, ales i bec.'},
  {image:'abella',prompt:'A quin grup pertany l’abella?',choices:['Insectes','Aus','Rèptils','Peixos'],answer:'Insectes',hint:'Té sis potes i dues antenes.'},
  {image:'pop',prompt:'A quin grup pertany el pop?',choices:['Insectes','Peixos','Rèptils','Mol·luscs'],answer:'Mol·luscs',hint:'És del mateix grup que els cargols i els musclos.'},
 ],
}

const categoryNames={seasons:'Estacions',months:'Mesos',animals:'Animals'} as const
const categoryIcons={seasons:'🍂',months:'🗓️',animals:'🐾'} as const
const categories=['seasons','months','animals'] as const
export const trivialQuestions=()=>categories.flatMap(category=>questions[category])

export function trivialRound(round:number){
  return Array.from({length:6},(_,i)=>{
    const category=categories[i%categories.length]
    const bank=questions[category]
    const index=(round*2+Math.floor(i/categories.length))%bank.length
    return {category,...bank[index]}
  })
}

function adventureQuestion(round:number){
  return trivialRound(Math.floor(round/6))[round%6]
}

export function mountTrivial(host:HTMLElement,onExit:()=>void,adventure?:AdventureGameOptions){
  prepareStorybook(host,'trivial')
  decorateRestB(host)
  let round=adventure?.round??0,index=0,score=0,selected='',checked=false,hint='',won=false
  const matchFor=()=>adventure?[adventureQuestion(round)]:trivialRound(round)
  const exit=adventure?.kind==='arcade'?'Torna als jocs':adventure?'Torna al camí':'Tots els jocs'
  function draw(){
    const match=matchFor(),q=match[index]
    const finished=!q
    host.innerHTML=`${storybookHeader('🎲','Trivial',round,adventure)}
      <section class="storybook-board trivial-board">
        ${finished?`<div class="trivial-result"><span aria-hidden="true">🏆</span><strong>${score} / ${match.length}</strong><p>Respostes correctes</p></div>`:`
          <div class="trivial-status"><strong>${categoryIcons[q.category]} ${categoryNames[q.category]}</strong><span>Pregunta ${index+1} / ${match.length}</span></div>
          <div class="trivial-progress" aria-hidden="true">${match.map((_,i)=>`<i class="${i<=index?'current':''}"></i>`).join('')}</div>
          <div class="trivial-question"><span class="storybook-inset">${q.prompt}</span><img class="trivial-illustration" src="${asset('illustrat/trivial-'+q.image+'.jpg')}" alt="" draggable="false"></div>
          <div class="trivial-choices">${q.choices.map((choice,i)=>`<button type="button" class="lab-btn" data-lab="choose" data-value="${choice}" aria-pressed="${selected===choice}" ${checked||won?'disabled':''} data-mark="${checked&&choice===q.answer?'correct':checked&&selected===choice?'wrong':''}"><span class="trivial-letter" aria-hidden="true">${'ABCD'[i]}</span><span>${choice}</span></button>`).join('')}</div>`}
      </section>
      <p class="storybook-feedback trivial-explanation" data-result="${selected===q?.answer?'correct':'retry'}" role="status">${hint||(!adventure&&checked&&!finished?`<strong>${selected===q.answer?'Molt bé!':'Resposta correcta: '+q.answer+'.'}</strong> <span>${q.hint}</span>`:'')}</p>
      <footer class="lab-actions storybook-actions">
        <button type="button" class="lab-btn" data-lab="exit"><span class="storybook-arrow">${icon('back',22)}</span><span>${exit}</span></button>
        ${won?answerSeal('trivial-done','stamped'):finished||checked?'':answerSeal('trivial-check',selected?'ready':'waiting').replace('data-action="trivial-check"','data-lab="check"')}
        ${q&&!checked&&!won?'<button type="button" class="lab-btn" data-lab="hint">💡 Pista</button>':''}${!adventure&&(finished||checked)?`<button type="button" class="lab-btn table-next" data-lab="next">${finished?'Nova partida':index+1===match.length?'Veure el resultat':'Pregunta següent'} →</button>`:''}
      </footer>${!won&&!checked&&!finished?trialSkipButton('data-lab'):''}`
  }
  host.onclick=event=>{
    const target=(event.target as HTMLElement).closest<HTMLButtonElement>('[data-lab]')
    if(!target||target.disabled)return
    const action=target.dataset.lab,q=matchFor()[index]
    if(action==='exit'){host.onclick=null;onExit();return}
    if(won)return
    if(action==='skip'&&q&&!checked){
      if(adventure){won=adventure.onCorrect('',true);hint=won?'Prova completada.':'No s’ha pogut desar la prova.'}
      else {checked=true;hint='Prova completada.'}
    }
    if(action==='hint'&&q&&!checked){hint=q.hint;draw();return}
    if(action==='choose'&&!checked)selected=target.dataset.value??''
    if(action==='check'&&q&&selected&&!checked){
      if(adventure){
        if(selected===q.answer){won=adventure.onCorrect(selected);hint=won?'Molt bé!':'Torna-ho a provar.'}
        else{adventure.onWrong();hint=q.hint;selected=''}
      }else{checked=true;if(selected===q.answer)score++}
    }
    if(action==='next'&&checked){index++;checked=false;selected='';hint=''}
    else if(action==='next'&&!q){round++;index=0;score=0}
    draw()
    host.querySelector<HTMLElement>(action==='check'?'[data-lab="next"]':action==='choose'?'[aria-pressed="true"]':'.trivial-choices button,.table-next')?.focus({preventScroll:true})
  }
  draw()
}

const memoryFaces=[
  {label:'en Roc, la guineu',image:'roc'},{label:'la Gla, l’esquirola',image:'gla'},
  {label:'conill',image:'conill'},{label:'mussol',image:'mussol'},
  {label:'papallona',image:'papallona'},{label:'granota',image:'granota'},
  {label:'abella',image:'abella'},{label:'eriçó',image:'erico'},
] as const

export function memoryDeck(round:number,random=Math.random){
  const pairs=4+2*Math.min(round,2)
  const deck=Array.from({length:pairs*2},(_,i)=>(i%pairs+round)%memoryFaces.length)
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
    ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  return deck
}

function adventureDeck(round:number){
  let seed=round+97
  return memoryDeck(round,()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296})
}

export function tableAnswer(id:'trivial'|'memory',round:number,answer:string){
  if(id==='trivial')return adventureQuestion(round).answer===answer
  const deck=adventureDeck(round),indices=answer.split(',').map(Number)
  return indices.length===deck.length&&new Set(indices).size===deck.length&&
    indices.every((index,i)=>Number.isInteger(index)&&index>=0&&index<deck.length&&(i%2===1||deck[index]===deck[indices[i+1]]))
}

const memoryGrace=10

export function mountMemory(host:HTMLElement,onExit:()=>void,adventure?:AdventureGameOptions){
  prepareStorybook(host,'memory')
  decorateRestB(host)
  let round=adventure?.round??0,deck=adventure?adventureDeck(round):memoryDeck(round),turned:number[]=[],matched=new Set<number>(),attempts=0,wrongPairs=0
  const exit=adventure?.kind==='arcade'?'Torna als jocs':adventure?'Torna al camí':'Tots els jocs'
  let timer:number|undefined, skipped=false
  function draw(){
    const finished=skipped||matched.size===deck.length
    const remaining=memoryGrace-wrongPairs%memoryGrace
    host.innerHTML=`${storybookHeader('🃏','Memory',round,adventure)}
      <section class="storybook-board memory-content">
        <div class="storybook-inset memory-instruction">Gira dues cartes i troba les parelles.</div>
        <div class="memory-stage"><div class="memory-board" data-pairs="${deck.length/2}" role="group" aria-label="Cartes del bosc">${deck.map((face,i)=>{
          const found=matched.has(i),visible=found||turned.includes(i)
          return `<button type="button" data-lab="card" data-value="${i}" class="memory-card ${visible?'face-up':''} ${found?'matched':''}" aria-label="Carta ${i+1}${visible?' · '+memoryFaces[face].label:', tapada'}${found?' · parella feta':''}" ${finished||found||turned.length===2||turned.includes(i)?'disabled':''}>${visible?`<img class="memory-face-art" src="${asset('illustrat/memory-'+memoryFaces[face].image+'.png')}" alt="" draggable="false">`:'<span class="b-card-back" aria-hidden="true"></span>'}</button>`
        }).join('')}</div></div>
        <div class="memory-score" role="status"><strong>Parelles ${matched.size/2} / ${deck.length/2}</strong><span>Intents ${attempts}</span></div>
        ${adventure&&!finished?`<div class="memory-grace"><span>${remaining} ${remaining===1?'error':'errors'} de marge</span><meter min="0" max="${memoryGrace}" value="${remaining}" aria-label="Errors disponibles abans que el premi baixi una moneda"></meter></div>`: ''}
      </section>
      <p class="storybook-feedback" role="status">${skipped?'Prova completada.':finished?'Has trobat totes les parelles!':''}</p>
      <footer class="lab-actions storybook-actions">
        <button type="button" class="lab-btn" data-lab="exit"><span class="storybook-arrow">${icon('back',22)}</span><span>${exit}</span></button>
        ${adventure?'':`<button type="button" class="lab-btn table-next" data-lab="next">Un altre tauler →</button>`}
      </footer>${finished?'':trialSkipButton('data-lab')}`
  }
  host.onclick=event=>{
    const target=(event.target as HTMLElement).closest<HTMLButtonElement>('[data-lab]')
    if(!target||target.disabled)return
    const action=target.dataset.lab
    if(action==='exit'||(!adventure&&action==='next')){
      if(timer!==undefined)clearTimeout(timer)
      if(action==='exit'){host.onclick=null;onExit();return}
      deck=memoryDeck(++round);turned=[];matched=new Set();attempts=0;wrongPairs=0;skipped=false;draw();return
    }
    if(skipped)return
    if(action==='skip'){
      if(adventure&&!adventure.onCorrect('',true))return
      clearTimeout(timer);turned=[];skipped=true;draw();return
    }
    if(action!=='card'||turned.length===2)return
    const index=Number(target.dataset.value)
    if(!Number.isInteger(index)||index<0||index>=deck.length||matched.has(index)||turned.includes(index))return
    turned.push(index)
    if(turned.length===2){
      attempts++
      if(deck[turned[0]]===deck[index]){
        turned.forEach(i=>matched.add(i))
        turned=[]
        if(matched.size===deck.length&&adventure&&!adventure.onCorrect([...matched].join(',')))matched.clear()
      }else if(++wrongPairs%memoryGrace===0)adventure?.onWrong()
    }
    draw()
    if(turned.length===2){
      const board=host.querySelector('.memory-board')
      timer=window.setTimeout(()=>{if(!board?.isConnected)return;turned=[];draw();host.querySelector<HTMLButtonElement>(`[data-value="${index}"]`)?.focus({preventScroll:true})},850)
    }else host.querySelector<HTMLButtonElement>('.memory-card:not(:disabled),.table-next')?.focus({preventScroll:true})
  }
  draw()
}
