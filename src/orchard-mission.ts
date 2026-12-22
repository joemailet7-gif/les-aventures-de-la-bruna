import { basketRounds } from './baskets'
import { clampMissionCount, type DialogueLine, type MissionStageInfo } from './mission-system'
import { sceneWidth } from './scenes-25d'

export type OrchardSpeaker = 'Bruna' | 'Roc' | 'Gla' | 'Conill'
export type OrchardLine = DialogueLine<OrchardSpeaker>
export type OrchardStageId = 'bancal-baix' | 'bancal-alt' | 'berenador'

export interface OrchardMissionState {
  welcomed: boolean
  solved: number
  stage: 0 | 1 | 2 | 3
  clueSeen: boolean
  bookUnlocked: boolean
}

export const orchardMissionTitle = 'Les pistes de la Gla'
export const orchardSteps = 6

export const orchardWorld = (u: number, v: number): readonly [number, number] => [
  (u - 0.5) * sceneWidth,
  (v - 0.5) * sceneWidth,
]

export const orchardExitPos = [0, -5.15] as const
export const orchardEntrancePos = [0, 5.2] as const

export const orchardStages: readonly MissionStageInfo<OrchardStageId>[] = [
  { id: 'bancal-baix', title: 'El primer bancal', steps: 2, point: [1.15, 4.1] },
  { id: 'bancal-alt', title: 'El bancal del mapa', steps: 2, point: [-2.2, -0.4] },
  { id: 'berenador', title: 'El tercer bancal', steps: 2, point: [-0.25, -4.4] },
]

export function adventureOrchard(
  saved: unknown,
  legacyOrchardCount: number,
  legacyBasketsCount = 0,
): OrchardMissionState {
  const candidate =
    saved && typeof saved === 'object' ? (saved as Partial<OrchardMissionState>) : undefined
  if (candidate && typeof candidate.solved === 'number') {
    const solved = clampMissionCount(candidate.solved, orchardSteps)
    const stage = Math.min(3, Math.floor(solved / 2)) as 0 | 1 | 2 | 3
    return {
      welcomed: candidate.welcomed === true || solved > 0,
      solved,
      stage,
      clueSeen: candidate.clueSeen === true && solved === orchardSteps,
      bookUnlocked: candidate.bookUnlocked === true && solved === orchardSteps,
    }
  }
  const solved = clampMissionCount(legacyOrchardCount, orchardSteps)
  const stage = Math.min(3, Math.floor(solved / 2)) as 0 | 1 | 2 | 3
  const doneLegacy = solved === orchardSteps && legacyBasketsCount >= basketRounds.length
  return {
    welcomed: solved > 0,
    solved,
    stage,
    clueSeen: doneLegacy,
    bookUnlocked: doneLegacy,
  }
}

export const orchardArrival: readonly OrchardLine[] = [
  ['Roc', 'Bruna! Sento l’olor d’aglans frescos per tot l’hort! La Gla ha passat per aquí fa ben poc!'],
  ['Conill', 'Hola, amics! La vostra amiga esquirola va deixar tres pistes pels bancals, però vam remenar la terra sense voler.'],
  ['Conill', 'Per tornar a plantar cada bancal, recordeu: a cada fila i a cada columna hi ha d’haver una verdura de cada tipus, sense repetir-ne cap!'],
  ['Bruna', 'Entesos! Anem a omplir els bancals i a seguir les pistes de la Gla!'],
]

export const orchardAfterBed1: readonly OrchardLine[] = [
  ['Conill', 'Quin bancal més ben plantat! Mireu, sota la terra hi havia aquest rastre d’aglans daurats!'],
  ['Roc', 'Assenyalen camí amunt cap al segon bancal!'],
  ['Conill', 'Si el segon bancal és més gran (4 × 4), vigileu que tampoc es repeteixi cap verdura dins de cada quadrat de 2 × 2!'],
]

export const orchardAfterBed2: readonly OrchardLine[] = [
  ['Bruna', 'Mireu què ha sortit volant des del banc! És un tros del dibuix del camí del llac!'],
  ['Roc', 'Quina pista més bona! Només ens queda arreglar l’últim bancal allà dalt!'],
]

export const orchardEnding: readonly OrchardLine[] = [
  ['Conill', 'Ho heu aconseguit! Tots tres bancals tornen a ser preciosos i plens de verdures!'],
  ['Roc', 'Gràcies, conillets! Ara ja tenim el tros del mapa del camí cap al llac!'],
  ['Conill', 'Si seguiu el camí del nord fins a la Clariana del Futbol, en Marc us ajudarà a continuar la cerca!'],
  ['Bruna', 'Cap a la Clariana del Futbol, doncs! I mireu: tenim un capítol nou al nostre llibre d’aventures!'],
]
