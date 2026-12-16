import * as T from 'three'

export type RabbitVariant = 0 | 1 | 2
export type RabbitAction = 'idle' | 'hop' | 'wave' | 'celebrate'

export interface RabbitPose {
  variant: RabbitVariant
  yaw: number
  action: RabbitAction
  phase: number
  pop: number
  hopHeight: number
}

const mat = (color: string, roughness = 0.72, metalness = 0.04) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })

const sphere = new T.SphereGeometry(1, 22, 16)
const cyl = new T.CylinderGeometry(1, 1, 1, 14)

type Vec3 = readonly [number, number, number]
const vec = ([x, y, z]: Vec3) => new T.Vector3(x, y, z)

function addOval(
  parent: T.Object3D,
  name: string,
  at: Vec3,
  scale: Vec3,
  material: T.Material,
  rot?: Vec3,
) {
  const m = new T.Mesh(sphere, material)
  m.name = name
  m.position.copy(vec(at))
  m.scale.copy(vec(scale))
  if (rot) m.rotation.set(rot[0], rot[1], rot[2])
  m.castShadow = true
  m.receiveShadow = true
  parent.add(m)
  return m
}

function addCyl(
  parent: T.Object3D,
  name: string,
  at: Vec3,
  scale: Vec3,
  material: T.Material,
  rot?: Vec3,
) {
  const m = new T.Mesh(cyl, material)
  m.name = name
  m.position.copy(vec(at))
  m.scale.copy(vec(scale))
  if (rot) m.rotation.set(rot[0], rot[1], rot[2])
  m.castShadow = true
  m.receiveShadow = true
  parent.add(m)
  return m
}

function joint(parent: T.Object3D, name: string, at: Vec3) {
  const g = new T.Group()
  g.name = name
  g.position.copy(vec(at))
  parent.add(g)
  return g
}

interface RabbitPalette {
  fur: string
  belly: string
  innerEar: string
  scarf: string
}

const PALETTES: readonly RabbitPalette[] = [
  { fur: '#fbf7f0', belly: '#ffffff', innerEar: '#f5a9b8', scarf: '#4ca674' },
  { fur: '#f7efe2', belly: '#fffaf2', innerEar: '#f3a1b2', scarf: '#e67e3b' },
  { fur: '#f4ead8', belly: '#fdf8ee', innerEar: '#f09fb0', scarf: '#8868c7' },
]

interface RabbitRig {
  root: T.Group
  body: T.Group
  head: T.Group
  leftEar: T.Group
  rightEar: T.Group
  leftArm: T.Group
  rightArm: T.Group
  leftLeg: T.Group
  rightLeg: T.Group
  tail: T.Group
  furMat: T.MeshStandardMaterial
  bellyMat: T.MeshStandardMaterial
  innerEarMat: T.MeshStandardMaterial
  scarfMat: T.MeshStandardMaterial
}

