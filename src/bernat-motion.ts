import { marketCartPos, marketWorld } from './market-mission'

export type Point = { x: number; y: number }

export const bernatSpan = 4.6
export const bernatLookY = 0.88
export const bernatElevation = 0.56
export const bernatGround = 0.5 + (bernatLookY * Math.cos(bernatElevation)) / bernatSpan
export const bernatScale = 1.08

export const loadFlySeconds = 2.15
export const loadLandAt = 1.95
export const loadPhaseSeconds = 3.25
export const pushSeconds = [6.2, 7.8, 4.4] as const
export const parkSeconds = 1.45

export type BernatAction = 'wait' | 'wave' | 'load' | 'grab' | 'push' | 'park' | 'cheer'

export interface BernatCartPose {
  cart: {
    x: number
    y: number
    yaw: number
    lift: number
    wheelAngle: number
    bounce: number
    cargoStage: 0 | 1 | 2 | 3
    cargoPop: number
  }
  bernat: {
    x: number
    y: number
    yaw: number
    action: BernatAction
    stridePhase: number
    lean: number
    headYaw: number
    blink: boolean
    armLift: number
  }
  anchor: Point
}

export interface BernatStop {
  cart: Point
  cartYaw: number
  wait: Point
  waitYaw: number
  stagePoint: Point
}

const px = (u: number, v: number): Point => {
  const [x, y] = marketWorld(u / 1254, v / 1254)
  return { x, y }
}

const stops: readonly BernatStop[] = [
  {
    cart: px(455, 760),
    cartYaw: 0.48,
    wait: px(518, 770),
    waitYaw: 0.15,
    stagePoint: px(535, 825),
  },
  {
    cart: px(555, 575),
    cartYaw: 1.05,
    wait: px(500, 560),
    waitYaw: -0.35,
    stagePoint: px(480, 610),
  },
  {
    cart: px(758, 298),
    cartYaw: -0.65,
    wait: px(792, 338),
    waitYaw: 0.1,
    stagePoint: px(755, 365),
  },
  {
    cart: { x: marketCartPos[0], y: marketCartPos[1] },
    cartYaw: -0.85,
    wait: px(732, 260),
    waitYaw: 0.2,
    stagePoint: px(755, 365),
  },
]

const rawLegs: readonly (readonly [number, number][])[] = [
  [
    [455, 760],
    [465, 675],
    [505, 615],
    [555, 575],
  ],
  [
    [555, 575],
    [635, 535],
    [755, 510],
    [792, 435],
    [782, 355],
    [758, 298],
  ],
  [
    [758, 298],
    [736, 265],
    [665, 248],
  ],
]

const legs: readonly Point[][] = rawLegs.map((pts) => pts.map(([u, v]) => px(u, v)))

const clamp01 = (n: number) => Math.max(0, Math.min(1, n))
const smooth = (n: number) => {
  const t = clamp01(n)
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
function lerpAngle(a: number, b: number, t: number) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI
  if (diff < -Math.PI) diff += Math.PI * 2
  return a + diff * t
}

export function bernatStop(stage: 0 | 1 | 2 | 3): BernatStop {
  return stops[stage]
}

export function bernatLegPoints(stage: 0 | 1 | 2): readonly Point[] {
  return legs[stage]
}

export function bernatRevealDuration(stageIndex: 0 | 1 | 2, reduced: boolean): number {
  if (reduced) return 0.35
  return loadPhaseSeconds + pushSeconds[stageIndex] + parkSeconds
}

const HANDLE_OFFSET = 1.05

function samplePolyline(pts: readonly Point[], t: number) {
  const segLengths: number[] = []
  let total = 0
  for (let i = 1; i < pts.length; i++) {
    const len = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
    segLengths.push(len)
    total += len
  }
  const target = clamp01(t) * total
  let acc = 0
  for (let i = 0; i < segLengths.length; i++) {
    const len = segLengths[i]
    if (acc + len >= target || i === segLengths.length - 1) {
      const local = len > 0 ? (target - acc) / len : 0
      const p0 = pts[i]
      const p1 = pts[i + 1]
      const x = lerp(p0.x, p1.x, local)
      const y = lerp(p0.y, p1.y, local)
      const yaw = Math.atan2(p1.x - p0.x, p1.y - p0.y)
      return { x, y, yaw, distance: target, total }
    }
    acc += len
  }
  const last = pts[pts.length - 1]
  return { x: last.x, y: last.y, yaw: 0, distance: total, total }
}

