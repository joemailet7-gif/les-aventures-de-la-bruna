import { asset } from './assets'
import { bernatStop } from './bernat-motion'
import { MarketCharacters } from './market-characters'
import {
  marketExitPos,
  marketStages,
  marketSteps,
  marketWorld,
  type MarketMissionState,
} from './market-mission'
import { RegionSigns, trailBounds } from './region-signs'
import { market25D, sceneRoute, sceneScale, type Scene25D } from './scenes-25d'
import { fireflyArt, paintFirefly, StoneFireflies } from './stone-fireflies'

type Point = { x: number; y: number }
type Project = (x: number, y: number) => Point

const TWO_PI = Math.PI * 2
const FLY_CARGO_SECONDS = 0.72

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

export class MarketScenery {
  private cargoSprites = [
    sprite('mercat-carrega-fruita.png'),
    sprite('mercat-carrega-verdures.png'),
    sprite('mercat-carrega-final.png'),
  ] as const
  private glyph = fireflyArt()
  private signs = new RegionSigns()
  private flies: StoneFireflies
  readonly characters: MarketCharacters

  private revealingStage: -1 | 0 | 1 | 2 = -1
  private revealElapsed = 0
  private onRevealDone?: () => void
  private elapsed = 0

  constructor(private state: () => MarketMissionState, scene: Scene25D = market25D) {
    this.characters = new MarketCharacters(this.activeStage())

    const stops: Point[] = [
      { x: marketStages[0].point[0], y: marketStages[0].point[1] },
      { x: marketStages[1].point[0], y: marketStages[1].point[1] },
      { x: marketStages[2].point[0], y: marketStages[2].point[1] },
      { x: marketExitPos[0], y: marketExitPos[1] },
    ]
    const paths =
      scene.fireflyPath?.length === 3
        ? scene.fireflyPath.map((segment) =>
            segment.slice(1, -1).map(([u, v]) => {
              const [x, y] = marketWorld(u, v)
              return { x, y }
            }),
          )
        : stops.slice(0, -1).map((from, i) => sceneRoute(scene, from, stops[i + 1]))

    const orbit = [
      { x: stops[0].x + 0.15, y: stops[0].y - 0.15, height: 0.95 },
      { x: stops[1].x - 0.15, y: stops[1].y - 0.15, height: 0.95 },
      { x: stops[2].x + 0.12, y: stops[2].y - 0.15, height: 1.05 },
      { x: marketExitPos[0], y: marketExitPos[1], height: 1.08 },
    ]
    this.flies = new StoneFireflies(orbit, paths, this.activeStage(), false)
  }

  get busy(): boolean {
    return this.revealingStage !== -1
  }

  activeStage(): 0 | 1 | 2 | 3 {
    const solved = this.state().solved
    if (solved >= marketSteps) return 3
    return Math.floor(solved / 3) as 0 | 1 | 2
  }

  revealLoad(stageIndex: 0 | 1 | 2, onDone: () => void) {
    this.revealingStage = stageIndex
    this.revealElapsed = 0
    this.onRevealDone = onDone
    this.characters.celebrate(this.elapsed)
  }

  camera(reduced: boolean): { amount: number; x: number; y: number } | undefined {
    if (reduced || this.revealingStage === -1) return undefined
    const total = this.characters.revealDuration(this.revealingStage, false)
    const t = this.revealElapsed / total
    const amount = ease(t * 4.0) * (1 - ease((t - 0.8) * 5.0))
    const anchor = this.characters.pose.anchor
    return { amount, x: anchor.x, y: anchor.y }
  }

  update(dt: number, player: Point, reduced: boolean) {
    this.elapsed += dt
    if (this.revealingStage !== -1) {
      this.revealElapsed += dt
      const duration = this.characters.revealDuration(this.revealingStage, reduced)
      this.characters.updateReveal(this.revealingStage, this.revealElapsed, player, reduced)
      if (this.revealElapsed >= duration) {
        this.revealingStage = -1
        this.characters.updateIdle(this.elapsed, this.activeStage(), player, reduced)
        const done = this.onRevealDone
        this.onRevealDone = undefined
        done?.()
      }
    } else {
      this.flies.update(this.activeStage(), dt, reduced)
      this.characters.updateIdle(this.elapsed, this.activeStage(), player, reduced)
    }
  }

  bounds(index: 0 | 1 | 2 | 3, project: Project, scale: number) {
    if (index === 3) {
      return trailBounds('exit', project(marketExitPos[0], marketExitPos[1]), scale)
    }
    const stop = bernatStop(index)
    const cx = (stop.cart.x + stop.wait.x) * 0.5
    const cy = (stop.cart.y + stop.wait.y) * 0.5
    const p = project(cx, cy)
    const size = Math.max(72, scale * 1.95)
    return { x: p.x - size / 2, y: p.y - size * 0.8, width: size, height: size }
  }

