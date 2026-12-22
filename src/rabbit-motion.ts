import { orchardWorld } from './orchard-mission'

/** 0 = conill marró (recorregut vertical), 1 = conill blanc (recorregut horitzontal). */
export type RabbitVariant = 0 | 1
export type RabbitClipName = 'sortir' | 'correr' | 'salt' | 'entrar' | 'repos' | 'rutina_cau_a_cau'

export interface BurrowPoint {
  readonly x: number
  readonly y: number
}

export interface BurrowRoute {
  readonly from: BurrowPoint
  readonly to: BurrowPoint
}

const toWorld = (u: number, v: number): BurrowPoint => {
  const [x, y] = orchardWorld(u, v)
  return { x, y }
}

/**
 * Parelles de forats (caus) verificades sobre gespa verda fora del camí de sorra
 * (`zoneA.png` i `zoneB.png` de `pantalla-orchard-historia.png`), amb oclusió
 * per profunditat dels arbres i plantes a `src/regional-foreground.ts`.
 */
export const rabbitBurrowRoutes: readonly [BurrowRoute, BurrowRoute] = [
  // Variant 0 (Marró · Vertical · gespa centre-superior, entre els arbres i el camí)
  { from: toWorld(0.515, 0.285), to: toWorld(0.515, 0.39) },
  // Variant 1 (Blanc · Horitzontal · gespa inferior entre el camí i el Bancal 1, darrere l’arbre)
  { from: toWorld(0.425, 0.625), to: toWorld(0.565, 0.625) },
]

// Duracions de fase d'una sortida (mapejades als clips reals de conill.glb)
const EXIT_SEC = 1.4
const RUN1_SEC = 1.15
const JUMP_SEC = 1.05
const RUN2_SEC = 0.6
const ENTER_SEC = 1.3
const ACTIVE_SEC = EXIT_SEC + RUN1_SEC + JUMP_SEC + RUN2_SEC + ENTER_SEC

// Duracions reals dels clips incrustats dins public/models/conill-hort.glb
const CLIP_EXIT_DUR = 1.8
const CLIP_RUN_DUR = 1.2
const CLIP_JUMP_DUR = 1.3
const CLIP_ENTER_DUR = 1.6

/** Distància (unitats del món) a la qual s'atura el centre del conill abans del forat: el morro ja és a la boca. */
const APPROACH_GAP = 0.34

/**
 * Pauses sota terra entre sortides (segons), variades i diferents per a cada conill
 * perquè no surtin alhora i el comportament sembli natural (5, 10, 15 s...).
 * Cada recorregut alterna anada i tornada, així que el nombre d'entrades és parell.
 */
const PAUSES: readonly (readonly number[])[] = [
  [6, 11, 5, 15, 8, 13],
  [9, 5, 14, 7, 12, 10],
]
const START_SHIFT = [4.5, 1.5] as const

export const rabbitCycleSeconds = ACTIVE_SEC

export interface RabbitMotionState {
  x: number
  y: number
  yaw: number
  clip: RabbitClipName
  clipTime: number
  hopHeight: number
  visible: boolean
  /** Si és definit, indica el forat actiu on s’ha de retallar la part inferior del conill. */
  holeWorldX?: number
  holeWorldY?: number
  /** Inclinació del cos (rad): negatiu = morro amunt en sortir, positiu = morro avall en entrar. */
  pitch: number
  /** Desplaçament vertical en unitats d’escala per ficar-se o sortir del forat (negatiu = enfonsat). */
  sinkOffset: number
  shadowScale: number
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n))
const smooth = (n: number) => {
  const t = clamp01(n)
  return t * t * (3 - 2 * t)
}

/**
 * Calcula la posició, orientació, clip d’animació i profunditat de cau d’un conill.
 * Alterna A→B i B→A en cada volta perquè sempre surti d’un forat i entri a l’altre.
 */
