import * as T from 'three'
import { asset } from './assets'
import {
  bernatElevation,
  bernatLookY,
  bernatScale,
  bernatSingleGround,
  bernatSingleLookY,
  bernatSingleSpan,
  bernatSpan,
  type BernatCartPose,
  type Point,
} from './bernat-motion'
import { sceneScale, type Scene25D } from './scenes-25d'

const mat = (color: string, roughness = 0.72, metalness = 0.04) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })

const sphere = new T.SphereGeometry(1, 22, 16)
const box = new T.BoxGeometry(1, 1, 1)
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

function addBox(parent: T.Object3D, name: string, at: Vec3, scale: Vec3, material: T.Material, rot?: Vec3) {
  const m = new T.Mesh(box, material)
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

function seam(parent: T.Object3D, points: readonly Vec3[], radius: number, material: T.Material) {
  const geo = new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vec)), 16, radius, 7)
  const m = new T.Mesh(geo, material)
  m.castShadow = true
  parent.add(m)
  return m
}

/**
 * Cabell molt curt rapat al zero (no calb), embolcallant per fora el crani.
 */
function buzzCutCap() {
  const slices = 56
  const rows = 22
  const positions: number[] = []
  const colors: number[] = []
  const indices: number[] = []
  const skin = new T.Color('#df9b74')
  const stubble = new T.Color('#5d5047')
  const crown = new T.Color('#473b33')
  const silver = new T.Color('#80756c')
  const tint = new T.Color()

  const cx = 0
  const cy = 0.24
  const cz = 0.012
  const rx = 0.244
  const ry = 0.274
  const rz = 0.238

  for (let r = 0; r <= rows; r++) {
    const t = r / rows
    for (let s = 0; s <= slices; s++) {
      const a = (s / slices) * Math.PI * 2
      const front = Math.cos(a)
      const side = Math.abs(Math.sin(a))
      const back = Math.max(0, -front)
      const widowPeak = Math.pow(Math.max(0, front), 4) * 0.03 * Math.PI
      const phiMax =
        (front >= 0
          ? 0.34 * Math.PI + side * 0.14 * Math.PI + widowPeak
          : 0.48 * Math.PI + back * 0.24 * Math.PI)
      const phi = t * phiMax
      const x = cx + Math.sin(a) * Math.sin(phi) * rx
      const y = cy + Math.cos(phi) * ry
      const z = cz + Math.cos(a) * Math.sin(phi) * rz
      positions.push(x, y, z)

      const edgeFade = T.MathUtils.smoothstep(t, 0.84, 1.0)
      const grain = 0.5 + 0.5 * Math.sin(s * 5.3 + r * 4.1)
      const greyMix = (0.28 * side + 0.16 * grain) * (1 - edgeFade)
      tint.copy(crown).lerp(stubble, 0.42 * grain).lerp(silver, Math.max(0, greyMix))
      tint.lerp(skin, edgeFade * 0.55)
      colors.push(...tint.toArray())

      if (r < rows && s < slices) {
        const here = r * (slices + 1) + s
        const below = here + slices + 1
        indices.push(here, below, here + 1, here + 1, below, below + 1)
      }
    }
  }

  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, side: T.DoubleSide }),
  )
}

/**
 * Barba curta per la mandíbula i la barbeta (sense bigoti) amb el toc gris-blanc a la barbeta.
 */
function sculptedBeard() {
  const slices = 48
  const rows = 14
  const positions: number[] = []
  const colors: number[] = []
  const indices: number[] = []
  const darkBeard = new T.Color('#4f3728')
  const midBeard = new T.Color('#6b5344')
  const saltPepper = new T.Color('#b8b0a7')
  const whiteChin = new T.Color('#dad4cc')
  const tint = new T.Color()

  const cy = 0.24
  const cz = 0.012
  const rx = 0.245
  const ry = 0.275
  const rz = 0.239

  for (let r = 0; r <= rows; r++) {
    const v = r / rows
    for (let s = 0; s <= slices; s++) {
      const u = s / slices
      const a = (u - 0.5) * Math.PI * 1.18
      const center = Math.max(0, Math.cos(a))
      const yTop = 0.102 + 0.088 * (1 - center)
      const yBot = -0.032 + 0.068 * (1 - center)
      const y = T.MathUtils.lerp(yTop, yBot, v)
      const cosPhi = T.MathUtils.clamp((y - cy) / ry, -0.995, 0.995)
      const sinPhi = Math.sqrt(1 - cosPhi * cosPhi)
      const x = Math.sin(a) * sinPhi * rx
      const z = cz + Math.cos(a) * sinPhi * rz
      positions.push(x, y, z)

      const chinFocus = Math.pow(center, 2.4) * T.MathUtils.smoothstep(v, 0.12, 0.85)
      const speckle = 0.5 + 0.5 * Math.sin(s * 3.7 + r * 2.9)
      tint.copy(darkBeard).lerp(midBeard, speckle * 0.5)
      tint.lerp(saltPepper, chinFocus * 0.55)
      tint.lerp(whiteChin, chinFocus * (0.42 + 0.34 * speckle))
      colors.push(...tint.toArray())

      if (r < rows && s < slices) {
        const here = r * (slices + 1) + s
        const below = here + slices + 1
        indices.push(here, below, here + 1, here + 1, below, below + 1)
      }
    }
  }

  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: T.DoubleSide }),
  )
}

