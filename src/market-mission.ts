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

export interface MarketOrderItem {
  readonly icon: string
  readonly name: string
  readonly weight: number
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
  readonly items: readonly MarketOrderItem[]
  readonly removed?: MarketOrderItem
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
  { id: 'fruites', title: 'La parada de les fruites', steps: 3, point: marketWorld(788 / 1254, 662 / 1254) },
  { id: 'verdures', title: 'La parada de les verdures', steps: 3, point: marketWorld(465 / 1254, 525 / 1254) },
  { id: 'carro', title: 'El carro del mercat', steps: 3, point: marketWorld(745 / 1254, 294 / 1254) },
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
  ['Comerciant', 'Bon dia, viatgers! Vigileu amb els cistells, encara tinc mig carregament per preparar.'],
  ['Roc', 'Soc en Roc, i ella és la Bruna! Busquem la meva amiga Gla, una esquirola. L’heu vista per aquí?'],
  ['Comerciant', 'Una esquirola, dius? Ara que ho preguntes, aquest matí n’he vist passar una... Deixa’m fer memòria.'],
  ['Bruna', 'Si vols, t’ajudem a pesar les comandes del mercat mentre ho recordes!'],
  ['Comerciant', 'Quina alegria! Soc en Bernat. Comencem pels cistells de la parada de fruites i anirem omplint el carro.'],
]

export const marketAfterFruits: readonly MarketLine[] = [
  ['Comerciant', 'Mira quin goig fa el carro amb els primers cistells de fruita ben col·locats!'],
  ['Roc', 'T’has recordat de cap detall més sobre l’esquirola?'],
  ['Comerciant', 'Sí! Portava un cistellet petit i es va quedar mirant les verdures fresques abans de continuar. Anem a la parada de verdures!'],
]

export const marketAfterVeggies: readonly MarketLine[] = [
  ['Comerciant', 'Brillant! Totes les caixes de verdures han quedat endreçades al carro.'],
  ['Bruna', 'Només ens queden els sacs i les últimes comandes del carro, oi?'],
  ['Comerciant', 'Exacte! Acabem de carregar el carro allà al mig i et diré cap on va tirar l’esquirola.'],
]

export const marketEnding: readonly MarketLine[] = [
  ['Comerciant', 'Carregament complet! Sense vosaltres hauria trigat tot el matí!'],
  ['Roc', 'Ara que el carro és ple... recordes cap on va anar la Gla?'],
  ['Comerciant', 'I tant! Duia un cistell ple d’aglans i ha pujat pel camí del nord, cap a l’hort dels conills.'],
  ['Bruna', 'Gràcies, Bernat! Som-hi, Roc, les cuques de llum ja ens assenyalen la sortida!'],
]

