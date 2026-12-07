import * as T from 'three'
import { extent, height, river, riverWidth, waterHeight } from './land'

export function random(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

const track = [
  [[-8.66,-2.38],[-7.48,-1.66],[-6.6,-1.1],[-5.4,-.25],[-4.2,.33],[-2.7,.1],[-1.5,.05]],
  [[1.3,.05],[2.45,.1],[3.45,.25],[4.15,.92],[4.8,2.25],[5.75,3.33],[6.4,4.8],[7,5.4]],
]
const paths = track.map(points => new T.SplineCurve(points.map(([x,z]) => new T.Vector2(x,z))).getPoints(58))
export function trailDistance(x: number, z: number) {
  let d = Infinity
  for (const path of paths) for (const p of path) d = Math.min(d,(p.x-x)**2+(p.y-z)**2)
  return Math.sqrt(d)
}

function rim(a: number) {
  return 1 + .026 * Math.cos(5*a+.4) + .031 * Math.sin(3*a-.6) + .014 * Math.sin(11*a)
}

export function makeTerrain() {
  const rand = random(29)
  const positions = [0,height(0,0),0]
  const indices: number[] = []
  const colors: number[] = []
  const rings = 60
  const slices = 144
  const green = new T.Color('#6c9245')
  const lime = new T.Color('#a6a551')
  const dirt = new T.Color('#d1a26a')
  const bank = new T.Color('#9f875a')
  const wet = new T.Color('#445f51')
  function addColor(x:number,z:number) {
    const wave = .5 + .24*Math.sin(x*.59+z*.58) + .19*Math.cos(z*1.29-x*.46)
    const trail = 1 - T.MathUtils.smoothstep(trailDistance(x,z) + .044*Math.sin(z*10+x*9),.48,.82)
    const nearWater = Math.abs(x-river(z))-riverWidth(z)
    const c = green.clone().lerp(lime,wave).lerp(dirt,trail*.95)
    c.lerp(bank,1-T.MathUtils.smoothstep(nearWater,.20,.73))
    c.lerp(wet,1-T.MathUtils.smoothstep(nearWater,-.32,.19))
    c.multiplyScalar(.93+rand()*.14)
    colors.push(c.r,c.g,c.b)
  }
  addColor(0,0)
  for (let r=1;r<=rings;r++) for (let i=0;i<slices;i++) {
    const a = i/slices*Math.PI*2
    const ratio = r/rings*rim(a)
    const x = Math.cos(a)*extent.x*ratio
    const z = Math.sin(a)*extent.z*ratio
    positions.push(x,height(x,z),z)
    addColor(x,z)
    const here = 1+(r-1)*slices+i
    const next = 1+(r-1)*slices+(i+1)%slices
    if (r===1) indices.push(0,next,here)
    else indices.push(here-slices,next,here,here-slices,next-slices,next)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const top = new T.Mesh(geometry,new T.MeshStandardMaterial({ vertexColors:true, roughness:1 }))
  top.receiveShadow = true

  const cliffPos: number[] = []
  const cliffCols: number[] = []
  const cliffIdx: number[] = []
  const layers = [[0,1],[-.24,1.005],[-.78,.986],[-1.35,.947],[-1.94,.89],[-2.45,.77],[-2.75,.61],[-2.82,0]]
  const shades = ['#667845','#775744','#674c43','#57443d','#62463f','#483b3a','#3c3436','#3c3436']
  for (let j=0;j<layers.length;j++) for (let i=0;i<slices;i++) {
    const a = i/slices*Math.PI*2
    const [y,scale] = layers[j]
    const f = rim(a)*(scale + (j>0 && j<7 ? .015*Math.cos(a*19+j*.77):0))
    const x = Math.cos(a)*extent.x*f
    const z = Math.sin(a)*extent.z*f
    const ground = height(Math.cos(a)*extent.x*rim(a),Math.sin(a)*extent.z*rim(a))
    cliffPos.push(x,y+(j===0 ? ground : ground*.72 + Math.sin(a*9+j)*.12 + Math.cos(a*15)*.13),z)
    const c = new T.Color(shades[j]).multiplyScalar(.79+rand()*.38)
    cliffCols.push(c.r,c.g,c.b)
    if (j===0) continue
    const next = (i+1)%slices
    const a0=(j-1)*slices+i, b0=(j-1)*slices+next, c0=j*slices+i, d0=j*slices+next
    cliffIdx.push(a0,b0,c0,b0,d0,c0)
  }
  const cliffGeometry = new T.BufferGeometry()
  cliffGeometry.setAttribute('position',new T.Float32BufferAttribute(cliffPos,3))
  cliffGeometry.setAttribute('color',new T.Float32BufferAttribute(cliffCols,3))
  cliffGeometry.setIndex(cliffIdx)
  cliffGeometry.computeVertexNormals()
  const cliff = new T.Mesh(cliffGeometry,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}))
  cliff.receiveShadow = true
  return { top, cliff }
}

export function makeWater() {
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  for(let i=0;i<=120;i++) {
    const span=-1+i/60
    for (let j=0;j<=14;j++) {
      const ratio=j/7-1
      let edgeZ=Math.sign(span)*extent.z
      for(let iteration=0;iteration<5;iteration++){
        const edgeX=river(edgeZ)+ratio*(riverWidth(edgeZ)+.47)
        const a=Math.atan2(edgeZ/extent.z,edgeX/extent.x)
        edgeZ=Math.sign(span)*extent.z*Math.sqrt(Math.max(0,rim(a)**2-(edgeX/extent.x)**2))
      }
      const z=Math.abs(span)*edgeZ
      const x=river(z)+ratio*(riverWidth(z)+.47)
      pos.push(x,waterHeight,z)
      uv.push(j/14,i/120)
      if (i && j) {
        const n=i*15+j
        idx.push(n,n-15,n-1,n-1,n-15,n-16)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setIndex(idx)
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const uniforms = { uTime: {value:0} }
  const material = new T.ShaderMaterial({
    uniforms, side:T.DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main(){
        float x = vUv.x, y=vUv.y;
        float waves=sin(x*15.+sin(y*29.-uTime*.76)*1.5+y*43.-uTime*1.3);
        float glitter=pow(.5+.5*sin(y*158.-uTime*2.8+x*12.+cos(x*25.+y*28.)*1.8),11.)
          *pow(.5+.5*sin(x*33.+y*68.-uTime*.7),3.);
        float edge = 1.-smoothstep(.06,.23,min(x,1.-x));
        vec3 col=mix(vec3(.045,.32,.33),vec3(.13,.55,.48),.56+.19*waves+.16*edge);
        float reflection = pow(max(0.,1.-abs(x-.48-.18*sin(y*6.2)-.023*waves)*3.8),2.);
        col = mix(col,col*vec3(.63,.86,.78),.34*edge);
        col += vec3(.32,.34,.19)*glitter*(.45+reflection*.66);
        col += vec3(.15,.15,.072)*reflection*(.18+.14*waves);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }
    `,
  })
  const water = new T.Mesh(geo,material)
  return {water, uniforms}
}
