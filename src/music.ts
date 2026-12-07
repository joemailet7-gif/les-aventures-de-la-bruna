export const defaultMusic='off'
export const musicTracks:readonly {id:string;name:string;description:string;file:string}[]=[]
export function isMusicId(id:unknown):id is string{return id==='off'}
