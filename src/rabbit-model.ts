import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { asset, embeddedModel } from './assets'
import type { RabbitClipName, RabbitVariant } from './rabbit-motion'

export type { RabbitClipName, RabbitVariant } from './rabbit-motion'

const modelPath = 'models/conill-hort.glb'
// Ajustat a l’alçada real del model `conill.glb` lliurat per l’usuari (~0.78 u, pelvis a y = 0.21)
const viewSpan = 1.32
const viewLookY = 0.36
const viewElevation = 0.52
const groundRatio = 0.5 + (viewLookY * Math.cos(viewElevation)) / viewSpan
const characterScale = 1.16
// Els conills de l'Hort es mostren a la meitat de la mida original del model
const sizeFactor = 0.5

export interface RabbitPose {
  variant: RabbitVariant
  yaw: number
  clip: RabbitClipName
  clipTime: number
  pop: number
  hopHeight: number
  /** Desplaçament vertical en unitats d’escala (negatiu = enfonsat dins del cau). */
  sinkOffset?: number
  /** Inclinació del cos en radians (negatiu = morro amunt, positiu = morro avall). */
  pitch?: number
  /** Escala de l’ombra de contacte (0–1). */
  shadowScale?: number
  /** Línia horitzontal en coordenades lògiques del llenç on es retalla la part baixa dins el forat. */
  holeClipY?: number
}

const FALLBACK_COLORS = ['#b88255', '#faf6ef'] as const

function release(model: T.Object3D) {
  const geometries = new Set<T.BufferGeometry>()
  const materials = new Set<T.Material>()
  const textures = new Set<T.Texture>()
  model.traverse((part) => {
    if (!(part instanceof T.Mesh)) return
    geometries.add(part.geometry)
    for (const material of ([] as T.Material[]).concat(part.material)) {
      materials.add(material)
      if ('map' in material && material.map instanceof T.Texture) textures.add(material.map)
    }
  })
  for (const geometry of geometries) geometry.dispose()
  for (const texture of textures) texture.dispose()
  for (const material of materials) material.dispose()
}

/** Mateix model 3D articulat (`conill-hort.glb`) carregat amb GLTFLoader i AnimationMixer. */
export class RabbitModel {
  private scene = new T.Scene()
  private camera = new T.OrthographicCamera(
    -viewSpan / 2,
    viewSpan / 2,
    viewSpan / 2,
    -viewSpan / 2,
    0.1,
    24,
  )
  private turn = new T.Group()
  private mixer: T.AnimationMixer
  private actions: Map<string, T.AnimationAction>
  private root: T.Object3D
  private furMap: T.Texture | null = null
  private bellyMap: T.Texture | null = null
  private furEntries: { mat: T.MeshStandardMaterial; origColor: T.Color }[] = []
  private lastVariant: RabbitVariant = 0
  private lastKey = ''
  private lastSize = 0

  static async create() {
    const loader = new GLTFLoader()
    const bytes = embeddedModel(modelPath)
    const { scene, animations } = await (bytes
      ? loader.parseAsync(bytes, '')
      : loader.loadAsync(asset(modelPath)))
    try {
      const renderer = new T.WebGLRenderer({
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
      })
      return new RabbitModel(scene, animations, renderer)
    } catch (error) {
      release(scene)
      throw error
    }
  }