export interface BernatRig {
  root: T.Group
  torso: T.Group
  head: T.Group
  blinkL: T.Group
  blinkR: T.Group
  armL: T.Group
  elbowL: T.Group
  armR: T.Group
  elbowR: T.Group
  legL: T.Group
  kneeL: T.Group
  legR: T.Group
  kneeR: T.Group
  soles: T.Object3D[]
}

export function buildBernatMesh(): BernatRig {
  const root = new T.Group()
  root.name = 'Bernat'

  const skin = mat('#e5a37b', 0.72)
  const earInner = mat('#ce8263', 0.76)
  const lip = mat('#b15b4c', 0.65)
  const brow = mat('#3c291d', 0.85)
  const white = mat('#f9f2e7', 0.42)
  const iris = mat('#5a351e', 0.36)
  const pupil = mat('#1d1410', 0.32)
  const shine = mat('#ffffff', 0.2)

  const olive = mat('#667048', 0.78)
  const oliveDark = mat('#525b39', 0.8)
  const charcoal = mat('#2c3239', 0.82)
  const buff = mat('#3c4755', 0.86)
  const buffLine = mat('#6a7685', 0.82)
  const redZip = mat('#d94238', 0.48)
  const pants = mat('#363d47', 0.84)
  const boot = mat('#6d4429', 0.76)
  const bootTip = mat('#8a5937', 0.72)
  const sole = mat('#322820', 0.9)
  const badgeRed = mat('#b93a32', 0.55)
  const badgeNavy = mat('#283b56', 0.55)

  const torso = joint(root, 'torso', [0, 0.76, 0])
  const jacket = addOval(torso, 'Jaqueta oliva', [0, 0.08, 0], [0.272, 0.305, 0.192], olive)
  jacket.rotation.x = -0.04
  addOval(torso, 'Vora jaqueta', [0, -0.17, 0], [0.246, 0.072, 0.182], oliveDark)
  addOval(torso, 'Cintura', [0, -0.22, 0], [0.215, 0.08, 0.155], pants)

  // Panells laterals foscos com la jaqueta de la foto 3
  for (const side of [-1, 1]) {
    const panel = addOval(torso, 'Panell lateral', [side * 0.215, 0.04, 0.03], [0.085, 0.22, 0.14], charcoal)
    panel.rotation.z = side * 0.1
  }

  // Cremallera vermella ben visible
  seam(
    torso,
    [
      [0, -0.21, 0.176],
      [0, -0.05, 0.192],
      [0, 0.12, 0.191],
      [0, 0.27, 0.165],
    ],
    0.012,
    redZip,
  )
  addBox(torso, 'Tirador cremallera', [0, 0.275, 0.176], [0.024, 0.036, 0.014], redZip)

  // Petit escut al pit
  addBox(torso, 'Escut pit', [0.105, 0.15, 0.174], [0.052, 0.038, 0.012], badgeNavy, [0, 0.26, 0])
  addBox(torso, 'Franja escut', [0.105, 0.15, 0.181], [0.038, 0.014, 0.008], badgeRed, [0, 0.26, 0])

  // Caputxa plegada al darrere i buff gris-blavós al coll
  addOval(torso, 'Caputxa plegada', [0, 0.29, -0.145], [0.205, 0.095, 0.105], oliveDark)
  const collar = addOval(torso, 'Buff coll', [0, 0.34, 0.012], [0.172, 0.095, 0.152], buff)
  collar.rotation.x = 0.08
  seam(
    torso,
    [
      [-0.145, 0.34, 0.075],
      [-0.05, 0.31, 0.145],
      [0.06, 0.32, 0.142],
      [0.145, 0.35, 0.075],
    ],
    0.008,
    buffLine,
  )

  // Braços articulats
  const makeArm = (side: -1 | 1, suffix: 'L' | 'R') => {
    const arm = joint(torso, 'arm' + suffix, [side * 0.265, 0.23, 0.0])
    const upper = addOval(arm, 'Espatlla', [side * 0.035, -0.095, 0], [0.088, 0.145, 0.086], olive)
    upper.rotation.z = side * 0.16
    const elbow = joint(arm, 'elbow' + suffix, [side * 0.055, -0.21, 0.005])
    const lower = addOval(elbow, 'Màniga', [side * 0.018, -0.085, 0.004], [0.073, 0.112, 0.074], olive)
    lower.rotation.z = side * 0.08
    addOval(elbow, 'Puny', [side * 0.025, -0.185, 0.005], [0.066, 0.036, 0.066], charcoal)
    addOval(elbow, 'Mà', [side * 0.028, -0.235, 0.012], [0.056, 0.068, 0.05], skin)
    addOval(elbow, 'Polze', [side * -0.004, -0.225, 0.045], [0.026, 0.032, 0.022], skin)
    return { arm, elbow }
  }
  const leftArm = makeArm(-1, 'L')
  const rightArm = makeArm(1, 'R')

  // Cames articulades
  const soles: T.Object3D[] = []
  const makeLeg = (side: -1 | 1, suffix: 'L' | 'R') => {
    const leg = joint(root, 'leg' + suffix, [side * 0.12, 0.54, 0])
    const thigh = addOval(leg, 'Cuixa', [0, -0.11, 0], [0.096, 0.15, 0.098], pants)
    thigh.rotation.z = -side * 0.04
    const knee = joint(leg, 'knee' + suffix, [0, -0.24, 0])
    addOval(knee, 'Cama', [0, -0.09, 0.004], [0.082, 0.135, 0.086], pants)
    const ankle = joint(knee, 'ankle' + suffix, [0, -0.21, 0])
    addOval(ankle, 'Bota', [0, -0.024, 0.032], [0.095, 0.092, 0.128], boot)
    addOval(ankle, 'Puntera', [0, -0.052, 0.092], [0.096, 0.062, 0.094], bootTip)
    addOval(ankle, 'Sola', [0, -0.096, 0.055], [0.102, 0.025, 0.138], sole)
    soles.push(joint(ankle, 'sole' + suffix, [0, -0.085, 0.05]))
    return { leg, knee }
  }
  const leftLeg = makeLeg(-1, 'L')
  const rightLeg = makeLeg(1, 'R')

  // Cap expressiu inspirat en les 3 fotografies
  const head = joint(torso, 'head', [0, 0.415, 0.012])
  addOval(head, 'Cara', [0, 0.24, 0.012], [0.238, 0.268, 0.232], skin)
  head.add(buzzCutCap())
  head.add(sculptedBeard())

  // Somriure amable net, sense bigoti
  seam(
    head,
    [
      [-0.055, 0.136, 0.228],
      [-0.02, 0.126, 0.239],
      [0.02, 0.126, 0.239],
      [0.055, 0.136, 0.228],
    ],
    0.0085,
    lip,
  )

  const nose = addOval(head, 'Nas', [0, 0.212, 0.242], [0.044, 0.046, 0.048], skin)
  nose.rotation.x = -0.18

  const createEye = (side: -1 | 1, name: string) => {
    const pivot = joint(head, name, [side * 0.084, 0.268, 0.205])
    pivot.rotation.y = side * 0.22
    addOval(pivot, 'Blanc', [0, 0, 0.006], [0.05, 0.042, 0.026], white)
    addOval(pivot, 'Iris', [side * -0.004, -0.002, 0.03], [0.029, 0.034, 0.01], iris)
    addOval(pivot, 'Pupil·la', [side * -0.004, -0.002, 0.038], [0.018, 0.023, 0.008], pupil)
    addOval(pivot, 'Brillantor', [-0.013, 0.012, 0.043], [0.009, 0.011, 0.005], shine)
    return pivot
  }

  const blinkL = createEye(-1, 'blinkL')
  const blinkR = createEye(1, 'blinkR')

  for (const side of [-1, 1] as const) {
    addOval(head, 'Orella', [side * 0.232, 0.215, -0.005], [0.046, 0.068, 0.036], skin)
    addOval(head, 'Interior orella', [side * 0.246, 0.215, 0.018], [0.022, 0.04, 0.014], earInner)
    seam(
      head,
      [
        [side * 0.035, 0.324, 0.232],
        [side * 0.084, 0.334, 0.231],
        [side * 0.132, 0.322, 0.206],
      ],
      0.012,
      brow,
    )
  }

  return {
    root,
    torso,
    head,
    blinkL,
    blinkR,
    armL: leftArm.arm,
    elbowL: leftArm.elbow,
    armR: rightArm.arm,
    elbowR: rightArm.elbow,
    legL: leftLeg.leg,
    kneeL: leftLeg.knee,
    legR: rightLeg.leg,
    kneeR: rightLeg.knee,
    soles,
  }
}

