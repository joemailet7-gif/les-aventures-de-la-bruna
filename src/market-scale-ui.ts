import { answerSeal } from './answer-seal'
import { asset } from './assets'
import { icon } from './icons'
import {
  marketScaleMatches,
  marketScaleOrder,
  marketStages,
  type MarketScaleOrder,
} from './market-mission'
import { prepareStorybook, storybookTitle, trialSkipButton } from './storybook-game'
import './market-mission.css'

const scaleTilt = (target: number, total: number) =>
  Math.max(-13, Math.min(13, (total - target) * 2.1))

const esc = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function leftPanMarkup(order: MarketScaleOrder): string {
  const chips = order.items
    .map(
      item =>
        `<span class="market-item-chip" title="${esc(item.name)} (${item.weight} kg)" aria-label="${esc(item.name)} ${item.weight} kg">${item.icon}${
          order.mysteryNote ? ' <i>?</i>' : ` <span>${item.weight}kg</span>`
        }</span>`,
    )
    .join('')
  const removed = order.removed
    ? `<span class="market-item-chip is-removed" title="${esc(order.removed.name)}">−${order.removed.weight}${order.removed.icon}</span>`
    : ''
  const totalText = order.mysteryNote ? 'Sac = ?' : `${order.target} kg`
  return `<div class="balance-load"><div class="market-left-items">${chips}${removed}</div><b>${totalText}</b></div>`
}

function rightPanMarkup(order: MarketScaleOrder, picks: readonly number[]): string {
  const fixed = order.rightFixed
    ? `<span class="scale-piece is-fixed" title="Pesa fixa">${order.rightFixed}</span>`
    : ''
  const dynamic = picks
    .map(n => `<span class="scale-piece scale-piece-${n}">${n}</span>`)
    .join('')
  const empty = !fixed && !dynamic ? '<span class="scale-empty">Afegeix peses</span>' : ''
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
  const stageIcons = ['🍎', '🥕', '🛒'] as const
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
        ? `Falta completar les ${order.count} peses`
        : rightTotal < order.target
          ? 'Pesa més la comanda'
          : 'Pesen massa les peses'

    const dots = [0, 1, 2]
      .map(i => {
        const cls =
          i < order.round ? 'is-done' : i === order.round ? 'is-active' : ''
        return `<span class="market-dot ${cls}" aria-label="Comanda ${i + 1} de 3">${i < order.round ? '✓' : i + 1}</span>`
      })
      .join('')

    const countSummary = order.rightFixed
      ? `${order.rightFixed} + ${picks.reduce((a, b) => a + b, 0)} = ${rightTotal} kg`
      : `${rightTotal} kg`

    host.innerHTML = `
      ${storybookTitle(stageIcons[order.stage], order.title, `${stage.title} · Comanda ${order.round + 1} de 3`)}
      <section class="storybook-board">
        <div class="market-stage-banner">
          <img class="market-merchant-avatar" src="${asset('illustrat/shop-keeper-teixo.webp')}" alt="En Bernat">
          <div class="market-banner-copy">
            <div class="market-banner-top">
              <span class="market-mode-pill">${esc(order.modeLabel)}</span>
            </div>
            <p class="market-merchant-note">«${esc(order.merchantNote)}»</p>
          </div>
          <div class="market-order-dots">${dots}</div>
        </div>

        <p class="storybook-inset scale-question">${esc(order.prompt)}${
          order.mysteryNote ? ` <span class="market-mystery-inline">${esc(order.mysteryNote)}</span>` : ''
        }</p>

        <div class="balance-scene ${scaleChanged ? 'is-moving' : ''} ${balanced ? 'is-balanced' : ''}" role="img"
          aria-label="Comanda de ${order.mysteryNote ? 'pes misteriós' : `${order.target} quilos`}. Plat dret: ${rightTotal} quilos. ${reading}">
          <div class="balance-badge">${reading}</div>
          <div class="balance-base"></div>
          <div class="balance-column"></div>
          <div class="balance-beam" style="--tilt-before:${previousTilt}deg;--tilt-after:${tilt}deg">
            <div class="balance-arm"></div>
            <div class="balance-pivot"></div>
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
          Plat dret: <strong>${countSummary}</strong> <span>·</span> ${picks.length}/${order.count} peses
        </div>

        <div class="scale-tools">
          <div class="market-scale-helpers">
            <p class="lab-hint">Toca les peses per posar-les o treure-les.</p>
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
        <button type="button" class="lab-btn" data-market-scale="exit">
          <span class="storybook-arrow">${icon('back', 22)}</span><span>Torna al mercat</span>
        </button>
        ${complete ? answerSeal('storybook-done', 'stamped') : `<button type="button" class="lab-btn market-check-btn" data-market-scale="check" ${picks.length !== order.count ? 'disabled' : ''}>Comprova</button>`}
        <button type="button" class="lab-btn" data-market-scale="reset">↶ Neteja</button>
      </footer>
      ${complete ? '' : trialSkipButton('data-lab')}
    `
    previousTilt = tilt
    scaleChanged = false
  }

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
        feedback = `Ja has triat ${order.count} peses. Toca’n una per canviar-la.`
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
        feedback = `Cal posar-hi exactament ${order.count} peses.`
        render()
        return
      }
      if (!marketScaleMatches(order, picks)) {
        onSubmit(picks, false)
        const rightTotal = picks.reduce((a, b) => a + b, order.rightFixed ?? 0)
        feedback =
          rightTotal < order.target
            ? 'Encara hi falta pes al plat dret. Prova una altra combinació!'
            : 'Pesa una mica massa. Canvia alguna peça i torna-ho a provar!'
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