export function rabbitMotion(
  elapsed: number,
  variant: RabbitVariant,
  celebrating: boolean,
  reduced: boolean,
): RabbitMotionState {
  const route = rabbitBurrowRoutes[variant]

  if (reduced) {
    return {
      x: route.from.x,
      y: route.from.y,
      yaw: Math.atan2(route.to.x - route.from.x, route.to.y - route.from.y),
      clip: 'repos',
      clipTime: 0,
      hopHeight: 0,
      visible: true,
      pitch: 0,
      sinkOffset: 0,
      shadowScale: 1,
    }
  }

  if (celebrating) {
    const mx = (route.from.x + route.to.x) * 0.5
    const my = (route.from.y + route.to.y) * 0.5
    const baseYaw = Math.atan2(route.to.x - route.from.x, route.to.y - route.from.y)
    const ct = (elapsed + variant * 0.45) % CLIP_JUMP_DUR
    return {
      x: mx,
      y: my,
      yaw: baseYaw + Math.sin(elapsed * 1.6 + variant) * 0.28,
      clip: 'salt',
      clipTime: ct,
      hopHeight: Math.sin((ct / CLIP_JUMP_DUR) * Math.PI) * 0.22,
      visible: true,
      pitch: 0,
      sinkOffset: 0,
      shadowScale: 0.9,
    }
  }

  // Línia de temps pròpia de cada conill: pausa variada sota terra + sortida activa
  const pauses = PAUSES[variant]
  const period = pauses.reduce((a, b) => a + b, 0) + pauses.length * ACTIVE_SEC
  let t0 = (Math.max(0, elapsed) + START_SHIFT[variant]) % period
  let lap = 0
  let local = -1 // < 0 => sota terra
  for (let i = 0; i < pauses.length; i++) {
    if (t0 < pauses[i]) {
      lap = i
      local = -1
      break
    }
    t0 -= pauses[i]
    if (t0 < ACTIVE_SEC) {
      lap = i
      local = t0
      break
    }
    t0 -= ACTIVE_SEC
  }

  const reverse = lap % 2 === 1
  const start = reverse ? route.to : route.from
  const end = reverse ? route.from : route.to
  const dx = end.x - start.x
  const dy = end.y - start.y
  const len = Math.hypot(dx, dy)
  const travelYaw = Math.atan2(dx, dy)

  // Fraccions de la ruta: el centre s'atura abans del forat perquè el morro hi arribi just
  const endFrac = Math.max(0.6, 1 - APPROACH_GAP / len)
  const RUN1_END = 0.36
  const JUMP_END = Math.min(0.72, endFrac - 0.05)
  const EXIT_P = 0.08

  // 1. Sota terra
  if (local < 0) {
    return {
      x: start.x,
      y: start.y,
      yaw: travelYaw,
      clip: 'sortir',
      clipTime: 0,
      hopHeight: 0,
      visible: false,
      pitch: 0,
      sinkOffset: -1,
      shadowScale: 0,
    }
  }

  const T_EXIT_END = EXIT_SEC
  const T_RUN1_END = T_EXIT_END + RUN1_SEC
  const T_JUMP_END = T_RUN1_END + JUMP_SEC
  const T_RUN2_END = T_JUMP_END + RUN2_SEC

  // 2. Sortir del forat d'origen en diagonal, amb el morro amunt
  if (local < T_EXIT_END) {
    const u = clamp01(local / EXIT_SEC)
    const rise = 1 - Math.pow(1 - clamp01(u / 0.8), 2.2)
    const lookYaw = travelYaw + Math.sin(u * Math.PI * 2.2) * (1 - u) * 0.3
    const exitP = EXIT_P * rise
    return {
      x: start.x + dx * exitP,
      y: start.y + dy * exitP,
      yaw: lookYaw,
      clip: 'sortir',
      clipTime: u * CLIP_EXIT_DUR,
      hopHeight: 0,
      visible: true,
      holeWorldX: start.x,
      holeWorldY: start.y,
      pitch: -0.6 * Math.pow(1 - rise, 1.3),
      sinkOffset: -1.05 * Math.pow(1 - rise, 1.1),
      shadowScale: rise * 0.95,
    }
  }

  // 3. Córrer
  if (local < T_RUN1_END) {
    const t = local - T_EXIT_END
    const p = EXIT_P + smooth(t / RUN1_SEC) * (RUN1_END - EXIT_P)
    return {
      x: start.x + dx * p,
      y: start.y + dy * p,
      yaw: travelYaw,
      clip: 'correr',
      clipTime: t % CLIP_RUN_DUR,
      hopHeight: 0,
      visible: true,
      pitch: 0,
      sinkOffset: 0,
      shadowScale: 1,
    }
  }

  // 4. Saltar en arc parabòlic
  if (local < T_JUMP_END) {
    const t = local - T_RUN1_END
    const u = clamp01(t / JUMP_SEC)
    const p = RUN1_END + u * (JUMP_END - RUN1_END)
    const hopHeight = Math.sin(u * Math.PI) * 0.52
    return {
      x: start.x + dx * p,
      y: start.y + dy * p,
      yaw: travelYaw,
      clip: 'salt',
      clipTime: u * CLIP_JUMP_DUR,
      hopHeight,
      visible: true,
      pitch: 0,
      sinkOffset: 0,
      shadowScale: Math.max(0.5, 1 - hopHeight * 0.8),
    }
  }

  // 5. Últim tram corrent fins a prop del forat
  if (local < T_RUN2_END) {
    const t = local - T_JUMP_END
    const p = JUMP_END + smooth(t / RUN2_SEC) * (endFrac - JUMP_END)
    return {
      x: start.x + dx * p,
      y: start.y + dy * p,
      yaw: travelYaw,
      clip: 'correr',
      clipTime: (RUN1_SEC + t) % CLIP_RUN_DUR,
      hopHeight: 0,
      visible: true,
      pitch: 0,
      sinkOffset: 0,
      shadowScale: 1,
    }
  }

  // 6. Entrar: evita retallar el conill abans d'arribar al cau (sobretot pujant al de dalt)
  const t = local - T_RUN2_END
  const u = clamp01(t / ENTER_SEC)
  const fromBelow = dy < -0.05
  const enterTarget = fromBelow ? 1 : Math.max(endFrac, 1 - 0.14 / len)
  const reach = smooth(clamp01(u / (fromBelow ? 0.38 : 0.55)))
  const dive = Math.pow(
    clamp01((u - (fromBelow ? 0.32 : 0.16)) / (fromBelow ? 0.68 : 0.84)),
    1.35,
  )
  const enterP = endFrac + (enterTarget - endFrac) * reach
  return {
    x: start.x + dx * enterP,
    y: start.y + dy * enterP,
    yaw: travelYaw,
    clip: 'entrar',
    clipTime: u * CLIP_ENTER_DUR,
    hopHeight: 0,
    visible: u < 0.99,
    holeWorldX: dive > 0.01 ? end.x : undefined,
    holeWorldY: dive > 0.01 ? end.y : undefined,
    pitch: 0.8 * smooth(clamp01(u / 0.45)),
    sinkOffset: -1.15 * dive,
    shadowScale: Math.max(0, (1 - dive) * 0.95),
  }
}
