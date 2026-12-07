import { trivialQuestions } from './game-table'
import { skatingWord, skatingWordLetters } from './skating-puzzles'
import { customWords, customWordLetters } from './trial-serpent-puzzles'
import { ribbonSequence } from './festival-ribbons'
import { shareCount } from './cave-share'
import { gardenPattern, patternNames } from './garden-pattern'
import { musicNotes, musicPattern } from './cave-music'
import { wordPuzzles, wordLetters } from './word-puzzles'
import { arcadeQuestion, arcadeTitles, type ArcadeRegion } from './regional-arcade'
import { sudokuCount, sudokuPuzzle, vegetables } from './sudoku'
import { basketRounds } from './baskets'
import { chapterTitles, lights, shapes } from './chapter-pages'
import { garden, workshop } from './chapters'
import { footballOption, footballRound, rescueSteps } from './football'
import { market, marketAmount, marketPrice, marketTarget, marketInstruction, marketDenomination } from './market'
import { activityAt, challengeCount, variantCount } from './math'
import { orchard } from './orchard'
import { newAdventures } from './new-adventures'
import { towerOption, towerRound, towerSize } from './tower'

type Question={prompt:string;answer:string;options?:string;hint?:string}
const range=(count:number)=>Array.from({length:count},(_,i)=>i)
const numeric=(round:{prompt:string;answer:number;options:readonly number[];hint:string}):Question=>
  ({prompt:round.prompt,answer:String(round.answer),options:round.options.join(' · '),hint:round.hint})