export interface CartRig {
  root: T.Group
  tiltGroup: T.Group
  wheelL: T.Group
  wheelR: T.Group
  cargo1: T.Group
  cargo2: T.Group
  cargo3: T.Group
  wheelTouch: T.Object3D
}

function buildCargoGroup1(): T.Group {
  const g = new T.Group()
  g.name = 'cargoFruits'
  const wicker = mat('#ba7d40', 0.85)
  const wickerRim = mat('#955d2b', 0.86)
  const apple = mat('#db3b32', 0.45)
  const orange = mat('#ee8724', 0.5)
  const pear = mat('#89bd3d', 0.48)
  const leaf = mat('#4e8c33', 0.65)

  const basketPositions: Vec3[] = [
    [-0.18, 0.08, -0.14],
    [0.18, 0.08, -0.12],
    [0.0, 0.09, 0.16],
  ]

  for (const [bx, by, bz] of basketPositions) {
    const b = joint(g, 'Cistell', [bx, by, bz])
    addCyl(b, 'Cos cistell', [0, 0.09, 0], [0.16, 0.18, 0.16], wicker)
    addCyl(b, 'Vora cistell', [0, 0.18, 0], [0.175, 0.032, 0.175], wickerRim)
    addOval(b, 'Poma', [-0.055, 0.21, 0.03], [0.055, 0.055, 0.055], apple)
    addOval(b, 'Taronja', [0.055, 0.21, 0.02], [0.054, 0.054, 0.054], orange)
    addOval(b, 'Pera', [0.0, 0.23, -0.045], [0.05, 0.068, 0.05], pear)
    addOval(b, 'Fulla', [0.02, 0.27, 0.01], [0.038, 0.014, 0.024], leaf, [0.2, 0.4, 0.3])
  }
  return g
}

