import { clampMissionCount, type DialogueLine, type MissionStageInfo } from './mission-system'
import { sceneWidth } from './scenes-25d'

export type MarketSpeaker = 'Bruna' | 'Roc' | 'Comerciant'
export type MarketLine = DialogueLine<MarketSpeaker>
export type MarketStageId = 'fruites' | 'verdures' | 'carro'

export interface MarketMissionState {
  welcomed: boolean
  solved: number
  cartStage: 0 | 1 | 2 | 3
  clueSeen: boolean
  bookUnlocked: boolean
}

export interface MarketOrderProduct {
  readonly icon: string
  readonly name: string
  readonly art: string
}

export interface MarketScaleOrder {
  readonly step: number
  readonly stage: 0 | 1 | 2
  readonly round: 0 | 1 | 2
  readonly modeLabel: string
  readonly title: string
  readonly merchantNote: string
  readonly prompt: string
  readonly hint: string
  readonly product: MarketOrderProduct
  readonly mysteryNote?: string
  readonly rightFixed?: number
  readonly target: number
  readonly count: number
  readonly stock: readonly number[]
}

export const marketMissionTitle = 'El carregament del mercat'
export const marketSteps = 9

export const marketWorld = (u: number, v: number): readonly [number, number] => [
  (u - 0.5) * sceneWidth,
  (v - 0.5) * sceneWidth,
]

export const marketCartPos = marketWorld(665 / 1254, 248 / 1254)
export const marketExitPos = marketWorld(585 / 1254, 175 / 1254)
export const marketEntrancePos = [0, 5.2] as const

export const marketStages: readonly MissionStageInfo<MarketStageId>[] = [
  { id: 'fruites', title: 'La parada de les fruites', steps: 3, point: marketWorld(726 / 1254, 776 / 1254) },
  { id: 'verdures', title: 'La parada de les verdures', steps: 3, point: marketWorld(495 / 1254, 616 / 1254) },
  { id: 'carro', title: 'El carro del mercat', steps: 3, point: marketWorld(736 / 1254, 422 / 1254) },
]

export function marketLegacySteps(solved: number): number {
  const clean = clampMissionCount(solved, marketSteps)
  if (clean >= marketSteps) return 6
  return Math.min(5, Math.floor((clean * 6) / marketSteps))
}

export function adventureMarket(saved: unknown, legacyMarketCount: number): MarketMissionState {
  const candidate = saved && typeof saved === 'object' ? (saved as Partial<MarketMissionState>) : undefined
  if (candidate && typeof candidate.solved === 'number') {
    const solved = clampMissionCount(candidate.solved, marketSteps)
    const stage = Math.min(3, Math.floor(solved / 3)) as 0 | 1 | 2 | 3
    return {
      welcomed: candidate.welcomed === true || solved > 0,
      solved,
      cartStage: stage,
      clueSeen: candidate.clueSeen === true && solved === marketSteps,
      bookUnlocked: candidate.bookUnlocked === true && solved === marketSteps,
    }
  }
  const doneLegacy = legacyMarketCount >= 6
  const solved = doneLegacy ? marketSteps : Math.min(8, Math.floor((Math.max(0, legacyMarketCount) * 3) / 2))
  const cartStage = Math.min(3, Math.floor(solved / 3)) as 0 | 1 | 2 | 3
  return {
    welcomed: solved > 0,
    solved,
    cartStage,
    clueSeen: doneLegacy,
    bookUnlocked: doneLegacy,
  }
}

export const marketArrival: readonly MarketLine[] = [
  ['Comerciant', 'Bon dia, viatgers! Tinc el carro buit aquí davant la parada de les fruites i encara l’he de carregar per a tot el mercat.'],
  ['Roc', 'Soc en Roc, i ella és la Bruna! Busquem la meva amiga Gla, una esquirola. L’heu vista per aquí?'],
  ['Comerciant', 'Una esquirola, dius? Ara que ho preguntes, aquest matí n’he vist passar una... Deixa’m fer memòria.'],
  ['Bruna', 'Si vols, t’ajudem a pesar les comandes mentre anem carregant el carro de parada en parada!'],
  ['Comerciant', 'Quina alegria! Soc en Josep. Comencem aquí a la parada de les fruites; quan els cistells siguin al carro, el portaré fins a la parada de les verdures!'],
]

