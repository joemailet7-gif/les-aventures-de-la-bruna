export const defaultMusic='soundtrack'
export const defaultMusicVolume=20
export const menuMusicScale=.75
export const maxMusicGain=.45
export function normalizeMusicVolume(value:unknown):number{
  return typeof value==='number'&&Number.isFinite(value)?Math.min(100,Math.max(0,Math.round(value))):defaultMusicVolume
}
export function musicGain(volume:number,scene:'menu'|'adventure'|'silent'='adventure'):number{
  const scale=scene==='menu'?menuMusicScale:1
  return Number(((normalizeMusicVolume(volume)/100)*maxMusicGain*scale).toFixed(4))
}
export const menuTrack={id:'menu',name:'Murmuris del bosc',description:'Música del menú principal.',file:'media/musica-menu.mp3'} as const
export const adventureTracks=[
  {id:'aventura-3',name:'Llum del bosc',description:'Primera melodia suau de l’aventura.',file:'media/musica-aventura-3.mp3'},
  {id:'aventura-1',name:'Camí fresc del bosc',description:'Segona melodia de l’aventura.',file:'media/musica-aventura-1.mp3'},
  {id:'aventura-2',name:'Aventura al bosc',description:'Tercera melodia de l’aventura.',file:'media/musica-aventura-2.mp3'},
  {id:'aventura-4',name:'Aventura curiosa',description:'Quarta melodia de l’aventura.',file:'media/musica-aventura-4.mp3'},
] as const
export const musicTracks:readonly {id:string;name:string;description:string;file:string}[]=[menuTrack,...adventureTracks]
export type MusicId='soundtrack'|'silent'|(typeof musicTracks)[number]['id']
export function isMusicId(id:unknown):id is MusicId{
  return id==='soundtrack'||id==='silent'||musicTracks.some(track=>track.id===id)
}
