import { asset } from './assets'
import { glaArtPath } from './companion-images'
import { GlaSprite } from './gla-sprite'
import {
  orchardExitPos,
  orchardStages,
  orchardSteps,
  orchardWorld,
  type OrchardMissionState,
} from './orchard-mission'
import { drawOrchardTrailEmblem } from './orchard-trail-emblem'
import { RabbitSprite, type RabbitAction, type RabbitVariant } from './rabbit-model'
import { trailBounds } from './region-signs'
import { spriteReady } from './roc-idle-sprite'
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
  private glaFallback = (() => {
    const img = new Image()
    img.src = glaArtPath()
    return img
  })()
  private glaSprite = new GlaSprite()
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
    } else if (stageIndex === 2) {
      this.flyFrom = { x: 0.45, y: -4.05 }
      this.flyTo = { x: player.x + 0.52, y: player.y + 0.15 }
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
    const g = ease(clamp(t / 0.85))
    return {
      amount,
      x: this.flyFrom.x + (this.flyTo.x - this.flyFrom.x) * g,
      y: this.flyFrom.y + (this.flyTo.y - this.flyFrom.y) * g,
    }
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
    const cols = 4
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

  private rabbitPatrols: readonly (readonly Point[])[] = [
    [
      { x: orchardWorld(0.555, 0.675)[0], y: orchardWorld(0.555, 0.675)[1] },
      { x: orchardWorld(0.535, 0.755)[0], y: orchardWorld(0.535, 0.755)[1] },
      { x: orchardWorld(0.615, 0.605)[0], y: orchardWorld(0.615, 0.605)[1] },
    ],
    [
      { x: orchardWorld(0.415, 0.37)[0], y: orchardWorld(0.415, 0.37)[1] },
      { x: orchardWorld(0.365, 0.46)[0], y: orchardWorld(0.365, 0.46)[1] },
      { x: orchardWorld(0.455, 0.42)[0], y: orchardWorld(0.455, 0.42)[1] },
    ],
    [
      { x: orchardWorld(0.495, 0.265)[0], y: orchardWorld(0.495, 0.265)[1] },
      { x: orchardWorld(0.545, 0.295)[0], y: orchardWorld(0.545, 0.295)[1] },
      { x: orchardWorld(0.475, 0.335)[0], y: orchardWorld(0.475, 0.335)[1] },
    ],
  ]

  private rabbitEntry(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    variant: RabbitVariant,
    pop: number,
    celebrating: boolean,
    reduced: boolean,
  ): { y: number; draw: () => void } {
    const patrol = this.rabbitPatrols[variant]
    const cycle = 3.2
    const hopSpan = 0.75
    const t = reduced ? 0 : (this.elapsed + variant * 1.15) % (cycle * patrol.length)
    const seg = Math.floor(t / cycle)
    const local = t - seg * cycle
    const from = patrol[seg]
    const to = patrol[(seg + 1) % patrol.length]
    const hopping = !reduced && !celebrating && local < hopSpan
    const u = hopping ? ease(local / hopSpan) : 0
    const wx = from.x + (to.x - from.x) * u
    const wy = from.y + (to.y - from.y) * u

    const dx = this.player.x - wx
    const dy = this.player.y - wy
    const dist = Math.hypot(dx, dy)
    let yaw = hopping ? Math.atan2(to.x - from.x, to.y - from.y) : Math.atan2(dx, dy)
    let action: RabbitAction = 'idle'
    let hopHeight = 0
    if (celebrating) {
      action = 'celebrate'
      hopHeight = Math.abs(Math.sin(this.elapsed * 5.2 + variant)) * 0.24
    } else if (hopping) {
      action = 'hop'
      hopHeight = Math.sin(u * Math.PI) * 0.44
    } else if (dist < 2.5) {
      action = 'wave'
      hopHeight = Math.abs(Math.sin(this.elapsed * 3.8 + variant)) * 0.06
      yaw = Math.atan2(dx, dy)
    }
    return {
      y: wy,
      draw: () =>
        this.rabbitSprite.draw(
          c,
          {
            variant,
            yaw,
            action,
            phase: this.elapsed + variant * 1.7,
            pop,
            hopHeight,
            hopProgress: hopping ? local / hopSpan : undefined,
          },
          point(wx, wy),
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
          this.drawBedCropsRect(c, point, scale, 0.59, 0.642, 0.765, 0.732, growth, 0),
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

    // Conillets 3D animats que salten d'un punt a l'altre
    entries.push(
      this.rabbitEntry(
        c,
        point,
        scale,
        0,
        1,
        this.revealingStage === 0 || (s.solved >= 6 && s.clueSeen),
        reduced,
      ),
    )

    if (s.solved >= 4) {
      const pop =
        this.revealingStage === 1 ? popEase(clamp((this.revealElapsed - 0.45) / 0.6)) : 1
      entries.push(
        this.rabbitEntry(c, point, scale, 1, pop, this.revealingStage === 1, reduced),
      )
    }

    if (s.solved >= 6 && (s.clueSeen || this.revealingStage === 2)) {
      const pop =
        this.revealingStage === 2 ? popEase(clamp((this.revealElapsed - 0.45) / 0.6)) : 1
      entries.push(
        this.rabbitEntry(c, point, scale, 2, pop, true, reduced),
      )
    }

    // La Gla esperant al berenador abans del retrobament (i saltant cap a la Bruna durant revealStage(2))
    if (!s.clueSeen || this.revealingStage === 2) {
      let gx = 0.45
      let gy = -4.05
      let jump = reduced ? 0 : Math.abs(Math.sin(this.elapsed * 3.4)) * 0.08
      let moving = false
      let heading = 0.25
      if (this.revealingStage === 2) {
        const g = ease(clamp(this.revealElapsed / 1.55))
        gx = this.flyFrom.x + (this.flyTo.x - this.flyFrom.x) * g
        gy = this.flyFrom.y + (this.flyTo.y - this.flyFrom.y) * g
        jump = Math.sin(g * Math.PI) * 0.45
        moving = g < 0.95
        heading = Math.atan2(this.flyTo.x - this.flyFrom.x, this.flyTo.y - this.flyFrom.y)
      }
      entries.push({
        y: gy,
        draw: () => {
          const img = this.glaSprite.image(
            this.glaFallback,
            { heading, moving, distance: this.elapsed * 2.4 },
            this.elapsed,
            reduced,
            this.revealingStage === 2 ? clamp(this.revealElapsed / 1.5) : undefined,
          )
          if (!spriteReady(img)) return
          const p = point(gx, gy)
          const size = 1.26 * scale
          c.fillStyle = '#081d2070'
          c.beginPath()
          c.ellipse(p.x, p.y + 1, size * 0.23, size * 0.083, 0, 0, TWO_PI)
          c.fill()
          c.drawImage(img, p.x - size / 2, p.y - size * 0.86 - jump * scale, size, size)
        },
      })
      if (this.revealingStage === 2 && this.revealElapsed > 0.7) {
        const t = clamp((this.revealElapsed - 0.7) / 1.1)
        entries.push({
          y: gy + 0.5,
          draw: () => this.drawSparkleBurst(c, point(gx, gy - 0.4), scale, t),
        })
      }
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