function buildRabbitRig(): RabbitRig {
  const root = new T.Group()
  root.name = 'rabbit-root'

  const furMat = mat(PALETTES[0].fur, 0.78, 0.02)
  const bellyMat = mat(PALETTES[0].belly, 0.82, 0.02)
  const innerEarMat = mat(PALETTES[0].innerEar, 0.62, 0.03)
  const scarfMat = mat(PALETTES[0].scarf, 0.68, 0.05)
  const eyeMat = new T.MeshStandardMaterial({ color: '#1d1613', roughness: 0.16, metalness: 0.1 })
  const eyeSpecMat = new T.MeshBasicMaterial({ color: '#ffffff' })
  const noseMat = mat('#ef7c93', 0.42, 0.04)
  const blushMat = mat('#f5a5a5', 0.85, 0.0)
  const padMat = mat('#f2c8ce', 0.78, 0.02)

  const body = joint(root, 'body', [0, 0.44, 0])

  // Cos arrodonit i panxa suau
  addOval(body, 'torso', [0, 0.02, -0.02], [0.27, 0.31, 0.25], furMat)
  addOval(body, 'belly', [0, 0.0, 0.135], [0.18, 0.23, 0.14], bellyMat)

  // Mocador / collar simpàtic al coll
  const scarf = joint(body, 'scarf', [0, 0.26, 0.02])
  addCyl(scarf, 'scarf-ring', [0, 0, 0], [0.225, 0.065, 0.205], scarfMat, [0.12, 0, 0])
  addOval(scarf, 'scarf-knot', [0.06, -0.04, 0.19], [0.07, 0.055, 0.05], scarfMat, [0.2, -0.25, 0.15])
  addOval(scarf, 'scarf-tail', [0.1, -0.13, 0.2], [0.052, 0.11, 0.03], scarfMat, [0.3, -0.2, 0.28])

  // Cua rodona i esponjosa
  const tail = joint(body, 'tail', [0, -0.14, -0.25])
  addOval(tail, 'tail-puff', [0, 0, -0.05], [0.125, 0.125, 0.125], bellyMat)
  addOval(tail, 'tail-tip', [0, 0.03, -0.08], [0.085, 0.085, 0.085], bellyMat)

  // Potes posteriors articulades
  const makeLeg = (side: -1 | 1) => {
    const leg = joint(body, side < 0 ? 'leftLeg' : 'rightLeg', [side * 0.18, -0.2, 0.02])
    addOval(leg, 'thigh', [0, -0.03, -0.02], [0.11, 0.14, 0.14], furMat, [0.15, 0, side * -0.1])
    addOval(leg, 'foot', [0, -0.18, 0.09], [0.088, 0.055, 0.165], furMat)
    addOval(leg, 'foot-pad', [0, -0.18, 0.2], [0.06, 0.04, 0.055], padMat)
    return leg
  }
  const leftLeg = makeLeg(-1)
  const rightLeg = makeLeg(1)

  // Braços / potetes davanteres articulades
  const makeArm = (side: -1 | 1) => {
    const arm = joint(body, side < 0 ? 'leftArm' : 'rightArm', [side * 0.22, 0.14, 0.08])
    addOval(arm, 'upper-arm', [0, -0.09, 0.04], [0.065, 0.13, 0.065], furMat, [-0.35, 0, side * 0.15])
    addOval(arm, 'paw', [0, -0.19, 0.1], [0.062, 0.055, 0.072], bellyMat)
    return arm
  }
  const leftArm = makeArm(-1)
  const rightArm = makeArm(1)

  // Cap articulat amb galtes, musell, ulls brillants i orelles mòbils
  const head = joint(body, 'head', [0, 0.45, 0.04])
  addOval(head, 'cranium', [0, 0.06, 0], [0.245, 0.225, 0.23], furMat)
  addOval(head, 'cheeks', [0, -0.01, 0.07], [0.255, 0.145, 0.19], furMat)
  addOval(head, 'snout', [0, -0.035, 0.205], [0.12, 0.085, 0.085], bellyMat)
  addOval(head, 'nose', [0, 0.0, 0.28], [0.044, 0.032, 0.032], noseMat)

  for (const side of [-1, 1] as const) {
    addOval(head, `eye-${side}`, [side * 0.095, 0.065, 0.205], [0.038, 0.048, 0.03], eyeMat)
    addOval(head, `eye-spec-${side}`, [side * 0.085, 0.082, 0.232], [0.014, 0.016, 0.01], eyeSpecMat)
    addOval(head, `blush-${side}`, [side * 0.155, -0.01, 0.18], [0.052, 0.032, 0.025], blushMat)
  }

  const makeEar = (side: -1 | 1) => {
    const ear = joint(head, side < 0 ? 'leftEar' : 'rightEar', [side * 0.105, 0.24, -0.02])
    addOval(ear, 'ear-outer', [0, 0.22, 0], [0.072, 0.245, 0.052], furMat, [0, 0, side * -0.08])
    addOval(ear, 'ear-inner', [0, 0.21, 0.032], [0.042, 0.185, 0.024], innerEarMat, [0, 0, side * -0.08])
    return ear
  }
  const leftEar = makeEar(-1)
  const rightEar = makeEar(1)

  return {
    root,
    body,
    head,
    leftEar,
    rightEar,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    tail,
    furMat,
    bellyMat,
    innerEarMat,
    scarfMat,
  }
}

export class RabbitModel {
  private renderer: T.WebGLRenderer
  private scene = new T.Scene()
  private camera = new T.PerspectiveCamera(26, 1, 0.1, 20)
  private canvas = document.createElement('canvas')
  private rig: RabbitRig

