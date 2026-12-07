export type ActivityKind = 'comptar'|'reconèixer'|'comparar'|'ordenar'|'sèries'|'suma'|'resta'|
  'desenes'|'formes'|'lògica'|'problema'|'diners'|'hores'

export interface Activity {
  id: string
  kind: ActivityKind
  prompt: string
  answer: number
  options: readonly number[]
  hint: string
  model: { from:number; change:number; operation:'+'|'-' }
}

function problem(id:string,kind:ActivityKind,prompt:string,from:number,change:number,operation:'+'|'-',position:number):Activity {
  const answer=operation==='+'?from+change:from-change
  const options=[answer-1,answer+1]
  options.splice(position,0,answer)
  const hint=operation==='+'?`Comença amb ${from} dits i afegeix-n’hi ${change}.`:`Comença amb ${from} dits i abaixa’n ${change}.`
  return {id,kind,prompt,answer,options,hint,model:{from,change,operation}}
}

const extraBridge=[
  problem('fusta-4','suma','8 + 6 = ?',8,6,'+',2),
  problem('fusta-5','resta','16 − 9 = ?',16,9,'-',0),
  problem('fusta-6','problema','La Bruna troba 6 taulons al camí i 7 més vora el riu. Quants en té?',6,7,'+',1),
  problem('fusta-7','problema','Hi ha 18 taulons. En fem servir 8. Quants en queden?',18,8,'-',2),
] as const
const extraSupport=[
  problem('fusta-4','suma','6 + 3 = ?',6,3,'+',2),
  problem('fusta-5','resta','12 − 4 = ?',12,4,'-',0),
  problem('fusta-6','problema','La Bruna troba 4 taulons al camí i 5 més vora el riu. Quants en té?',4,5,'+',1),
  problem('fusta-7','problema','Hi ha 10 taulons. En fem servir 4. Quants en queden?',10,4,'-',2),
] as const

const bridge: readonly Activity[] = [
  {id:'fusta-1',kind:'suma',prompt:'7 + 5 = ?',answer:12,options:[11,12,13],
   hint:'Comença amb 7. Afegeix-hi 5 dits, un per un.',model:{from:7,change:5,operation:'+'}},
  {id:'fusta-2',kind:'resta',prompt:'14 − 6 = ?',answer:8,options:[9,7,8],
   hint:'Comença amb 14. Abaixa’n 6 i compta els que queden.',model:{from:14,change:6,operation:'-'}},
  {id:'fusta-3',kind:'problema',prompt:'Tens 8 pomes i en trobes 4 més. Quantes en tens?',answer:12,options:[12,10,11],
   hint:'Ajunta les 8 pomes que tens i les 4 que has trobat.',model:{from:8,change:4,operation:'+'}},
  ...extraBridge,
]

const support: readonly Activity[] = [
  bridge[0],
  {id:'fusta-2',kind:'resta',prompt:'10 − 3 = ?',answer:7,options:[8,6,7],
   hint:'Comença amb 10. Abaixa’n 3 i compta els que queden.',model:{from:10,change:3,operation:'-'}},
  {id:'fusta-3',kind:'problema',prompt:'Tens 5 pomes i en trobes 3 més. Quantes en tens?',answer:8,options:[8,7,9],
   hint:'Ajunta les 5 pomes que tens i les 3 que has trobat.',model:{from:5,change:3,operation:'+'}},
  ...extraSupport,
]

export const challengeCount = bridge.length
export function activityAt(index:number,guided:boolean,variant=0) {
  const original=(guided?support:bridge)[index]
  if(!variant)return original
  const [first,second]=variants[index][(variant+index-1)%variants[index].length]
  const operation=original.model.operation
  const from=guided?Math.max(operation==='-'?8:4,first-2):first
  const change=guided?Math.max(2,second-1):second
  let prompt=`${from} ${operation==='+'?'+':'−'} ${change} = ?`
  if(index===2)prompt=`Tens ${from} pomes i en trobes ${change} més. Quantes en tens?`
  if(index===5)prompt=`La Bruna troba ${from} taulons al camí i ${change} més vora el riu. Quants en té?`
  if(index===6)prompt=`Hi ha ${from} taulons. En fem servir ${change}. Quants en queden?`
  return problem(original.id,original.kind,prompt,from,change,operation,(variant+index)%3)
}

const alternate=(from:number,change:number)=>[from,change] as const
const variants=[
  [alternate(7,3),alternate(6,5),alternate(8,4),alternate(9,4),alternate(6,7)],
  [alternate(13,5),alternate(15,7),alternate(14,5),alternate(16,6),alternate(12,5)],
  [alternate(7,3),alternate(6,4),alternate(9,4),alternate(5,6),alternate(8,5)],
  [alternate(7,6),alternate(8,5),alternate(9,6),alternate(6,6),alternate(8,7)],
  [alternate(15,8),alternate(17,8),alternate(18,9),alternate(16,7),alternate(15,6)],
  [alternate(7,7),alternate(7,5),alternate(8,5),alternate(9,5),alternate(7,6)],
  [alternate(17,7),alternate(19,8),alternate(16,6),alternate(18,7),alternate(17,9)],
] as const
export const variantCount=variants[0].length+1
