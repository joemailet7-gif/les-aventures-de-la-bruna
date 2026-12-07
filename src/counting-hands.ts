import type { Activity } from './math'

const fingers=[
  'M21 36 12 27Q5 23 6 30L18 48Z',
  'M21 33V14a4 4 0 0 1 8 0v19Z',
  'M29 31V8a4 4 0 0 1 8 0v23Z',
  'M37 32V12a4 4 0 0 1 8 0v20Z',
  'M45 37V21a4 4 0 0 1 8 0v16Z',
]
export function countingHands({from,change,operation}:Activity['model']){
  const total=from+(operation==='+'?change:0)
  const label=operation==='+'?`${from} dits i ${change} dits més`:
    `${from} dits, amb els últims ${change} delineats amb traç discontinu`
  const hands=Array.from({length:Math.ceil(total/5)},(_,hand)=>{
    const paths=fingers.map((path,digit)=>{
      const index=hand*5+digit
      const tone=index>=total?'spare':index>=from?'added':operation==='-'&&index>=from-change?'removed':'counted'
      return `<path class="${tone}" d="${path}"/>`
    }).join('')
    return `<svg viewBox="0 0 60 60" width="53" height="53" aria-hidden="true">${paths}<path class="palm" d="M18 31h35v9q0 15-17 15-16 0-18-15Z"/></svg>`
  }).join('')
  return `<div class="counting-hands" role="img" aria-label="${label}">${hands}</div>`
}
