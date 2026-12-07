export const ambientGroups = {
  water:'Aigua animada', objects:'Objectes animats', plants:'Vegetació',
  animals:'Animals i partícules', light:'Il·luminació ambiental',
} as const
export type AmbientGroup=keyof typeof ambientGroups
export type AmbientFlags=Record<AmbientGroup,boolean>
export type AmbientPoint=[number,number]
export type AmbientMotion={
  x:number;y:number;depth:number;scale:number;speed:number;strength:number
  anchor:AmbientPoint;path:AmbientPoint[]
}
export type AmbientConfig={flags:AmbientFlags;elements:Record<string,AmbientMotion>}
const kinds=['water','glass','smoke','sway','rotate','frames','butterfly','pollen','light','flower','grass','leaf','glint'] as const
export type AmbientKind=typeof kinds[number]
export type AmbientElement=AmbientMotion & {
  id:string;name:string;group:AmbientGroup;kind:AmbientKind
  variant?:number
  cutouts?:readonly (readonly [x:number,y:number,rx:number,ry:number])[]
  frames?:readonly (readonly [x:number,y:number,width:number,height:number])[]
}
export type AmbientDefinition=readonly AmbientElement[]
const groups=Object.keys(ambientGroups) as AmbientGroup[]
export const ambientFlags=():AmbientFlags=>({water:true,objects:true,plants:true,animals:true,light:true})
const valid=(value:unknown,min:number,max:number):value is number=>typeof value==='number'&&Number.isFinite(value)&&value>=min&&value<=max
const point=(p:unknown):p is AmbientPoint=>Array.isArray(p)&&p.length===2&&p.every(v=>valid(v,0,1))
export function parseAmbient(config:AmbientConfig){
  if(!config||!config.flags||!config.elements||typeof config.elements!=='object'||Array.isArray(config.elements)||
    !groups.every(group=>typeof config.flags[group]==='boolean')||Object.keys(config.elements).length>48)throw Error('Configuració ambiental incorrecta.')
  for(const m of Object.values(config.elements)){
    if(!m||!valid(m.x,0,1)||!valid(m.y,0,1)||!valid(m.depth,0,1)||!valid(m.scale,.25,2)||
      !valid(m.speed,.1,3)||!valid(m.strength,0,2)||!point(m.anchor)||!Array.isArray(m.path)||
      m.path.length>120||!m.path.every(point))throw Error('Element ambiental incorrecte.')
  }
  return config
}
export function resolveAmbient(definition:AmbientDefinition,config?:AmbientConfig){
  return definition.map(item=>{
    const m=config?.elements[item.id]
    return m?{...item,x:m.x,y:m.y,depth:m.depth,scale:m.scale,speed:m.speed,strength:m.strength,anchor:m.anchor,path:m.path}:item
  })
}
const key='bruna-vall-animacions'
export function comparisonFlags():AmbientFlags|undefined{
  try{
    const raw=localStorage.getItem(key)
    if(raw!==null){
      const value=JSON.parse(raw)
      if(value&&groups.every(group=>typeof value[group]==='boolean'))return value
    }
  }catch{}
}
export function setComparisonFlag(group:string,enabled:boolean){
  if(!groups.includes(group as AmbientGroup))return
  const flags=comparisonFlags()??ambientFlags()
  flags[group as AmbientGroup]=enabled
  try{localStorage.setItem(key,JSON.stringify(flags))}catch{}
}
