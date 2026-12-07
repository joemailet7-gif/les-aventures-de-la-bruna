import { lightwood } from './lightwood-def'

import { groveZones } from './grove-def'
import { passageZone } from './night-passage-trials'
import { forestGate, glaZone } from './lake-story'

export const transformationZones=[lightwood,groveZones.roures,groveZones.branques,forestGate,glaZone,passageZone] as const
