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
  hopProgress?: number
}

const mat = (color: string, roughness = 0.68, metalness = 0.03) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })

const sphere = new T.SphereGeometry(1, 24, 18)
const cyl = new T.CylinderGeometry(1, 1, 1, 16)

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

function addTube(
  parent: T.Object3D,
  points: readonly Vec3[],
  radius: number,
  material: T.Material,
) {
  const geo = new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vec)), 14, radius, 8)
  const m = new T.Mesh(geo, material)
  m.castShadow = true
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
  brow: string
  iris: string
}

const PALETTES: readonly RabbitPalette[] = [
  { fur: '#fffaf2', belly: '#ffffff', innerEar: '#f7a5b6', scarf: '#48a472', brow: '#99775c', iris: '#4e3524' },
  { fur: '#faefe0', belly: '#fffaf2', innerEar: '#f59eb2', scarf: '#e67d38', brow: '#8f6d52', iris: '#4a3220' },
  { fur: '#f5e8d4', belly: '#fff9ef', innerEar: '#f29aae', scarf: '#8665c7', brow: '#87654c', iris: '#442e1e' },
]

function createBodyGeometry() {
  const profile = [
    new T.Vector2(0.0, -0.3),
    new T.Vector2(0.17, -0.29),
    new T.Vector2(0.275, -0.18),
    new T.Vector2(0.285, -0.04),
    new T.Vector2(0.235, 0.12),
    new T.Vector2(0.18, 0.23),
    new T.Vector2(0.135, 0.29),
    new T.Vector2(0.0, 0.31),
  ]
  const geo = new T.LatheGeometry(profile, 28)
  geo.scale(1.0, 1, 0.96)
  return geo
}

function createEarGeometry() {
  const profile = [
    new T.Vector2(0.0, 0.0),
    new T.Vector2(0.056, 0.03),
    new T.Vector2(0.092, 0.14),
    new T.Vector2(0.104, 0.29),
    new T.Vector2(0.084, 0.44),
    new T.Vector2(0.046, 0.53),
    new T.Vector2(0.0, 0.56),
  ]
  const geo = new T.LatheGeometry(profile, 22)
  geo.scale(0.98, 1, 0.5)
  return geo
}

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
  browMat: T.MeshStandardMaterial
  irisMat: T.MeshStandardMaterial
}

