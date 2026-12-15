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
import { trailBounds } from './region-signs'
import { spriteReady } from './roc-idle-sprite'
import { fireflyArt, paintFirefly, StoneFireflies } from './stone-fireflies'

type Point = { x: number; y: number }
type Project = (x: number, y: number) => Point

const TWO_PI = Math.PI * 2
const EXIT_SIGN_WIDTH = 1.62
const REVEAL_DURATION = [1.85, 2.05, 2.15] as const

const clamp = (n: number) => Math.max(0, Math.min(1, n))
const ease = (n: number) => {
  const t = clamp(n)
  return t * t * (3 - 2 * t)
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
  private glyph = fireflyArt()
  private flies: StoneFireflies

  private revealingStage: -1 | 0 | 1 | 2 = -1
  private revealElapsed = 0
  private onRevealDone?: () => void
  private flyFrom: Point = { x: 0, y: 0 }
  private flyTo: Point = { x: 0, y: 0 }
  private elapsed = 0

  constructor(private state: () => OrchardMissionState) {
    const stops: Point[] = [
      { x: orchardStages[0].point[0], y: orchardStages[0].point[1] },
      { x: orchardStages[1].point[0], y: orchardStages[1].point[1] },
      { x: orchardStages[2].point[0], y: orchardStages[2].point[1] },
      { x: orchardExitPos[0], y: orchardExitPos[1] },
    ]
    const paths: Point[][] = [
      [
        { x: -1.6, y: 3.9 },
        { x: -2.6, y: 2.9 },
        { x: -2.7, y: 1.6 },
      ],
      [
        { x: 0.4, y: 0.15 },
        { x: 2.5, y: -1.0 },
        { x: 2.4, y: -2.6 },
      ],
      [{ x: 0.85, y: -4.45 }],
    ]
    const orbit = [
      { x: stops[0].x + 0.25, y: stops[0].y - 0.15, height: 0.9 },
      { x: stops[1].x - 0.2, y: stops[1].y - 0.2, height: 0.95 },
      { x: stops[2].x - 0.25, y: stops[2].y - 0.1, height: 1.0 },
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
      const [bx, by] = orchardWorld(0.615, 0.485)
      this.flyFrom = { x: bx, y: by }
      this.flyTo = { x: player.x, y: player.y }
    } else if (stageIndex === 2) {
      this.flyFrom = { x: 0.35, y: -3.75 }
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

  update(dt: number, reduced: boolean) {
    this.elapsed += dt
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

  private drawSoilMounds(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    u0: number,
    v0: number,
    u1: number,
    v1: number,
    alpha: number,
    withAcorns: boolean,
  ) {
    if (alpha <= 0.01) return
    c.save()
    c.globalAlpha = alpha
    const cols = 4
    const rows = 3
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const u = u0 + ((col + 0.5) / cols) * (u1 - u0)
        const v = v0 + ((r + 0.5) / rows) * (v1 - v0)
        const [wx, wy] = orchardWorld(u, v)
        const p = point(wx, wy)
        c.fillStyle = (r + col) % 2 === 0 ? '#5c3c20' : '#4a2f18'
        c.beginPath()
        c.ellipse(p.x, p.y, scale * 0.16, scale * 0.09, 0, 0, TWO_PI)
        c.fill()
        if (withAcorns && (r + col) % 3 === 0) {
          c.fillStyle = '#d99a3c'
          c.beginPath()
          c.ellipse(p.x + scale * 0.03, p.y - scale * 0.02, scale * 0.045, scale * 0.032, 0.3, 0, TWO_PI)
          c.fill()
          c.fillStyle = '#75461b'
          c.beginPath()
          c.ellipse(p.x + scale * 0.015, p.y - scale * 0.038, scale * 0.048, scale * 0.022, 0.3, Math.PI, TWO_PI)
          c.fill()
        }
      }
    }
    c.restore()
  }

  private drawSparkleBurst(
    c: CanvasRenderingContext2D,
    p: Point,
    scale: number,
    t: number,
  ) {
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

  private drawAcornTrail(c: CanvasRenderingContext2D, point: Project, scale: number, reduced: boolean) {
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
      c.ellipse(p.x - scale * 0.015, p.y - scale * 0.022, scale * 0.06, scale * 0.028, 0.25, Math.PI, TWO_PI)
      c.fill()
    })
    c.restore()
  }

  private drawBenchMapBasket(c: CanvasRenderingContext2D, point: Project, scale: number, reduced: boolean) {
    const [bx, by] = orchardWorld(0.615, 0.485)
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

    // Cistellet petit
    c.fillStyle = '#c4833d'
    c.strokeStyle = '#5e3c1b'
    c.lineWidth = Math.max(1.2, scale * 0.022)
    c.beginPath()
    c.ellipse(0, scale * 0.03, scale * 0.13, scale * 0.075, 0, 0, TWO_PI)
    c.fill()
    c.stroke()

    // Pergamí del mapa enrotllat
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

  private drawFlyingMap(c: CanvasRenderingContext2D, point: Project, scale: number, reduced: boolean) {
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

  private drawRabbit(
    c: CanvasRenderingContext2D,
    p: Point,
    scale: number,
    phase: number,
    pop: number,
    reduced: boolean,
  ) {
    const hop = reduced ? 0 : Math.abs(Math.sin(this.elapsed * 3.1 + phase)) * scale * 0.085
    const earWiggle = reduced ? 0 : Math.sin(this.elapsed * 4.2 + phase) * 0.12
    const s = scale * 0.42 * pop
    if (s <= 1) return

    c.save()
    c.translate(p.x, p.y)
    c.fillStyle = 'rgba(20, 38, 22, 0.28)'
    c.beginPath()
    c.ellipse(0, 0, s * 0.45, s * 0.16, 0, 0, TWO_PI)
    c.fill()

    c.translate(0, -hop)
    // Cua rodoneta
    c.fillStyle = '#ffffff'
    c.beginPath()
    c.arc(-s * 0.34, -s * 0.24, s * 0.14, 0, TWO_PI)
    c.fill()

    // Cos
    c.fillStyle = '#fdfaf4'
    c.strokeStyle = '#b9a794'
    c.lineWidth = Math.max(1, s * 0.04)
    c.beginPath()
    c.ellipse(0, -s * 0.32, s * 0.33, s * 0.36, 0, 0, TWO_PI)
    c.fill()
    c.stroke()

    // Orelles
    for (const [ox, rot] of [
      [-s * 0.14, -0.22 + earWiggle],
      [s * 0.12, 0.2 - earWiggle],
    ] as const) {
      c.save()
      c.translate(ox, -s * 0.88)
      c.rotate(rot)
      c.fillStyle = '#fdfaf4'
      c.beginPath()
      c.ellipse(0, -s * 0.22, s * 0.11, s * 0.32, 0, 0, TWO_PI)
      c.fill()
      c.stroke()
      c.fillStyle = '#f7b2c0'
      c.beginPath()
      c.ellipse(0, -s * 0.22, s * 0.055, s * 0.22, 0, 0, TWO_PI)
      c.fill()
      c.restore()
    }

    // Cap
    c.fillStyle = '#fdfaf4'
    c.beginPath()
    c.arc(0, -s * 0.72, s * 0.28, 0, TWO_PI)
    c.fill()
    c.stroke()

    // Ulls i nas
    c.fillStyle = '#2d201a'
    c.beginPath()
    c.arc(-s * 0.1, -s * 0.75, s * 0.04, 0, TWO_PI)
    c.arc(s * 0.1, -s * 0.75, s * 0.04, 0, TWO_PI)
    c.fill()
    c.fillStyle = '#f28c9f'
    c.beginPath()
    c.arc(0, -s * 0.67, s * 0.042, 0, TWO_PI)
    c.fill()
    c.restore()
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
    const [sx, sy] = orchardStages[index].point
    const p = project(sx, sy)
    const size = Math.max(72, scale * 1.65)
    return { x: p.x - size / 2, y: p.y - size * 0.75, width: size, height: size }
  }

  layers(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    reduced: boolean,
  ): { y: number; draw: () => void }[] {
    const s = this.state()
    const entries: { y: number; draw: () => void }[] = []

    // Bancal 1 (inferior dret): terra remenada fins a completar la parada 1
    const [, bed1Y] = orchardWorld(0.675, 0.74)
    if (s.solved < 2 || this.revealingStage === 0) {
      const alpha =
        this.revealingStage === 0 ? 1 - ease(clamp(this.revealElapsed / 0.85)) : 1
      entries.push({
        y: bed1Y,
        draw: () => this.drawSoilMounds(c, point, scale, 0.585, 0.635, 0.765, 0.735, alpha, true),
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

    // Bancal 2 (superior esquerre) + cistellet/mapa al banc central
    const [, bed2Y] = orchardWorld(0.3, 0.37)
    if (s.solved < 4 || this.revealingStage === 1) {
      const alpha =
        this.revealingStage === 1 ? 1 - ease(clamp(this.revealElapsed / 0.85)) : 1
      entries.push({
        y: bed2Y,
        draw: () => this.drawSoilMounds(c, point, scale, 0.225, 0.275, 0.375, 0.365, alpha, false),
      })
      const [, benchY] = orchardWorld(0.615, 0.485)
      entries.push({
        y: benchY + 0.04,
        draw: () => this.drawBenchMapBasket(c, point, scale, reduced),
      })
    }
    if (this.revealingStage === 1) {
      const [bx, by] = orchardWorld(0.3, 0.325)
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

    // Conillets animats progressius
    if (s.solved >= 2) {
      const [rx, ry] = orchardWorld(0.66, 0.61)
      const pop =
        this.revealingStage === 0 ? ease(clamp((this.revealElapsed - 0.65) / 0.6)) : 1
      entries.push({
        y: ry,
        draw: () => this.drawRabbit(c, point(rx, ry), scale, 0, pop, reduced),
      })
    }
    if (s.solved >= 4) {
      const [rx, ry] = orchardWorld(0.28, 0.245)
      const pop =
        this.revealingStage === 1 ? ease(clamp((this.revealElapsed - 0.65) / 0.6)) : 1
      entries.push({
        y: ry,
        draw: () => this.drawRabbit(c, point(rx, ry), scale, 1.8, pop, reduced),
      })
    }
    if (s.solved >= 6 && (s.clueSeen || this.revealingStage === 2)) {
      const [rx, ry] = orchardWorld(0.7, 0.34)
      const pop =
        this.revealingStage === 2 ? ease(clamp((this.revealElapsed - 0.55) / 0.6)) : 1
      entries.push({
        y: ry,
        draw: () => this.drawRabbit(c, point(rx, ry), scale, 3.4, pop, reduced),
      })
    }

    // La Gla esperant al berenador abans del retrobament (i saltant cap a la Bruna durant revealStage(2))
    if (!s.clueSeen || this.revealingStage === 2) {
      let gx = 0.35
      let gy = -3.75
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

    // Cercle actiu de la parada pendent
    const active = this.activeStage()
    if (active < 3 && this.revealingStage === -1) {
      const [ax, ay] = orchardStages[active].point
      entries.push({
        y: ay + 0.02,
        draw: () => {
          const p = point(ax, ay)
          const pulse = reduced ? 1 : 0.86 + 0.14 * Math.sin(this.elapsed * 3.2)
          c.save()
          c.strokeStyle = 'rgba(255, 224, 128, 0.85)'
          c.lineWidth = Math.max(2, scale * 0.045)
          c.beginPath()
          c.ellipse(p.x, p.y, scale * 0.36 * pulse, scale * 0.15 * pulse, 0, 0, TWO_PI)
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
}