function handleBehindCart(cart: Point, yaw: number): Point {
  return {
    x: cart.x - Math.sin(yaw) * HANDLE_OFFSET,
    y: cart.y - Math.cos(yaw) * HANDLE_OFFSET,
  }
}

export function sampleBernatIdle(
  stage: 0 | 1 | 2 | 3,
  elapsed: number,
  player: Point,
  celebrating: boolean,
  reduced: boolean,
): BernatCartPose {
  const stop = stops[stage]
  const dx = player.x - stop.wait.x
  const dy = player.y - stop.wait.y
  const dist = Math.hypot(dx, dy)
  const near = dist < 2.2
  const targetYaw = dist < 3.4 ? Math.atan2(dx, dy) : stop.waitYaw
  const blink = !reduced && elapsed % 4.6 > 4.46
  const action: BernatAction = celebrating ? 'cheer' : near ? 'wave' : 'wait'
  const armLift =
    action === 'cheer'
      ? reduced
        ? 0.85
        : 0.78 + 0.22 * Math.sin(elapsed * 7.5)
      : action === 'wave'
        ? reduced
          ? 0.7
          : 0.72 + 0.25 * Math.sin(elapsed * 6.0)
        : 0

  return {
    cart: {
      x: stop.cart.x,
      y: stop.cart.y,
      yaw: stop.cartYaw,
      lift: 0,
      wheelAngle: stage * 2.4,
      bounce: 0,
      cargoStage: stage,
      cargoPop: 1,
    },
    bernat: {
      x: stop.wait.x,
      y: stop.wait.y,
      yaw: targetYaw,
      action,
      stridePhase: 0,
      lean: 0,
      headYaw: 0,
      blink,
      armLift,
    },
    anchor: {
      x: (stop.cart.x + stop.wait.x) * 0.5,
      y: (stop.cart.y + stop.wait.y) * 0.5,
    },
  }
}