function buildRabbitRig(): RabbitRig {
  const root = new T.Group()
  root.name = 'rabbit-root'

  const furMat = mat(PALETTES[0].fur, 0.72, 0.02)
  const bellyMat = mat(PALETTES[0].belly, 0.78, 0.02)
  const innerEarMat = mat(PALETTES[0].innerEar, 0.54, 0.03)
  const scarfMat = mat(PALETTES[0].scarf, 0.62, 0.05)
  const browMat = mat(PALETTES[0].brow, 0.68, 0.02)
  const irisMat = mat(PALETTES[0].iris, 0.28, 0.08)
  const pupilMat = new T.MeshStandardMaterial({ color: '#140e0b', roughness: 0.1, metalness: 0.12 })
  const eyeSpecMat = new T.MeshBasicMaterial({ color: '#ffffff' })
  const noseMat = mat('#f37892', 0.34, 0.05)
  const blushMat = mat('#f8a3a7', 0.85, 0.0)
  const padMat = mat('#f5c6cd', 0.72, 0.02)
  const goldMat = mat('#f6cb5a', 0.32, 0.35)
  const whiskerMat = mat('#cdbba6', 0.58, 0.02)

  const body = joint(root, 'body', [0, 0.42, 0])

  const torso = new T.Mesh(createBodyGeometry(), furMat)
  torso.name = 'torso'
  torso.castShadow = true
  torso.receiveShadow = true
  body.add(torso)
  addOval(body, 'belly', [0, -0.02, 0.165], [0.18, 0.215, 0.125], bellyMat)

  // Mocador amb botó daurat
  const scarf = joint(body, 'scarf', [0, 0.25, 0.02])
  addCyl(scarf, 'scarf-ring', [0, 0, 0], [0.205, 0.068, 0.19], scarfMat, [0.14, 0, 0])
  addOval(scarf, 'scarf-bib', [0, -0.092, 0.172], [0.112, 0.102, 0.05], scarfMat, [0.24, 0, 0])
  addOval(scarf, 'scarf-button', [0, -0.052, 0.222], [0.028, 0.028, 0.018], goldMat)

  // Cua esponjosa
  const tail = joint(body, 'tail', [0, -0.14, -0.255])
  addOval(tail, 'tail-main', [0, 0, -0.05], [0.145, 0.145, 0.145], bellyMat)
  addOval(tail, 'tail-puff', [0, 0.045, -0.095], [0.098, 0.098, 0.098], bellyMat)

  // Potes posteriors articulades
  const makeLeg = (side: -1 | 1) => {
    const leg = joint(body, side < 0 ? 'leftLeg' : 'rightLeg', [side * 0.185, -0.18, 0.02])
    addOval(leg, 'thigh', [0, -0.025, -0.02], [0.12, 0.148, 0.155], furMat, [0.18, 0, side * -0.12])
    addOval(leg, 'foot', [0, -0.185, 0.105], [0.098, 0.058, 0.185], furMat)
    addOval(leg, 'foot-pad', [0, -0.185, 0.23], [0.065, 0.042, 0.058], padMat)
    return leg
  }
  const leftLeg = makeLeg(-1)
  const rightLeg = makeLeg(1)

  // Braços articulats
  const makeArm = (side: -1 | 1) => {
    const arm = joint(body, side < 0 ? 'leftArm' : 'rightArm', [side * 0.22, 0.13, 0.08])
    addOval(arm, 'upper-arm', [0, -0.085, 0.04], [0.066, 0.13, 0.066], furMat, [-0.38, 0, side * 0.16])
    addOval(arm, 'paw', [0, -0.19, 0.105], [0.068, 0.058, 0.078], bellyMat)
    return arm
  }
  const leftArm = makeArm(-1)
  const rightArm = makeArm(1)

  // Cap més gran i expressiu estil conte infantil
  const head = joint(body, 'head', [0, 0.45, 0.04])
  addOval(head, 'cranium', [0, 0.07, 0], [0.285, 0.265, 0.265], furMat)
  addOval(head, 'cheeks', [0, -0.025, 0.082], [0.305, 0.172, 0.22], furMat)
  addOval(head, 'tuft-1', [-0.02, 0.33, 0.06], [0.052, 0.068, 0.048], bellyMat, [0.25, 0, 0.22])
  addOval(head, 'tuft-2', [0.035, 0.315, 0.08], [0.042, 0.055, 0.042], bellyMat, [0.3, 0, -0.24])
  addOval(head, 'snout', [0, -0.045, 0.238], [0.138, 0.1, 0.098], bellyMat)
  addOval(head, 'nose', [0, -0.006, 0.326], [0.054, 0.04, 0.036], noseMat)

  addTube(
    head,
    [
      [-0.058, -0.074, 0.302],
      [0, -0.094, 0.324],
      [0.058, -0.074, 0.302],
    ],
    0.01,
    browMat,
  )

  for (const side of [-1, 1] as const) {
    addOval(head, `iris-${side}`, [side * 0.115, 0.072, 0.236], [0.054, 0.068, 0.038], irisMat)
    addOval(head, `pupil-${side}`, [side * 0.115, 0.072, 0.248], [0.04, 0.052, 0.032], pupilMat)
    addOval(head, `eye-spec-big-${side}`, [side * 0.098, 0.098, 0.274], [0.02, 0.023, 0.012], eyeSpecMat)
    addOval(head, `eye-spec-small-${side}`, [side * 0.128, 0.054, 0.274], [0.01, 0.01, 0.008], eyeSpecMat)
    addOval(head, `blush-${side}`, [side * 0.188, -0.016, 0.208], [0.064, 0.04, 0.028], blushMat)

    addTube(
      head,
      [
        [side * 0.062, 0.165, 0.238],
        [side * 0.115, 0.184, 0.232],
        [side * 0.165, 0.162, 0.215],
      ],
      0.012,
      browMat,
    )

    for (const [wy, wz] of [
      [-0.028, 0.02],
      [-0.046, 0.0],
      [-0.065, -0.02],
    ] as const) {
      addTube(
        head,
        [
          [side * 0.12, wy, 0.28],
          [side * 0.27, wy + wz * 0.2, 0.245],
        ],
        0.006,
        whiskerMat,
      )
    }
  }

  const earGeo = createEarGeometry()
  const makeEar = (side: -1 | 1) => {
    const ear = joint(head, side < 0 ? 'leftEar' : 'rightEar', [side * 0.125, 0.275, -0.02])
    const outer = new T.Mesh(earGeo, furMat)
    outer.name = 'ear-outer'
    outer.rotation.z = side * -0.08
    outer.castShadow = true
    outer.receiveShadow = true
    ear.add(outer)

    const inner = new T.Mesh(earGeo, innerEarMat)
    inner.name = 'ear-inner'
    inner.scale.set(0.62, 0.78, 0.52)
    inner.position.set(0, 0.035, 0.03)
    inner.rotation.z = side * -0.08
    ear.add(inner)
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
    browMat,
    irisMat,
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
    this.renderer.outputColorSpace = T.SRGBColorSpace
    this.renderer.toneMapping = T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.12
    this.renderer.shadowMap.enabled = false

    const hemi = new T.HemisphereLight('#fffaf0', '#6a8454', 1.55)
    this.scene.add(hemi)

    const key = new T.DirectionalLight('#fff5db', 1.6)
    key.position.set(2.4, 4.4, 3.8)
    this.scene.add(key)

    const rim = new T.DirectionalLight('#dff4ff', 0.7)
    rim.position.set(-2.6, 2.2, -2.5)
    this.scene.add(rim)

    this.rig = buildRabbitRig()
    this.scene.add(this.rig.root)

    this.camera.position.set(0, 1.12, 4.4)
    this.camera.lookAt(0, 0.72, 0)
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
    this.rig.browMat.color.set(palette.brow)
    this.rig.irisMat.color.set(palette.iris)

    const t = pose.phase
    const r = this.rig
    r.root.rotation.set(0, pose.yaw, 0)
    r.root.position.set(0, pose.hopHeight, 0)

    const breath = Math.sin(t * 2.6) * 0.025
    r.body.position.set(0, 0.42 + breath, 0)
    r.body.rotation.set(0, 0, 0)
    r.head.rotation.set(Math.sin(t * 1.9) * 0.05, Math.sin(t * 1.3) * 0.08, Math.sin(t * 1.6) * 0.05)
    r.tail.rotation.set(Math.sin(t * 5.2) * 0.14, Math.cos(t * 4.5) * 0.18, 0)

    const earFlop = Math.sin(t * 3.4) * 0.09
    r.leftEar.rotation.set(0.08 + earFlop, 0, 0.19 + Math.sin(t * 2.2) * 0.06)
    r.rightEar.rotation.set(0.08 - earFlop, 0, -0.19 - Math.cos(t * 2.2) * 0.06)

    r.leftArm.rotation.set(0, 0, 0.08)
    r.rightArm.rotation.set(0, 0, -0.08)
    r.leftLeg.rotation.set(0, 0, 0)
    r.rightLeg.rotation.set(0, 0, 0)

    if (pose.action === 'hop') {
      const p = pose.hopProgress ?? 0.5
      const arch = Math.sin(p * Math.PI)
      r.body.rotation.x = 0.24 - arch * 0.36
      r.leftLeg.rotation.x = -0.35 + arch * 0.85
      r.rightLeg.rotation.x = -0.35 + arch * 0.85
      r.leftArm.rotation.x = -0.45 + arch * 0.35
      r.rightArm.rotation.x = -0.45 + arch * 0.35
      r.leftEar.rotation.x = -0.38 - arch * 0.25
      r.rightEar.rotation.x = -0.38 - arch * 0.25
    } else if (pose.action === 'wave') {
      r.head.rotation.z = 0.11
      r.rightArm.rotation.set(-0.58, 0, -0.95 + Math.sin(t * 7.8) * 0.44)
      r.leftArm.rotation.set(-0.15, 0, 0.16)
      r.rightEar.rotation.z = -0.28 + Math.sin(t * 6.0) * 0.12
    } else if (pose.action === 'celebrate') {
      const cheer = Math.sin(t * 8.5)
      r.body.rotation.x = -0.08 + cheer * 0.08
      r.leftArm.rotation.set(-0.75, 0, 0.88 + cheer * 0.36)
      r.rightArm.rotation.set(-0.75, 0, -0.88 - cheer * 0.36)
      r.leftEar.rotation.set(-0.14, 0, 0.28 + cheer * 0.12)
      r.rightEar.rotation.set(-0.14, 0, -0.28 - cheer * 0.12)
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
    const span = scale * 1.38 * pop
    const density = c.getTransform().a || 1
    const size = Math.min(320, Math.max(128, Math.ceil((span * density) / 32) * 32))

    c.save()
    c.fillStyle = 'rgba(18, 34, 20, 0.28)'
    c.beginPath()
    const shadowScale = Math.max(0.55, 1 - hop * 0.8)
    c.ellipse(
      p.x,
      p.y + scale * 0.02,
      scale * 0.28 * pop * shadowScale,
      scale * 0.1 * pop * shadowScale,
      0,
      0,
      Math.PI * 2,
    )
    c.fill()

    const model = this.ensureModel()
    if (model) {
      const canvas = model.render(
        reduced ? { ...pose, phase: 0, hopHeight: 0, action: 'idle' } : pose,
        size,
      )
      c.drawImage(canvas, p.x - span / 2, p.y - span * 0.84 - hop * scale, span, span)
    } else {
      const s = scale * 0.45 * pop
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