function buildCargoGroup2(): T.Group {
  const g = new T.Group()
  g.name = 'cargoVeggies'
  const crate = mat('#a56a35', 0.85)
  const crateDark = mat('#7b4921', 0.88)
  const carrot = mat('#ef7221', 0.52)
  const pumpkin = mat('#eb8122', 0.55)
  const cabbage = mat('#6aa941', 0.65)
  const tomato = mat('#d9382e', 0.42)
  const leaf = mat('#4a8d30', 0.7)

  const crateA = joint(g, 'Caixa A', [-0.14, 0.22, -0.24])
  addBox(crateA, 'Caixa verdures', [0, 0.08, 0], [0.36, 0.16, 0.32], crate)
  addBox(crateA, 'Llistó', [0, 0.08, 0.162], [0.37, 0.035, 0.016], crateDark)
  addOval(crateA, 'Carbassa', [-0.08, 0.19, 0.02], [0.095, 0.082, 0.092], pumpkin)
  addOval(crateA, 'Tija', [-0.08, 0.27, 0.02], [0.018, 0.03, 0.018], leaf)
  addOval(crateA, 'Col', [0.08, 0.18, -0.02], [0.075, 0.068, 0.075], cabbage)

  const crateB = joint(g, 'Caixa B', [0.16, 0.24, 0.18])
  crateB.rotation.y = 0.22
  addBox(crateB, 'Caixa pastanagues', [0, 0.07, 0], [0.34, 0.14, 0.3], crate)
  for (let i = 0; i < 3; i++) {
    addOval(crateB, 'Pastanaga', [-0.08 + i * 0.055, 0.17, 0.03], [0.03, 0.085, 0.03], carrot, [0.9, 0, 0.2])
    addOval(crateB, 'Fulla pastanaga', [-0.08 + i * 0.055, 0.21, -0.05], [0.036, 0.022, 0.022], leaf)
  }
  addOval(crateB, 'Tomàquet', [0.09, 0.17, 0.06], [0.045, 0.042, 0.045], tomato)
  return g
}

function buildCargoGroup3(): T.Group {
  const g = new T.Group()
  g.name = 'cargoFinal'
  const sackLight = mat('#d6ba8e', 0.9)
  const sackWarm = mat('#c3a172', 0.9)
  const rope = mat('#7c5732', 0.88)
  const honey = mat('#e3972c', 0.35)
  const cloth = mat('#f5ebd6', 0.85)
  const bread = mat('#d88738', 0.65)
  const wicker = mat('#b6783d', 0.85)

  // Dos sacs d'arpillera plens dalt de tot
  const s1 = addOval(g, 'Sac gran', [-0.08, 0.48, -0.08], [0.17, 0.21, 0.16], sackWarm)
  s1.rotation.z = 0.08
  addCyl(g, 'Coll sac 1', [-0.09, 0.66, -0.08], [0.07, 0.06, 0.07], sackWarm)
  addCyl(g, 'Corda 1', [-0.09, 0.63, -0.08], [0.078, 0.022, 0.078], rope)

  const s2 = addOval(g, 'Sac petit', [0.16, 0.45, -0.02], [0.145, 0.18, 0.14], sackLight)
  s2.rotation.z = -0.1
  addCyl(g, 'Coll sac 2', [0.17, 0.6, -0.02], [0.06, 0.05, 0.06], sackLight)
  addCyl(g, 'Corda 2', [0.17, 0.58, -0.02], [0.068, 0.02, 0.068], rope)

  // Pot de mel i cistell de pa davant
  addOval(g, 'Pot de mel', [-0.14, 0.44, 0.22], [0.08, 0.095, 0.08], honey)
  addCyl(g, 'Tapa mel', [-0.14, 0.52, 0.22], [0.068, 0.026, 0.068], cloth)
  addCyl(g, 'Cistell pa', [0.12, 0.42, 0.24], [0.12, 0.11, 0.12], wicker)
  addOval(g, 'Pa 1', [0.09, 0.5, 0.24], [0.045, 0.095, 0.045], bread, [0.15, 0, 0.22])
  addOval(g, 'Pa 2', [0.16, 0.49, 0.24], [0.045, 0.09, 0.045], bread, [-0.12, 0, -0.18])
  return g
}

