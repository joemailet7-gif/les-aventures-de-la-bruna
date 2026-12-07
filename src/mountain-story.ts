export const mountainWall={x:-.48,y:-1.85} as const

const meetingPoints=[
  [{x:-1.35,y:3},{x:-3.95,y:3}],
  [{x:.9,y:1.15},{x:-.7,y:1.35}],
  [{x:.64,y:-1.30},{x:-.56,y:-1.23}],
]

/** Punts de trobada dins el diorama i estat de la bota segons el progrés. */
export function mountainStory(step:number){
  const stage=step<2?0:step<4?1:2
  return {stage,friends:meetingPoints[stage],bootVisible:stage===1}
}
