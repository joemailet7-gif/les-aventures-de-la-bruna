import { asset } from './assets'
import {
  orchardExitPos,
  orchardStages,
  orchardSteps,
  orchardWorld,
  type OrchardMissionState,
} from './orchard-mission'
import { drawOrchardTrailEmblem } from './orchard-trail-emblem'
import { RabbitSprite, type RabbitVariant } from './rabbit-model'
import { rabbitBurrowRoutes, rabbitMotion } from './rabbit-motion'
import { trailBounds } from './region-signs'
import { fireflyArt, paintFirefly, StoneFireflies } from './stone-fireflies'

type Point = { x: number; y: number }
type Project = (x: number, y: number) => Point

const TWO_PI = Math.PI * 2
const EXIT_SIGN_WIDTH = 1.62
const REVEAL_DURATION = [1.85, 2.05, 2.15] as const
const BED_CENTERS: readonly (readonly [number, number])[] = [
  orchardWorld(0.675, 0.69),
  orchardWorld(0.305, 0.375),
  orchardWorld(0.385, 0.24),
]

const clamp = (n: number) => Math.max(0, Math.min(1, n))
const ease = (n: number) => {
  const t = clamp(n)
  return t * t * (3 - 2 * t)
}
const popEase = (n: number) => {
  const t = clamp(n)
  if (t <= 0) return 0
  if (t >= 1) return 1
  return 1 + Math.sin(t * Math.PI * 1.4) * 0.16 * (1 - t)
}

function sprite(file: string): HTMLImageElement {
  const img = new Image()
  img.src = asset('illustrat/' + file)
  return img
}

export class OrchardScenery {
  private exitArt = sprite('hort-cartell-pilota.png')
  private rabbitSprite = new RabbitSprite()
  private glyph = fireflyArt()
  private flies: StoneFireflies

  private revealingStage: -1 | 0 | 1 | 2 = -1
  private revealElapsed = 0
  private onRevealDone?: () => void
  private flyFrom: Point = { x: 0, y: 0 }
  private flyTo: Point = { x: 0, y: 0 }
  private player: Point = { x: 0, y: 5.2 }
  private elapsed = 0

  constructor(private state: () => OrchardMissionState) {
    const paths: Point[][] = [
      [
        { x: 1.5, y: 2.0 },
        { x: -0.6, y: 0.4 },
        { x: -2.2, y: -1.1 },
      ],
      [
        { x: -3.2, y: -2.6 },
        { x: -2.7, y: -3.5 },
      ],
      [
        { x: -1.0, y: -4.7 },
        { x: -0.4, y: -5.0 },
      ],
    ]
    const orbit = [
      { x: BED_CENTERS[0][0], y: BED_CENTERS[0][1], height: 0.72 },
      { x: BED_CENTERS[1][0], y: BED_CENTERS[1][1], height: 0.76 },
      { x: BED_CENTERS[2][0], y: BED_CENTERS[2][1], height: 0.8 },
      { x: orchardExitPos[0], y: orchardExitPos[1], height: 1.05 },
    ]
    this.flies = new StoneFireflies(orbit, paths, this.activeStage(), false)
  }

  get busy(): boolean {
    return this.revealingStage !== -1
  }

  activeStage(): 0 | 1 | 2 | 3 {
    const s = this.state()
    if (s.solved >= orchardSteps && s.clueSeen) return 3
    if (s.solved >= orchardSteps) return 2
    return Math.min(2, Math.floor(s.solved / 2)) as 0 | 1 | 2
  }

  revealStage(stageIndex: 0 | 1 | 2, player: Point, onDone: () => void) {
    this.revealingStage = stageIndex
    this.revealElapsed = 0
    this.onRevealDone = onDone
    if (stageIndex === 1) {
      const [bx, by] = orchardWorld(0.61, 0.465)
      this.flyFrom = { x: bx, y: by }
      this.flyTo = { x: player.x, y: player.y }
    }
  }