export function questionBank(activeVariant:number) {
  const variants=[activeVariant,...range(variantCount).filter(v=>v!==activeVariant)]
  return [
    {title:'El pont trencat',questions:range(challengeCount).map(i=>({
      entries:variants.flatMap(v=>[false,true].map(guided=>({
        ...numeric(activityAt(i,guided,v)),
        label:`Variant ${v+1}${v===activeVariant?' (partida actual)':''} · ${guided?'amb ajuda':'habitual'}`,
      }))),
    }))},
    {title:chapterTitles.garden,questions:garden.map((round,i)=>{
      if(i===1||i===2){const pattern=gardenPattern(i,activeVariant);return {prompt:`Completa els fanalets: ${pattern.slice(0,4).map(n=>patternNames[n]).join(' · ')} · ? · ?`,answer:pattern.slice(4).map(n=>patternNames[n]).join(' · '),hint:'Repeteix el grup dels tres primers fanalets.'}}
      if('count' in round)return numeric({...round,prompt:'Quantes cuques de llum hi ha?'})
      if('numberSeries' in round)return numeric({...round,prompt:`Quin nombre falta? ${round.numberSeries.map(n=>n??'?').join(' · ')}`})
      return {prompt:`Quin fanalet falta? ${round.series.map(n=>n===null?'?':lights[n]).join(' · ')}`,
        answer:lights[round.answer],options:round.options.map(n=>lights[n]).join(' · '),hint:round.hint}
    })},
    {title:chapterTitles.workshop,questions:workshop.map(round=>({
      prompt:'Tria una peça i fes-la coincidir amb la plantilla.',
      answer:`${shapes[round.shape]} · gira-la ${round.angle}°`,options:round.options.map(n=>shapes[n]).join(' · '),hint:round.hint,
    }))},
    {title:chapterTitles.market,questions:market.map((round,i)=>({
      prompt:`${marketInstruction(i)} ${round.goods.map(item=>`${item.name} (${marketAmount(item.price/100)})`).join(' + ')}.`,
      answer:`${marketAmount(marketTarget(i))} al platet (preu ${marketAmount(marketPrice(i))})`,options:`Diners disponibles: ${round.wallet.map(marketDenomination).join(' · ')}`,
    }))},
    {title:chapterTitles.orchard,questions:orchard.map(numeric)},
    {title:'Sudoku de verdures',questions:range(sudokuCount).map(level=>({
      entries:variants.map(v=>{
        const {size,solution}=sudokuPuzzle(level,v)
        const rows=range(size).map(r=>solution.slice(r*size,(r+1)*size).map(n=>vegetables[n].name.toLowerCase()).join(' · '))
        return {prompt:`Bancal de ${size} × ${size}. Una verdura de cada tipus per fila i columna${size===4?' i quadrat de 2 × 2':''}.`,
          answer:rows.map((row,i)=>`Fila ${i+1}: ${row}`).join(' / '),
          label:`Variant ${v+1}${v===activeVariant?' (partida actual)':''}`}
      }),
    }))},
    {title:'Els cistells de la Gla',questions:basketRounds.map(round=>({
      prompt:round.instruction,answer:round.targets.map((n,i)=>`${n} al cistell ${i===0?'marró':'blau'}`).join(' · '),hint:round.hint,
    }))},
    {title:chapterTitles.football,questions:range(6).map(i=>{
      const q=(v:number)=>{
        const round=footballRound(i,v)
        return {prompt:round.question,answer:i===5?rescueSteps.join(' → '):footballOption(round,round.answer),
          options:round.measure?'Ajusta el metre en centímetres':round.options.map(n=>footballOption(round,n)).join(' · '),hint:round.hint}
      }
      return i===5?q(activeVariant):{entries:variants.map(v=>({...q(v),label:`Variant ${v+1}${v===activeVariant?' (partida actual)':''}`}))}
    })},
    ...(['garden','workshop','market','football','tower','mountain','words','caves','festival','hockey','space','skating','trial','serpent'] as ArcadeRegion[]).map(region=>({
      title:`Recreativa · ${chapterTitles[region]}`,
      questions:arcadeTitles[region].flatMap((name,family)=>range(6).map(round=>{
        const q=arcadeQuestion(region,family,round)
        return {prompt:`${name}: ${q.question}`,answer:`${q.answer}${q.unit?' '+q.unit:''}`,options:q.options.map(n=>`${n}${q.unit?' '+q.unit:''}`).join(' · '),hint:q.hint}
      })),
    })),
    ...(['mountain','words','caves','festival','hockey','space','skating','trial','serpent'] as const).map(id=>({title:chapterTitles[id],questions:id==='words'?wordPuzzles.map((q,i)=>({prompt:q.clue,answer:q.word,options:wordLetters(i).join(' · '),hint:q.hint})):newAdventures[id].map((q,i)=>id==='serpent'&&i===1?({prompt:customWords[-3].clue,answer:customWords[-3].word,options:customWordLetters(-3).join(' · '),hint:customWords[-3].hint}):id==='serpent'&&i===2?({prompt:'Ajuda en Jan a travessar el laberint fins al diamant.',answer:'Segueix el camí del laberint fins al diamant.',hint:'Toca una casella adjacent.'}):id==='serpent'&&i===4?({prompt:'Escolta els quatre sons del diamant del Serpent.',answer:musicPattern(activeVariant).map(n=>musicNotes[n].name).join(' → '),hint:'Segueix els quatre símbols en ordre.'}):id==='trial'&&i===2?({prompt:customWords[-2].clue,answer:customWords[-2].word,options:customWordLetters(-2).join(' · '),hint:customWords[-2].hint}):id==='trial'&&i===3?({prompt:'Completa el patró d’obstacles del circuit d’en Magí.',answer:ribbonSequence(activeVariant).slice(4).map(n=>n===0?'Rampa':'Tronc').join(' · '),hint:'Repeteix els dos primers obstacles.'}):id==='skating'&&i===1?({prompt:'Escolta el ritme de la pista i repeteix les quatre notes.',answer:musicPattern(activeVariant).map(n=>musicNotes[n].name).join(' → '),hint:'Fixa’t en els dibuixos i toca els símbols en ordre.'}):id==='skating'&&i===2?({prompt:skatingWord.clue,answer:skatingWord.word,options:skatingWordLetters().join(' · '),hint:skatingWord.hint}):id==='skating'&&i===4?({prompt:'Completa el patró de passos del ball final de la Nerine.',answer:ribbonSequence(activeVariant).slice(4).map(n=>n===0?'Gir':'Salt').join(' · '),hint:'Repeteix els dos primers passos.'}):id==='space'&&i===4?({prompt:'Repeteix el codi de llançament del coet.',answer:musicPattern(activeVariant).map(n=>musicNotes[n].name).join(' → '),hint:'Segueix els quatre símbols en ordre.'}):id==='hockey'&&i===2?({prompt:'Completa el patró de cons del circuit.',answer:ribbonSequence(activeVariant).slice(4).map(n=>n===0?'Blau':'Groc').join(' · '),hint:'Repeteix els dos primers colors.'}):id==='festival'&&i===4?({prompt:'Completa el patró de cintes de la Jana i la Berta.',answer:ribbonSequence(activeVariant).slice(4).map(n=>n===0?'Rosa':'Blau').join(' · '),hint:'Repeteix el grup de dos colors.'}):id==='caves'&&i===1?({prompt:'Guia la cuca entre les roques fins al fanalet.',answer:'Segueix el camí del laberint fins al fanalet.',hint:'Toca una casella adjacent.'}):id==='caves'&&i===3?({prompt:`Reparteix ${shareCount(activeVariant)} cuques per igual entre dos fanalets.`,answer:`${shareCount(activeVariant)/2} cuques a cada fanalet.`,hint:'Reparteix-ne una a cada fanalet alternativament.'}):id==='caves'&&i===4?({prompt:'Repeteix la melodia dels cristalls.',answer:musicPattern(activeVariant).map(n=>musicNotes[n].name).join(' → '),hint:'Escolta i segueix la pista visual.'}):({prompt:q.prompt,answer:q.options[q.answer],options:q.options.join(' · '),hint:q.hint}))})),
    {title:'Trivial',questions:trivialQuestions().map(q=>({...q,options:q.choices.join(' · ')}))},
    {title:chapterTitles.tower,questions:range(towerSize).map(i=>{
      const q=(v:number)=>{
        const round=towerRound(i,v)
        return {prompt:round.prompt,answer:towerOption(round,round.answer),options:round.options.map(n=>towerOption(round,n)).join(' · '),hint:round.hint}
      }
      return i===2||i===3?{entries:variants.map(v=>({...q(v),label:`Variant ${v+1}${v===activeVariant?' (partida actual)':''}`}))}:q(activeVariant)
    })},
  ]
}

export function questionBankPanel(variant:number) {
  const row=(q:Question,label?:string)=>`<article>${label?`<small>${label}</small>`:''}
    <p>${q.prompt}</p><p><strong>Solució</strong> ${q.answer}</p>
    ${q.options?`<p><strong>Opcions</strong> ${q.options}</p>`:''}${q.hint?`<p><strong>Pista</strong> ${q.hint}</p>`:''}</article>`
  return `<div class="question-bank">${questionBank(variant).map(section=>
    `<details><summary>${section.title} <span>${section.questions.length}</span></summary>
    <ol>${section.questions.map(q=>`<li>${'entries' in q&&q.entries?
      row(q.entries[0],q.entries[0].label)+`<details><summary>Altres versions del repte</summary>${q.entries.slice(1).map(v=>row(v,v.label)).join('')}</details>`:
      row(q as Question)}</li>`).join('')}</ol></details>`).join('')}</div>`
}
