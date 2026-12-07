export const basketRounds = [
  { title:'Sis aglans per al berenar', instruction:'Posa exactament 6 aglans al cistell.', stock:8, targets:[6],
    hint:'Si en sobren, toca els del cistell per tornar-los a la reserva.' },
  { title:'Quin cistell en té més?', instruction:'Posa 3 aglans al cistell marró i 5 al cistell blau.', stock:8, targets:[3,5],
    hint:'Compta cada cistell per separat. El blau ha de tenir dos aglans més que el marró.' },
  { title:'Un berenar per a cadascú', instruction:'Reparteix els 8 aglans a parts iguals entre els dos cistells.', stock:8, targets:[4,4],
    hint:'Posa un aglà al marró i un al blau, per torns, fins que no en quedi cap a la reserva.' },
  {title:'Aglans per al rebost',instruction:'Posa exactament 9 aglans al cistell.',stock:11,targets:[9],
    hint:'Compta els aglans del cistell. N’han de sobrar dos a la reserva.'},
  {title:'Dos cistells, mides diferents',instruction:'Posa 7 aglans al marró i 4 al blau.',stock:11,targets:[7,4],
    hint:'Comença pel marró. El blau ha de tenir tres aglans menys.'},
  {title:'Dos berenars iguals',instruction:'Reparteix els 10 aglans a parts iguals.',stock:10,targets:[5,5],
    hint:'Posa un aglà a cada cistell per torns, fins que s’acabin.'},
] as const

export function basketCounts(placements:readonly number[],size:number) {
  const counts=Array<number>(size).fill(0)
  for(const basket of placements) if(basket>=0 && basket<size) counts[basket]++
  return counts
}

export function basketsReady(index:number,placements:readonly number[]) {
  const round=basketRounds[index]
  // Single baskets can leave a reserve. Shared baskets use the whole stock.
  return round.targets.length===1?placements.some(value=>value===0):placements.every(value=>value>=0)
}

export function basketsMatch(index:number, placements:readonly number[]) {
  const round=basketRounds[index]
  if(!round || placements.length!==round.stock || placements.some(value=>!Number.isInteger(value) || value< -1 || value>=round.targets.length)) return false
  const counts=basketCounts(placements,round.targets.length)
  return round.targets.every((target,i)=>counts[i]===target)
}