  camera(reduced: boolean): { amount: number; x: number; y: number } | undefined {
    if (reduced || this.revealingStage === -1) return undefined
    const total = REVEAL_DURATION[this.revealingStage]
    const t = this.revealElapsed / total
    const amount = ease(t * 7.0) * (1 - ease((t - 0.86) * 7.0))
    if (this.revealingStage === 0) {
      const [x, y] = orchardWorld(0.675, 0.69)
      return { amount, x, y }
    }
    if (this.revealingStage === 1) {
      const p = this.arcPoint(ease(clamp(t / 0.85)))
      return { amount, x: p.x, y: p.y }
    }
    const [x, y] = BED_CENTERS[2]
    return { amount, x, y }
  }

  update(dt: number, player: Point, reduced: boolean) {
    this.elapsed += dt
    this.player = player
    if (this.revealingStage !== -1) {
      this.revealElapsed += dt
      const total = reduced ? 0.35 : REVEAL_DURATION[this.revealingStage]
      if (this.revealElapsed >= total) {
        this.revealingStage = -1
        const done = this.onRevealDone
        this.onRevealDone = undefined
        done?.()
      }
    } else {
      this.flies.update(this.activeStage(), dt, reduced)
    }
  }

  private arcPoint(t: number): Point {
    return {
      x: this.flyFrom.x + (this.flyTo.x - this.flyFrom.x) * t,
      y: this.flyFrom.y + (this.flyTo.y - this.flyFrom.y) * t - Math.sin(t * Math.PI) * 1.4,
    }
  }

  private drawStar(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
    c.beginPath()
    c.moveTo(x - r, y)
    c.quadraticCurveTo(x, y - r * 0.18, x, y - r * 1.2)
    c.quadraticCurveTo(x, y - r * 0.18, x + r, y)
    c.quadraticCurveTo(x, y + r * 0.18, x, y + r * 1.2)
    c.quadraticCurveTo(x, y + r * 0.18, x - r, y)
    c.fill()
  }

  private drawBedClues(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    u: number,
    v: number,
    reduced: boolean,
  ) {
    const [wx, wy] = orchardWorld(u, v)
    const p = point(wx, wy)
    const pulse = reduced ? 0.6 : 0.45 + 0.35 * Math.sin(this.elapsed * 3.0)
    c.save()
    const glow = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, scale * 0.25)
    glow.addColorStop(0, `rgba(255, 226, 130, ${pulse * 0.7})`)
    glow.addColorStop(1, 'rgba(255, 226, 130, 0)')
    c.fillStyle = glow
    c.beginPath()
    c.arc(p.x, p.y, scale * 0.25, 0, TWO_PI)
    c.fill()