const orders: readonly (readonly [
  Omit<MarketScaleOrder, 'step' | 'stage' | 'round'>,
  Omit<MarketScaleOrder, 'step' | 'stage' | 'round'>,
  Omit<MarketScaleOrder, 'step' | 'stage' | 'round'>,
])[] = [
  // Etapa 1 — Fruites
  [
    {
      modeLabel: 'Suma de fruites',
      title: 'Primer cistell de fruita',
      merchantNote: 'Prepara aquest cistell per carregar el carro.',
      prompt: 'Tria 2 peses que equilibrin les pomes i les peres.',
      hint: 'Suma 4 + 3 = 7 i busca dues peses que sumin 7.',
      items: [
        { icon: '🍎', name: 'Pomes', weight: 4 },
        { icon: '🍐', name: 'Peres', weight: 3 },
      ],
      target: 7,
      count: 2,
      stock: [1, 2, 3, 4, 5],
    },
    {
      modeLabel: 'Suma de fruites',
      title: 'Cistell de taronges i maduixes',
      merchantNote: 'Necessitem el pes exacte abans d’apilar el cistell.',
      prompt: 'Col·loca 2 peses al plat dret per igualar els 8 kg.',
      hint: '5 + 3 fan 8. Pots triar 3 i 5, o 2 i 6!',
      items: [
        { icon: '🍊', name: 'Taronges', weight: 5 },
        { icon: '🍓', name: 'Maduixes', weight: 3 },
      ],
      target: 8,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Suma de fruites',
      title: 'Cistell de préssecs dolços',
      merchantNote: 'Aquests préssecs perfumats van al davant de tot.',
      prompt: 'Tria 2 peses que sumin exactament 9 kg.',
      hint: '6 + 3 = 9. Quines dues peses sumen 9?',
      items: [
        { icon: '🍑', name: 'Préssecs', weight: 6 },
        { icon: '🍐', name: 'Peres', weight: 3 },
      ],
      target: 9,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
  ],
  [
    {
      modeLabel: 'Dos cistells',
      title: 'Comanda doble de fruita',
      merchantNote: 'Aquest encàrrec va cap al veïnat del nord.',
      prompt: 'Equilibra els 11 kg de fruita amb 2 peses diferents.',
      hint: '6 + 5 = 11. Prova dues peses com 5 i 6, o 4 i 7.',
      items: [
        { icon: '🍎', name: 'Pomes', weight: 6 },
        { icon: '🍊', name: 'Taronges', weight: 5 },
      ],
      target: 11,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Dos cistells',
      title: 'Comanda de peres i maduixes',
      merchantNote: 'Vigila que les maduixes no s’aixafin!',
      prompt: 'Tria 2 peses per arribar a 12 kg.',
      hint: '7 + 5 = 12. Quines dues peses del safareig donen 12?',
      items: [
        { icon: '🍐', name: 'Peres', weight: 7 },
        { icon: '🍓', name: 'Maduixes', weight: 5 },
      ],
      target: 12,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'Dos cistells',
      title: 'Gran cistell d’estiu',
      merchantNote: 'Amb aquest pes ja quasi acabem la parada.',
      prompt: 'Equilibra 13 kg posant-hi 2 peses.',
      hint: '8 + 5 = 13. També serveix 6 + 7!',
      items: [
        { icon: '🍑', name: 'Préssecs', weight: 8 },
        { icon: '🍎', name: 'Pomes', weight: 5 },
      ],
      target: 13,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
  ],
  [
    {
      modeLabel: 'Tres fruites',
      title: 'Cistell variat de fruites',
      merchantNote: 'Últim cistell de la parada de fruites!',
      prompt: 'Ara necessitem 3 peses per igualar aquests 12 kg.',
      hint: '4 + 3 + 5 = 12. Busca tres peses que sumin 12.',
      items: [
        { icon: '🍎', name: 'Pomes', weight: 4 },
        { icon: '🍐', name: 'Peres', weight: 3 },
        { icon: '🍓', name: 'Maduixes', weight: 5 },
      ],
      target: 12,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Tres fruites',
      title: 'Cistell de festa',
      merchantNote: 'Quin color més bonic fan totes juntes!',
      prompt: 'Combina 3 peses que sumin 14 kg.',
      hint: '6 + 5 + 3 = 14. Tria tres peses diferents que donin 14.',
      items: [
        { icon: '🍊', name: 'Taronges', weight: 6 },
        { icon: '🍑', name: 'Préssecs', weight: 5 },
        { icon: '🍎', name: 'Pomes', weight: 3 },
      ],
      target: 14,
      count: 3,
      stock: [1, 2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Tres fruites',
      title: 'Cistell complet de fruites',
      merchantNote: 'Quan acabi aquesta comanda, ho pujarem al carro!',
      prompt: 'Tria 3 peses per equilibrar exactament 15 kg.',
      hint: '5 + 4 + 6 = 15. Fes una combinació de 3 peses que sumi 15.',
      items: [
        { icon: '🍐', name: 'Peres', weight: 5 },
        { icon: '🍊', name: 'Taronges', weight: 4 },
        { icon: '🍑', name: 'Préssecs', weight: 6 },
      ],
      target: 15,
      count: 3,
      stock: [2, 3, 4, 5, 6, 7],
    },
  ],

  // Etapa 2 — Verdures
  [
    {
      modeLabel: 'Quant falta?',
      title: 'Completa la caixa de verdures',
      merchantNote: 'Ja hi havia una pesa de 4 kg damunt del plat!',
      prompt: 'Afegeix 2 peses més perquè el plat dret arribi a 11 kg.',
      hint: 'Si ja tens 4 kg, en falten 11 − 4 = 7 kg amb 2 peses.',
      items: [
        { icon: '🥕', name: 'Pastanagues', weight: 6 },
        { icon: '🥔', name: 'Patates', weight: 5 },
      ],
      rightFixed: 4,
      target: 11,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Quant falta?',
      title: 'Verdures de l’hort',
      merchantNote: 'Fixa’t en la pesa de bronze que ja hi ha posada.',
      prompt: 'Ja tens 5 kg al plat dret. Tria 2 peses per arribar a 13 kg.',
      hint: '13 − 5 = 8. Dues peses que sumin 8 faran l’equilibri.',
      items: [
        { icon: '🍅', name: 'Tomàquets', weight: 7 },
        { icon: '🥬', name: 'Enciams', weight: 6 },
      ],
      rightFixed: 5,
      target: 13,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
    {
      modeLabel: 'Quant falta?',
      title: 'Carbassa i pebrots',
      merchantNote: 'Aquesta carbassa pesa força!',
      prompt: 'Amb 6 kg ja posats, afegeix 2 peses fins a 14 kg.',
      hint: 'De 6 fins a 14 en falten 8. Busca dues peses que sumin 8.',
      items: [
        { icon: '🎃', name: 'Carbassa', weight: 9 },
        { icon: '🫑', name: 'Pebrots', weight: 5 },
      ],
      rightFixed: 6,
      target: 14,
      count: 2,
      stock: [1, 2, 3, 4, 5, 6],
    },
  ],
  [
    {
      modeLabel: 'Comanda ajustada (Resta)',
      title: 'Treiem el que sobra',
      merchantNote: 'La caixa pesava 14 kg, però n’hem tret 4 kg de patates.',
      prompt: 'Pesa el que queda (14 − 4 = 10 kg) amb 2 peses.',
      hint: '14 menys 4 són 10. Equilibra 10 kg amb dues peses.',
      items: [{ icon: '🥕', name: 'Caixa de verdures', weight: 14 }],
      removed: { icon: '🥔', name: 'Tretes', weight: 4 },
      target: 10,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Comanda ajustada (Resta)',
      title: 'Ajust de tomàquets',
      merchantNote: 'Hi havia 16 kg preparats i n’hem apartat 5 kg.',
      prompt: 'Troba 2 peses que igualin 16 − 5 kg.',
      hint: '16 − 5 = 11. Quines dues peses sumen 11?',
      items: [{ icon: '🎃', name: 'Caixa de carbasses', weight: 16 }],
      removed: { icon: '🍅', name: 'Apartats', weight: 5 },
      target: 11,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Comanda ajustada (Resta)',
      title: 'Caixa ben equilibrada',
      merchantNote: 'De 17 kg inicials en retirem 5 kg per a una veïna.',
      prompt: 'Col·loca 2 peses per equilibrar 17 − 5 kg.',
      hint: '17 − 5 = 12. Busca dues peses que facin 12.',
      items: [{ icon: '🥬', name: 'Caixa d’horta', weight: 17 }],
      removed: { icon: '🫑', name: 'Trets', weight: 5 },
      target: 12,
      count: 2,
      stock: [2, 3, 4, 5, 6, 8],
    },
  ],
  [
    {
      modeLabel: 'Caixa variada',
      title: 'Darrera caixa de verdures',
      merchantNote: 'Quan acabem aquesta, tot anirà directe al carro!',
      prompt: 'Fes servir 3 peses per igualar aquests 16 kg.',
      hint: '7 + 5 + 4 = 16. Combina tres peses que sumin 16.',
      items: [
        { icon: '🎃', name: 'Carbassa', weight: 7 },
        { icon: '🥕', name: 'Pastanagues', weight: 5 },
        { icon: '🍅', name: 'Tomàquets', weight: 4 },
      ],
      target: 16,
      count: 3,
      stock: [2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Caixa variada',
      title: 'Verdura fresca de temporada',
      merchantNote: 'Quin munt de colors al taulell!',
      prompt: 'Equilibra 17 kg combinant 3 peses del safareig.',
      hint: '6 + 6 + 5 = 17. Tria tres peses diferents que donin 17.',
      items: [
        { icon: '🥔', name: 'Patates', weight: 6 },
        { icon: '🫑', name: 'Pebrots', weight: 6 },
        { icon: '🥬', name: 'Enciams', weight: 5 },
      ],
      target: 17,
      count: 3,
      stock: [2, 3, 4, 5, 6, 8],
    },
    {
      modeLabel: 'Caixa variada',
      title: 'Gran caixa del mercat',
      merchantNote: 'Perfecta per omplir la segona meitat del carro!',
      prompt: 'Tria 3 peses que sumin 18 kg exactes.',
      hint: '8 + 6 + 4 = 18. Prova combinacions com 3 + 7 + 8.',
      items: [
        { icon: '🎃', name: 'Carbassa', weight: 8 },
        { icon: '🥕', name: 'Pastanagues', weight: 6 },
        { icon: '🍅', name: 'Tomàquets', weight: 4 },
      ],
      target: 18,
      count: 3,
      stock: [2, 3, 4, 5, 7, 8],
    },
  ],

  // Etapa 3 — El carro (Carregament final)
  [
    {
      modeLabel: 'Carregament del carro',
      title: 'Sacs de blat i pa',
      merchantNote: 'Ara pesem al costat del carro per tancar la ruta.',
      prompt: 'Ja hi ha 5 kg al plat dret. Afegeix 2 peses per equilibrar 17 kg.',
      hint: '17 − 5 = 12. Busca dues peses que sumin 12.',
      items: [
        { icon: '🌾', name: 'Sac de blat', weight: 10 },
        { icon: '🥖', name: 'Pa del forn', weight: 7 },
      ],
      rightFixed: 5,
      target: 17,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'Carregament del carro',
      title: 'Farina i mel del bosc',
      merchantNote: 'Els pots de mel van ben protegits entre els sacs.',
      prompt: 'Amb 6 kg ja posats, completa els 18 kg amb 2 peses.',
      hint: '18 − 6 = 12. Dues peses que sumin 12 tancaran l’equilibri.',
      items: [
        { icon: '🌾', name: 'Sac de farina', weight: 11 },
        { icon: '🍯', name: 'Mel', weight: 7 },
      ],
      rightFixed: 6,
      target: 18,
      count: 2,
      stock: [2, 3, 4, 5, 6, 7],
    },
    {
      modeLabel: 'Carregament del carro',
      title: 'Civada i fogasses',
      merchantNote: 'Ja quasi tenim el carro ben carregat!',
      prompt: 'Tenim 6 kg fixos. Posa-hi 2 peses més per fer 19 kg.',
      hint: '19 − 6 = 13. Quines dues peses sumen 13?',
      items: [
        { icon: '🌾', name: 'Sac de civada', weight: 12 },
        { icon: '🥖', name: 'Pa cruixent', weight: 7 },
      ],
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
      merchantNote: 'Aquest sac no porta etiqueta, però sabem una pista!',
      prompt: 'El sac i un pot de 3 kg de mel fan 15 kg. Pesa el sac sol amb 2 peses!',
      hint: 'Si tot junt fa 15 i la mel pesa 3, el sac sol pesa 15 − 3 = 12 kg.',
      items: [{ icon: '🌾', name: 'Sac misteriós', weight: 12 }],
      mysteryNote: 'Sac + 🍯 3 kg = 15 kg',
      target: 12,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'El sac misteriós',
      title: 'L’enigma del farcell',
      merchantNote: 'En Roc ens ajuda a desxifrar aquesta etiqueta esborrada!',
      prompt: 'El sac i 4 kg de pa sumen 17 kg. Equilibra el sac sol amb 2 peses.',
      hint: '17 − 4 = 13 kg. Tria dues peses que facin 13.',
      items: [{ icon: '🌾', name: 'Sac misteriós', weight: 13 }],
      mysteryNote: 'Sac + 🥖 4 kg = 17 kg',
      target: 13,
      count: 2,
      stock: [3, 4, 5, 6, 7, 8],
    },
    {
      modeLabel: 'El sac misteriós',
      title: 'El pes amagat',
      merchantNote: 'Molt bé! Una mica de càlcul i ho tenim.',
      prompt: 'Un sac i 5 kg de fruita fan 19 kg. Equilibra el sac sol amb 2 peses.',
      hint: '19 − 5 = 14 kg. Dues peses que sumin 14 ho equilibraran.',
      items: [{ icon: '🌾', name: 'Sac misteriós', weight: 14 }],
      mysteryNote: 'Sac + 🍎 5 kg = 19 kg',
      target: 14,
      count: 2,
      stock: [4, 5, 6, 7, 8, 9],
    },
  ],
  [
    {
      modeLabel: 'Carregament final',
      title: 'Última càrrega del carro!',
      merchantNote: 'Aquesta és la darrera comanda abans de marxar!',
      prompt: 'Combina 3 peses per tancar el carregament de 20 kg.',
      hint: '10 + 5 + 5 = 20. Tria 3 peses diferents que sumin 20.',
      items: [
        { icon: '🌾', name: 'Sac de blat', weight: 10 },
        { icon: '🍎', name: 'Fruites', weight: 5 },
        { icon: '🥕', name: 'Verdures', weight: 5 },
      ],
      target: 20,
      count: 3,
      stock: [3, 4, 5, 6, 7, 8, 9],
    },
    {
      modeLabel: 'Carregament final',
      title: 'El carro al complert!',
      merchantNote: 'Quin equip que fem tots tres!',
      prompt: 'Equilibra els 21 kg finals amb 3 peses.',
      hint: '11 + 6 + 4 = 21. Busca tres peses que sumin 21.',
      items: [
        { icon: '🌾', name: 'Sac de farina', weight: 11 },
        { icon: '🎃', name: 'Carbassa', weight: 6 },
        { icon: '🍯', name: 'Mel', weight: 4 },
      ],
      target: 21,
      count: 3,
      stock: [3, 4, 5, 6, 7, 8, 9],
    },
    {
      modeLabel: 'Carregament final',
      title: 'Tot a punt per partir!',
      merchantNote: 'L’últim esforç i el mercat quedarà enllestit!',
      prompt: 'Tria 3 peses que equilibrin 22 kg exactes.',
      hint: '11 + 6 + 5 = 22. Quines tres peses donen 22?',
      items: [
        { icon: '🌾', name: 'Sac de gra', weight: 11 },
        { icon: '🍐', name: 'Cistells', weight: 6 },
        { icon: '🥖', name: 'Pa fresc', weight: 5 },
      ],
      target: 22,
      count: 3,
      stock: [4, 5, 6, 7, 8, 9],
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
