/** Definition of a permanent world change. Keep ids stable across saved versions. */
export type Transformation={id:string;title:string;hint:string;point:readonly [number,number];accepts:(answer:string,variant:number)=>boolean;seconds?:number;narration?:string}
export type TransformationZone={id:string;title:string;objectives:readonly Transformation[]}
export type TransformationProgress={completed:string[];misses:number}
export type Transformations=Record<string,TransformationProgress>

export function readTransformation(zone:TransformationZone,value:unknown):TransformationProgress{
  const stored=value as Partial<TransformationProgress>|undefined
  const completed:string[]=[]
  if(Array.isArray(stored?.completed)){
    for(const {id} of zone.objectives){
      if(!stored.completed.includes(id))break
      completed.push(id)
    }
  }
  const misses=typeof stored?.misses==='number'&&Number.isInteger(stored.misses)&&completed.length<zone.objectives.length?
    Math.max(0,Math.min(3,stored.misses)):0
  return {completed,misses}
}


/** Drives authored effects by objective id. Restored phases begin at their final value. */
export class TransformationSequence<Phase extends {seconds?:number}>{
  readonly amounts:number[]
  completed:number
  constructor(private phases:readonly Phase[],completed:number){
    this.completed=completed
    this.amounts=phases.map((_,i)=>i<completed?1:0)
  }
  update(completed:number,dt:number,reduced:boolean){
    const started=completed>this.completed?this.phases[completed-1]:undefined
    this.completed=completed
    this.amounts.forEach((amount,i)=>{
      if(i<completed)this.amounts[i]=reduced?1:Math.min(1,amount+dt/(this.phases[i].seconds??2.5))
    })
    return started
  }
}
