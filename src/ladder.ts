// La mateixa llavor reconstrueix la partida per validar-la sense desar cap estat nou.
export function ladderRound(index:number,seed:number){
  function shuffle(values:number[]){
    const a=values.slice()
    for(let i=a.length-1;i>0;i--){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      const j=Math.floor((seed/4294967296)*(i+1))
      ;[a[i],a[j]]=[a[j],a[i]]
    }
    return a
  }
  const numbers=[1,2,3,4,5,6,7,8,9]
  const targets=index<4?[10,10,10]:index===4?[12,10,8]:shuffle([8,9,10,11,12]).slice(0,4)
  const solution:number[]=[]
  function pair(row:number):boolean{
    if(row===targets.length)return true
    for(const a of shuffle(numbers)){
      const b=targets[row]-a
      if(b<1||b>9||a===b||solution.includes(a)||solution.includes(b))continue
      solution.push(a,b)
      if(pair(row+1))return true
      solution.splice(-2)
    }
    return false
  }
  if(!pair(0)){
    targets.splice(0,4,8,9,11,12)
    if(!pair(0))throw Error('Escala sense solució')
  }
  const fixed=solution.map(()=>0)
  if(index===0||index===5)for(let i=0;i<solution.length;i+=2){
    if(index===5&&i===4)continue
    const j=i+shuffle([0,1])[0]
    fixed[j]=solution[j]
  }
  const stock=solution.filter((_,i)=>!fixed[i])
  if(index===3)stock.push(5,shuffle(numbers.filter(v=>v!==5&&!stock.includes(v)))[0])
  const initial=index===2?solution.slice():fixed.slice()
  if(index===2){
    const [r,s]=shuffle([0,2,4]), i=r+shuffle([0,1])[0],j=s+shuffle([0,1])[0]
    ;[initial[i],initial[j]]=[initial[j],initial[i]]
  }
  return {targets,solution,fixed,initial,stock:index===2?[]:shuffle(stock)}
}

export function ladderMatches(index:number,answer:string){
  const [tag,seed,values,extra]=answer.split(':')
  if(index<0||index>5||tag!=='escala'||!/^\d{1,10}$/.test(seed)||!values||extra!==undefined)return false
  const {targets,initial,fixed,stock}=ladderRound(index,Number(seed))
  const slots=values.split('').map(Number)
  if(slots.length!==initial.length||new Set(slots).size!==slots.length)return false
  if(index===2&&slots.filter((v,i)=>initial[i]!==v).length!==2)return false
  return slots.every((v,i)=>v>0&&(fixed[i]?fixed[i]===v:stock.includes(v)||initial.includes(v)))&&
    targets.every((t,r)=>slots[2*r]+slots[2*r+1]===t)
}
