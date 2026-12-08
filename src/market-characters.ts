import { asset } from './assets'
import { marketWorld } from './market-mission'
import { sceneScale, type Scene25D } from './scenes-25d'

type Point = { x: number; y: number }
type Project = (x: number, y: number) => Point

const bernatAnchors: readonly Point[] = [
  { x: marketWorld(845 / 1254, 652 / 1254)[0], y: marketWorld(845 / 1254, 652 / 1254)[1] },
  { x: marketWorld(404 / 1254, 522 / 1254)[0], y: marketWorld(404 / 1254, 522 / 1254)[1] },
  { x: marketWorld(768 / 1254, 272 / 1254)[0], y: marketWorld(768 / 1254, 272 / 1254)[1] },
  { x: marketWorld(768 / 1254, 272 / 1254)[0], y: marketWorld(768 / 1254, 272 / 1254)[1] },
]

const nuraAnchor: Point = {
  x: marketWorld(870 / 1254, 392 / 1254)[0],
  y: marketWorld(870 / 1254, 392 / 1254)[1],
}

export class MarketCharacters {
  private bernatImg = new Image()
  private nuraImg = new Image()
  private bernatPos: Point
  private bernatFacingLeft = false
  private cheerUntil = 0
  private greetedStage = -1

  constructor(initialStage: number) {
    this.bernatImg.src = asset('illustrat/shop-keeper-teixo.webp')
    this.nuraImg.src = asset('illustrat/shop-keeper-conilla.webp')
    const anchor = bernatAnchors[Math.min(3, Math.max(0, initialStage))]
    this.bernatPos = { ...anchor }
  }

  celebrate(elapsed: number) {
    this.cheerUntil = Math.max(this.cheerUntil, elapsed + 1.8)
  }

  update(dt: number, elapsed: number, stageIndex: number, player: Point, reduced: boolean) {
    const idx = Math.min(3, Math.max(0, stageIndex))
    const target = bernatAnchors[idx]
    const blend = reduced ? 1 : 1 - Math.exp(-dt * 2.4)
    this.bernatPos.x += (target.x - this.bernatPos.x) * blend
    this.bernatPos.y += (target.y - this.bernatPos.y) * blend

    const dx = player.x - this.bernatPos.x
    const dy = player.y - this.bernatPos.y
    const dist = Math.hypot(dx, dy)
    if (dist < 2.9) {
      this.bernatFacingLeft = dx < 0
    }
    if (dist < 1.85 && this.greetedStage !== idx) {
      this.greetedStage = idx
      this.cheerUntil = Math.max(this.cheerUntil, elapsed + 1.1)
    }
  }

  layers(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    elapsed: number,
    reduced: boolean,
    scene?: Scene25D,
  ): { y: number; draw: () => void }[] {
    const out: { y: number; draw: () => void }[] = []

    const drawCharacter = (
      img: HTMLImageElement,
      pos: Point,
      baseSize: number,
      flipX: boolean,
      cheer: boolean,
      phaseOffset: number,
    ) => {
      if (!img.complete || !img.naturalWidth) return
      const localScale = scale * (scene ? sceneScale(scene, pos.y) : 1)
      const p = point(pos.x, pos.y)
      const breath = reduced ? 0 : Math.sin(elapsed * 2.1 + phaseOffset) * 0.015
      const hop = !reduced && cheer ? Math.abs(Math.sin(elapsed * 7.2)) * localScale * 0.14 : 0
      const w = localScale * baseSize
      const h = (w * img.naturalHeight) / img.naturalWidth
      const drawW = w * (1 - breath * 0.45)
      const drawH = h * (1 + breath)

      c.save()
      c.fillStyle = '#182b2458'
      c.beginPath()
      c.ellipse(p.x, p.y, w * 0.25, w * 0.085, 0, 0, Math.PI * 2)
      c.fill()

      c.translate(p.x, p.y - hop)
      if (flipX) c.scale(-1, 1)
      c.drawImage(img, -drawW / 2, -drawH * 0.94, drawW, drawH)
      c.restore()
    }

    const cheering = elapsed < this.cheerUntil
    out.push({
      y: this.bernatPos.y,
      draw: () =>
        drawCharacter(this.bernatImg, this.bernatPos, 1.56, this.bernatFacingLeft, cheering, 0),
    })

    out.push({
      y: nuraAnchor.y,
      draw: () =>
        drawCharacter(this.nuraImg, nuraAnchor, 1.34, false, cheering, 1.7),
    })

    return out
  }
}
