// Zona transitable real traçada sobre pantalla-skating-rodes.webp (1254 × 1254).
const pavement = [
  [642, 1178],
  [782, 1178],
  [758, 1105],
  [724, 1044],
  [680, 994],
  [612, 950],
  [538, 916],
  [474, 882],
  [460, 845],
  [472, 812],
  [432, 792],
  [378, 804],
  [335, 818],
  [292, 784],
  [258, 735],
  [242, 675],
  [240, 608],
  [262, 538],
  [315, 468],
  [388, 420],
  [472, 410],
  [552, 405],
  [605, 412],
  [655, 434],
  [696, 474],
  [724, 518],
  [762, 536],
  [828, 522],
  [905, 495],
  [995, 470],
  [1092, 428],
  [1156, 390],
  [1112, 330],
  [1010, 355],
  [925, 395],
  [875, 405],
  [840, 386],
  [800, 370],
  [768, 352],
  [742, 312],
  [715, 282],
  [688, 232],
  [664, 174],
  [618, 128],
  [558, 128],
  [554, 176],
  [580, 224],
  [602, 272],
  [586, 304],
  [532, 324],
  [448, 344],
  [358, 386],
  [272, 438],
  [202, 508],
  [158, 588],
  [146, 668],
  [162, 750],
  [204, 828],
  [248, 910],
  [276, 958],
  [335, 958],
  [412, 980],
  [496, 1022],
  [566, 1076],
  [614, 1130],
] as const

function inside(x: number, y: number, polygon: readonly (readonly [number, number])[]) {
  let hit = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [ax, ay] = polygon[i]
    const [bx, by] = polygon[j]
    if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit
  }
  return hit
}

export function onSkatingParkPath(x: number, y: number) {
  const px = (x / 17.5 + 0.5) * 1254
  const py = (y / 17.5 + 0.5) * 1254
  if (!inside(px, py, pavement)) return false
  // Bases sòlides d'objectes vora el camí perquè la Bruna pugui passar-hi pel davant i pel darrere.
  const lowerLampBase = px > 278 && px < 310 && py > 968 && py < 996
  const upperLampBase = px > 576 && px < 608 && py > 312 && py < 336
  const upperBenchBase = px > 476 && px < 562 && py > 324 && py < 352
  const shopStep = px > 748 && px < 862 && py > 362 && py < 394
  return !(lowerLampBase || upperLampBase || upperBenchBase || shopStep)
}
