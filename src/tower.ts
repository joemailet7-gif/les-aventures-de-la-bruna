const blocks=[
  {name:'Vermell · base ampla',color:'terracotta',width:156},
  {name:'Verd',color:'jade',width:132},
  {name:'Groc',color:'honey',width:110},
  {name:'Blau',color:'blue',width:92},
  {name:'Lila · pis estret',color:'plum',width:72},
  {name:'Teulada',color:'roof',width:74},
] as const

export const towerSize=blocks.length

export function towerRound(index:number,variant:number) {
  const base=6+variant
  const target=base+7
  const paired=4+variant
  return [
    {prompt:'L’Abril i l’Aina busquen una base ben ampla. Quina peça han de triar?',options:[2,0,1],answer:0,hint:'Busca la peça que ocupa més espai d’esquerra a dreta.',pieces:true},
    {prompt:'L’Aina proposa vermell, verd, groc… i tornar a començar. Quin bloc falta al final?',options:[0,2,1],answer:1,hint:'Repeteix els tres primers colors en el mateix ordre.',pattern:true},
    {prompt:`La torre fa ${base} cm. Hi afegim un bloc de 4 cm i després un de 3 cm. Quant farà?`,options:[target,target-1,target+1],answer:target,hint:`Comença a ${base}. Suma 4 i després suma 3.`,unit:' cm'},
    {prompt:`Tenim ${paired*2+2} blocs. En guardem 2 i repartim la resta per igual en dues caixes. Quants blocs hi haurà a cada caixa?`,options:[paired-1,paired+1,paired],answer:paired,hint:`Primer treu-ne 2. Després reparteix els ${paired*2} blocs que queden en dues parts iguals.`,unit:' blocs'},
    {prompt:'La torre s’estreny a cada pis. Quina peça pots posar damunt del bloc blau?',options:[1,4,0],answer:4,hint:'Mira l’amplada del bloc blau. El següent ha de ser més estret.',pieces:true},
    {prompt:'Falta una teulada amb una sola punta que miri cap amunt. Quina encaixa amb el dibuix?',options:[3,0,5],answer:5,hint:'La teulada ha de tenir un cim en forma de triangle.',pieces:true,outline:true},
  ][index]
}

function block(i:number) {
  const piece=blocks[i]
  return `<i class="tower-piece ${piece.color}" style="--piece-width:${piece.width}px" aria-hidden="true"></i>`
}

export function towerStack(count:number,outline=false) {
  const pieces=blocks.slice(0,count)
  const drawn=pieces.map((_,i)=>`<span style="--delay:${i*140}ms">${block(i)}</span>`).join('')
  return `<div class="tower-stack" role="img" aria-label="${pieces.length?`Torre amb ${count} peces. ${pieces.map(p=>p.name).join(', ')}.`:'Base de la torre buida.'}">${drawn}${outline?`<span class="tower-template">${block(5)}</span>`:''}</div>`
}

export function towerOption(round:ReturnType<typeof towerRound>,n:number) {
  if(round.pieces||round.pattern)return n===5?'Triangle':round.outline?n===3?'Rectangle blau':'Rectangle vermell':blocks[n].name.split(' · ')[0]
  return `${n}${round.unit}`
}

export function towerPage(index:number,variant:number) {
  const round=towerRound(index,variant)
  return `<div class="chapter-scene tower-scene">
    <p>${round.prompt}</p>
    <div class="tower-stage">${towerStack(index,round.outline)}</div>
    ${round.pattern?`<div class="tower-pattern" aria-label="Vermell, verd, groc, vermell, falta una peça.">${[0,1,2,0].map(block).join('')}<b>?</b></div>`:''}
    <div class="chapter-options tower-answers">
      ${round.options.map(n=>`<button type="button" data-action="tower-answer" data-value="${n}">${round.pieces||round.pattern?`${block(n)}<span>${towerOption(round,n)}</span>` :towerOption(round,n)}</button>`).join('')}
    </div>
    <p class="chapter-feedback" role="status"></p><button class="chapter-exit" data-action="resume">Torna al camí</button>
  </div>`
}
