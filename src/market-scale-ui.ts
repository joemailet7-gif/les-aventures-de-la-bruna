import { installPlacementDrag } from './placement-drag'
import { answerSeal } from './answer-seal'
import { balanceDial } from './balance-dial'
import { asset } from './assets'
import { bernatPortraitUrl } from './bernat-model'
import { icon } from './icons'
import {
  marketScaleMatches,
  marketScaleOrder,
  marketStages,
  scaleEmptyLabel,
  type MarketScaleOrder,
} from './market-mission'
import { prepareStorybook, storybookTitle } from './storybook-game'
import './market-mission.css'

const scaleTilt = (target: number, total: number) =>
  Math.max(-13, Math.min(13, (total - target) * 2.1))

const esc = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const leafSprigSvg = `<svg class="market-leaf-sprig" viewBox="0 0 36 16" aria-hidden="true"><path d="M2 12c9-1 19-4 31-9" fill="none" stroke="#6c9a4e" stroke-width="1.8" stroke-linecap="round"/><path d="M9 11c-2-4 1-7 6-7-1 4-3 6-6 7Zm10-2c-1-4 2-7 7-6-1 4-3 6-7 6Zm9-3c-1-3 2-5 6-5-1 3-3 5-6 5Z" fill="#7cb352" stroke="#4f7c37" stroke-width="1"/></svg>`

const pivotLeafSvg = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V8m0 0C6 8 4 5 5 2c4 0 6 2 5 6Zm0 1c4 0 6-3 5-6-3 0-5 2-5 6Z" fill="#7ab34b" stroke="#3c6b29" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`

const miniStallIcon = `<svg class="market-btn-stall" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9 5 4h14l2 5H3Z" fill="#d95344" stroke="#853023" stroke-width="1.3"/><path d="M7 4v5m5-5v5m5-5v5" stroke="#fff3da" stroke-width="2"/><rect x="4.5" y="9" width="15" height="10" rx="1.5" fill="#d8944a" stroke="#7d4a1e" stroke-width="1.3"/><rect x="6.5" y="10.5" width="11" height="4" rx="1" fill="#f7c85c"/><circle cx="9" cy="12.5" r="1.3" fill="#e14138"/><circle cx="12.2" cy="12.5" r="1.3" fill="#77b643"/><circle cx="15.2" cy="12.5" r="1.3" fill="#f08926"/></svg>`

function leftPanMarkup(order: MarketScaleOrder): string {
  const weightText = order.mysteryNote ? '? kg' : `${order.target} kg`
  return `<div class="balance-load market-left-load">
    <img class="market-product-art" src="${asset('illustrat/' + order.product.art)}" alt="${esc(order.product.name)}">
    <span class="market-product-tag">${esc(order.product.name)} · ${weightText}</span>
  </div>`
}

function rightPanMarkup(order: MarketScaleOrder, picks: readonly number[]): string {
  const fixed = order.rightFixed
    ? `<span class="scale-piece is-fixed" title="Pesa fixa">${order.rightFixed}</span>`
    : ''
  const dynamic = picks
    .map(n => `<span class="scale-piece scale-piece-${n}" data-weight-piece="${n}">${n}</span>`)
    .join('')
  const empty = !fixed && !dynamic ? `<span class="scale-empty">${scaleEmptyLabel(order.count)}</span>` : ''
  return `<div class="balance-load balance-weights">${fixed}${dynamic}${empty}</div>`
}

