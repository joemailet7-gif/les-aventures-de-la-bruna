export type Character='bruna'|'roc'|'gla'
export type CharacterVariant='current'|'new'|'new-2'
const key='aventures-bruna-personatges-v2'
const companions={roc:'new',gla:'new-2'} as const
type BrunaVariant=Exclude<CharacterVariant,'new-2'>

let bruna:BrunaVariant='current'
export const characterVariant=(character:Character):CharacterVariant=>character==='bruna'?bruna:companions[character]
export const isNewCharacter=(character:Character)=>characterVariant(character)==='new'
export function chooseBruna(variant:BrunaVariant,persist=true){
  bruna=variant
  if(!persist)return true
  try{localStorage.setItem(key,JSON.stringify({bruna,...companions}));return true}catch{return false}
}