  private drawStallTransformation(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    scene: Scene25D,
  ) {
    const solved = this.state().solved

    // Cistells de fruita davant la parada inferior dreta
    const [fx, fy] = marketWorld(818 / 1254, 622 / 1254)
    const fp = point(fx, fy)
    const fScale = scale * sceneScale(scene, fy)
    c.save()
    c.translate(fp.x, fp.y)
    const doneFruits = Math.min(3, solved)
    const fruitColors = ['#e04638', '#f0902b', '#8ac440'] as const
    for (let i = 0; i < 3; i++) {
      const ox = (i - 1) * fScale * 0.25
      const oy = (i % 2) * fScale * 0.08
      const filled = i < doneFruits
      c.fillStyle = '#18241944'
      c.beginPath()
      c.ellipse(ox, oy + fScale * 0.02, fScale * 0.13, fScale * 0.06, 0, 0, TWO_PI)
      c.fill()
      c.fillStyle = filled ? '#c98842' : '#8f693e66'
      c.strokeStyle = '#5f4120'
      c.lineWidth = Math.max(1, fScale * 0.024)
      c.beginPath()
      c.ellipse(ox, oy, fScale * 0.12, fScale * 0.075, 0, 0, TWO_PI)
      c.fill()
      c.stroke()
      if (filled) {
        for (let k = -1; k <= 1; k++) {
          c.fillStyle = fruitColors[(i + k + 3) % fruitColors.length]
          c.beginPath()
          c.arc(
            ox + k * fScale * 0.042,
            oy - fScale * (0.03 + (k === 0 ? 0.02 : 0)),
            fScale * 0.038,
            0,
            TWO_PI,
          )
          c.fill()
        }
      }
    }
    c.restore()

    // Caixes de verdures davant la parada esquerra
    const [vx, vy] = marketWorld(425 / 1254, 512 / 1254)
    const vp = point(vx, vy)
    const vScale = scale * sceneScale(scene, vy)
    c.save()
    c.translate(vp.x, vp.y)
    const doneVeggies = Math.max(0, Math.min(3, solved - 3))
    const veggieColors = ['#ef7d22', '#dc3f35', '#68ab45'] as const
    for (let i = 0; i < 3; i++) {
      const ox = (i - 1) * vScale * 0.27
      const oy = (i % 2) * vScale * 0.07
      const filled = i < doneVeggies
      c.fillStyle = filled ? '#b97b3e' : '#7a593477'
      c.strokeStyle = '#4e351c'
      c.lineWidth = Math.max(1, vScale * 0.024)
      c.fillRect(ox - vScale * 0.11, oy - vScale * 0.07, vScale * 0.22, vScale * 0.14)
      c.strokeRect(ox - vScale * 0.11, oy - vScale * 0.07, vScale * 0.22, vScale * 0.14)
      if (filled) {
        for (let k = -1; k <= 1; k++) {
          c.fillStyle = veggieColors[(i + k + 3) % veggieColors.length]
          c.beginPath()
          c.arc(ox + k * vScale * 0.045, oy - vScale * 0.035, vScale * 0.036, 0, TWO_PI)
          c.fill()
        }
      }
    }
    c.restore()
  }

  private drawFlyingCargo(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    reduced: boolean,
  ) {
    if (reduced || this.revealingStage === -1) return
    const img = this.cargoSprites[this.revealingStage]
    if (!img.complete || !img.naturalWidth) return
    const progress = clamp(this.revealElapsed / FLY_CARGO_SECONDS)
    if (progress >= 1) return

    const t = ease(progress)
    const source =
      this.revealingStage === 0
        ? marketWorld(818 / 1254, 622 / 1254)
        : this.revealingStage === 1
          ? marketWorld(425 / 1254, 512 / 1254)
          : marketStages[2].point
    const cart = this.characters.pose.cart
    const x = source[0] + (cart.x - source[0]) * t
    const y = source[1] + (cart.y - source[1]) * t - Math.sin(t * Math.PI) * 1.1
    const p = point(x, y)
    const w = scale * 0.92 * (1 - 0.14 * t)
    const h = (w * img.naturalHeight) / img.naturalWidth
    c.save()
    c.globalAlpha = Math.min(1, progress * 3.5) * (progress > 0.85 ? (1 - progress) / 0.15 : 1)
    c.drawImage(img, p.x - w / 2, p.y - h * 0.65, w, h)
    paintFirefly(
      c,
      this.glyph,
      { x: p.x + w * 0.22, y: p.y - h * 0.3 },
      scale * 0.34,
      0.9,
      t * 4,
    )
    c.restore()
  }

  layers(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    reduced: boolean,
    scene: Scene25D = market25D,
  ): { y: number; draw: () => void }[] {
    const entries: { y: number; draw: () => void }[] = [
      {
        y: marketStages[0].point[1] - 0.08,
        draw: () => this.drawStallTransformation(c, point, scale, scene),
      },
      ...this.characters.layers(c, point, scale, this.elapsed, reduced, scene),
    ]

    if (this.revealingStage !== -1 && this.revealElapsed < FLY_CARGO_SECONDS) {
      entries.push({
        y: this.characters.pose.cart.y + 0.6,
        draw: () => this.drawFlyingCargo(c, point, scale, reduced),
      })
    }

    const active = this.activeStage()
    if (active < 3) {
      const [ax, ay] = marketStages[active].point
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

    entries.push({
      y: marketExitPos[1],
      draw: () =>
        this.signs.draw(
          c,
          'exit',
          point(marketExitPos[0], marketExitPos[1]),
          scale * 0.9,
          this.state().solved >= marketSteps ? 'active' : 'waiting',
          false,
          false,
          this.state().bookUnlocked,
        ),
    })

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
    this.characters.dispose()
  }
}