  private constructor(
    private model: T.Object3D,
    animations: T.AnimationClip[],
    private renderer: T.WebGLRenderer,
  ) {
    renderer.setClearColor(0, 0)
    renderer.outputColorSpace = T.SRGBColorSpace
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12

    // Localitza les textures originals de pelatge (marró a `pelvis` i blanc crema a `tail`)
    // per poder mostrar el conill marró (0) i el conill blanc (1) sense perdre detall.
    const firstMeshMap = (node: T.Object3D | undefined): T.Texture | null => {
      let found: T.Texture | null = null
      node?.traverse((child) => {
        if (found || !(child instanceof T.Mesh)) return
        for (const m of ([] as T.Material[]).concat(child.material)) {
          if (m instanceof T.MeshStandardMaterial && m.map) {
            found = m.map
            break
          }
        }
      })
      return found
    }
    this.furMap = firstMeshMap(model.getObjectByName('pelvis'))
    this.bellyMap = firstMeshMap(model.getObjectByName('tail'))

    if (this.furMap) {
      const seenMats = new Set<T.Material>()
      model.traverse((child) => {
        if (!(child instanceof T.Mesh)) return
        for (const m of ([] as T.Material[]).concat(child.material)) {
          if (seenMats.has(m) || !(m instanceof T.MeshStandardMaterial)) continue
          seenMats.add(m)
          if (m.map === this.furMap) {
            this.furEntries.push({ mat: m, origColor: m.color.clone() })
          }
        }
      })
    }

    this.turn.add(model)
    this.scene.add(this.turn)
    this.scene.add(new T.HemisphereLight('#fffaf0', '#6d8a55', 1.95))

    const sun = new T.DirectionalLight('#fff2d4', 2.05)
    sun.position.set(-3.2, 6.2, 4.8)
    this.scene.add(sun)

    const rim = new T.DirectionalLight('#dff3ff', 1.1)
    rim.position.set(3.8, 2.8, -3.6)
    this.scene.add(rim)

    this.camera.position.set(
      0,
      viewLookY + 8 * Math.sin(viewElevation),
      8 * Math.cos(viewElevation),
    )
    this.camera.lookAt(0, viewLookY, 0)

    this.mixer = new T.AnimationMixer(model)
    this.actions = new Map(animations.map((clip) => [clip.name, this.mixer.clipAction(clip)]))
    this.root = model.getObjectByName('Conill') ?? model
  }

  get canvas() {
    return this.renderer.domElement
  }

  render(pose: RabbitPose, size: number): HTMLCanvasElement {
    const quantizedTime = Math.floor(pose.clipTime * 24) / 24
    const quantizedYaw = Math.round(pose.yaw * 24) / 24
    const quantizedPitch = Math.round((pose.pitch ?? 0) * 24) / 24
    const key = `${pose.variant}|${pose.clip}|${quantizedTime}|${quantizedYaw}|${quantizedPitch}|${size}`
    if (key === this.lastKey) return this.canvas

    if (pose.variant !== this.lastVariant && this.furEntries.length > 0) {
      const useWhite = pose.variant === 1 && this.bellyMap !== null
      for (const entry of this.furEntries) {
        entry.mat.map = useWhite ? this.bellyMap : this.furMap
        if (useWhite) entry.mat.color.set('#ffffff')
        else entry.mat.color.copy(entry.origColor)
        entry.mat.needsUpdate = true
      }
      this.lastVariant = pose.variant
    }

    this.mixer.stopAllAction()
    const action = this.actions.get(pose.clip) ?? this.actions.get('repos')
    if (action) {
      const duration = action.getClip().duration || 1
      action.reset().play().setEffectiveWeight(1)
      action.time =
        pose.clip === 'correr' || pose.clip === 'repos'
          ? ((quantizedTime % duration) + duration) % duration
          : Math.max(0, Math.min(duration, quantizedTime))
    }
    this.mixer.update(0)

    // Neutralitza la translació, rotació i escala cuites al node arrel `Conill`
    // perquè la coreografia de `rabbit-motion.ts` situï el conill i el retalli als caus.
    this.root.position.set(0, 0, 0)
    this.root.rotation.set(0, 0, 0)
    this.root.scale.set(1, 1, 1)

    this.turn.rotation.order = 'YXZ'
    this.turn.rotation.set(quantizedPitch, quantizedYaw, 0)
    if (this.lastSize !== size) {
      this.renderer.setSize(size, size, false)
      this.lastSize = size
    }
    this.renderer.render(this.scene, this.camera)
    this.lastKey = key
    return this.canvas
  }