export function buildMarketCartMesh(): CartRig {
  const root = new T.Group()
  root.name = 'MarketCart'

  const wood = mat('#c88642', 0.8)
  const woodLight = mat('#da9c57', 0.78)
  const woodDark = mat('#854f23', 0.84)
  const iron = mat('#423d3a', 0.55, 0.35)

  // Eix de les rodes a z = +0.18 perquè el darrere (mànecs) quedi a z = -0.82
  const tiltGroup = joint(root, 'CartTilt', [0, 0.37, 0.18])
  const body = joint(tiltGroup, 'CartBody', [0, -0.37, -0.18])

  // Base de taulons
  addBox(body, 'Base carro', [0, 0.36, 0.04], [0.84, 0.08, 1.12], wood)
  for (let i = -2; i <= 2; i++) {
    addBox(body, 'Tauló', [i * 0.16, 0.405, 0.04], [0.135, 0.015, 1.08], woodLight)
  }

  // Pals cantoners i baranes laterals de 3 llistons
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(body, 'Pal', [sx * 0.39, 0.59, 0.04 + sz * 0.52], [0.068, 0.48, 0.068], woodDark)
    }
    for (let rail = 0; rail < 3; rail++) {
      addBox(body, 'Barana lateral', [sx * 0.39, 0.49 + rail * 0.13, 0.04], [0.045, 0.07, 1.06], wood)
    }
    // Braços/mànecs posteriors cap a -z (on els agafa en Bernat!)
    addBox(body, 'Mànec', [sx * 0.31, 0.52, -0.78], [0.06, 0.06, 0.56], woodLight, [-0.14, 0, 0])
    // Potes de suport posteriors que reposen a terra quan el carro és aturat
    addBox(body, 'Pota', [sx * 0.31, 0.25, -0.58], [0.052, 0.48, 0.052], woodDark, [0.14, 0, 0])
    addBox(body, 'Travesser pota', [sx * 0.31, 0.37, -0.66], [0.04, 0.04, 0.22], woodDark, [-0.52, 0, 0])
  }
  for (let rail = 0; rail < 3; rail++) {
    addBox(body, 'Barana davant', [0, 0.49 + rail * 0.13, 0.56], [0.78, 0.07, 0.045], wood)
    addBox(body, 'Barana darrere', [0, 0.49 + rail * 0.13, -0.48], [0.78, 0.07, 0.045], wood)
  }

  // Eix metàl·lic i rodes
  addCyl(body, 'Eix', [0, 0.37, 0.18], [0.045, 1.04, 0.045], iron, [0, 0, Math.PI / 2])

  const makeWheel = (side: -1 | 1) => {
    const w = joint(body, side < 0 ? 'wheelL' : 'wheelR', [side * 0.49, 0.37, 0.18])
    const tire = new T.Mesh(new T.TorusGeometry(0.35, 0.036, 10, 24), iron)
    tire.rotation.y = Math.PI / 2
    tire.castShadow = true
    w.add(tire)
    const rim = new T.Mesh(new T.TorusGeometry(0.31, 0.032, 8, 24), wood)
    rim.rotation.y = Math.PI / 2
    rim.castShadow = true
    w.add(rim)
    for (let i = 0; i < 4; i++) {
      addBox(w, 'Radi', [0, 0, 0], [0.03, 0.62, 0.038], woodLight, [i * (Math.PI / 4), 0, 0])
    }
    addCyl(w, 'Boixa', [0, 0, 0], [0.085, 0.11, 0.085], iron, [0, 0, Math.PI / 2])
    return w
  }
  const wheelL = makeWheel(-1)
  const wheelR = makeWheel(1)
  const wheelTouch = joint(body, 'wheelTouch', [0, 0.0, 0.18])

  // Contenidor de càrrega dins la caixa (al nivell de la base y = 0.40)
  const cargoRoot = joint(body, 'CargoRoot', [0, 0.4, 0.04])
  const cargo1 = buildCargoGroup1()
  const cargo2 = buildCargoGroup2()
  const cargo3 = buildCargoGroup3()
  cargoRoot.add(cargo1, cargo2, cargo3)

  return { root, tiltGroup, wheelL, wheelR, cargo1, cargo2, cargo3, wheelTouch }
}

const WORLD_TO_MODEL = 1 / bernatScale

export class BernatCartModel {
  private scene = new T.Scene()
  private camera = new T.OrthographicCamera(
    -bernatSpan / 2,
    bernatSpan / 2,
    bernatSpan / 2,
    -bernatSpan / 2,
    0.1,
    24,
  )
  private bernat: BernatRig
  private cart: CartRig
  private lastSize = 0
  private frustumMode: 'none' | 'combined' | 'single' | 'portrait' = 'none'

