import type { StoryEvent } from './story'

type Place=readonly [number,number]
type MissionStage={title:string;approach:Place;lamps:readonly Place[];line:string}
export const valleyStages=[
  {title:'Les espurnes perdudes',approach:[315,624],lamps:[[328,616],[215,541],[198,569]],
    line:'Les cuques han sortit de les fulles. Mira com van cap al pont!'},
  {title:'Torna la llum a la vall',approach:[464,437],lamps:[[518,396],[545,398],[530,417]],
    line:'El pont ja té llum. Les cuques continuen cap als fanalets de dalt.'},
  {title:'El camí secret',approach:[473,249],lamps:[[458,242],[443,214],[475,216]],
    line:'Les cuques han trobat la sortida. El nostre conte ja té un capítol nou.'},
] as const satisfies readonly MissionStage[]
export const valleyExitLamps:readonly Place[]=[[497,136],[469,546],[220,214]]
export const valleyTreeLamps:readonly Place[]=[
  [240,122],[266,114],[343,186],[541,127],[166,380],[194,397],[71,486],
  [640,354],[750,396],[256,641],[527,731],
]
export const valleyMidEvents=['vall-espurna-1','vall-espurna-2','vall-espurna-3'] as const satisfies readonly StoryEvent[]
export const valleySteps=9
export function valleyCount(garden:number,story:readonly StoryEvent[]=[]){
  return Math.floor(garden/2)*3+(garden%2===0?0:1+Number(story.includes(valleyMidEvents[Math.floor(garden/2)])))
}
export const valleyStage=(step:number)=>Math.min(2,Math.floor(step/3))
export const valleyWorld=([x,y]:Place):[number,number]=>[(x/850-.5)*17.5,(y/850-.5)*17.5]

type SparkKind='add'|'missing'|'remove'|'compare'|'share'|'series'|'pattern'
export type SparkResponse=number|readonly [number,number]
export type SparkExercise={kind:SparkKind;prompt:string;equation:string;answer:number;start:number;limit:number;hint:string}
export function valleyExercise(step:number,variant=0):SparkExercise{
  const v=((variant%3)+3)%3
  const a=3+v,b=2+v
  const question=(kind:SparkKind,prompt:string,equation:string,answer:number,start:number,limit:number,hint:string)=>
    ({kind,prompt,equation,answer,start,limit,hint})
  switch(step){
    case 0:return question('add',`El fanalet té ${a} espurnes i en rep ${b} més. Prepara el total.`,`${a} + ${b} = ?`,a+b,a,a+b+3,`Comença per ${a}, suma-hi ${b} i posa el total a la safata.`)
    case 1:return question('missing','Calcula quantes en falten i prepara-les.',`${5+v} + ? = ${9+2*v}`,4+v,5+v,7+v,`Calcula ${9+2*v} − ${5+v}. Prepara només les que falten.`)
    case 2:return question('remove',`El fanalet en comparteix ${b}. Prepara les que hi quedaran.`,`${9+v} − ${b} = ?`,9+v-b,9+v,9+v,`De les ${9+v}, treu mentalment les ${b} que comparteix. Prepara les que queden.`)
    case 3:return question('compare',`El fanalet del pont en té ${a+4}. Quantes en falten al teu per tenir-ne les mateixes?`,`${a} + ? = ${a+4}`,4,a,7,`Calcula ${a+4} − ${a}. A la safata hi van les que falten, que són les que vols afegir.`)
    case 4:return question('add',`Entre els dos grups hi ha ${9+v} espurnes. El segon grup en té ${b}. Prepara les del primer.`,`? + ${b} = ${9+v}`,9+v-b,0,9+v,`Si del total de ${9+v} en treus les ${b} del segon grup, et queden les del primer.`)
    case 5:return question('share',`Reparteix les ${2*(b+2)} espurnes perquè els dos cistells en tinguin les mateixes.`,`? + ? = ${2*(b+2)}`,b+2,2*(b+2),2*(b+2),'Posa una espurna al primer cistell i una al segon. Repeteix-ho fins a buidar la reserva.')
    case 6:return question('series','Mira com creix la sèrie. Quantes espurnes demana el fanalet que falta?',`${v+2} · ${v+4} · ? · ${v+8}`,v+6,0,12,`De ${v+2} a ${v+4} el nombre puja de dos en dos. Fes el mateix salt a partir de ${v+4}.`)
    case 7:return question('pattern','La llum fa un patró que es repeteix. Prepara el següent grup.',`${a} · ${a+3} · ${a} · ${a+3} · ?`,a,0,12,`Agrupa els nombres en parelles de ${a} i ${a+3}. Quin nombre comença cada parella?`)
    default:return question('remove',`El darrer fanal en demana ${a}. Prepara les que et quedaran després de compartir-les.`,`${12+v} − ${a} = ?`,12+v-a,12+v,12+v,`Treu mentalment les ${a} que envies i prepara les que es queden amb tu.`)
  }
}
export function sparkMatches(task:SparkExercise,value:SparkResponse){
  return task.kind==='share'?typeof value!=='number'&&value[0]===task.answer&&value[1]===task.answer:
    typeof value==='number'&&value===task.answer
}

