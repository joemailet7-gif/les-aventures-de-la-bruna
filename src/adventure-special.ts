import type { NewChapter } from './chapters'
import type { AdventureSpecialId } from './game-special'
import type { AdventureLabId } from './game-lab'

/** Una sola mecànica al llarg de les tres parades de cada aventura. */
export const adventureSpecial:Partial<Record<NewChapter,AdventureSpecialId|AdventureLabId>>={
 garden:'count',tower:'blocks',mountain:'directions',space:'number-train',trial:'rescue-plan',serpent:'maze',
 market:'scale',caves:'liquid',skating:'clock',
}
export const nativeArcadeGames={workshop:'Formes i girs',football:'Mesura la distància',words:'Ordena les lletres',festival:'Memòria musical',hockey:'El circuit de cons'} as const
export type NativeArcade=keyof typeof nativeArcadeGames
export function isNativeArcade(id:NewChapter):id is NativeArcade{return Object.hasOwn(nativeArcadeGames,id)}