  static async create(): Promise<BernatCartModel> {
    const renderer = new T.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    })
    return new BernatCartModel(renderer)
  }

  private constructor(private renderer: T.WebGLRenderer) {
    renderer.setClearColor(0, 0)
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.06

    this.scene.add(new T.HemisphereLight('#fff5e6', '#9aa9bc', 2.05))
    const sun = new T.DirectionalLight('#ffefd0', 2.35)
    sun.position.set(-4, 7, 5)
    this.scene.add(sun)
    const rim = new T.DirectionalLight('#d3e8ff', 1.2)
    rim.position.set(5, 3, -4)
    this.scene.add(rim)

    this.bernat = buildBernatMesh()
    this.cart = buildMarketCartMesh()
    this.scene.add(this.cart.root, this.bernat.root)
  }

  get canvas() {
    return this.renderer.domElement
  }

  private resetBernatPose() {
    const b = this.bernat
    b.torso.rotation.set(0, 0, 0)
    b.torso.position.set(0, 0.76, 0)
    b.head.rotation.set(0, 0, 0)
    b.armL.rotation.set(0, 0, 0)
    b.elbowL.rotation.set(0, 0, 0)
    b.armR.rotation.set(0, 0, 0)
    b.elbowR.rotation.set(0, 0, 0)
    b.legL.rotation.set(0, 0, 0)
    b.kneeL.rotation.set(0, 0, 0)
    b.legR.rotation.set(0, 0, 0)
    b.kneeR.rotation.set(0, 0, 0)
  }

  private applyBernatAction(pose: BernatCartPose, elapsed: number) {
    this.resetBernatPose()
    const b = this.bernat
    const { action, stridePhase, lean, armLift, blink } = pose.bernat

    for (const eye of [b.blinkL, b.blinkR]) {
      eye.scale.y = blink ? 0.14 : 1
    }

    if (action === 'push' || action === 'grab' || action === 'park') {
      const s = Math.sin(stridePhase)
      b.torso.rotation.x = lean
      b.torso.position.y = 0.76 + Math.abs(s) * 0.018
      b.legL.rotation.x = s * 0.45
      b.kneeL.rotation.x = Math.max(0, -s) * 0.55
      b.legR.rotation.x = -s * 0.45
      b.kneeR.rotation.x = Math.max(0, s) * 0.55

      if (action === 'push' || action === 'grab') {
        const reach = action === 'push' ? 1 : armLift
        b.armL.rotation.x = -1.18 * reach
        b.armL.rotation.z = -0.14
        b.elbowL.rotation.x = -0.35 * reach
        b.armR.rotation.x = -1.18 * reach
        b.armR.rotation.z = 0.14
        b.elbowR.rotation.x = -0.35 * reach
        b.head.rotation.x = -0.06
      } else {
        b.armL.rotation.x = -s * 0.35
        b.armR.rotation.x = s * 0.35
      }
      return
    }

    if (action === 'wave') {
      b.torso.rotation.z = -0.04
      b.armR.rotation.z = 2.15 + Math.sin(elapsed * 6.5) * 0.25
      b.armR.rotation.x = -0.25
      b.elbowR.rotation.z = 0.45
      b.armL.rotation.z = -0.06
      b.head.rotation.z = 0.05
      return
    }

    if (action === 'cheer') {
      const bounce = Math.abs(Math.sin(elapsed * 7.2))
      b.torso.position.y = 0.76 + bounce * 0.05
      b.armL.rotation.z = -2.35 - Math.sin(elapsed * 7.2) * 0.2
      b.armR.rotation.z = 2.35 + Math.sin(elapsed * 7.2) * 0.2
      b.head.rotation.x = -0.1
      return
    }

    if (action === 'load') {
      b.torso.rotation.x = 0.1
      b.armL.rotation.x = -0.85 * armLift
      b.armR.rotation.x = -0.85 * armLift
      b.elbowL.rotation.x = -0.45
      b.elbowR.rotation.x = -0.45
      return
    }

    // Repòs amable respirant suaument
    const breath = Math.sin(elapsed * 2.1)
    b.torso.position.y = 0.76 + breath * 0.008
    b.armL.rotation.z = -0.07 - breath * 0.02
    b.armR.rotation.z = 0.07 + breath * 0.02
    b.head.rotation.y = Math.sin(elapsed * 0.9) * 0.06
  }

  private ensureSize(size: number) {
    if (this.lastSize !== size) {
      this.renderer.setSize(size, size, false)
      this.lastSize = size
    }
  }

  private setFrustum(
    mode: 'combined' | 'single' | 'portrait',
    half: number,
    lookY: number,
    dist = 8,
    elev = bernatElevation,
  ) {
    if (this.frustumMode !== mode) {
      this.camera.left = -half
      this.camera.right = half
      this.camera.top = half
      this.camera.bottom = -half
      this.camera.updateProjectionMatrix()
      this.frustumMode = mode
    }
    this.camera.position.set(0, lookY + dist * Math.sin(elev), dist * Math.cos(elev))
    this.camera.lookAt(0, lookY, 0)
  }

  private applyCartPose(pose: BernatCartPose, cx: number, cz: number) {
    this.cart.root.position.set(cx, pose.cart.bounce, cz)
    this.cart.root.rotation.y = pose.cart.yaw
    this.cart.tiltGroup.rotation.x = pose.cart.lift * 0.14
    this.cart.wheelL.rotation.x = pose.cart.wheelAngle
    this.cart.wheelR.rotation.x = pose.cart.wheelAngle

    this.cart.cargo1.visible = pose.cart.cargoStage >= 1
    this.cart.cargo2.visible = pose.cart.cargoStage >= 2
    this.cart.cargo3.visible = pose.cart.cargoStage >= 3

    const p = pose.cart.cargoPop
    const popScale =
      p >= 1
        ? 1
        : p <= 0
          ? 0.01
          : 0.2 + 0.8 * (p * p * (3 - 2 * p)) + Math.sin(p * Math.PI) * 0.16
    this.cart.cargo1.scale.setScalar(pose.cart.cargoStage === 1 ? popScale : 1)
    this.cart.cargo2.scale.setScalar(pose.cart.cargoStage === 2 ? popScale : 1)
    this.cart.cargo3.scale.setScalar(pose.cart.cargoStage === 3 ? popScale : 1)
  }

  private snapSolesToGround() {
    this.bernat.root.updateMatrixWorld(true)
    const boxTmp = new T.Box3()
    const soleMin = Math.min(...this.bernat.soles.map((s) => boxTmp.setFromObject(s).min.y))
    if (Number.isFinite(soleMin)) {
      this.bernat.root.position.y -= soleMin
    }
  }

  renderCart(pose: BernatCartPose, size: number) {
    this.cart.root.visible = true
    this.bernat.root.visible = false
    this.ensureSize(size)
    this.setFrustum('single', bernatSingleSpan / 2, bernatSingleLookY)
    this.applyCartPose(pose, 0, 0)
    this.renderer.render(this.scene, this.camera)
    return this.canvas
  }

  renderBernat(pose: BernatCartPose, size: number, elapsed: number) {
    this.cart.root.visible = false
    this.bernat.root.visible = true
    this.ensureSize(size)
    this.setFrustum('single', bernatSingleSpan / 2, bernatSingleLookY)
    this.bernat.root.position.set(0, 0, 0)
    this.bernat.root.rotation.y = pose.bernat.yaw
    this.applyBernatAction(pose, elapsed)
    this.snapSolesToGround()
    this.renderer.render(this.scene, this.camera)
    return this.canvas
  }

  render(pose: BernatCartPose, size: number, elapsed: number) {
    this.cart.root.visible = true
    this.bernat.root.visible = true
    this.ensureSize(size)
    this.setFrustum('combined', bernatSpan / 2, bernatLookY)

    const cx = (pose.cart.x - pose.anchor.x) * WORLD_TO_MODEL
    const cz = (pose.cart.y - pose.anchor.y) * WORLD_TO_MODEL
    this.applyCartPose(pose, cx, cz)

    const bx = (pose.bernat.x - pose.anchor.x) * WORLD_TO_MODEL
    const bz = (pose.bernat.y - pose.anchor.y) * WORLD_TO_MODEL
    this.bernat.root.position.set(bx, 0, bz)
    this.bernat.root.rotation.y = pose.bernat.yaw
    this.applyBernatAction(pose, elapsed)
    this.snapSolesToGround()

    this.renderer.render(this.scene, this.camera)
    return this.canvas
  }

  renderPortrait(size = 384) {
    this.cart.root.visible = false
    this.bernat.root.visible = true
    this.resetBernatPose()
    this.bernat.root.position.set(0, 0, 0)
    this.bernat.root.rotation.y = -0.24
    this.bernat.head.rotation.set(0.03, 0.08, 0)
    this.bernat.armL.rotation.z = -0.08
    this.bernat.armR.rotation.z = 0.08
    for (const eye of [this.bernat.blinkL, this.bernat.blinkR]) eye.scale.y = 1

    this.ensureSize(size)
    this.frustumMode = 'portrait'
    const half = 0.56
    this.camera.left = -half
    this.camera.right = half
    this.camera.top = half
    this.camera.bottom = -half
    this.camera.updateProjectionMatrix()
    this.camera.position.set(0, 1.38 + 4 * Math.sin(0.14), 4 * Math.cos(0.14))
    this.camera.lookAt(0, 1.32, 0)

    this.renderer.render(this.scene, this.camera)
    return this.canvas
  }

  dispose() {
    release(this.scene)
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}

