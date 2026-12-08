import { asset } from './assets'
import { MarketCharacters } from './market-characters'
import {
  marketCartPos,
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
const LOAD_SECONDS = 1.45
const REDUCED_LOAD_SECONDS = 0.28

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
  private cartEmpty = sprite('mercat-carro-buit.png')
  private cargoSprites = [
    sprite('mercat-carrega-fruita.png'),
    sprite('mercat-carrega-verdures.png'),
    sprite('mercat-carrega-final.png'),
  ] as const
  private glyph = fireflyArt()
  private signs = new RegionSigns()
  private flies: StoneFireflies
  readonly characters: MarketCharacters

  private visibleCartStage: 0 | 1 | 2 | 3
  private revealingStage: -1 | 0 | 1 | 2 = -1
  private revealElapsed = 0
  private onRevealDone?: () => void
  private elapsed = 0

  constructor(private state: () => MarketMissionState, scene: Scene25D = market25D) {
    const current = state()
    this.visibleCartStage = current.cartStage
    this.characters = new MarketCharacters(this.activeStage())

    const stops: Point[] = [
      { x: marketStages[0].point[0], y: marketStages[0].point[1] },
      { x: marketStages[1].point[0], y: marketStages[1].point[1] },
      { x: marketStages[2].point[0], y: marketStages[2].point[1] },
      { x: marketExitPos[0], y: marketExitPos[1] },
    ]
    const paths = scene.fireflyPath?.length === 3
      ? scene.fireflyPath.map(segment =>
          segment.slice(1, -1).map(([u, v]) => {
            const [x, y] = marketWorld(u, v)
            return { x, y }
          }),
        )
      : stops.slice(0, -1).map((from, i) => sceneRoute(scene, from, stops[i + 1]))

    const orbit = [
      { x: stops[0].x + 0.35, y: stops[0].y - 0.15, height: 0.95 },
      { x: stops[1].x - 0.35, y: stops[1].y - 0.15, height: 0.95 },
      { x: marketCartPos[0], y: marketCartPos[1], height: 1.05 },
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
    const t = this.revealElapsed / LOAD_SECONDS
    const amount = ease(t * 2.8) * (1 - ease((t - 0.72) * 3.5))
    return { amount, x: marketCartPos[0] * 0.55, y: marketCartPos[1] + 0.55 }
  }

  update(dt: number, player: Point, reduced: boolean) {
    this.elapsed += dt
    const current = this.state()
    if (this.revealingStage !== -1) {
      this.revealElapsed += dt
      const duration = reduced ? REDUCED_LOAD_SECONDS : LOAD_SECONDS
      if (this.revealElapsed >= duration * 0.65) {
        this.visibleCartStage = Math.max(this.visibleCartStage, this.revealingStage + 1) as 0 | 1 | 2 | 3
      }
      if (this.revealElapsed >= duration) {
        this.visibleCartStage = current.cartStage
        this.revealingStage = -1
        const done = this.onRevealDone
        this.onRevealDone = undefined
        done?.()
      }
    } else {
      this.visibleCartStage = current.cartStage
      this.flies.update(this.activeStage(), dt, reduced)
    }
    this.characters.update(dt, this.elapsed, this.activeStage(), player, reduced)
  }

  bounds(index: 0 | 1 | 2 | 3, project: Project, scale: number) {
    if (index === 3) {
      return trailBounds('exit', project(marketExitPos[0], marketExitPos[1]), scale)
    }
    const [wx, wy] = marketStages[index].point
    const p = project(wx, wy)
    const size = Math.max(58, scale * 1.45)
    return { x: p.x - size / 2, y: p.y - size * 0.85, width: size, height: size }
  }

  private drawCart(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    scene: Scene25D,
    reduced: boolean,
  ) {
    if (!this.cartEmpty.complete || !this.cartEmpty.naturalWidth) return
    const [cx, cy] = marketCartPos
    const localScale = scale * sceneScale(scene, cy)
    const p = point(cx, cy)
    const w = localScale * 2.42
    const h = (w * this.cartEmpty.naturalHeight) / this.cartEmpty.naturalWidth
    const bounce =
      !reduced && this.revealingStage !== -1
        ? Math.sin(clamp((this.revealElapsed / LOAD_SECONDS - 0.58) / 0.25) * Math.PI) * localScale * 0.06
        : 0

    c.save()
    c.fillStyle = '#1b261c66'
    c.beginPath()
    c.ellipse(p.x - w * 0.02, p.y + h * 0.02, w * 0.43, w * 0.14, -0.08, 0, TWO_PI)
    c.fill()

    c.translate(p.x, p.y + bounce)
    const drawLayer = (img: HTMLImageElement, dx: number, dy: number, ratio: number) => {
      if (!img.complete || !img.naturalWidth) return
      const lw = w * ratio
      const lh = (lw * img.naturalHeight) / img.naturalWidth
      c.drawImage(img, dx - lw / 2, dy - lh / 2, lw, lh)
    }

    // Back cargo (veggies top-right in cart bed) & final top sacks draw seamlessly with fruit baskets
    c.drawImage(this.cartEmpty, -w / 2, -h * 0.84, w, h)

    if (this.visibleCartStage >= 1) {
      drawLayer(this.cargoSprites[0], -w * 0.08, -h * 0.44, 0.46)
    }
    if (this.visibleCartStage >= 2) {
      drawLayer(this.cargoSprites[1], w * 0.12, -h * 0.54, 0.48)
    }
    if (this.visibleCartStage >= 3) {
      drawLayer(this.cargoSprites[2], -w * 0.02, -h * 0.62, 0.44)
    }

    // Celebratory golden sparkle over full cart
    if (this.state().solved >= marketSteps) {
      const pulse = reduced ? 0.85 : 0.65 + 0.35 * Math.sin(this.elapsed * 2.8)
      const glow = c.createRadialGradient(0, -h * 0.48, 0, 0, -h * 0.48, w * 0.45)
      glow.addColorStop(0, `rgba(255, 224, 130, ${0.26 * pulse})`)
      glow.addColorStop(1, 'rgba(255, 224, 130, 0)')
      c.fillStyle = glow
      c.beginPath()
      c.arc(0, -h * 0.48, w * 0.45, 0, TWO_PI)
      c.fill()
    }
    c.restore()
  }

  private drawStallTransformation(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    scene: Scene25D,
  ) {
    const solved = this.state().solved

    // Fruit stall foreground baskets beside lower-right stall
    const [fx, fy] = marketWorld(818 / 1254, 622 / 1254)
    const fp = point(fx, fy)
    const fScale = scale * sceneScale(scene, fy)
    c.save()
    c.translate(fp.x, fp.y)
    if (solved >= 3 && this.cargoSprites[0].complete && this.cargoSprites[0].naturalWidth) {
      const bw = fScale * 0.92
      const bh = (bw * this.cargoSprites[0].naturalHeight) / this.cargoSprites[0].naturalWidth
      c.fillStyle = '#18241955'
      c.beginPath()
      c.ellipse(0, 0, bw * 0.38, bw * 0.13, 0, 0, TWO_PI)
      c.fill()
      c.drawImage(this.cargoSprites[0], -bw / 2, -bh * 0.84, bw, bh)
    } else {
      // Empty woven mats waiting for orders
      const doneCount = Math.min(3, solved)
      for (let i = 0; i < 3; i++) {
        const ox = (i - 1) * fScale * 0.24
        const oy = (i % 2) * fScale * 0.08
        c.fillStyle = i < doneCount ? '#e28836' : '#8f693e66'
        c.strokeStyle = '#5f4120'
        c.lineWidth = Math.max(1, fScale * 0.025)
        c.beginPath()
        c.ellipse(ox, oy, fScale * 0.11, fScale * 0.07, 0, 0, TWO_PI)
        c.fill()
        c.stroke()
      }
    }
    c.restore()

    // Veggie stall crates beside middle-left stall
    const [vx, vy] = marketWorld(425 / 1254, 512 / 1254)
    const vp = point(vx, vy)
    const vScale = scale * sceneScale(scene, vy)
    c.save()
    c.translate(vp.x, vp.y)
    if (solved >= 6 && this.cargoSprites[1].complete && this.cargoSprites[1].naturalWidth) {
      const cw = vScale * 0.98
      const ch = (cw * this.cargoSprites[1].naturalHeight) / this.cargoSprites[1].naturalWidth
      c.fillStyle = '#18241955'
      c.beginPath()
      c.ellipse(0, 0, cw * 0.38, cw * 0.13, 0, 0, TWO_PI)
      c.fill()
      c.drawImage(this.cargoSprites[1], -cw / 2, -ch * 0.84, cw, ch)
    } else if (solved >= 3) {
      const doneCount = Math.max(0, Math.min(3, solved - 3))
      for (let i = 0; i < 3; i++) {
        const ox = (i - 1) * vScale * 0.25
        const oy = (i % 2) * vScale * 0.07
        c.fillStyle = i < doneCount ? '#5c9d46' : '#7a593477'
        c.strokeStyle = '#4e351c'
        c.lineWidth = Math.max(1, vScale * 0.025)
        c.fillRect(ox - vScale * 0.1, oy - vScale * 0.07, vScale * 0.2, vScale * 0.14)
        c.strokeRect(ox - vScale * 0.1, oy - vScale * 0.07, vScale * 0.2, vScale * 0.14)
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
    const progress = clamp(this.revealElapsed / (LOAD_SECONDS * 0.72))
    if (progress >= 1) return

    const t = ease(progress)
    const [sx, sy] = marketStages[this.revealingStage].point
    const [ex, ey] = marketCartPos
    const x = sx + (ex - sx) * t
    const y = sy + (ey - sy) * t - Math.sin(t * Math.PI) * 1.15
    const p = point(x, y)
    const w = scale * 0.95 * (1 - 0.12 * t)
    const h = (w * img.naturalHeight) / img.naturalWidth
    c.save()
    c.globalAlpha = Math.min(1, progress * 3.5) * (progress > 0.85 ? (1 - progress) / 0.15 : 1)
    c.drawImage(img, p.x - w / 2, p.y - h * 0.65, w, h)
    paintFirefly(c, this.glyph, { x: p.x + w * 0.22, y: p.y - h * 0.3 }, scale * 0.34, 0.9, t * 4)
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
      { y: marketCartPos[1], draw: () => this.drawCart(c, point, scale, scene, reduced) },
      { y: marketStages[0].point[1] - 0.08, draw: () => this.drawStallTransformation(c, point, scale, scene) },
      ...this.characters.layers(c, point, scale, this.elapsed, reduced, scene),
    ]

    if (this.revealingStage !== -1) {
      entries.push({
        y: marketCartPos[1] + 0.6,
        draw: () => this.drawFlyingCargo(c, point, scale, reduced),
      })
    }

    // Active mission signpost / indicator ring under active zone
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
      paintFirefly(c, this.glyph, point(fly.x, fly.y - fly.height), scale * 0.39, fly.glow, fly.angle)
    }
  }
}
