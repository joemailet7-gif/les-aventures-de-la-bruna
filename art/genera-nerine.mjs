/**
 * Generador procedural del model 3D de la Nerine (pista de patins de rodes).
 * Conserva exactament les cinc animacions i l’esquelet del model original
 * (`art/models/nerine-patinatge-original.glb`), però redissenya les proporcions,
 * les articulacions contínues, el rostre, el cabell rosset, el maillot i els patins
 * perquè s’integrin harmònicament amb la Bruna.
 *
 * Ús: node art/genera-nerine.mjs
 */
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import * as T from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'

globalThis.FileReader ??= class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((result) => {
      this.result = result
      this.onloadend?.()
    })
  }
}

const rootDir = resolve(import.meta.dirname, '..')
const origPath = resolve(rootDir, 'art/models/nerine-patinatge-original.glb')
const outPath = resolve(rootDir, 'public/models/nerine-patinatge.glb')

// ---------------------------------------------------------------------------
// 1. Llegeix les animacions del GLB original
// ---------------------------------------------------------------------------
function readOriginalClips(buf) {
  const jsonLen = buf.readUInt32LE(12)
  const gltf = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf8'))
  const binOff = 20 + jsonLen + 8

  const readAccessor = (idx) => {
    const acc = gltf.accessors[idx]
    const bv = gltf.bufferViews[acc.bufferView]
    const off = binOff + (bv.byteOffset || 0) + (acc.byteOffset || 0)
    const comps = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[acc.type]
    const out = new Float32Array(acc.count * comps)
    for (let i = 0; i < out.length; i++) {
      out[i] = buf.readFloatLE(off + i * 4)
    }
    return out
  }

  const PELVIS_Y_OLD = 0.90
  const PELVIS_Y_NEW = 0.66
  const LEG_RATIO = 0.73

  const clips = []
  for (const anim of gltf.animations) {
    const tracks = []
    let maxTime = 0
    for (const ch of anim.channels) {
      const nodeName = gltf.nodes[ch.target.node]?.name
      if (!nodeName) continue
      const samp = anim.samplers[ch.sampler]
      const times = readAccessor(samp.input)
      const values = readAccessor(samp.output)
      if (times.length) maxTime = Math.max(maxTime, times[times.length - 1])

      if (ch.target.path === 'translation') {
        const scaled = new Float32Array(values.length)
        for (let i = 0; i < values.length; i += 3) {
          let x = values[i]
          let y = values[i + 1]
          let z = values[i + 2]
          if (nodeName === 'pelvis') {
            x *= 0.82
            y = PELVIS_Y_NEW + (y - PELVIS_Y_OLD) * LEG_RATIO
            z *= 0.82
          } else if (nodeName === 'nerineRoot') {
            y *= 0.85
          } else if (nodeName === 'browL' || nodeName === 'browR') {
            y *= 1.35
          }
          scaled[i] = x
          scaled[i + 1] = y
          scaled[i + 2] = z
        }
        tracks.push(new T.VectorKeyframeTrack(`${nodeName}.position`, times, scaled))
      } else if (ch.target.path === 'rotation') {
        tracks.push(new T.QuaternionKeyframeTrack(`${nodeName}.quaternion`, times, values))
      }
    }
    clips.push(new T.AnimationClip(anim.name, maxTime, tracks))
  }
  return clips
}

// ---------------------------------------------------------------------------
// 2. Utilitats geomètriques
// ---------------------------------------------------------------------------
const mat = (color, roughness = 0.65, metalness = 0.03) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })

const sphereGeo = new T.SphereGeometry(1, 24, 16)
const cylGeo = new T.CylinderGeometry(1, 1, 1, 20)

function addMesh(parent, name, geometry, material, pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0]) {
  const m = new T.Mesh(geometry, material)
  m.name = name
  m.position.set(...pos)
  m.scale.set(...scale)
  m.rotation.set(...rot)
  parent.add(m)
  return m
}

function addOval(parent, name, pos, scale, material, rot = [0, 0, 0]) {
  return addMesh(parent, name, sphereGeo, material, pos, scale, rot)
}

function addTube(parent, name, points, radius, material, radialSegs = 8) {
  const curve = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)))
  const geo = new T.TubeGeometry(curve, Math.max(12, points.length * 5), radius, radialSegs, false)
  const m = new T.Mesh(geo, material)
  m.name = name
  parent.add(m)
  return m
}