function release(root: T.Object3D) {
  const geometries = new Set<T.BufferGeometry>()
  const materials = new Set<T.Material>()
  root.traverse((part) => {
    if (!(part instanceof T.Mesh)) return
    geometries.add(part.geometry)
    for (const m of ([] as T.Material[]).concat(part.material)) materials.add(m)
  })
  for (const g of geometries) g.dispose()
  for (const m of materials) m.dispose()
}

export function bernatPortraitUrl(): string {
  return asset('illustrat/bernat-retrat.png')
}

function sprite(file: string): HTMLImageElement {
  const img = new Image()
  img.src = asset('illustrat/' + file)
  return img
}

export class BernatCartSprite {
  private model?: BernatCartModel
  private disposed = false
  private cartEmpty = sprite('mercat-carro-buit.png')
  private cargoSprites = [
    sprite('mercat-carrega-fruita.png'),
    sprite('mercat-carrega-verdures.png'),
    sprite('mercat-carrega-final.png'),
  ] as const

  private readonly onLost = () => {
    this.model?.canvas.removeEventListener('webglcontextlost', this.onLost)
    this.model?.dispose()
    this.model = undefined
  }

  constructor() {
    void BernatCartModel.create()
      .then((model) => {
        if (this.disposed) {
          model.dispose()
          return
        }
        this.model = model
        model.canvas.addEventListener('webglcontextlost', this.onLost)
      })
      .catch(() => {
        // Es manté el dibuix de reserva 2D si WebGL no està disponible.
      })
  }

  dispose() {
    this.disposed = true
    this.model?.canvas.removeEventListener('webglcontextlost', this.onLost)
    this.model?.dispose()
    this.model = undefined
  }

  drawCart(
    c: CanvasRenderingContext2D,
    pose: BernatCartPose,
    point: (x: number, y: number) => Point,
    scale: number,
    elapsed: number,
    reduced: boolean,
    scene?: Scene25D,
  ) {
    const cartScale = scale * (scene ? sceneScale(scene, pose.cart.y) : 1)
    const cartP = point(pose.cart.x, pose.cart.y)

    c.save()
    c.fillStyle = '#1b261c58'
    c.beginPath()
    c.ellipse(
      cartP.x,
      cartP.y + cartScale * 0.04,
      cartScale * 0.56,
      cartScale * 0.2,
      pose.cart.yaw * 0.35,
      0,
      Math.PI * 2,
    )
    c.fill()
    c.restore()

    if (this.model) {
      const span = cartScale * bernatScale * bernatSingleSpan
      const left = cartP.x - span / 2
      const top = cartP.y - span * bernatSingleGround
      const density = c.getTransform().a
      const size = Math.min(512, Math.max(160, Math.ceil((span * density) / 32) * 32))
      const canvas = this.model.renderCart(pose, size)
      c.drawImage(canvas, left, top, span, span)
    } else {
      this.drawFallbackCart2D(c, pose, cartP, cartScale)
    }

    if (pose.cart.cargoStage >= 3) {
      const pulse = reduced ? 0.85 : 0.65 + 0.35 * Math.sin(elapsed * 2.8)
      const glow = c.createRadialGradient(
        cartP.x,
        cartP.y - cartScale * 0.65,
        0,
        cartP.x,
        cartP.y - cartScale * 0.65,
        cartScale * 0.85,
      )
      glow.addColorStop(0, `rgba(255, 224, 130, ${0.26 * pulse})`)
      glow.addColorStop(1, 'rgba(255, 224, 130, 0)')
      c.save()
      c.fillStyle = glow
      c.beginPath()
      c.arc(cartP.x, cartP.y - cartScale * 0.65, cartScale * 0.85, 0, Math.PI * 2)
      c.fill()
      c.restore()
    }
  }