  dispose() {
    this.mixer.stopAllAction()
    this.mixer.uncacheRoot(this.model)
    release(this.model)
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}

export class RabbitSprite {
  private model?: RabbitModel
  private failed = false
  private disposed = false
  private readonly onLost = () => {
    this.model?.canvas.removeEventListener('webglcontextlost', this.onLost)
    this.model?.dispose()
    this.model = undefined
    this.failed = true
  }

  constructor() {
    void RabbitModel.create()
      .then((model) => {
        if (this.disposed) {
          model.dispose()
          return
        }
        this.model = model
        model.canvas.addEventListener('webglcontextlost', this.onLost)
      })
      .catch(() => {
        if (!this.disposed) this.failed = true
      })
  }

  draw(
    c: CanvasRenderingContext2D,
    pose: RabbitPose,
    p: { x: number; y: number },
    scale: number,
    reduced: boolean,
  ) {
    const pop = Math.max(0, Math.min(1, pose.pop))
    if (pop <= 0.02) return

    const hop = reduced ? 0 : pose.hopHeight
    const sink = reduced ? 0 : pose.sinkOffset ?? 0
    const span = scale * characterScale * viewSpan * 0.98 * sizeFactor * pop
    const density = c.getTransform().a || 1
    const size = Math.min(384, Math.max(128, Math.ceil((span * density) / 32) * 32))
    const shadowScale = Math.max(0, Math.min(1, pose.shadowScale ?? 1 - hop * 0.7))

    c.save()

    // Ombra de contacte natural sobre l’herba (no es pinta quan el conill ja és dins el cau)
    if (shadowScale > 0.05 && pose.holeClipY === undefined) {
      c.fillStyle = `rgba(18, 34, 20, ${0.28 * shadowScale})`
      c.beginPath()
      c.ellipse(
        p.x,
        p.y + scale * 0.02,
        scale * 0.3 * pop * shadowScale * sizeFactor,
        scale * 0.1 * pop * shadowScale * sizeFactor,
        0,
        0,
        Math.PI * 2,
      )
      c.fill()
    }

    // Retall net a la boca del forat quan el conill surt o entra al cau
    if (pose.holeClipY !== undefined) {
      const clipTop = p.y - span * 2.2
      const clipHeight = Math.max(0, pose.holeClipY - clipTop)
      c.beginPath()
      c.rect(p.x - span * 1.4, clipTop, span * 2.8, clipHeight)
      c.clip()
    }

    const drawTop = p.y - span * groundRatio - hop * scale * sizeFactor - sink * scale * 0.85 * sizeFactor

    if (this.model && !this.failed) {
      const canvas = this.model.render(
        reduced ? { ...pose, clip: 'repos', clipTime: 0, hopHeight: 0, sinkOffset: 0 } : pose,
        size,
      )
      c.drawImage(canvas, p.x - span / 2, drawTop, span, span)
    } else {
      // Reserva 2D neta i sense roba mentre carrega el GLB o si falla WebGL
      const s = scale * 0.44 * pop * sizeFactor
      c.translate(p.x, p.y - hop * scale * sizeFactor - sink * scale * 0.85 * sizeFactor)
      c.fillStyle = FALLBACK_COLORS[pose.variant]
      c.beginPath()
      c.ellipse(0, -s * 0.34, s * 0.34, s * 0.36, 0, 0, Math.PI * 2)
      c.fill()
      c.beginPath()
      c.arc(0, -s * 0.74, s * 0.27, 0, Math.PI * 2)
      c.fill()
      c.beginPath()
      c.ellipse(-s * 0.11, -s * 1.12, s * 0.08, s * 0.24, -0.15, 0, Math.PI * 2)
      c.ellipse(s * 0.11, -s * 1.12, s * 0.08, s * 0.24, 0.15, 0, Math.PI * 2)
      c.fill()
    }

    c.restore()
  }

  dispose() {
    this.disposed = true
    this.model?.canvas.removeEventListener('webglcontextlost', this.onLost)
    this.model?.dispose()
    this.model = undefined
  }
}