function joint(parent, name, pos = [0, 0, 0]) {
  const g = new T.Group()
  g.name = name
  g.position.set(...pos)
  parent.add(g)
  return g
}

/** Perfil orgànic en LatheGeometry (sempre d’abaix cap amunt per normals exteriors) amb degradat opcional. */
function makeLathe(profile, segments = 24, colorFn = null) {
  const pts = profile.map(([r, y]) => new T.Vector2(r, y))
  if (pts.length > 1 && pts[0].y > pts[pts.length - 1].y) pts.reverse()
  const geo = new T.LatheGeometry(pts, segments)
  if (colorFn) {
    const pos = geo.attributes.position
    const colors = new Float32Array(pos.count * 3)
    const c = new T.Color()
    for (let i = 0; i < pos.count; i++) {
      colorFn(pos.getX(i), pos.getY(i), pos.getZ(i), c)
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    geo.setAttribute('color', new T.BufferAttribute(colors, 3))
  }
  geo.computeVertexNormals()
  return geo
}

/** Casquet de cabell rosset esculpit amb volum, serrell lateral suau i reflexos. */
function buildHairCap() {
  const slices = 72
  const rows = 28
  const positions = []
  const colors = []
  const indices = []
  const honey = new T.Color('#c8933c')
  const blonde = new T.Color('#f2d27a')
  const highlight = new T.Color('#fae4a2')
  const tint = new T.Color()

  // Recorda: el cap mira cap a +Z!
  const cx = 0
  const cy = 0.168
  const cz = 0.003
  const rx = 0.190
  const ry = 0.198
  const rz = 0.183

  for (let r = 0; r <= rows; r++) {
    const t = r / rows
    for (let s = 0; s <= slices; s++) {
      const a = (s / slices) * Math.PI * 2 // a=0 és +Z (cara)
      const front = T.MathUtils.smoothstep(Math.cos(a), 0.12, 0.90)
      const side = Math.abs(Math.sin(a))
      const back = T.MathUtils.smoothstep(-Math.cos(a), 0.0, 0.85)

      // Serrell dolç continu davant i clatell cobert fins avall al darrere
      const partWave = 0.018 * Math.sin(a * 1.4 - 0.45) + 0.008 * Math.cos((a - 0.35) * 2.5)
      const earNotch = Math.exp(-Math.pow((side - 0.96) / 0.14, 2)) * 0.030
      const hemY = -0.088 * back - 0.008 * side + front * (0.072 + partWave) + earNotch

      const thetaMax = Math.acos(T.MathUtils.clamp(hemY / ry, -0.96, 0.90))
      const theta = thetaMax * Math.max(0.01, t)

      const strand = Math.sin(a * 20 + t * 2.0) * 0.0030 + Math.sin(a * 10 - t * 3.0) * 0.0020
      const crownVolume = 1 + 0.035 * Math.sin(t * Math.PI)
      const swell = Math.sin(theta) * crownVolume
      const backPull = back * t * 0.010

      const x = cx + Math.sin(a) * (rx + strand) * swell
      const z = cz + Math.cos(a) * (rz + strand) * swell - backPull
      const y = cy + Math.cos(theta) * ry * crownVolume

      positions.push(x, y, z)

      const mix = T.MathUtils.clamp(
        0.50 + 0.20 * Math.sin(t * Math.PI) + 0.16 * Math.sin(a * 20 + t * 2.0) + 0.12 * Math.cos(a - 0.5),
        0,
        1
      )
      tint.copy(honey).lerp(blonde, mix)
      if (mix > 0.78) tint.lerp(highlight, (mix - 0.78) * 1.8)
      colors.push(tint.r, tint.g, tint.b)

      if (r < rows && s < slices) {
        const here = r * (slices + 1) + s
        const below = here + slices + 1
        indices.push(here, below, here + 1, here + 1, below, below + 1)
      }
    }
  }

  // Vora interior arrodonida perquè el serrell tingui gruix real
  const hemStart = rows * (slices + 1)
  for (let s = 0; s <= slices; s++) {
    const cur = hemStart + s
    const x = positions[cur * 3]
    const y = positions[cur * 3 + 1]
    const z = positions[cur * 3 + 2]
    positions.push(x * 0.89, y + 0.010, z * 0.89 - 0.004)
    colors.push(honey.r, honey.g, honey.b)
    if (s < slices) {
      const inner = cur + slices + 1
      indices.push(cur, inner, cur + 1, cur + 1, inner, inner + 1)
    }
  }

  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.52 }))
}

