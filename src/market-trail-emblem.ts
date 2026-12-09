export const marketBookClue = [0.828, 0.648] as const

/** L’aglà daurat apareix tant a la il·lustració del capítol com al cartell de sortida del mercat. */
export function drawMarketTrailEmblem(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
) {
  c.save()
  c.translate(x, y)
  c.scale(r, r)

  c.beginPath()
  c.arc(0, 0, 0.98, 0, Math.PI * 2)
  c.fillStyle = '#234d39'
  c.fill()
  c.lineWidth = 0.09
  c.strokeStyle = '#e2b663'
  c.stroke()

  // Fulles de roure
  c.fillStyle = '#f3cb74'
  c.strokeStyle = '#a46a22'
  c.lineWidth = 0.04
  for (const [lx, ly, rot] of [
    [-0.24, -0.36, -0.58],
    [0.27, -0.22, 0.55],
  ] as const) {
    c.save()
    c.translate(lx, ly)
    c.rotate(rot)
    c.beginPath()
    c.ellipse(0, 0, 0.22, 0.11, 0, 0, Math.PI * 2)
    c.fill()
    c.stroke()
    c.restore()
  }

  // Cos de l’aglà
  c.save()
  c.rotate(0.18)
  c.fillStyle = '#ffe0a2'
  c.beginPath()
  c.moveTo(-0.24, -0.05)
  c.bezierCurveTo(-0.28, 0.34, -0.08, 0.55, 0, 0.6)
  c.bezierCurveTo(0.08, 0.55, 0.28, 0.34, 0.24, -0.05)
  c.closePath()
  c.fill()
  c.stroke()

  // Casquet de l’aglà i tija
  c.fillStyle = '#c9883b'
  c.beginPath()
  c.ellipse(0, -0.08, 0.29, 0.14, 0, Math.PI, Math.PI * 2)
  c.quadraticCurveTo(0.28, 0.02, 0, 0.02)
  c.quadraticCurveTo(-0.28, 0.02, -0.29, -0.08)
  c.fill()
  c.stroke()

  c.strokeStyle = '#ffe0a2'
  c.lineWidth = 0.075
  c.lineCap = 'round'
  c.beginPath()
  c.moveTo(0, -0.22)
  c.quadraticCurveTo(0.05, -0.34, 0.14, -0.38)
  c.stroke()
  c.restore()

  c.restore()
}