    // Dos aglans mig enterrats a la terra remenada
    for (const [dx, dy, rot] of [
      [-0.08, 0.02, -0.3],
      [0.09, -0.03, 0.4],
    ] as const) {
      c.fillStyle = '#d99a3c'
      c.beginPath()
      c.ellipse(p.x + dx * scale, p.y + dy * scale, scale * 0.048, scale * 0.034, rot, 0, TWO_PI)
      c.fill()
      c.fillStyle = '#75461b'
      c.beginPath()
      c.ellipse(
        p.x + (dx - 0.01) * scale,
        p.y + (dy - 0.02) * scale,
        scale * 0.052,
        scale * 0.024,
        rot,
        Math.PI,
        TWO_PI,
      )
      c.fill()
    }
    c.restore()
  }

  private drawCrop(
    c: CanvasRenderingContext2D,
    p: Point,
    scale: number,
    kind: number,
    growth: number,
  ) {
    if (growth <= 0.02) return
    const s = scale * 0.2 * growth
    c.save()
    c.translate(p.x, p.y)
    // Ombra a terra
    c.fillStyle = 'rgba(28, 16, 8, 0.34)'
    c.beginPath()
    c.ellipse(0, s * 0.06, s * 0.42, s * 0.18, 0, 0, TWO_PI)
    c.fill()

    if (kind === 0) {
      // Pastanaga
      c.fillStyle = '#ef7e22'
      c.beginPath()
      c.ellipse(0, -s * 0.14, s * 0.22, s * 0.24, 0, 0, TWO_PI)
      c.fill()
      c.fillStyle = '#4f9e39'
      for (const a of [-0.45, 0, 0.45]) {
        c.beginPath()
        c.ellipse(Math.sin(a) * s * 0.16, -s * 0.48, s * 0.1, s * 0.25, a, 0, TWO_PI)
        c.fill()
      }
    } else if (kind === 1) {
      // Tomàquet
      c.fillStyle = '#62a840'
      c.beginPath()
      c.ellipse(0, -s * 0.12, s * 0.34, s * 0.18, 0, 0, TWO_PI)
      c.fill()
      c.fillStyle = '#e03e32'
      c.beginPath()
      c.arc(0, -s * 0.22, s * 0.24, 0, TWO_PI)
      c.fill()
      c.fillStyle = '#ff9c8a'
      c.beginPath()
      c.arc(-s * 0.08, -s * 0.29, s * 0.07, 0, TWO_PI)
      c.fill()
    } else if (kind === 2) {
      // Enciam
      c.fillStyle = '#4d9637'
      c.beginPath()
      c.arc(0, -s * 0.16, s * 0.31, 0, TWO_PI)
      c.fill()
      c.fillStyle = '#7ed158'
      c.beginPath()
      c.arc(-s * 0.07, -s * 0.22, s * 0.22, 0, TWO_PI)
      c.fill()
      c.beginPath()
      c.arc(s * 0.09, -s * 0.2, s * 0.2, 0, TWO_PI)
      c.fill()
    } else {
      // Albergínia
      c.fillStyle = '#6f3294'
      c.beginPath()
      c.ellipse(0, -s * 0.22, s * 0.21, s * 0.29, 0.18, 0, TWO_PI)
      c.fill()
      c.fillStyle = '#5ca13c'
      c.beginPath()
      c.ellipse(0, -s * 0.46, s * 0.14, s * 0.09, 0, 0, TWO_PI)
      c.fill()
    }
    c.restore()
  }

  private drawBedCropsRect(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    u0: number,
    v0: number,
    u1: number,
    v1: number,
    growth: number,
    offset: number,
  ) {
    const cols = 3
    const rows = 3
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const u = u0 + ((col + 0.5) / cols) * (u1 - u0)
        const v = v0 + ((r + 0.5) / rows) * (v1 - v0)
        const [wx, wy] = orchardWorld(u, v)
        const stagger = clamp((growth - (r * 0.08 + col * 0.05)) * 1.45)
        this.drawCrop(c, point(wx, wy), scale, (r + col + offset) % 4, popEase(stagger))
      }
    }
  }

  private drawBedCropsIso(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    top: readonly [number, number],
    right: readonly [number, number],
    left: readonly [number, number],
    growth: number,
    offset: number,
  ) {
    const cols = 3
    const rows = 3
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const tc = (col + 0.5) / cols
        const tr = (r + 0.5) / rows
        const u = top[0] + (right[0] - top[0]) * tc + (left[0] - top[0]) * tr
        const v = top[1] + (right[1] - top[1]) * tc + (left[1] - top[1]) * tr
        const [wx, wy] = orchardWorld(u, v)
        const stagger = clamp((growth - (r * 0.09 + col * 0.06)) * 1.45)
        this.drawCrop(c, point(wx, wy), scale, (r + col + offset) % 4, popEase(stagger))
      }
    }
  }

  private drawSparkleBurst(c: CanvasRenderingContext2D, p: Point, scale: number, t: number) {
    c.save()
    const glow = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, scale * 1.1)
    glow.addColorStop(0, `rgba(255, 240, 170, ${(1 - t) * 0.65})`)
    glow.addColorStop(1, 'rgba(255, 240, 170, 0)')
    c.fillStyle = glow
    c.beginPath()
    c.arc(p.x, p.y, scale * 1.1, 0, TWO_PI)
    c.fill()

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TWO_PI + 0.2
      const dist = scale * (0.2 + ease(t) * (0.75 + (i % 3) * 0.15))
      const sx = p.x + Math.cos(a) * dist
      const sy = p.y + Math.sin(a) * dist * 0.6 - t * scale * 0.3
      c.globalAlpha = (1 - t) * 0.95
      c.fillStyle = i % 2 === 0 ? '#fff9d6' : '#ffd978'
      this.drawStar(c, sx, sy, scale * (0.045 + (i % 2) * 0.02))
    }
    c.restore()
  }

  private drawAcornTrail(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    reduced: boolean,
  ) {
    const spots: readonly [number, number][] = [
      [1.05, 3.65],
      [0.25, 3.85],
      [-0.7, 3.4],
      [-1.55, 2.75],
      [-2.1, 1.95],
    ]
    c.save()
    spots.forEach(([wx, wy], i) => {
      const p = point(wx, wy)
      const pulse = reduced ? 0.6 : 0.45 + 0.35 * Math.sin(this.elapsed * 3.2 + i * 0.9)
      const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, scale * 0.18)
      g.addColorStop(0, `rgba(255, 224, 128, ${pulse * 0.65})`)
      g.addColorStop(1, 'rgba(255, 224, 128, 0)')
      c.fillStyle = g
      c.beginPath()
      c.arc(p.x, p.y, scale * 0.18, 0, TWO_PI)
      c.fill()

      c.fillStyle = '#d99a3c'
      c.beginPath()
      c.ellipse(p.x, p.y, scale * 0.055, scale * 0.04, 0.25, 0, TWO_PI)
      c.fill()
      c.fillStyle = '#75461b'
      c.beginPath()
      c.ellipse(
        p.x - scale * 0.015,
        p.y - scale * 0.022,
        scale * 0.06,
        scale * 0.028,
        0.25,
        Math.PI,
        TWO_PI,
      )
      c.fill()
    })
    c.restore()
  }

  private drawBenchMapBasket(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    reduced: boolean,
  ) {
    const [bx, by] = orchardWorld(0.61, 0.465)
    const p = point(bx, by)
    const glint = reduced ? 0.5 : 0.45 + 0.4 * Math.sin(this.elapsed * 3.4)
    c.save()
    c.translate(p.x, p.y - scale * 0.24)
    const halo = c.createRadialGradient(0, 0, 0, 0, 0, scale * 0.36)
    halo.addColorStop(0, `rgba(255, 232, 150, ${glint * 0.65})`)
    halo.addColorStop(1, 'rgba(255, 232, 150, 0)')
    c.fillStyle = halo
    c.beginPath()
    c.arc(0, 0, scale * 0.36, 0, TWO_PI)
    c.fill()

    c.fillStyle = '#c4833d'
    c.strokeStyle = '#5e3c1b'
    c.lineWidth = Math.max(1.2, scale * 0.022)
    c.beginPath()
    c.ellipse(0, scale * 0.03, scale * 0.13, scale * 0.075, 0, 0, TWO_PI)
    c.fill()
    c.stroke()

    c.fillStyle = '#f6e0ae'
    c.strokeStyle = '#9a6b33'
    c.beginPath()
    c.roundRect(-scale * 0.09, -scale * 0.06, scale * 0.19, scale * 0.065, scale * 0.025)
    c.fill()
    c.stroke()
    c.fillStyle = '#c94c38'
    c.fillRect(-scale * 0.01, -scale * 0.062, scale * 0.028, scale * 0.07)
    c.restore()
  }

  private drawFlyingMap(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    reduced: boolean,
  ) {
    if (reduced || this.revealingStage !== 1) return
    const progress = clamp(this.revealElapsed / 1.55)
    if (progress >= 1) return
    const t = ease(progress)
    const pos = this.arcPoint(t)
    const p = point(pos.x, pos.y)

    c.save()
    const trailGlow = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, scale * 0.45)
    trailGlow.addColorStop(0, 'rgba(255, 234, 150, 0.7)')
    trailGlow.addColorStop(1, 'rgba(255, 234, 150, 0)')
    c.fillStyle = trailGlow
    c.beginPath()
    c.arc(p.x, p.y, scale * 0.45, 0, TWO_PI)
    c.fill()

    c.translate(p.x, p.y)
    c.rotate(-0.25 + progress * Math.PI * 2)
    c.fillStyle = '#f8e4b5'
    c.strokeStyle = '#8b5e2a'
    c.lineWidth = Math.max(1.5, scale * 0.03)
    c.beginPath()
    c.roundRect(-scale * 0.18, -scale * 0.07, scale * 0.36, scale * 0.14, scale * 0.05)
    c.fill()
    c.stroke()
    c.fillStyle = '#c94c38'
    c.fillRect(-scale * 0.02, -scale * 0.072, scale * 0.045, scale * 0.145)
    c.restore()
  }

  /** Part posterior del cau: ombra, buit fosc, vora de terra del darrere i herba alta que l'envolta. */
  private drawBurrowBack(c: CanvasRenderingContext2D, p: Point, scale: number, seed: number) {
    const rX = scale * 0.2
    const rY = scale * 0.085
    c.save()
    c.translate(p.x, p.y)

    // Ombra suau i terra remoguda que es fon amb la gespa (sense contorn dur)
    const soil = c.createRadialGradient(0, 0, rX * 0.3, 0, 0, rX * 1.7)
    soil.addColorStop(0, 'rgba(70, 46, 24, 0.9)')
    soil.addColorStop(0.55, 'rgba(96, 66, 34, 0.55)')
    soil.addColorStop(1, 'rgba(96, 66, 34, 0)')
    c.fillStyle = soil
    c.beginPath()
    c.ellipse(0, rY * 0.1, rX * 1.7, rY * 1.75, 0, 0, TWO_PI)
    c.fill()

    // Buit del cau amb profunditat
    const hole = c.createRadialGradient(0, -rY * 0.2, rX * 0.1, 0, 0, rX * 1.0)
    hole.addColorStop(0, '#0d0703')
    hole.addColorStop(0.7, '#1f1109')
    hole.addColorStop(1, '#3a2312')
    c.fillStyle = hole
    c.beginPath()
    c.ellipse(0, 0, rX, rY, 0, 0, TWO_PI)
    c.fill()

    // Llavi superior de terra que dóna gruix al forat
    c.fillStyle = '#7a5230'
    c.beginPath()
    c.ellipse(0, -rY * 0.12, rX * 1.04, rY * 0.78, 0, Math.PI * 1.04, Math.PI * 1.96)
    c.ellipse(0, -rY * 0.02, rX * 0.9, rY * 0.64, 0, Math.PI * 1.96, Math.PI * 1.04, true)
    c.fill()

    // Herba alta darrere i als costats (queda per darrere del conill)
    this.drawBurrowGrass(c, rX, rY, scale, seed, true)
    c.restore()
  }

  /** Part davantera: llavi de terra i flocs d'herba que tapen la base del conill en entrar o sortir. */
  private drawBurrowFront(c: CanvasRenderingContext2D, p: Point, scale: number, seed: number) {
    const rX = scale * 0.2
    const rY = scale * 0.085
    c.save()
    c.translate(p.x, p.y)

    // Llavi davanter de terra
    const lip = c.createLinearGradient(0, 0, 0, rY * 1.5)
    lip.addColorStop(0, '#8b6038')
    lip.addColorStop(1, 'rgba(105, 74, 40, 0)')
    c.fillStyle = lip
    c.beginPath()
    c.ellipse(0, rY * 0.15, rX * 1.08, rY * 0.95, 0, 0.05 * Math.PI, 0.95 * Math.PI)
    c.ellipse(0, rY * 0.45, rX * 0.88, rY * 0.5, 0, 0.95 * Math.PI, 0.05 * Math.PI, true)
    c.fill()

    // Pedretes
    const side = seed % 2 === 0 ? 1 : -1
    c.fillStyle = '#b9a892'
    c.beginPath()
    c.ellipse(side * rX * 0.95, rY * 0.8, scale * 0.03, scale * 0.02, 0.2, 0, TWO_PI)
    c.fill()
    c.fillStyle = '#9d8a74'
    c.beginPath()
    c.ellipse(side * rX * 0.7, rY * 1.05, scale * 0.02, scale * 0.014, -0.2, 0, TWO_PI)
    c.fill()

    this.drawBurrowGrass(c, rX, rY, scale, seed, false)
    c.restore()
  }

  /** Flocs d'herba en anell al voltant del forat; `back` dibuixa la meitat posterior, sinó l'anterior. */
  private drawBurrowGrass(
    c: CanvasRenderingContext2D,
    rX: number,
    rY: number,
    scale: number,
    seed: number,
    back: boolean,
  ) {
    const greens = ['#3f7a2b', '#4f8e33', '#62a33e', '#7bb84a'] as const
    const count = 26
    c.lineCap = 'round'
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TWO_PI
      const isBack = Math.sin(a) < 0
      if (isBack !== back) continue
      const jitter = Math.sin((i + seed * 7) * 12.9898) * 0.5 + 0.5
      const jitter2 = Math.sin((i + seed * 3) * 78.233) * 0.5 + 0.5
      const ring = 1.12 + jitter * 0.34
      const bx = Math.cos(a) * rX * ring
      const by = Math.sin(a) * rY * ring
      const h = scale * (0.05 + jitter2 * 0.07) * (back ? 1.25 : 0.9)
      const lean = Math.cos(a) * 0.5 + (jitter - 0.5) * 0.5
      c.strokeStyle = greens[(i + seed) % greens.length]
      c.lineWidth = Math.max(1.1, scale * 0.014)
      for (let b = -1; b <= 1; b++) {
        c.beginPath()
        c.moveTo(bx + b * scale * 0.008, by)
        c.quadraticCurveTo(
          bx + (lean + b * 0.35) * h * 0.5,
          by - h * 0.6,
          bx + (lean + b * 0.55) * h,
          by - h * (1 - Math.abs(b) * 0.25),
        )
        c.stroke()
      }
    }
  }

  private addBurrowEntries(
    entries: { y: number; draw: () => void }[],
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    variant: RabbitVariant,
  ) {
    const route = rabbitBurrowRoutes[variant]
    const holes = [route.from, route.to] as const
    holes.forEach((hole, i) => {
      const seed = variant * 2 + i
      // El forat i l'herba del darrere es pinten sempre sota el conill...
      entries.push({
        y: hole.y - 0.06,
        draw: () => this.drawBurrowBack(c, point(hole.x, hole.y), scale, seed),
      })
      // ...i el llavi i l'herba del davant per sobre, de manera que el conill surt "de dins".
      entries.push({
        y: hole.y + 0.04,
        draw: () => this.drawBurrowFront(c, point(hole.x, hole.y), scale, seed),
      })
    })
  }

  private rabbitEntry(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    variant: RabbitVariant,
    pop: number,
    celebrating: boolean,
    reduced: boolean,
  ): { y: number; draw: () => void } | undefined {
    const motion = rabbitMotion(this.elapsed, variant, celebrating, reduced)
    if (!motion.visible) return undefined

    const holeClipY =
      motion.holeWorldX !== undefined && motion.holeWorldY !== undefined
        ? point(motion.holeWorldX, motion.holeWorldY).y + scale * 0.03
        : undefined

    return {
      y: motion.y,
      draw: () =>
        this.rabbitSprite.draw(
          c,
          {
            variant,
            yaw: motion.yaw,
            clip: motion.clip,
            clipTime: motion.clipTime,
            pop,
            hopHeight: motion.hopHeight,
            sinkOffset: motion.sinkOffset,
            pitch: motion.pitch,
            shadowScale: motion.shadowScale,
            holeClipY,
          },
          point(motion.x, motion.y),
          scale,
          reduced,
        ),
    }
  }

  private drawExit(c: CanvasRenderingContext2D, p: Point, scale: number) {
    if (!this.exitArt.complete || !this.exitArt.naturalWidth) {
      c.save()
      c.translate(p.x, p.y)
      c.fillStyle = '#57351c'
      c.fillRect(-scale * 0.06, -scale * 0.9, scale * 0.12, scale * 0.9)
      drawOrchardTrailEmblem(c, 0, -scale * 1.05, scale * 0.25)
      c.restore()
      return
    }
    const width = scale * EXIT_SIGN_WIDTH
    const height = (width * this.exitArt.naturalHeight) / this.exitArt.naturalWidth
    const x = p.x - width / 2
    const y = p.y - height
    c.save()
    c.fillStyle = '#45312050'
    c.beginPath()
    c.ellipse(p.x + scale * 0.035, p.y, width * 0.14, width * 0.035, 0, 0, TWO_PI)
    c.fill()
    c.drawImage(this.exitArt, x, y, width, height)
    c.restore()
  }

  bounds(index: 0 | 1 | 2 | 3, project: Project, scale: number) {
    if (index === 3) {
      const p = project(orchardExitPos[0], orchardExitPos[1])
      if (this.exitArt.complete && this.exitArt.naturalWidth) {
        const width = scale * EXIT_SIGN_WIDTH
        const height = (width * this.exitArt.naturalHeight) / this.exitArt.naturalWidth
        const padding = Math.max(6, (44 - width) / 2, (44 - height) / 2)
        return {
          x: p.x - width / 2 - padding,
          y: p.y - height - padding,
          width: width + padding * 2,
          height: height + padding * 2,
        }
      }
      const b = trailBounds('exit', p, scale)
      return { ...b, y: b.y - scale * 0.46, height: b.height + scale * 0.46 }
    }
    const [sx, sy] = BED_CENTERS[index]
    const p = project(sx, sy)
    const size = Math.max(76, scale * 1.85)
    return { x: p.x - size / 2, y: p.y - size * 0.72, width: size, height: size }
  }

  layers(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    reduced: boolean,
  ): { y: number; draw: () => void }[] {
    const s = this.state()
    const entries: { y: number; draw: () => void }[] = []

    // Bancal 1 (inferior dret): pistes abans, verdures brotades en completar
    const [, bed1Y] = orchardWorld(0.675, 0.735)
    if (s.solved < 2) {
      entries.push({
        y: bed1Y,
        draw: () => this.drawBedClues(c, point, scale, 0.675, 0.69, reduced),
      })
    } else {
      const growth =
        this.revealingStage === 0 ? clamp((this.revealElapsed - 0.15) / 1.1) : 1
      entries.push({
        y: bed1Y,
        draw: () =>
          this.drawBedCropsRect(c, point, scale, 0.6, 0.646, 0.736, 0.728, growth, 0),
      })
    }
    if (this.revealingStage === 0) {
      const [bx, by] = orchardWorld(0.675, 0.69)
      const t = clamp(this.revealElapsed / 1.35)
      entries.push({
        y: by + 0.5,
        draw: () => this.drawSparkleBurst(c, point(bx, by), scale, t),
      })
    }

    // Rastre d'aglans després de completar el bancal 1
    if (s.solved >= 2 && (this.revealingStage !== 0 || this.revealElapsed > 0.75)) {
      entries.push({
        y: 3.9,
        draw: () => this.drawAcornTrail(c, point, scale, reduced),
      })
    }

    // Bancal 2 (mitjà esquerre) + cistellet/mapa al banc central
    const [, bed2Y] = orchardWorld(0.305, 0.425)
    if (s.solved < 4) {
      entries.push({
        y: bed2Y,
        draw: () => this.drawBedClues(c, point, scale, 0.305, 0.375, reduced),
      })
      const [, benchY] = orchardWorld(0.61, 0.465)
      entries.push({
        y: benchY + 0.04,
        draw: () => this.drawBenchMapBasket(c, point, scale, reduced),
      })
    } else {
      const growth =
        this.revealingStage === 1 ? clamp((this.revealElapsed - 0.15) / 1.1) : 1
      entries.push({
        y: bed2Y,
        draw: () =>
          this.drawBedCropsIso(
            c,
            point,
            scale,
            [0.32, 0.33],
            [0.382, 0.38],
            [0.238, 0.372],
            growth,
            1,
          ),
      })
    }
    if (this.revealingStage === 1) {
      const [bx, by] = orchardWorld(0.305, 0.375)
      const t = clamp(this.revealElapsed / 1.2)
      entries.push({
        y: by + 0.5,
        draw: () => this.drawSparkleBurst(c, point(bx, by), scale, t),
      })
      entries.push({
        y: Math.max(this.flyFrom.y, this.flyTo.y) + 1.1,
        draw: () => this.drawFlyingMap(c, point, scale, reduced),
      })
    }

    // Bancal 3 (superior esquerre)
    const [, bed3Y] = orchardWorld(0.385, 0.285)
    if (s.solved < 6) {
      entries.push({
        y: bed3Y,
        draw: () => this.drawBedClues(c, point, scale, 0.385, 0.24, reduced),
      })
    } else {
      const growth =
        this.revealingStage === 2 ? clamp((this.revealElapsed - 0.15) / 1.1) : 1
      entries.push({
        y: bed3Y,
        draw: () =>
          this.drawBedCropsIso(
            c,
            point,
            scale,
            [0.402, 0.2],
            [0.465, 0.242],
            [0.308, 0.236],
            growth,
            2,
          ),
      })
    }

    // Dos conills 3D sempre visibles sobre terreny obert:
    // 0 = marró (vertical, zona superior dreta) i 1 = blanc (horitzontal, zona inferior esquerra)
    const celebrating = this.revealingStage !== -1 || (s.solved >= 6 && s.clueSeen)
    this.addBurrowEntries(entries, c, point, scale, 0)
    const r0 = this.rabbitEntry(c, point, scale, 0, 1, celebrating, reduced)
    if (r0) entries.push(r0)

    this.addBurrowEntries(entries, c, point, scale, 1)
    const r1 = this.rabbitEntry(c, point, scale, 1, 1, celebrating, reduced)
    if (r1) entries.push(r1)

    if (this.revealingStage === 2) {
      const [bx, by] = BED_CENTERS[2]
      const t = clamp(this.revealElapsed / 1.35)
      entries.push({
        y: by + 0.5,
        draw: () => this.drawSparkleBurst(c, point(bx, by), scale, t),
      })
    }

    // Cercle actiu sobre el bancal de la parada pendent
    const active = this.activeStage()
    if (active < 3 && this.revealingStage === -1) {
      const [ax, ay] = BED_CENTERS[active]
      entries.push({
        y: ay + 0.02,
        draw: () => {
          const p = point(ax, ay)
          const pulse = reduced ? 1 : 0.86 + 0.14 * Math.sin(this.elapsed * 3.2)
          c.save()
          c.strokeStyle = 'rgba(255, 224, 128, 0.85)'
          c.lineWidth = Math.max(2, scale * 0.045)
          c.beginPath()
          c.ellipse(p.x, p.y, scale * 0.56 * pulse, scale * 0.26 * pulse, 0, 0, TWO_PI)
          c.stroke()
          c.restore()
        },
      })
    }

    // Cartell de sortida cap a la Clariana del Futbol
    if (s.solved >= orchardSteps && s.clueSeen) {
      entries.push({
        y: orchardExitPos[1],
        draw: () => this.drawExit(c, point(orchardExitPos[0], orchardExitPos[1]), scale),
      })
    }

    return entries
  }

  swarm(c: CanvasRenderingContext2D, point: Project, scale: number, time: number) {
    for (const fly of this.flies.swarm(time)) {
      paintFirefly(
        c,
        this.glyph,
        point(fly.x, fly.y - fly.height),
        scale * 0.39,
        fly.glow,
        fly.angle,
      )
    }
  }

  dispose() {
    this.rabbitSprite.dispose()
  }
}