  drawBernat(
    c: CanvasRenderingContext2D,
    pose: BernatCartPose,
    point: (x: number, y: number) => Point,
    scale: number,
    elapsed: number,
    _reduced: boolean,
    scene?: Scene25D,
  ) {
    const bernatScaleLocal = scale * (scene ? sceneScale(scene, pose.bernat.y) : 1)
    const bernatP = point(pose.bernat.x, pose.bernat.y)

    c.save()
    c.fillStyle = '#1b261c58'
    c.beginPath()
    c.ellipse(
      bernatP.x,
      bernatP.y,
      bernatScaleLocal * 0.24,
      bernatScaleLocal * 0.075,
      0,
      0,
      Math.PI * 2,
    )
    c.fill()
    c.restore()

    if (this.model) {
      const span = bernatScaleLocal * bernatScale * bernatSingleSpan
      const left = bernatP.x - span / 2
      const top = bernatP.y - span * bernatSingleGround
      const density = c.getTransform().a
      const size = Math.min(512, Math.max(160, Math.ceil((span * density) / 32) * 32))
      const canvas = this.model.renderBernat(pose, size, elapsed)
      c.drawImage(canvas, left, top, span, span)
    } else {
      this.drawFallbackBernat2D(c, bernatP, bernatScaleLocal)
    }
  }

  draw(
    c: CanvasRenderingContext2D,
    pose: BernatCartPose,
    point: (x: number, y: number) => Point,
    scale: number,
    elapsed: number,
    reduced: boolean,
    scene?: Scene25D,
  ) {
    if (pose.cart.y <= pose.bernat.y) {
      this.drawCart(c, pose, point, scale, elapsed, reduced, scene)
      this.drawBernat(c, pose, point, scale, elapsed, reduced, scene)
    } else {
      this.drawBernat(c, pose, point, scale, elapsed, reduced, scene)
      this.drawCart(c, pose, point, scale, elapsed, reduced, scene)
    }
  }

  private drawFallbackCart2D(
    c: CanvasRenderingContext2D,
    pose: BernatCartPose,
    cartP: Point,
    cartScale: number,
  ) {
    if (this.cartEmpty.complete && this.cartEmpty.naturalWidth) {
      const w = cartScale * 1.75
      const h = (w * this.cartEmpty.naturalHeight) / this.cartEmpty.naturalWidth
      c.save()
      c.translate(cartP.x, cartP.y - pose.cart.bounce * cartScale)
      c.drawImage(this.cartEmpty, -w / 2, -h * 0.84, w, h)
      const drawLayer = (img: HTMLImageElement, dx: number, dy: number, ratio: number) => {
        if (!img.complete || !img.naturalWidth) return
        const lw = w * ratio
        const lh = (lw * img.naturalHeight) / img.naturalWidth
        c.drawImage(img, dx - lw / 2, dy - lh / 2, lw, lh)
      }
      if (pose.cart.cargoStage >= 1) drawLayer(this.cargoSprites[0], -w * 0.08, -h * 0.44, 0.46)
      if (pose.cart.cargoStage >= 2) drawLayer(this.cargoSprites[1], w * 0.12, -h * 0.54, 0.48)
      if (pose.cart.cargoStage >= 3) drawLayer(this.cargoSprites[2], -w * 0.02, -h * 0.62, 0.44)
      c.restore()
    }
  }

  private drawFallbackBernat2D(
    c: CanvasRenderingContext2D,
    bernatP: Point,
    bernatScaleLocal: number,
  ) {
    // Silueta humana d'en Josep en fallback
    c.save()
    c.translate(bernatP.x, bernatP.y)
    const s = bernatScaleLocal
    c.fillStyle = '#363d47'
    c.fillRect(-s * 0.14, -s * 0.55, s * 0.11, s * 0.5)
    c.fillRect(s * 0.03, -s * 0.55, s * 0.11, s * 0.5)
    c.fillStyle = '#667048'
    c.beginPath()
    c.ellipse(0, -s * 0.78, s * 0.22, s * 0.28, 0, 0, Math.PI * 2)
    c.fill()
    c.strokeStyle = '#d94238'
    c.lineWidth = Math.max(2, s * 0.03)
    c.beginPath()
    c.moveTo(0, -s * 1.0)
    c.lineTo(0, -s * 0.55)
    c.stroke()
    c.fillStyle = '#e5a37b'
    c.beginPath()
    c.arc(0, -s * 1.2, s * 0.16, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#6b5344'
    c.beginPath()
    c.arc(0, -s * 1.15, s * 0.14, 0, Math.PI)
    c.fill()
    c.restore()
  }
}