export const marketAfterFruits: readonly MarketLine[] = [
  ['Comerciant', 'Mira quin goig fa el carro davant la parada de les verdures amb tots els cistells de fruita ben col·locats!'],
  ['Roc', 'T’has recordat de cap detall més sobre l’esquirola?'],
  ['Comerciant', 'Sí! Portava un cistellet petit i es va quedar mirant les verdures fresques abans de continuar. Carreguem les verdures i seguim cap a l’última parada!'],
]

export const marketAfterVeggies: readonly MarketLine[] = [
  ['Comerciant', 'Brillant! Ja som a l’última parada del mercat i totes les caixes de verdures han quedat endreçades al carro.'],
  ['Bruna', 'Només ens queden els sacs i les últimes comandes per acabar de carregar el carro, oi?'],
  ['Comerciant', 'Exacte! Omplim-lo del tot aquí i et diré cap on va tirar l’esquirola.'],
]

export const marketEnding: readonly MarketLine[] = [
  ['Comerciant', 'Carregament complet! Sense vosaltres hauria trigat tot el matí!'],
  ['Roc', 'Ara que el carro és ple... recordes cap on va anar la Gla?'],
  ['Comerciant', 'I tant! Duia un cistell ple d’aglans i ha pujat pel camí del nord, cap a l’hort dels conills.'],
  ['Bruna', 'Gràcies, Josep! Som-hi, Roc, les cuques de llum ja ens assenyalen la sortida!'],
]

