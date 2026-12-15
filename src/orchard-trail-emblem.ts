export const orchardBookClue = [0.827, 0.637] as const

/** La pilota daurada apareix tant a la il·lustració del capítol com al cartell de sortida de l’hort. */
export function drawOrchardTrailEmblem(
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

  // Pilota de futbol daurada
  c.beginPath()
  c.arc(0, 0, 0.54, 0, Math.PI * 2)
  c.fillStyle = '#ffe0a2'
  c.fill()
  c.lineWidth = 0.055
  c.strokeStyle = '#a46a22'
  c.stroke()

  // Pentàgon central
  c.fillStyle = '#c9883b'
  c.beginPath()
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5
    const px = Math.cos(a) * 0.21
    const py = Math.sin(a) * 0.21
    if (i === 0) c.moveTo(px, py)
    else c.lineTo(px, py)
  }
  c.closePath()
  c.fill()
  c.stroke()

  // Costures radials cap a la vora de la pilota
  c.lineWidth = 0.045
  c.lineCap = 'round'
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5
    const ix = Math.cos(a) * 0.21
    const iy = Math.sin(a) * 0.21
    const ox = Math.cos(a) * 0.45
    const oy = Math.sin(a) * 0.45
    c.beginPath()
    c.moveTo(ix, iy)
    c.lineTo(ox, oy)
    c.stroke()

    const a1 = a - 0.34
    const a2 = a + 0.34
    c.beginPath()
    c.moveTo(Math.cos(a1) * 0.51, Math.sin(a1) * 0.51)
    c.lineTo(ox, oy)
    c.lineTo(Math.cos(a2) * 0.51, Math.sin(a2) * 0.51)
    c.stroke()
  }

  c.restore()
}
