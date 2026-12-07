export type ValleyLine=readonly [speaker:'Bruna'|'Roc',text:string]
export const valleyArrival=[
  ['Roc','Oh! Els fanalets s’han apagat!'],
  ['Bruna','Busquem espurnes per encendre’ls!'],
] as const satisfies readonly ValleyLine[]
export const valleyFirstLight=[
  ['Bruna','Mira, Roc! Ja en tenim un d’encès!'],
  ['Roc','Les cuques van cap al pont. Seguim-les!'],
] as const satisfies readonly ValleyLine[]
export const valleyEnding=[
  ['Roc','Mira, el camí ja es veu!'],
  ['Bruna','I al llibre hi ha una pàgina nova!'],
] as const satisfies readonly ValleyLine[]

// The exit sign repeats the gold crescent on green in the illustrated page.
export const valleyCrescent='M18 3a9 9 0 1 0 4 14A8 8 0 0 1 18 3Z'
export const valleyCrescentColor='#ffe099'
