import { icon } from './icons'

type OrchardRound={
  title:string
  prompt:string
  options:readonly [number,number,number]
  answer:number
  hint:string
  crates:readonly {name:string;amount:number}[]
  groups?:number
}

export const orchard:readonly OrchardRound[]=[
  {
    title:'Dues tandes de collita',
    prompt:'Al matí collim 14 pastanagues i a la tarda, 9. Quantes n’hem collit en total?',
    crates:[{name:'Matí',amount:14},{name:'Tarda',amount:9}],
    options:[22,23,24],answer:23,
    hint:'De les 9 de la tarda, agafa’n 6 per arribar de 14 a 20. Afegeix després les 3 que falten.',
  },
  {
    title:'La comanda del mercat',
    prompt:'Tenim 27 pastanagues. N’enviem 9 al mercat i 4 a la cuina. Quantes en queden a l’hort?',
    crates:[{name:'Collita',amount:27},{name:'Al mercat',amount:9},{name:'A la cuina',amount:4}],
    options:[14,13,18],answer:14,
    hint:'Treu primer les 9 del mercat a les 27. Del resultat, treu-ne 4 més.',
  },
  {
    title:'El berenar dels conills',
    prompt:'Collim 18 pastanagues. En guardem 4 per demà i repartim la resta entre dos conills. Quantes en rep cadascun?',
    crates:[{name:'Per repartir',amount:14}],groups:2,
    options:[6,9,7],answer:7,
    hint:'De 18, treu-ne 4. Reparteix les 14 que queden donant-ne una a cada conill per torns.',
  },
  {
    title:'Dues caixes iguals',
    prompt:'La caixa verda en té 18 i la blava, 10. Quantes n’hem de passar de la verda a la blava perquè en tinguin les mateixes?',
    crates:[{name:'Caixa verda',amount:18},{name:'Caixa blava',amount:10}],
    options:[8,4,6],answer:4,
    hint:'Cada pastanaga que mous n’afegeix una a la blava i en treu una de la verda. Així la diferència baixa de dos en dos.',
  },
  {
    title:'La collita amagada',
    prompt:'Posem 8 pastanagues a cadascuna de les tres caixes i encara en queden 5 fora. Quantes pastanagues hi havia?',
    crates:[{name:'Primera caixa',amount:8},{name:'Segona caixa',amount:8},{name:'Tercera caixa',amount:8},{name:'Fora',amount:5}],
    options:[24,27,29],answer:29,
    hint:'Suma 8 + 8 + 8 per saber quantes n’hi ha dins de les caixes. Després afegeix-hi les 5 de fora.',
  },
  {
    title:'L’últim repartiment',
    prompt:'Tenim 21 pastanagues. En guardem 3 i repartim les altres a parts iguals entre tres conills. Quantes en rep cadascun?',
    crates:[{name:'Per repartir',amount:18}],groups:3,
    options:[6,7,5],answer:6,
    hint:'Aparta les 3 que guardem. Reparteix les 18 restants donant-ne una a cada conill per torns.',
  },
]

export function orchardPage(index:number){
  const round=orchard[index]
  const groups=round.groups??0
  const visual=groups?`
    <div class="harvest-crops" aria-label="Pastanagues per repartir">${Array.from({length:round.crates[0].amount},(_,i)=>`
      <button type="button" data-action="harvest-mark" data-value="${groups}" aria-label="Pastanaga ${i+1}" aria-pressed="false">${icon('carrot',20)}</button>`).join('')}</div>
    <p class="harvest-instructions">Toca les pastanagues per canviar-les de cistell.</p>
    <div class="harvest-distribution" role="status">${Array.from({length:groups},(_,i)=>`
      <span>${icon('rabbit',19)} Conill ${i+1}: <b>0</b></span>`).join('')}</div>`:
    `<ul class="harvest-loads">${round.crates.map(crate=>`<li>${icon('basket',24)}<span>${crate.name}</span><strong>${crate.amount}</strong></li>`).join('')}</ul>`
  return `<div class="chapter-scene orchard-scene">
    <h3>${round.title}</h3>
    <p>${round.prompt}</p>
    ${visual}
    <div class="chapter-options">${round.options.map(n=>`<button data-action="harvest-answer" data-value="${n}">${n}</button>`).join('')}</div>
    <p class="chapter-feedback" role="status"></p>
    <button class="chapter-exit" data-action="resume">Torna a l’hort</button>
  </div>`
}
