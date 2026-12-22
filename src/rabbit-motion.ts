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

// Duracions de fase del cicle entre forats (mapejades als clips reals de conill.glb)
const HIDDEN_SEC = 0.7
const EXIT_SEC = 1.4
const RUN1_SEC = 1.15
const JUMP_SEC = 1.05
const RUN2_SEC = 0.6
const ENTER_SEC = 1.2

// Duracions reals dels clips incrustats dins public/models/conill-hort.glb
const CLIP_EXIT_DUR = 1.8
const CLIP_RUN_DUR = 1.2
const CLIP_JUMP_DUR = 1.3
const CLIP_ENTER_DUR = 1.6

export const rabbitCycleSeconds = HIDDEN_SEC + EXIT_SEC + RUN1_SEC + JUMP_SEC + RUN2_SEC + ENTER_SEC

const T_EXIT_END = HIDDEN_SEC + EXIT_SEC
const T_RUN1_END = T_EXIT_END + RUN1_SEC
const T_JUMP_END = T_RUN1_END + JUMP_SEC
const T_RUN2_END = T_JUMP_END + RUN2_SEC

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

  // Desfasa el segon conill perquè no surtin ni entrin exactament alhora
  const shifted = Math.max(0, elapsed + variant * 2.6)
  const lap = Math.floor(shifted / rabbitCycleSeconds)
  const local = shifted - lap * rabbitCycleSeconds
  const reverse = lap % 2 === 1
  const start = reverse ? route.to : route.from
  const end = reverse ? route.from : route.to
  const dx = end.x - start.x
  const dy = end.y - start.y
  const travelYaw = Math.atan2(dx, dy)

  // 1. Sota terra
  if (local < HIDDEN_SEC) {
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

  // 2. Sortir del forat d’origen (fase 1.4 s mapejada sobre el clip d’1.8 s)
  if (local < T_EXIT_END) {
    const t = local - HIDDEN_SEC
    const u = clamp01(t / EXIT_SEC)
    // Surt en diagonal pel túnel: puja amb el morro cap amunt i avança lleugerament
    const rise = 1 - Math.pow(1 - clamp01(u / 0.8), 2.2)
    const lookYaw = travelYaw + Math.sin(u * Math.PI * 2.2) * (1 - u) * 0.3
    const creep = 0 // surt just pel centre del forat i després avança cap a la ruta
    const exitP = 0.08 * rise
    return {
      x: start.x + dx * exitP + Math.sin(travelYaw) * creep,
      y: start.y + dy * exitP + Math.cos(travelYaw) * creep,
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

  // 3. Córrer del 0% al 42% cap al cantó del forat destí
  if (local < T_RUN1_END) {
    const t = local - T_EXIT_END
    const p = 0.08 + smooth(t / RUN1_SEC) * 0.34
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

  // 4. Saltar en arc parabòlic del 42% al 82% (fase 1.05 s mapejada sobre el clip d’1.3 s)
  if (local < T_JUMP_END) {
    const t = local - T_RUN1_END
    const u = clamp01(t / JUMP_SEC)
    const p = 0.42 + u * 0.4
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

  // 5. Últim tram corrent fins a la boca del forat destí (82% → 100%)
  if (local < T_RUN2_END) {
    const t = local - T_JUMP_END
    const p = 0.82 + smooth(t / RUN2_SEC) * 0.1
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

  // 6. Entrar al forat de destí (fase 1.2 s mapejada sobre el clip d’1.6 s)
  const t = local - T_RUN2_END
  const u = clamp01(t / ENTER_SEC)
  // Es capbussa de cap pel túnel: el morro baixa primer i el cos llisca endavant dins el forat
  // Arriba a la boca del forat (92% -> 100%) i només llavors s'enfonsa, de cap
  const reach = smooth(clamp01(u / 0.45))
  const dive = Math.pow(clamp01((u - 0.3) / 0.7), 1.5)
  const enterP = 0.92 + 0.08 * reach
  return {
    x: start.x + dx * enterP,
    y: start.y + dy * enterP,
    yaw: travelYaw,
    clip: 'entrar',
    clipTime: u * CLIP_ENTER_DUR,
    hopHeight: 0,
    visible: u < 0.99,
    holeWorldX: end.x,
    holeWorldY: end.y,
    pitch: 0.75 * smooth(clamp01((u - 0.2) / 0.5)),
    sinkOffset: -1.1 * dive,
    shadowScale: Math.max(0, (1 - dive) * 0.95),
  }
}
