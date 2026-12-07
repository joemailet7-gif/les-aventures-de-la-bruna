/** Gestos curts d'en Marcel, sense alterar el camí ni el progrés. */
export function marcelMotion(step:number,time:number,distance:number,reduced=false,greeting=false){
  const base=step<2?{x:-2.7,y:2.5}:step<4?{x:.6,y:.9}:{x:2.4,y:-2.1}
  if(reduced)return {at:base,pose:0,jump:0}
  const phase=((time%18)+18)%18
  const near=distance<2.6
  const pose=near?(greeting?1:4):phase>=4&&phase<7.5?2:phase>=10&&phase<13.5?3:0
  return {at:{x:base.x+Math.sin(time*.72)*.075,y:base.y},pose,jump:Math.max(0,Math.sin(time*1.35))*.025}
}