const orders: readonly (readonly [
  Omit<MarketScaleOrder, 'step' | 'stage' | 'round'>,
  Omit<MarketScaleOrder, 'step' | 'stage' | 'round'>,
  Omit<MarketScaleOrder, 'step' | 'stage' | 'round'>,
])[] = [
  // Etapa 1 — La parada de les fruites (1 producte per comanda, 2 o 3 pesos)
  [
    {
      modeLabel: 'La comanda',
      title: 'Comanda simple de fruita',
      merchantNote: '«Equilibra 7 kg de pomes amb 2 pesos.»',
      prompt: 'Equilibra la balança amb 7 kg utilitzant 2 pesos.',
      hint: 'Busca dues peses que sumin 7, com 3 + 4 o 2 + 5.',
      product: { icon: '🍎', name: 'Pomes', art: 'pes-pomes.png' },
      target: 7,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'La comanda',
      title: 'Comanda simple de fruita',
      merchantNote: '«Equilibra 8 kg de taronges amb 2 pesos.»',
      prompt: 'Equilibra la balança amb 8 kg utilitzant 2 pesos.',
      hint: 'Busca dues peses que sumin 8, com 3 + 5 o 2 + 6.',
      product: { icon: '🍊', name: 'Taronges', art: 'pes-taronges.png' },
      target: 8,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'La comanda',
      title: 'Comanda simple de fruita',
      merchantNote: '«Equilibra 9 kg de peres amb 2 pesos.»',
      prompt: 'Equilibra la balança amb 9 kg utilitzant 2 pesos.',
      hint: 'Quines dues peses sumen 9? Prova 4 + 5 o 3 + 6.',
      product: { icon: '🍐', name: 'Peres', art: 'pes-peres.png' },
      target: 9,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
  ],
  [
    {
      modeLabel: 'La comanda',
      title: 'Cistell gran de fruita',
      merchantNote: '«Aquest cistell de peres pesa 11 kg.»',
      prompt: 'Equilibra la balança amb 11 kg utilitzant 2 pesos.',
      hint: 'Busca dues peses que sumin 11, com 5 + 6 o 4 + 7.',
      product: { icon: '🍐', name: 'Peres', art: 'pes-peres.png' },
      target: 11,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'La comanda',
      title: 'Cistell gran de fruita',
      merchantNote: '«Avui portem 12 kg de pomes ben vermelles!»',
      prompt: 'Equilibra la balança amb 12 kg utilitzant 2 pesos.',
      hint: 'Prova 5 + 7 o 4 + 8 per arribar als 12 kg.',
      product: { icon: '🍎', name: 'Pomes', art: 'pes-pomes.png' },
      target: 12,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'La comanda',
      title: 'Cistell gran de fruita',
      merchantNote: '«Aquestes taronges dolces fan 13 kg.»',
      prompt: 'Equilibra la balança amb 13 kg utilitzant 2 pesos.',
      hint: '5 + 8 o 6 + 7 fan 13 exactes.',
      product: { icon: '🍊', name: 'Taronges', art: 'pes-taronges.png' },
      target: 13,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
  ],
  [
    {
      modeLabel: 'Tres pesos',
      title: 'Cistell de festa',
      merchantNote: '«Fes servir 3 pesos per equilibrar 12 kg de pomes.»',
      prompt: 'Equilibra la balança amb 12 kg utilitzant 3 pesos.',
      hint: 'Tria tres peses diferents que sumin 12, com 3 + 4 + 5.',
      product: { icon: '🍎', name: 'Pomes', art: 'pes-pomes.png' },
      target: 12,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Tres pesos',
      title: 'Cistell de festa',
      merchantNote: '«Necessitem 3 pesos per igualar 14 kg de taronges.»',
      prompt: 'Equilibra la balança amb 14 kg utilitzant 3 pesos.',
      hint: 'Combina tres peses que sumin 14, com 3 + 5 + 6.',
      product: { icon: '🍊', name: 'Taronges', art: 'pes-taronges.png' },
      target: 14,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Tres pesos',
      title: 'Cistell de festa',
      merchantNote: '«L’últim cistell de peres pesa 15 kg!»',
      prompt: 'Equilibra la balança amb 15 kg utilitzant 3 pesos.',
      hint: 'Prova 4 + 5 + 6 o 2 + 6 + 7 per equilibrar 15 kg.',
      product: { icon: '🍐', name: 'Peres', art: 'pes-peres.png' },
      target: 15,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6, 7],
    },
  ],

  // Etapa 2 — La parada de les verdures (1 verdura per comanda)
  [
    {
      modeLabel: 'Quant falta?',
      title: 'Completa les pastanagues',
      merchantNote: '«Ja hi ha 4 kg posats! Afegeix 2 pesos fins a 11 kg.»',
      prompt: 'Ja tens 4 kg al plat dret. Afegeix 2 pesos per arribar a 11 kg.',
      hint: 'De 4 fins a 11 falten 7 kg. Tria dues peses que sumin 7.',
      product: { icon: '🥕', name: 'Pastanagues', art: 'pes-pastanagues.png' },
      rightFixed: 4,
      target: 11,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Quant falta?',
      title: 'Completa la carbassa',
      merchantNote: '«Amb 5 kg ja posats, completa els 13 kg de carbassa.»',
      prompt: 'Ja tens 5 kg al plat dret. Afegeix 2 pesos per arribar a 13 kg.',
      hint: '13 − 5 = 8. Busca dues peses que sumin 8.',
      product: { icon: '🎃', name: 'Carbassa', art: 'pes-carbassa.png' },
      rightFixed: 5,
      target: 13,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Quant falta?',
      title: 'Completa la carbassa',
      merchantNote: '«Ja tens 6 kg al plat dret. Equilibra els 14 kg!»',
      prompt: 'Ja tens 6 kg al plat dret. Afegeix 2 pesos per arribar a 14 kg.',
      hint: 'De 6 fins a 14 en falten 8. Busca dues peses que sumin 8.',
      product: { icon: '🎃', name: 'Carbassa', art: 'pes-carbassa.png' },
      rightFixed: 6,
      target: 14,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
  ],
  [
    {
      modeLabel: 'Comanda ajustada',
      title: 'Pastanagues ben pesades',
      merchantNote: '«Teníem 14 kg i n’hem apartat 4. Queden 10 kg!»',
      prompt: 'Equilibra els 10 kg que queden utilitzant 3 pesos.',
      hint: '14 − 4 = 10. Tria tres peses diferents que sumin 10, com 2 + 3 + 5.',
      product: { icon: '🥕', name: 'Pastanagues', art: 'pes-pastanagues.png' },
      target: 10,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Comanda ajustada',
      title: 'Carbassa ajustada',
      merchantNote: '«De 16 kg en vam treure 5. Equilibra els 11 kg finals.»',
      prompt: 'Equilibra els 11 kg finals utilitzant 3 pesos.',
      hint: '16 − 5 = 11. Prova 2 + 4 + 5 o 1 + 4 + 6.',
      product: { icon: '🎃', name: 'Carbassa', art: 'pes-carbassa.png' },
      target: 11,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Comanda ajustada',
      title: 'Caixa de pastanagues',
      merchantNote: '«De 17 kg inicials en retirem 5 i queden 12 kg.»',
      prompt: 'Equilibra els 12 kg utilitzant 3 pesos.',
      hint: '17 − 5 = 12. Busca tres peses que facin 12, com 3 + 4 + 5.',
      product: { icon: '🥕', name: 'Pastanagues', art: 'pes-pastanagues.png' },
      target: 12,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6],
    },
  ],
  [
    {
      modeLabel: 'Tres pesos',
      title: 'Gran carbassa d’hort',
      merchantNote: '«Aquesta carbassa d’or pesa 16 kg sencers!»',
      prompt: 'Equilibra la carbassa de 16 kg utilitzant 3 pesos.',
      hint: 'Combina tres peses que sumin 16, com 4 + 5 + 7.',
      product: { icon: '🎃', name: 'Carbassa', art: 'pes-carbassa.png' },
      target: 16,
      count: 3,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'Tres pesos',
      title: 'Collita de pastanagues',
      merchantNote: '«Pesa aquests 17 kg de pastanagues per al carro.»',
      prompt: 'Equilibra les pastanagues de 17 kg utilitzant 3 pesos.',
      hint: 'Prova 3 + 6 + 8 o 4 + 6 + 7 per arribar a 17.',
      product: { icon: '🥕', name: 'Pastanagues', art: 'pes-pastanagues.png' },
      target: 17,
      count: 3,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'Tres pesos',
      title: 'Carbassa gegant',
      merchantNote: '«L’última carbassa fa 18 kg! Cap al carro!»',
      prompt: 'Equilibra els 18 kg utilitzant 3 pesos.',
      hint: 'Busca tres peses que sumin 18, com 3 + 7 + 8 o 5 + 6 + 7.',
      product: { icon: '🎃', name: 'Carbassa', art: 'pes-carbassa.png' },
      target: 18,
      count: 3,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
  ],

  // Etapa 3 — El carro del mercat (1 sac per comanda, fins a 4 pesos)
  [
    {
      modeLabel: 'Carregament final',
      title: 'Sac de blat',
      merchantNote: '«Ja tens 5 kg al plat dret. Completa els 17 kg del sac.»',
      prompt: 'Ja tens 5 kg posats. Afegeix 2 pesos per equilibrar 17 kg.',
      hint: '17 − 5 = 12. Busca dues peses que sumin 12.',
      product: { icon: '🌾', name: 'Sac de blat', art: 'pes-sac.png' },
      rightFixed: 5,
      target: 17,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'Carregament final',
      title: 'Sac de farina',
      merchantNote: '«Amb 6 kg fixos al plat, equilibra aquest sac de 18 kg.»',
      prompt: 'Ja tens 6 kg posats. Afegeix 2 pesos per equilibrar 18 kg.',
      hint: '18 − 6 = 12. Dues peses que sumin 12 tancaran l’equilibri.',
      product: { icon: '🌾', name: 'Sac de farina', art: 'pes-sac.png' },
      rightFixed: 6,
      target: 18,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Carregament final',
      title: 'Sac de civada',
      merchantNote: '«Tenim 6 kg fixos. Completa els 19 kg d’aquest sac!»',
      prompt: 'Ja tens 6 kg posats. Afegeix 2 pesos per equilibrar 19 kg.',
      hint: '19 − 6 = 13. Quines dues peses sumen 13?',
      product: { icon: '🌾', name: 'Sac de civada', art: 'pes-sac.png' },
      rightFixed: 6,
      target: 19,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
  ],
  [
    {
      modeLabel: 'El sac misteriós',
      title: 'Descobreix el pes del sac',
      merchantNote: '«Aquest sac no té etiqueta, però en Roc sap la pista!»',
      prompt: 'Troba el pes del sac sol utilitzant 2 pesos.',
      hint: 'Si Sac + 3 kg fan 15 kg, el sac sol pesa 15 − 3 = 12 kg.',
      product: { icon: '🌾', name: 'Sac misteriós', art: 'pes-sac.png' },
      mysteryNote: 'Sac + 3 kg = 15 kg',
      target: 12,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'El sac misteriós',
      title: 'L’enigma del sac',
      merchantNote: '«Calcula quant pesa el sac i equilibra’l amb 2 pesos.»',
      prompt: 'Troba el pes del sac sol utilitzant 2 pesos.',
      hint: '17 − 4 = 13 kg. Tria dues peses que facin 13.',
      product: { icon: '🌾', name: 'Sac misteriós', art: 'pes-sac.png' },
      mysteryNote: 'Sac + 4 kg = 17 kg',
      target: 13,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'El sac misteriós',
      title: 'El pes amagat',
      merchantNote: '«Una mica de càlcul i descobrirem el pes exacte!»',
      prompt: 'Troba el pes del sac sol utilitzant 2 pesos.',
      hint: '19 − 5 = 14 kg. Dues peses que sumin 14 ho equilibraran.',
      product: { icon: '🌾', name: 'Sac misteriós', art: 'pes-sac.png' },
      mysteryNote: 'Sac + 5 kg = 19 kg',
      target: 14,
      count: 2,
      stock: [4, 5, 6, 7, 8, 9],
    },
  ],
  [
    {
      modeLabel: 'Quatre pesos',
      title: 'Últim sac del carro!',
      merchantNote: '«El darrer sac pesa 20 kg! Equilibra’l amb 4 pesos.»',
      prompt: 'Equilibra el sac de 20 kg utilitzant 4 pesos.',
      hint: 'Combina 4 peses que sumin 20, com 2 + 5 + 6 + 7 o 3 + 4 + 6 + 7.',
      product: { icon: '🌾', name: 'Sac de blat', art: 'pes-sac.png' },
      target: 20,
      count: 4,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'Quatre pesos',
      title: 'El carregament al complet!',
      merchantNote: '«Aquest sac de farina pesa 21 kg! Fes servir 4 pesos.»',
      prompt: 'Equilibra el sac de 21 kg utilitzant 4 pesos.',
      hint: 'Prova 2 + 4 + 7 + 8 o 3 + 5 + 6 + 7 per sumar 21.',
      product: { icon: '🌾', name: 'Sac de farina', art: 'pes-sac.png' },
      target: 21,
      count: 4,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'Quatre pesos',
      title: 'Tot a punt per partir!',
      merchantNote: '«L’últim esforç: 22 kg amb 4 pesos diferents!»',
      prompt: 'Equilibra el sac de 22 kg utilitzant 4 pesos.',
      hint: 'Combina 4 peses que sumin 22, com 2 + 4 + 7 + 9 o 3 + 4 + 6 + 9.',
      product: { icon: '🌾', name: 'Sac de civada', art: 'pes-sac.png' },
      target: 22,
      count: 4,
      stock: [2, 3, 4, 5, 6, 7, 9],
    },
  ],
]

export function marketScaleOrder(step: number, variant = 0): MarketScaleOrder {
  const s = Math.max(0, Math.min(marketSteps - 1, Math.floor(step)))
  const v = Math.abs(Math.floor(variant)) % 3
  const base = orders[s][v]
  return {
    ...base,
    step: s,
    stage: Math.floor(s / 3) as 0 | 1 | 2,
    round: (s % 3) as 0 | 1 | 2,
  }
}

export function marketScaleMatches(order: MarketScaleOrder, picks: readonly number[]): boolean {
  if (!Array.isArray(picks) || picks.length !== order.count) return false
  const unique = new Set(picks)
  if (unique.size !== picks.length) return false
  if (!picks.every(w => Number.isInteger(w) && order.stock.includes(w))) return false
  const sum = picks.reduce((total, w) => total + w, order.rightFixed ?? 0)
  return sum === order.target
}

export function marketScaleAnswer(order: MarketScaleOrder): number[] {
  const goal = order.target - (order.rightFixed ?? 0)
  const path: number[] = []
  const search = (start: number, remainingCount: number, remainingSum: number): boolean => {
    if (remainingCount === 0) return remainingSum === 0
    for (let i = start; i <= order.stock.length - remainingCount; i++) {
      const value = order.stock[i]
      if (value > remainingSum) continue
      path.push(value)
      if (search(i + 1, remainingCount - 1, remainingSum - value)) return true
      path.pop()
    }
    return false
  }
  return search(0, order.count, goal) ? [...path] : []
}

export function scaleEmptyLabel(count: number): string {
  return count === 1 ? 'Afegeix 1 pes' : `Afegeix ${count} pesos`
}