export function sampleBernatReveal(
  stageIndex: 0 | 1 | 2,
  revealElapsed: number,
  player: Point,
  reduced: boolean,
): BernatCartPose {
  const nextStage = (stageIndex + 1) as 1 | 2 | 3
  const from = stops[stageIndex]
  const to = stops[nextStage]
  const leg = legs[stageIndex]

  if (reduced) {
    return sampleBernatIdle(nextStage, 0, player, nextStage === 3, true)
  }

  const pushDur = pushSeconds[stageIndex]
  const totalDur = loadPhaseSeconds + pushDur + parkSeconds
  const t = Math.max(0, Math.min(totalDur, revealElapsed))

  const startMove = samplePolyline(leg, 0)
  const endMove = samplePolyline(leg, 1)
  const grabPoint = handleBehindCart(from.cart, from.cartYaw)
  const releasePoint = handleBehindCart(to.cart, to.cartYaw)
  const baseWheels = stageIndex * 2.4

  if (t < loadPhaseSeconds) {
    const cargoLoaded = t >= loadLandAt
    const popElapsed = t - loadLandAt
    const cargoPop = cargoLoaded ? clamp01(popElapsed / 0.6) : 1
    const bounce = cargoLoaded ? Math.sin(clamp01(popElapsed / 0.42) * Math.PI) * 0.095 : 0
    const grabStart = 2.25

    if (t < grabStart) {
      const lookCartYaw = Math.atan2(from.cart.x - from.wait.x, from.cart.y - from.wait.y)
      return {
        cart: {
          x: from.cart.x,
          y: from.cart.y,
          yaw: from.cartYaw,
          lift: 0,
          wheelAngle: baseWheels,
          bounce,
          cargoStage: cargoLoaded ? nextStage : stageIndex,
          cargoPop,
        },
        bernat: {
          x: from.wait.x,
          y: from.wait.y,
          yaw: lookCartYaw,
          action: 'load',
          stridePhase: 0,
          lean: 0,
          headYaw: 0,
          blink: false,
          armLift: smooth(t / 1.1) * 0.72,
        },
        anchor: {
          x: (from.cart.x + from.wait.x) * 0.5,
          y: (from.cart.y + from.wait.y) * 0.5,
        },
      }
    }

    const grabT = smooth((t - grabStart) / (loadPhaseSeconds - grabStart))
    const bx = lerp(from.wait.x, grabPoint.x, grabT)
    const by = lerp(from.wait.y, grabPoint.y, grabT)
    const byaw = lerpAngle(
      Math.atan2(from.cart.x - from.wait.x, from.cart.y - from.wait.y),
      from.cartYaw,
      grabT,
    )
    const lift = smooth((t - (grabStart + 0.3)) / (loadPhaseSeconds - (grabStart + 0.3)))
    return {
      cart: {
        x: from.cart.x,
        y: from.cart.y,
        yaw: lerpAngle(from.cartYaw, startMove.yaw, grabT * 0.45),
        lift,
        wheelAngle: baseWheels,
        bounce,
        cargoStage: nextStage,
        cargoPop,
      },
      bernat: {
        x: bx,
        y: by,
        yaw: byaw,
        action: 'grab',
        stridePhase: grabT * Math.PI * 1.5,
        lean: grabT * 0.14,
        headYaw: 0,
        blink: false,
        armLift: 0.45 + 0.35 * grabT,
      },
      anchor: {
        x: (from.cart.x + bx) * 0.5,
        y: (from.cart.y + by) * 0.5,
      },
    }
  }

  if (t < loadPhaseSeconds + pushDur) {
    const pushT = (t - loadPhaseSeconds) / pushDur
    const eased = smooth(pushT)
    const sampled = samplePolyline(leg, eased)
    const yawBlend =
      pushT < 0.15
        ? lerpAngle(from.cartYaw, sampled.yaw, pushT / 0.15)
        : pushT > 0.85
          ? lerpAngle(sampled.yaw, to.cartYaw, (pushT - 0.85) / 0.15)
          : sampled.yaw
    const behind = handleBehindCart(sampled, yawBlend)
    const stridePhase = sampled.distance * 4.4
    return {
      cart: {
        x: sampled.x,
        y: sampled.y,
        yaw: yawBlend,
        lift: 1,
        wheelAngle: baseWheels + sampled.distance * 2.8,
        bounce: Math.abs(Math.sin(stridePhase)) * 0.015,
        cargoStage: nextStage,
        cargoPop: 1,
      },
      bernat: {
        x: behind.x,
        y: behind.y,
        yaw: yawBlend,
        action: 'push',
        stridePhase,
        lean: 0.22,
        headYaw: 0,
        blink: false,
        armLift: 0.52,
      },
      anchor: {
        x: (sampled.x + behind.x) * 0.5,
        y: (sampled.y + behind.y) * 0.5,
      },
    }
  }

  const parkT = smooth((t - loadPhaseSeconds - pushDur) / parkSeconds)
  const bx = lerp(releasePoint.x, to.wait.x, parkT)
  const by = lerp(releasePoint.y, to.wait.y, parkT)
  const dx = player.x - to.wait.x
  const dy = player.y - to.wait.y
  const playerYaw = Math.hypot(dx, dy) < 3.4 ? Math.atan2(dx, dy) : to.waitYaw
  const byaw = lerpAngle(to.cartYaw, playerYaw, parkT)
  return {
    cart: {
      x: to.cart.x,
      y: to.cart.y,
      yaw: to.cartYaw,
      lift: 1 - smooth(parkT * 1.4),
      wheelAngle: baseWheels + endMove.total * 2.8,
      bounce: 0,
      cargoStage: nextStage,
      cargoPop: 1,
    },
    bernat: {
      x: bx,
      y: by,
      yaw: byaw,
      action: parkT > 0.85 ? (nextStage === 3 ? 'cheer' : 'wait') : 'park',
      stridePhase: parkT * Math.PI * 2,
      lean: (1 - parkT) * 0.14,
      headYaw: 0,
      blink: false,
      armLift: parkT > 0.85 && nextStage === 3 ? 0.85 : (1 - parkT) * 0.35,
    },
    anchor: {
      x: (to.cart.x + bx) * 0.5,
      y: (to.cart.y + by) * 0.5,
    },
  }
}
