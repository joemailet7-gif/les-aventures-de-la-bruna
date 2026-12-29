import { icon } from './icons'

export type SealState = 'waiting' | 'ready' | 'retry' | 'stamped'

export function answerSeal(action:string,state:SealState,locked=false) {
  const stamped=state==='stamped'
  const inactive=state==='waiting'||stamped||locked
  return `<button type="button" class="answer-seal" data-action="${action}" data-seal-state="${state}"${inactive?' disabled':''}>
    <span class="seal-face" aria-hidden="true">${icon('check',29)}</span>
    <span class="seal-label">${stamped?'Ben fet!':'Comprova la resposta'}</span>
  </button>`
}

/** Mateix segell per als jocs independents del laboratori. */
export function labAnswerSeal(attribute:'data-lab'|'data-special') {
  return `<button type="button" class="answer-seal" ${attribute}="check" data-seal-state="ready"><span class="seal-face" aria-hidden="true">${icon('check',29)}</span><span class="seal-label">Comprova la resposta</span></button>`
}
