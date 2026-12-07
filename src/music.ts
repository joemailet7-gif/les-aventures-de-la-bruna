export const defaultMusic='soundtrack'
export const menuTrack={id:'menu',name:'Aventura curiosa',description:'Música del menú principal.',file:'media/musica-menu.mp3'} as const
export const adventureTracks=[
  {id:'aventura-1',name:'Camí fresc del bosc',description:'Primera melodia de l’aventura.',file:'media/musica-aventura-1.mp3'},
  {id:'aventura-2',name:'Aventura al bosc',description:'Segona melodia de l’aventura.',file:'media/musica-aventura-2.mp3'},
] as const
export const musicTracks:readonly {id:string;name:string;description:string;file:string}[]=[menuTrack,...adventureTracks]
export type MusicId='soundtrack'|'silent'|(typeof musicTracks)[number]['id']
export function isMusicId(id:unknown):id is MusicId{
  return id==='soundtrack'||id==='silent'||musicTracks.some(track=>track.id===id)
}
