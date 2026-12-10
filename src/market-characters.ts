import { BernatCartModel, BernatCartSprite } from './bernat-model'
import {
  bernatRevealDuration,
  sampleBernatIdle,
  sampleBernatReveal,
  type BernatCartPose,
  type Point,
} from './bernat-motion'
import { type Scene25D } from './scenes-25d'

type Project = (x: number, y: number) => Point

export class MarketCharacters {
  private sprite = new BernatCartSprite()
  private cheerUntil = 0
  private greetedStage = -1
  private currentPose: BernatCartPose

  constructor(initialStage: 0 | 1 | 2 | 3) {
    this.currentPose = sampleBernatIdle(initialStage, 0, { x: 0, y: 5.2 }, false, false)
  }

  get pose(): BernatCartPose {
    return this.currentPose
  }

  celebrate(elapsed: number) {
    this.cheerUntil = Math.max(this.cheerUntil, elapsed + 2.2)
  }

  updateIdle(
    elapsed: number,
    stageIndex: 0 | 1 | 2 | 3,
    player: Point,
    reduced: boolean,
  ) {
    const dist = Math.hypot(
      player.x - this.currentPose.bernat.x,
      player.y - this.currentPose.bernat.y,
    )
    if (dist < 1.85 && this.greetedStage !== stageIndex) {
      this.greetedStage = stageIndex
      this.cheerUntil = Math.max(this.cheerUntil, elapsed + 1.1)
    }
    this.currentPose = sampleBernatIdle(
      stageIndex,
      elapsed,
      player,
      elapsed < this.cheerUntil,
      reduced,
    )
  }

  updateReveal(
    stageIndex: 0 | 1 | 2,
    revealElapsed: number,
    player: Point,
    reduced: boolean,
  ) {
    this.currentPose = sampleBernatReveal(stageIndex, revealElapsed, player, reduced)
  }

  revealDuration(stageIndex: 0 | 1 | 2, reduced: boolean): number {
    return bernatRevealDuration(stageIndex, reduced)
  }

  layers(
    c: CanvasRenderingContext2D,
    point: Project,
    scale: number,
    elapsed: number,
    reduced: boolean,
    scene?: Scene25D,
  ): { y: number; draw: () => void }[] {
    const pose = this.currentPose
    return [
      {
        y: pose.cart.y,
        draw: () => this.sprite.drawCart(c, pose, point, scale, elapsed, reduced, scene),
      },
      {
        y: pose.bernat.y,
        draw: () => this.sprite.drawBernat(c, pose, point, scale, elapsed, reduced, scene),
      },
    ]
  }

  dispose() {
    this.sprite.dispose()
  }
}

export { BernatCartModel }
