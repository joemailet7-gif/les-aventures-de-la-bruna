import { asset } from './assets'
// Preus i denominacions en cèntims per sumar els imports exactament.
export const market=[
  {goods:[{name:'Poma',symbol:'apple',price:450}],wallet:[10,20,50,200,200,500]},
  {goods:[{name:'Pa',symbol:'bread',price:300},{name:'Mel',symbol:'honey',price:400}],wallet:[5,100,200,200,500]},
  {goods:[{name:'Poma',symbol:'apple',price:200},{name:'Pa',symbol:'bread',price:300},{name:'Mel',symbol:'honey',price:500}],wallet:[50,100,200,200,500,500]},
  {goods:[{name:'Pera',symbol:'apple',price:650},{name:'Pa',symbol:'bread',price:300}],wallet:[50,100,200,200,500,500]},
  {goods:[{name:'Pa',symbol:'bread',price:620},{name:'Mel',symbol:'honey',price:700}],wallet:[20,50,100,200,500]},
  {goods:[{name:'Poma',symbol:'apple',price:500},{name:'Pa',symbol:'bread',price:450},{name:'Mel',symbol:'honey',price:700}],wallet:[50,100,200,500,500,500]},
] as const

const marketPriceCents=(index:number)=>market[index].goods.reduce((total,item)=>total+item.price,0)
export const marketPrice=(index:number)=>marketPriceCents(index)/100

export function marketTarget(index:number) {
  const price=marketPriceCents(index)
  if(index===4)return (price-1000)/100
  if(index===5)return (2000-price)/100
  return price/100
}
export function marketInstruction(index:number){
  if(index===4)return 'Tens 10 euros i vols comprar aquests productes. Posa al platet les monedes que et falten.'
  if(index===5)return 'Pagues aquests productes amb 20 euros. Posa al platet les monedes que t’han de tornar.'
  return 'Paga l’import exacte: '+marketAmount(marketTarget(index))+'.'
}
export function marketPayment(index:number,selected:ReadonlySet<number>) {
  const paid=market[index].wallet.filter((_,id)=>selected.has(id))
  return {
    total:paid.reduce((total,value)=>total+value,0)/100,
    breakdown:paid.map(marketDenomination).join(' + '),
  }
}

export function paymentTotal(index:number,selected:ReadonlySet<number>) {
  return marketPayment(index,selected).total
}

export function marketHint(index:number,total:number,attempts=1) {
  const price=marketPrice(index),target=marketTarget(index)
  const parts=market[index].goods.map(item=>marketAmount(item.price/100)).join(' + ')
  if(attempts<=1){
    if(index===4)return 'Primer suma els preus. Després compara el total amb els 10 euros que ja tens.'
    if(index===5)return 'Primer suma els preus. Després compta des del total fins als 20 euros amb què pagues.'
    return market[index].goods.length>1?'Primer suma els preus dels productes. Després compara el resultat amb el platet.':'Mira el preu del producte i suma els diners que has posat al platet.'
  }
  const direction=total<target?'Al platet encara en falten.':'Al platet n’hi ha de més.'
  if(index===4)return `Els productes valen ${parts} = ${marketAmount(price)}. Compta des de 10 € fins a ${marketAmount(price)}. ${direction}`
  if(index===5)return `Els productes valen ${parts} = ${marketAmount(price)}. Compta des de ${marketAmount(price)} fins a 20 €. ${direction}`
  return `El preu és ${parts}${market[index].goods.length>1?' = '+marketAmount(price):''}. ${direction}`
}

export const marketAmount=(value:number)=>value.toFixed(2).replace('.',',')+' €'

export const marketDenomination=(cents:number)=>cents<100?`${cents} c`:`${cents/100} €`

function marketCoins(index:number) {
  return market[index].wallet.map((value,id)=>{
    const banknote=value>=500, change=value<100
    const amount=change?value:value/100
    const denomination=banknote?`un bitllet de ${amount} euros`:change?`una moneda de ${amount} cèntims`:
      amount===1?'una moneda d’1 euro':'una moneda de 2 euros'
    const style=banknote?'banknote':change?'cents':'euros'
    return `<button type="button" data-action="coin" data-value="${id}" class="market-coin market-${style}" data-amount="${value}" aria-pressed="false" aria-label="${denomination}"><span class="market-money-face" aria-hidden="true"><span>${amount}<small>${change?'c':'€'}</small></span></span></button>`
  }).join('')
}

export function marketPage(index:number) {
  return `<div class="chapter-scene forest-market">
    <div class="market-awning" aria-hidden="true"></div>
    <p>${marketInstruction(index)}</p>
    <ul class="market-goods" data-products="${market[index].goods.length}">${market[index].goods.map(item=>`<li>
      <span class="market-product ${item.symbol}" aria-hidden="true"><img class="market-product-art" src="${asset('illustrat/'+(item.name==='Pera'?'field-pera.webp':item.symbol==='apple'?'field-poma.webp':item.symbol==='bread'?'field-pa.webp':'field-mel.webp'))}" alt="" draggable="false"></span>
      <strong>${item.name}</strong><small>${marketAmount(item.price/100)}</small></li>`).join('')}</ul>
    <div class="market-tray" aria-label="Bossa: toca una moneda o arrossega-la aquí"><span>A la bossa</span><strong class="market-total" aria-live="polite">${marketAmount(0)}</strong><small class="market-breakdown" aria-hidden="true" hidden></small></div>
    <div class="market-coins" aria-label="Diners per pagar">${marketCoins(index)}</div>
    <p class="chapter-feedback" role="status"></p>
    <button class="chapter-exit" data-action="resume">Torna al camí</button>
  </div>`
}
