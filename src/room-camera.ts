/** Enquadrament isomètric; els valors també s'apliquen al decorat il·lustrat. */
export function roomCameraTarget(width:number,height:number,overview:boolean,playerX:number,playerZ:number,playerScreenY:number){
  const aspect=width/height
  const wide=Math.max(7.2,9.42/aspect)
  const zoom=overview?1:1.48+Math.min(.58,Math.max(0,(1.15-aspect)*.85))
  const span=wide/zoom, viewWidth=span*aspect
  const horizontal=(playerX+.24)*.813-(playerZ+.40)*.582
  const xLimit=Math.max(0,(9.19-viewWidth)/2)
  const yLimit=Math.max(0,(9.19-span)/2)
  const clamp=(n:number,limit:number)=>Math.max(-limit,Math.min(limit,n))
  return {span,viewWidth,x:clamp(horizontal*.82,xLimit),y:overview?0:clamp(playerScreenY+.30,yLimit)}
}