/** Monyo alt d’estil conte amb textura en espiral i cinta vermella. */
function buildHairBun() {
  const group = new T.Group()
  const honey = new T.Color('#c8933c')
  const blonde = new T.Color('#f4d581')
  const tint = new T.Color()

  const slices = 40
  const rows = 20
  const positions = []
  const colors = []
  const indices = []

  for (let r = 0; r <= rows; r++) {
    const v = r / rows
    const phi = v * Math.PI
    for (let s = 0; s <= slices; s++) {
      const u = s / slices
      const a = u * Math.PI * 2
      const swirl = Math.sin(a * 6 + v * 10) * 0.0048
      const rad = 0.082 + swirl
      const x = Math.sin(phi) * Math.cos(a) * rad * 1.06
      const y = Math.cos(phi) * rad * 0.92
      const z = Math.sin(phi) * Math.sin(a) * rad * 1.04
      positions.push(x, y, z)
      const mix = T.MathUtils.clamp(0.52 + 0.35 * Math.sin(a * 6 + v * 10) + 0.15 * (1 - v), 0, 1)
      tint.copy(honey).lerp(blonde, mix)
      colors.push(tint.r, tint.g, tint.b)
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
  const bunMesh = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.50 }))
  bunMesh.name = 'Monyo'
  group.add(bunMesh)

  // Cinta vermella a la base del monyo amb un llaç bufó
  const ribbonMat = mat('#d6243a', 0.38)
  const band = new T.Mesh(new T.TorusGeometry(0.072, 0.014, 12, 28), ribbonMat)
  band.rotation.x = Math.PI / 2
  band.position.y = -0.048
  group.add(band)

  for (const side of [-1, 1]) {
    addOval(group, 'Llac', [side * 0.032, -0.046, -0.070], [0.030, 0.018, 0.013], ribbonMat, [0, side * 0.3, side * 0.25])
  }
  addOval(group, 'NusLlac', [0, -0.046, -0.073], [0.015, 0.015, 0.012], ribbonMat)
  return group
}

/** Faldilleta plisada de patinatge artístic amb degradat vermell-a-negre. */
function buildSkirt() {
  const slices = 56
  const rows = 12
  const positions = []
  const colors = []
  const indices = []
  const topCol = new T.Color('#8e1427')
  const midCol = new T.Color('#47111e')
  const hemCol = new T.Color('#232632')
  const rimCol = new T.Color('#d92940')
  const tint = new T.Color()

  for (let r = 0; r <= rows; r++) {
    const t = r / rows
    for (let s = 0; s <= slices; s++) {
      const a = (s / slices) * Math.PI * 2
      const pleat = Math.sin(a * 9) * (0.008 + 0.014 * t * t)
      const flare = 0.118 + t * 0.077 + pleat
      const drop = 0.038 - t * 0.135 - Math.abs(Math.sin(a * 9)) * 0.008 * t
      const x = Math.sin(a) * flare * 1.04
      const z = Math.cos(a) * flare * 0.88
      const y = drop
      positions.push(x, y, z)

      if (t < 0.45) tint.copy(topCol).lerp(midCol, t / 0.45)
      else if (t < 0.92) tint.copy(midCol).lerp(hemCol, (t - 0.45) / 0.47)
      else tint.copy(hemCol).lerp(rimCol, 0.45)
      colors.push(tint.r, tint.g, tint.b)

      if (r < rows && s < slices) {
        const here = r * (slices + 1) + s
        const below = here + slices + 1
        indices.push(here, here + 1, below, here + 1, below + 1, below)
      }
    }
  }

  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const matSkirt = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.48, side: T.DoubleSide })
  const mesh = new T.Mesh(geo, matSkirt)
  mesh.name = 'Faldilleta'
  return mesh
}