  constructor() {
    this.renderer = new T.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    })
    this.renderer.setPixelRatio(1)
    this.renderer.shadowMap.enabled = false

    const hemi = new T.HemisphereLight('#fff8e8', '#607a4f', 1.55)
    this.scene.add(hemi)

    const key = new T.DirectionalLight('#fff2d2', 1.65)
    key.position.set(2.4, 4.2, 3.6)
    this.scene.add(key)

    const rim = new T.DirectionalLight('#d8f0ff', 0.65)
    rim.position.set(-2.6, 2.2, -2.5)
    this.scene.add(rim)

    this.rig = buildRabbitRig()
    this.scene.add(this.rig.root)

    this.camera.position.set(0, 1.05, 4.15)
    this.camera.lookAt(0, 0.68, 0)
  }

  render(pose: RabbitPose, size: number): HTMLCanvasElement {
    if (this.canvas.width !== size || this.canvas.height !== size) {
      this.renderer.setSize(size, size, false)
    }

    const palette = PALETTES[pose.variant]
    this.rig.furMat.color.set(palette.fur)
    this.rig.bellyMat.color.set(palette.belly)
    this.rig.innerEarMat.color.set(palette.innerEar)
    this.rig.scarfMat.color.set(palette.scarf)

    const t = pose.phase
    const r = this.rig
    r.root.rotation.set(0, pose.yaw, 0)
    r.root.position.set(0, pose.hopHeight, 0)

    const breath = Math.sin(t * 2.6) * 0.025
    r.body.position.set(0, 0.44 + breath, 0)
    r.body.rotation.set(0, 0, 0)
    r.head.rotation.set(Math.sin(t * 1.9) * 0.05, Math.sin(t * 1.3) * 0.08, Math.sin(t * 1.6) * 0.05)
    r.tail.rotation.set(Math.sin(t * 5.2) * 0.14, Math.cos(t * 4.5) * 0.18, 0)

    // Orelles expressives
    const earFlop = Math.sin(t * 3.4) * 0.09
    r.leftEar.rotation.set(0.08 + earFlop, 0, 0.18 + Math.sin(t * 2.2) * 0.06)
    r.rightEar.rotation.set(0.08 - earFlop, 0, -0.18 - Math.cos(t * 2.2) * 0.06)

    // Braços i cames per defecte
    r.leftArm.rotation.set(0, 0, 0.08)
    r.rightArm.rotation.set(0, 0, -0.08)
    r.leftLeg.rotation.set(0, 0, 0)
    r.rightLeg.rotation.set(0, 0, 0)

    if (pose.action === 'hop') {
      const hopPhase = Math.sin(t * 6.2)
      r.body.rotation.x = hopPhase * 0.16
      r.leftLeg.rotation.x = -hopPhase * 0.45
      r.rightLeg.rotation.x = -hopPhase * 0.45
      r.leftArm.rotation.x = -0.35 + hopPhase * 0.25
      r.rightArm.rotation.x = -0.35 + hopPhase * 0.25
      r.leftEar.rotation.x = -0.22 - hopPhase * 0.22
      r.rightEar.rotation.x = -0.22 - hopPhase * 0.22
    } else if (pose.action === 'wave') {
      r.head.rotation.z = 0.1
      r.rightArm.rotation.set(-0.55, 0, -0.95 + Math.sin(t * 7.5) * 0.42)
      r.leftArm.rotation.set(-0.15, 0, 0.16)
      r.rightEar.rotation.z = -0.28 + Math.sin(t * 6.0) * 0.12
    } else if (pose.action === 'celebrate') {
      const cheer = Math.sin(t * 8.5)
      r.body.rotation.x = -0.08 + cheer * 0.08
      r.leftArm.rotation.set(-0.7, 0, 0.85 + cheer * 0.35)
      r.rightArm.rotation.set(-0.7, 0, -0.85 - cheer * 0.35)
      r.leftEar.rotation.set(-0.12, 0, 0.28 + cheer * 0.12)
      r.rightEar.rotation.set(-0.12, 0, -0.28 - cheer * 0.12)
    }

    this.renderer.render(this.scene, this.camera)
    return this.canvas
  }

  dispose() {
    this.renderer.dispose()
    this.scene.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        if (obj.geometry !== sphere && obj.geometry !== cyl) obj.geometry.dispose()
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
        else obj.material.dispose()
      }
    })
  }
}

export class RabbitSprite {
  private model?: RabbitModel
  private failed = false

  private ensureModel() {
    if (this.model || this.failed) return this.model
    try {
      this.model = new RabbitModel()
    } catch {
      this.failed = true
    }
    return this.model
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
    const span = scale * 1.12 * pop
    const density = c.getTransform().a || 1
    const size = Math.min(256, Math.max(96, Math.ceil((span * density) / 32) * 32))

    c.save()
    c.fillStyle = 'rgba(18, 34, 20, 0.3)'
    c.beginPath()
    c.ellipse(p.x, p.y + scale * 0.02, scale * 0.24 * pop, scale * 0.085 * pop, 0, 0, Math.PI * 2)
    c.fill()

    const model = this.ensureModel()
    if (model) {
      const canvas = model.render(
        reduced ? { ...pose, phase: 0, hopHeight: 0, action: 'idle' } : pose,
        size,
      )
      c.drawImage(canvas, p.x - span / 2, p.y - span * 0.84 - hop * scale, span, span)
    } else {
      // Fallback 2D suau si WebGL no està disponible
      const s = scale * 0.42 * pop
      c.translate(p.x, p.y - hop * scale)
      c.fillStyle = PALETTES[pose.variant].fur
      c.beginPath()
      c.ellipse(0, -s * 0.34, s * 0.34, s * 0.38, 0, 0, Math.PI * 2)
      c.fill()
      c.beginPath()
      c.arc(0, -s * 0.76, s * 0.28, 0, Math.PI * 2)
      c.fill()
    }
    c.restore()
  }

  dispose() {
    this.model?.dispose()
    this.model = undefined
  }
}