export function mountMarketScale(
  host: HTMLElement,
  step: number,
  variant: number,
  onSubmit: (picks: number[], skipped?: boolean) => boolean,
  onClose: () => void,
  _continuing = false,
) {
  prepareStorybook(host, 'scale')
  host.classList.add('market-scale-game')

  const order = marketScaleOrder(step, variant)
  const stage = marketStages[order.stage]
  let picks: number[] = []
  let showHint = false
  let complete = false
  let feedback = ''
  let previousTilt = scaleTilt(order.target, order.rightFixed ?? 0)
  let scaleChanged = false
  let timer: number | undefined

  const cleanupTimer = () => {
    if (timer !== undefined) {
      window.clearTimeout(timer)
      timer = undefined
    }
  }

  function render() {
    const rightTotal = picks.reduce((sum, n) => sum + n, order.rightFixed ?? 0)
    const tilt = scaleTilt(order.target, rightTotal)
    const balanced = rightTotal === order.target && picks.length === order.count
    const reading = balanced
      ? '✨ Equilibrada!'
      : picks.length < order.count && rightTotal === order.target
        ? `Completa els ${order.count} pesos`
        : rightTotal < order.target
          ? 'Pesa més la comanda'
          : 'Pesen massa els pesos'

    const dots = [0, 1, 2]
      .map(i => {
        const cls =
          i < order.round ? 'is-done' : i === order.round ? 'is-active' : ''
        return `<span class="market-dot ${cls}" aria-label="Comanda ${i + 1} de 3">${i < order.round ? '✓' : i + 1}</span>`
      })
      .join('')

    host.innerHTML = `
      ${storybookTitle(order.product.icon, step===0?'Comanda de fruita':order.title, `${stage.title} · Comanda ${order.round + 1} de 3`)}
      <section class="storybook-board">
        <details class="market-merchant-details"><summary data-compact-info>Comanda del comerciant</summary><div class="market-stage-banner">
          <img class="market-merchant-avatar" src="${bernatPortraitUrl()}" alt="En Josep">
          <div class="market-banner-copy">
            <div class="market-banner-top">
              <span class="market-mode-pill">${esc(order.modeLabel)}</span>
            </div>
            <p class="market-merchant-note">${esc(order.merchantNote)}</p>
          </div>
          <div class="market-order-dots">${dots}</div>
        </div></details>

        <div class="storybook-inset scale-question">
          <span class="market-rays is-left" aria-hidden="true"></span>
          <span>${esc(step===0?`Equilibra ${order.target} kg amb ${order.count} pesos.`:order.prompt)}${
            order.mysteryNote ? ` <span class="market-mystery-inline">${esc(order.mysteryNote)}</span>` : ''
          }</span>
          <span class="market-rays is-right" aria-hidden="true"></span>
        </div>

        <div class="balance-illustration"><div class="balance-scene ${scaleChanged ? 'is-moving' : ''} ${balanced ? 'is-balanced' : ''}" role="img"
          aria-label="${esc(order.product.name)}: ${order.mysteryNote ? 'pes misteriós' : `${order.target} quilos`}. ${reading}">
          ${balanced || picks.length > 0 ? `<div class="balance-badge">${reading}</div>` : ''}
          <div class="balance-base"></div>
          <div class="balance-column">${balanceDial(previousTilt,tilt)}</div>
          <div class="balance-beam" style="--tilt-before:${previousTilt}deg;--tilt-after:${tilt}deg">
            <div class="balance-arm"></div>
            <div class="balance-pivot">${pivotLeafSvg}</div>
            <div class="balance-pan balance-left" style="--pan-before:${-previousTilt}deg;--pan-after:${-tilt}deg">
              <div class="balance-string"></div>
              ${leftPanMarkup(order)}
              <div class="balance-dish"></div>
            </div>
            <div class="balance-pan balance-right" style="--pan-before:${-previousTilt}deg;--pan-after:${-tilt}deg">
              <div class="balance-string"></div>
              ${rightPanMarkup(order, picks)}
              <div class="balance-dish"></div>
            </div>
          </div>
        </div>

        <div class="balance-reading" aria-live="polite">
          <strong>${picks.length}/${order.count} pesos</strong>
        </div></div>

        <div class="scale-tools">
          <div class="market-scale-helpers">
            <p class="lab-hint">Toca els pesos o arrossega’ls al plat de la balança.</p>
            <button type="button" class="market-hint-btn" data-market-scale="hint" aria-expanded="${showHint}">
              💡 ${showHint ? 'Amaga pista' : 'Pista'}
            </button>
          </div>
          ${showHint ? `<p class="market-hint-box">${esc(order.hint)}</p>` : ''}
          <div class="weight-tray">
            ${order.stock
              .map(n => {
                const pressed = picks.includes(n)
                return `<button type="button" class="weight-button" data-market-scale="weight" data-value="${n}"
                  aria-pressed="${pressed}" aria-label="${pressed ? 'Treu' : 'Afegeix'} ${n} quilos">
                  <span>${n}</span><small>kg</small>
                </button>`
              })
              .join('')}
          </div>
        </div>
      </section>
      <p class="storybook-feedback" role="status">${esc(feedback)}</p>
      <footer class="lab-actions storybook-actions">
        <button type="button" class="lab-btn market-exit-btn" data-market-scale="exit">
          ${miniStallIcon}<span class="storybook-arrow">${icon('back', 16)}</span><span>Torna al mercat</span>
        </button>
        ${complete
          ? answerSeal('storybook-done', 'stamped')
          : `<button type="button" class="lab-btn market-check-btn ${balanced ? 'is-ready' : ''}" data-market-scale="check" ${picks.length !== order.count ? 'disabled' : ''}>
              <span class="market-check-glyph" aria-hidden="true">✓</span><span>Comprova</span>
            </button>`}
        <button type="button" class="lab-btn market-reset-btn" data-market-scale="reset">
          <span aria-hidden="true">↻</span><span>Neteja</span>
        </button>
      </footer>
      ${complete
        ? ''
        : `<div class="market-skip-row">
            ${leafSprigSvg}
            <button type="button" class="trial-skip market-skip-btn" data-lab="skip">Salta la prova »</button>
            <span class="market-sprig-flip">${leafSprigSvg}</span>
          </div>`}
    `
    previousTilt = tilt
    scaleChanged = false
  }

  installPlacementDrag(host,[
    {source:'[data-market-scale="weight"]',target:'.balance-right',
     canStart:source=>!complete&&source.getAttribute('aria-pressed')!=='true',
     drop:source=>source.click()},
    {source:'[data-weight-piece]',target:'.weight-tray',canStart:()=>!complete,
     drop:source=>host.querySelector<HTMLButtonElement>(`[data-market-scale="weight"][data-value="${Number(source.dataset.weightPiece)}"]`)?.click()}
  ])
  host.onclick = event => {
    const target = event.target as HTMLElement
    const skipBtn = target.closest<HTMLElement>('[data-lab="skip"]')
    if (skipBtn && !complete) {
      cleanupTimer()
      complete = true
      feedback = 'Comanda preparada!'
      render()
      onSubmit(picks, true)
      return
    }
    const button = target.closest<HTMLElement>('[data-market-scale]')
    if (!button || complete) return
    const action = button.dataset.marketScale
    if (action === 'exit') {
      cleanupTimer()
      onClose()
      return
    }
    if (action === 'hint') {
      showHint = !showHint
      render()
      return
    }
    if (action === 'reset') {
      picks = []
      feedback = ''
      scaleChanged = true
      render()
      return
    }
    if (action === 'weight') {
      const value = Number(button.dataset.value)
      if (!Number.isInteger(value) || !order.stock.includes(value)) return
      if (picks.includes(value)) {
        picks = picks.filter(n => n !== value)
        feedback = ''
        scaleChanged = true
        render()
        return
      }
      if (picks.length >= order.count) {
        feedback = `Ja has triat ${order.count} pesos. Toca’n un per canviar-lo.`
        render()
        return
      }
      picks = [...picks, value]
      feedback = ''
      scaleChanged = true
      render()
      return
    }
    if (action === 'check') {
      if (picks.length !== order.count) {
        feedback = `Cal posar-hi exactament ${order.count} pesos.`
        render()
        return
      }
      if (!marketScaleMatches(order, picks)) {
        onSubmit(picks, false)
        const rightTotal = picks.reduce((a, b) => a + b, order.rightFixed ?? 0)
        feedback =
          rightTotal < order.target
            ? 'Encara hi falta pes al plat dret. Prova una altra combinació!'
            : 'Pesa una mica massa. Canvia algun pes i torna-ho a provar!'
        render()
        return
      }
      if (!onSubmit(picks, false)) return
      cleanupTimer()
      complete = true
      feedback = 'Molt bé! Comanda equilibrada!'
      render()
    }
  }

  render()
}