// ---------------------------------------------------------------------------
// 3. Construcció del model complet
// ---------------------------------------------------------------------------
function buildNerineModel() {
  const skin = mat('#f0b48c', 0.64)
  const earInner = mat('#d98d70', 0.7)
  const blush = mat('#ea7d73', 0.78)
  const lip = mat('#c85a5c', 0.46)
  const browMat = mat('#b37c2f', 0.56)
  const lashMat = mat('#362119', 0.42)
  const eyeWhite = mat('#fbf7f0', 0.28)
  const irisMat = mat('#2a8c82', 0.25)
  const pupilMat = mat('#1c181d', 0.22)
  const shineMat = mat('#ffffff', 0.12)
  const hairMat = mat('#dcb052', 0.52)

  const leotardTop = mat('#d9243b', 0.42)
  const leotardTrim = mat('#f3cbd0', 0.36)
  const tightsMat = mat('#242733', 0.62)
  const bootMat = mat('#262934', 0.36)
  const bootCuff = mat('#383c4a', 0.52)
  const laceMat = mat('#f5f1ea', 0.52)
  const metalMat = mat('#c8d2de', 0.25, 0.85)
  const metalDark = mat('#5c6675', 0.32, 0.78)
  const wheelMat = mat('#f2eee6', 0.42)
  const wheelHub = mat('#d93046', 0.35)
  const toeStopMat = mat('#323540', 0.78)

  const root = new T.Group()
  root.name = 'nerineRoot'

  // Pelvis (centre de gravetat del cos)
  const pelvis = joint(root, 'pelvis', [0, 0.66, 0])
  addOval(pelvis, 'Malucs', [0, -0.016, 0], [0.090, 0.068, 0.074], tightsMat)
  pelvis.add(buildSkirt())
  const waistBand = new T.Mesh(new T.TorusGeometry(0.110, 0.010, 10, 28), mat('#7a1223', 0.44))
  waistBand.rotation.x = Math.PI / 2
  waistBand.scale.set(1.04, 0.88, 1)
  waistBand.position.y = 0.036
  pelvis.add(waistBand)

  // Tronc i pit amb degradat continu vermell robí -> bordeus -> negre (sense tall horitzontal)
  const torso = joint(pelvis, 'torso', [0, 0.045, 0])
  const leotardMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.42 })

  const torsoGeo = makeLathe(
    [
      [0.098, -0.040],
      [0.100, 0.0],
      [0.094, 0.055],
      [0.098, 0.11],
      [0.104, 0.145],
    ],
    28,
    (_x, y, _z, c) => {
      const t = T.MathUtils.clamp((y + 0.040) / 0.185, 0, 1)
      c.set('#2c1019').lerp(new T.Color('#8e1427'), t)
    }
  )
  const torsoMesh = new T.Mesh(torsoGeo, leotardMat)
  torsoMesh.scale.set(1.06, 1, 0.80)
  torso.add(torsoMesh)

  const chest = joint(torso, 'chest', [0, 0.125, 0])
  const chestGeo = makeLathe(
    [
      [0.098, -0.020],
      [0.105, 0.025],
      [0.118, 0.09],
      [0.116, 0.145],
      [0.082, 0.178],
      [0.045, 0.192],
    ],
    28,
    (_x, y, _z, c) => {
      const t = T.MathUtils.clamp((y + 0.020) / 0.212, 0, 1)
      c.set('#841325').lerp(new T.Color('#e0283f'), t)
    }
  )
  const chestMesh = new T.Mesh(chestGeo, leotardMat)
  chestMesh.scale.set(1.08, 1, 0.78)
  chest.add(chestMesh)

  // Escot i detallet frontal del maillot
  addOval(chest, 'Escot', [0, 0.172, 0.024], [0.065, 0.025, 0.060], skin)
  addTube(
    chest,
    'RibetEscot',
    [
      [-0.060, 0.176, 0.02],
      [-0.036, 0.148, 0.086],
      [0, 0.138, 0.095],
      [0.036, 0.148, 0.086],
      [0.060, 0.176, 0.02],
    ],
    0.0055,
    leotardTrim
  )
  addOval(chest, 'DetallPit', [0, 0.118, 0.094], [0.011, 0.011, 0.006], leotardTrim)

  // Coll i cap equilibrat (una mica més graciós respecte les espatlles)
  const neck = joint(chest, 'neck', [0, 0.180, 0])
  addOval(neck, 'Coll', [0, 0.028, 0], [0.042, 0.046, 0.040], skin)

  const head = joint(neck, 'head', [0, 0.048, 0])
  addOval(head, 'Cara', [0, 0.164, 0.009], [0.178, 0.188, 0.172], skin)

  // Orelles petites arrodonides
  for (const side of [-1, 1]) {
    addOval(head, 'Orella', [side * 0.172, 0.146, -0.005], [0.030, 0.044, 0.022], skin)
    addOval(head, 'OrellaInterior', [side * 0.180, 0.146, 0.005], [0.014, 0.025, 0.008], earInner)
  }

  // Galtes rosades i nas dolç
  for (const side of [-1, 1]) {
    addOval(head, 'Galta', [side * 0.094, 0.122, 0.145], [0.027, 0.016, 0.009], blush, [0, side * 0.35, 0])
  }
  addOval(head, 'Nas', [0, 0.139, 0.179], [0.019, 0.017, 0.020], skin, [-0.15, 0, 0])

  // Somriure dolç i càlid
  addTube(
    head,
    'LlaviSuperior',
    [
      [-0.038, 0.098, 0.167],
      [-0.016, 0.088, 0.176],
      [0.016, 0.088, 0.176],
      [0.038, 0.098, 0.167],
    ],
    0.0050,
    lip
  )
  addTube(
    head,
    'LlaviInferior',
    [
      [-0.022, 0.083, 0.169],
      [0, 0.080, 0.173],
      [0.022, 0.083, 0.169],
    ],
    0.0036,
    earInner
  )

  // Ulls grans estil conte + parpelles funcionals + celles
  for (const [side, tag] of [
    [1, 'L'],
    [-1, 'R'],
  ]) {
    const socket = joint(head, 'eyeSocket' + tag, [side * 0.063, 0.171, 0.146])
    socket.rotation.y = side * 0.22

    addOval(socket, 'FonsUll', [0, 0, -0.007], [0.038, 0.041, 0.025], lashMat)
    addOval(socket, 'BlancUll', [0, -0.001, 0.002], [0.035, 0.038, 0.022], eyeWhite)
    addOval(socket, 'Iris', [-side * 0.004, -0.002, 0.019], [0.022, 0.027, 0.008], irisMat)
    addOval(socket, 'Pupilla', [-side * 0.004, -0.003, 0.025], [0.013, 0.018, 0.006], pupilMat)
    addOval(socket, 'Brillantor1', [-0.010, 0.009, 0.029], [0.0075, 0.0085, 0.004], shineMat)
    addOval(socket, 'Brillantor2', [0.007, -0.009, 0.029], [0.0038, 0.0045, 0.003], shineMat)

    // Parpella animada: cobreix netament FonsUll sense punts fora
    const blink = joint(socket, 'blink' + tag, [0, 0, 0])
    const lidGeo = new T.SphereGeometry(0.040, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.54)
    const lid = addMesh(blink, 'Parpella', lidGeo, skin, [0, 0, 0], [1.03, 1.05, 0.84], [-1.42, 0, 0])
    addTube(
      lid,
      'Pestanyes',
      [
        [-0.034, 0.001, 0.016],
        [0, 0.003, 0.036],
        [0.034, 0.001, 0.016],
      ],
      0.0038,
      lashMat
    )

    // Cella (node a [0,0,0] perquè els tracks de translació hi sumin l’offset directament)
    const brow = joint(head, 'brow' + tag, [0, 0, 0])
    addTube(
      brow,
      'Cella',
      [
        [side * 0.030, 0.224, 0.162],
        [side * 0.063, 0.233, 0.158],
        [side * 0.095, 0.223, 0.141],
      ],
      0.0062,
      browMat
    )
  }

  // Cabell rosset + flocs laterals recollits + monyo alt
  const hairCap = buildHairCap()
  hairCap.name = 'Cabellera'
  head.add(hairCap)

  for (const side of [-1, 1]) {
    addTube(
      head,
      'FlocLateral',
      [
        [side * 0.154, 0.198, 0.065],
        [side * 0.166, 0.148, 0.045],
        [side * 0.156, 0.105, 0.032],
      ],
      0.013,
      hairMat
    )
  }

  const hairBun = joint(head, 'hairBun', [0, 0.352, -0.064])
  hairBun.add(buildHairBun())

  // Braços amb mànigues curtes i articulacions esfèriques contínues
  for (const [side, tag] of [
    [1, 'L'],
    [-1, 'R'],
  ]) {
    const shoulder = joint(chest, 'shoulder' + tag, [side * 0.126, 0.136, 0])
    addOval(shoulder, 'EspatllaMaillot', [0, 0, 0], [0.037, 0.037, 0.037], leotardTop)

    const upperArm = joint(shoulder, 'upperArm' + tag, [0, 0, 0])
    const sleeveGeo = makeLathe(
      [
        [0.034, 0.012],
        [0.039, -0.010],
        [0.038, -0.036],
        [0.035, -0.050],
      ],
      20
    )
    addMesh(upperArm, 'Maniga', sleeveGeo, leotardTop)

    const upperArmGeo = makeLathe(
      [
        [0.032, 0.008],
        [0.032, -0.055],
        [0.029, -0.115],
        [0.0275, -0.175],
      ],
      20
    )
    addMesh(upperArm, 'BracSuperior', upperArmGeo, skin)

    const forearm = joint(upperArm, 'forearm' + tag, [0, -0.175, 0])
    addOval(forearm, 'Colze', [0, 0, 0], [0.027, 0.027, 0.027], skin)
    const forearmGeo = makeLathe(
      [
        [0.0275, 0.0],
        [0.0265, -0.06],
        [0.0235, -0.12],
        [0.022, -0.165],
      ],
      20
    )
    addMesh(forearm, 'Avantbrac', forearmGeo, skin)

    const hand = joint(forearm, 'hand' + tag, [0, -0.165, 0])
    addOval(hand, 'Canell', [0, 0, 0], [0.0215, 0.0215, 0.0215], skin)
    addOval(hand, 'Palma', [0, -0.028, 0.002], [0.026, 0.035, 0.016], skin)
    addOval(hand, 'Dits', [0, -0.055, 0.004], [0.023, 0.025, 0.012], skin)
    addOval(hand, 'Polze', [-side * 0.019, -0.025, 0.012], [0.011, 0.018, 0.010], skin, [0, 0, side * 0.34])
  }

  // Cames contínues (sense separacions ni bonys!) + botes + patins de 4 rodes
  for (const [side, tag] of [
    [1, 'L'],
    [-1, 'R'],
  ]) {
    const hip = joint(pelvis, 'hip' + tag, [side * 0.072, -0.022, 0])
    const thigh = joint(hip, 'thigh' + tag, [0, 0, 0])
    addOval(thigh, 'ArticulacioMaluc', [0, 0, 0], [0.055, 0.055, 0.055], tightsMat)

    const thighGeo = makeLathe(
      [
        [0.056, 0.02],
        [0.056, -0.04],
        [0.052, -0.12],
        [0.046, -0.20],
        [0.044, -0.242],
      ],
      24
    )
    addMesh(thigh, 'Cuixa', thighGeo, tightsMat)

    const shin = joint(thigh, 'shin' + tag, [0, -0.240, 0])
    addOval(shin, 'Genoll', [0, 0, 0], [0.0435, 0.0435, 0.0435], tightsMat)

    const shinGeo = makeLathe(
      [
        [0.044, 0.004],
        [0.046, -0.065],
        [0.043, -0.12],
        [0.036, -0.19],
        [0.034, -0.24],
      ],
      24
    )
    addMesh(shin, 'Panxell', shinGeo, tightsMat)

    const foot = joint(shin, 'foot' + tag, [0, -0.230, 0])
    addOval(foot, 'Turmell', [0, 0, 0], [0.0335, 0.0335, 0.0335], tightsMat)

    const skate = joint(foot, 'skate' + tag, [0, -0.168, 0])

    // Bota de patinatge artístic negra amb coll encoixinat i cordons blancs
    const cuffGeo = makeLathe(
      [
        [0.042, 0.192],
        [0.045, 0.178],
        [0.042, 0.162],
      ],
      22
    )
    addMesh(skate, 'CollBota', cuffGeo, bootCuff, [0, 0, -0.006])

    const shaftGeo = makeLathe(
      [
        [0.043, 0.172],
        [0.041, 0.120],
        [0.042, 0.085],
      ],
      22
    )
    addMesh(skate, 'CanyaBota', shaftGeo, bootMat, [0, 0, -0.008])

    addOval(skate, 'Taloner', [0, 0.088, -0.025], [0.042, 0.038, 0.048], bootMat)
    addOval(skate, 'Empenya', [0, 0.088, 0.026], [0.041, 0.034, 0.072], bootMat, [0.18, 0, 0])
    addOval(skate, 'Puntera', [0, 0.078, 0.078], [0.039, 0.028, 0.038], bootMat)
    addOval(skate, 'SolaBota', [0, 0.064, 0.016], [0.041, 0.011, 0.098], bootCuff)

    // Cordons blancs ben nítids
    for (let k = 0; k < 4; k++) {
      addTube(
        skate,
        'Cordo' + k,
        [
          [-0.015, 0.105 + k * 0.018, 0.034 - k * 0.004],
          [0, 0.107 + k * 0.018, 0.039 - k * 0.004],
          [0.015, 0.105 + k * 0.018, 0.034 - k * 0.004],
        ],
        0.0038,
        laceMat,
        6
      )
    }

    // Xassís metàl·lic i eixos
    addMesh(skate, 'Placa', new T.BoxGeometry(0.052, 0.009, 0.175), metalMat, [0, 0.055, 0.014])
    addMesh(skate, 'EixDavant', cylGeo, metalDark, [0, 0.032, 0.076], [0.007, 0.096, 0.007], [0, 0, Math.PI / 2])
    addMesh(skate, 'EixDarrere', cylGeo, metalDark, [0, 0.032, -0.056], [0.007, 0.096, 0.007], [0, 0, Math.PI / 2])
    addMesh(skate, 'SuportDavant', cylGeo, metalMat, [0, 0.043, 0.076], [0.008, 0.024, 0.008], [0.22, 0, 0])
    addMesh(skate, 'SuportDarrere', cylGeo, metalMat, [0, 0.043, -0.056], [0.008, 0.024, 0.008], [-0.22, 0, 0])

    // Fre davanter
    addMesh(skate, 'CargolFre', cylGeo, metalMat, [0, 0.043, 0.108], [0.006, 0.022, 0.006], [0.3, 0, 0])
    addMesh(skate, 'Fre', cylGeo, toeStopMat, [0, 0.025, 0.114], [0.018, 0.014, 0.018], [0.25, 0, 0])

    // Quatre rodes (amb els noms exactes perquè rodin amb les animacions!)
    const wheelCoords = [
      ['wheelFL_' + tag, [0.042, 0.032, 0.076]],
      ['wheelFR_' + tag, [-0.042, 0.032, 0.076]],
      ['wheelBL_' + tag, [0.042, 0.032, -0.056]],
      ['wheelBR_' + tag, [-0.042, 0.032, -0.056]],
    ]
    for (const [wName, wPos] of wheelCoords) {
      const w = joint(skate, wName, wPos)
      addMesh(w, 'Roda', cylGeo, wheelMat, [0, 0, 0], [0.032, 0.025, 0.032], [0, 0, Math.PI / 2])
      addMesh(w, 'Nucli', cylGeo, wheelHub, [0, 0, 0], [0.015, 0.027, 0.015], [0, 0, Math.PI / 2])
      addMesh(w, 'Femella', cylGeo, metalDark, [0, 0, 0], [0.006, 0.029, 0.006], [0, 0, Math.PI / 2])
    }
  }

  return root
}

// ---------------------------------------------------------------------------
// 4. Exporta el GLB amb les animacions
// ---------------------------------------------------------------------------
const buf = await readFile(origPath)
const clips = readOriginalClips(buf)
const model = buildNerineModel()
model.updateMatrixWorld(true)

const box = new T.Box3().setFromObject(model)
console.log(
  'Nerine model bounds:',
  'min=',
  box.min.toArray().map((n) => +n.toFixed(3)),
  'max=',
  box.max.toArray().map((n) => +n.toFixed(3)),
  'height=',
  +(box.max.y - box.min.y).toFixed(3)
)
console.log('Clips:', clips.map((c) => `${c.name}(${c.duration.toFixed(2)}s, ${c.tracks.length} tracks)`).join(', '))

const glb = await new GLTFExporter().parseAsync(model, { binary: true, animations: clips })
await writeFile(outPath, Buffer.from(glb))
console.log('Exported:', outPath, (glb.byteLength / 1024).toFixed(1), 'KB')
