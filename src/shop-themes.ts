import type { NewChapter } from './chapters'
import { regionIds } from './regions'

type ShopTheme={
  name:string
  paint:string
  trim:string
  shadow:string
  cabinet:'arched'|'shelf'|'window'
}

const shops={
  garden:{name:'La botiga dels fanalets',paint:'#76528e',trim:'#c7a658',shadow:'#322248',cabinet:'arched'},
  workshop:{name:'La botiga dels molins',paint:'#a55f36',trim:'#dec290',shadow:'#54301f',cabinet:'shelf'},
  market:{name:'La botiga de les parades',paint:'#b74640',trim:'#e8a37a',shadow:'#633535',cabinet:'shelf'},
  orchard:{name:'La botiga dels conills',paint:'#658a51',trim:'#eeb66a',shadow:'#354733',cabinet:'window'},
  football:{name:'La botiga de la clariana',paint:'#387752',trim:'#e4dfb0',shadow:'#244d40',cabinet:'shelf'},
  tower:{name:'La botiga de l’Abril',paint:'#b45e83',trim:'#d6abe5',shadow:'#523755',cabinet:'window'},
  mountain:{name:'La botiga de la muntanya',paint:'#356360',trim:'#cda46f',shadow:'#234141',cabinet:'shelf'},
  words:{name:'La llibreria del bosc',paint:'#803b4e',trim:'#d4ac61',shadow:'#48303b',cabinet:'arched'},
  caves:{name:'La botiga dels cristalls',paint:'#5264a5',trim:'#9bc8e0',shadow:'#283457',cabinet:'arched'},
  festival:{name:'La botiga del festival',paint:'#c57146',trim:'#f0cd6e',shadow:'#5c4331',cabinet:'window'},
  hockey:{name:'La botiga d’hoquei',paint:'#3e61a1',trim:'#db897b',shadow:'#263655',cabinet:'shelf'},
  space:{name:'La botiga dels estels',paint:'#53568c',trim:'#beb7eb',shadow:'#232745',cabinet:'arched'},
  skating:{name:'La botiga de patinatge',paint:'#6493a8',trim:'#e2e9ea',shadow:'#304d60',cabinet:'window'},
  trial:{name:'La botiga del trial',paint:'#a6463a',trim:'#bdc279',shadow:'#4c332e',cabinet:'shelf'},
  serpent:{name:'La botiga del Serpent',paint:'#407752',trim:'#f1c169',shadow:'#2b4537',cabinet:'arched'},
} satisfies Record<NewChapter,ShopTheme>

export function shopTheme(region:NewChapter|null){
  const chapter=region??'garden'
  const tile=regionIds.indexOf(chapter)
  const signs=['moon','wheel','basket','rabbit','ball','tower','compass','scroll','star','sound','ball','star','snow','wheel','leaf']
  return {...shops[chapter],symbol:signs[tile],column:tile%5,row:Math.floor(tile/5)}
}
