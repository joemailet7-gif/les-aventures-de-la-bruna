export type HikerId='marti'|'martina'
export type HikerAction='idle'|'look'|'greet'|'cheer'|'map'|'compass'|'point'|'straps'|'horizon'|'onward'|'rope'|'search'
export const hikers={
  marti:{name:'En Martí',actions:['map','compass','point','rope','search']},
  martina:{name:'La Martina',actions:['straps','horizon','onward','rope','search']},
} as const satisfies Record<HikerId,{name:string;actions:readonly HikerAction[]}>

export const hikerActions:Record<HikerAction,{label:string;seconds:number}>={
  idle:{label:'Espera viva',seconds:5},
  look:{label:'Mira al voltant',seconds:2.5},
  greet:{label:'Saluda la Bruna',seconds:1.85},
  cheer:{label:'Celebra la prova',seconds:1.75},
  map:{label:'Consulta el mapa',seconds:3.15},
  compass:{label:'Revisa la brúixola',seconds:2.65},
  point:{label:'Assenyala el camí',seconds:2.2},
  straps:{label:'S’ajusta la motxilla',seconds:2.65},
  horizon:{label:'Mira l’horitzó',seconds:2.85},
  onward:{label:'Anima a continuar',seconds:2.15},
  rope:{label:'Prepara la corda',seconds:5.7},
  search:{label:'Busca la bota a terra',seconds:4.9},
}

export type HikerPose={
  body:number;breath:number;head:number;turn:number;down:number;blink:number;lift:number;
  left:number;leftElbow:number;right:number;rightElbow:number;prop:'map'|'compass'|'rope'|null;weight:number;
  reach:'straps'|'horizon'|'rope'|null;tug:number;
}
const smooth=(t:number)=>{const u=Math.max(0,Math.min(1,t));return u*u*(3-2*u)}
const cycle=(n:number,period:number)=>n%period

export function hikerPose(id:HikerId,action:HikerAction,age:number,time:number,focus=0,reduced=false):HikerPose{
  const offset=id==='marti'?.25:1.7
  const side=id==='marti'?-1:1
  const idle=reduced?0:Math.sin(time*1.6+offset)
  const duration=hikerActions[action].seconds
  const progress=Math.min(1,age/duration)
  const weight=action==='idle'?0:reduced?.78:smooth(age/.32)*smooth((duration-age)/.43)
  const blinkAt=cycle(time+offset,4.73)
  const blink=reduced?0:Math.max(0,1-Math.abs(blinkAt-.23)/.095)
  const pose:HikerPose={
    body:idle*.017+side*.016,breath:idle*.009,head:side*.064+focus*.092+idle*.019,turn:side*.33+focus*.53,down:.17,
    blink,lift:0,left:-.50+idle*.022,leftElbow:-.12,right:.51+idle*.019,rightElbow:.10,prop:null,weight,reach:null,tug:0,
  }
  const mix=(from:number,to:number)=>from+(to-from)*weight
  const arm=(left:number|null,leftElbow:number,right:number|null,rightElbow:number)=>{
    if(left!==null){pose.left=mix(pose.left,left);pose.leftElbow=mix(pose.leftElbow,leftElbow)}
    if(right!==null){pose.right=mix(pose.right,right);pose.rightElbow=mix(pose.rightElbow,rightElbow)}
  }
  const glance=(direction:number,tilt:number,down=0)=>{
    pose.turn=mix(pose.turn,direction);pose.head=mix(pose.head,tilt);pose.down=mix(pose.down,down)
  }
  switch(action){
    case 'look':glance(Math.sin(progress*Math.PI*2),Math.sin(progress*Math.PI*2)*.16);break
    case 'greet':
      arm(null,0,-1.39,-.58+(reduced?0:Math.sin(age*11)*.20))
      glance(focus,.065)
      break
    case 'cheer':
      arm(.95,.53,-.92,-.55)
      if(!reduced)pose.lift=.13*Math.sin(Math.PI*smooth((age-.08)/.62))+.063*Math.sin(Math.PI*smooth((age-.76)/.43))
      pose.body+=.045*weight
      glance(0,-.07)
      break
    case 'map':
      arm(-1.05,-1.11,1.03,1.07)
      glance(-.34+Math.sin(age*2)*.18,-.12,.9)
      pose.prop='map'
      break
    case 'compass':
      arm(null,0,.91,1.38)
      glance(-.34,-.14,.76)
      pose.prop='compass'
      break
    case 'point':
      arm(null,0,-.98,-.15)
      glance(.9,-.13)
      break
    case 'straps':{
      pose.reach='straps'
      pose.tug=reduced?0:Math.sin(age*6.7)*13
      glance(.47,.11,.60)
      break
    }
    case 'horizon':
      pose.reach='horizon'
      glance(.9,-.15)
      pose.body+=.054*weight
      break
    case 'onward':
      arm(1.12,.56+(reduced?0:Math.sin(age*6)*.27),null,0)
      glance(-.7,.13)
      break
    case 'rope':
      pose.reach='rope'
      pose.prop='rope'
      pose.tug=reduced?0:Math.sin(age*2.9)*32
      glance(side*.42,side*.12,.90)
      break
    case 'search':
      pose.body+=side*(.20+.045*Math.sin(age*2))*weight
      pose.breath-=.13*weight
      glance(side*(.66+.18*Math.sin(age*2)),side*.19,1)
      break
  }
  return pose
}

/** Small, interruptible behaviours. Time advances only while the scene is active. */
export class HikerBehaviour{
  time=0
  action:HikerAction='idle'
  private started=0
  private nextAt:number
  private lookedNear=false
  private needsGreeting=false
  private wantsCheer=false
  private lastAction:HikerAction='idle'
  private focus=0
  private previousPose?:HikerPose
  private seed:number
  constructor(readonly id:HikerId){
    this.seed=id==='marti'?833:1297
    this.nextAt=id==='marti'?2.05:3.61
  }

  celebrate(){this.wantsCheer=true}

  arrive(stage:number){
    this.wantsCheer=false
    this.lookedNear=false
    this.needsGreeting=false
    this.focus=0
    this.previousPose=undefined
    this.action=this.activity(stage)
    this.lastAction=this.action
    this.started=this.time-.85
  }

  private activity(stage:number):HikerAction{
    return stage===0?(this.id==='marti'?'map':'rope'):stage===1?'search':'rope'
  }

  private play(action:HikerAction){
    this.previousPose=hikerPose(this.id,this.action,this.time-this.started,this.time,this.focus)
    this.action=action
    this.started=this.time
  }

  private random(){
    this.seed=(this.seed*48271)%2147483647
    return this.seed/2147483647
  }

  update(dt:number,distance:number,direction:number,stage:number,reduced:boolean){
    this.time+=dt
    const close=this.lookedNear?distance<2.95:distance<2.25
    if(close&&!this.lookedNear)this.needsGreeting=true
    if(!close)this.needsGreeting=false
    this.lookedNear=close
    this.focus+=((close?Math.max(-1,Math.min(1,direction)):0)-this.focus)*(1-Math.exp(-dt*5))
    const age=this.time-this.started
    if(this.action!=='idle'&&age>=hikerActions[this.action].seconds){
      this.play('idle')
      this.nextAt=this.time+.65+this.random()*1.5
    }
    if(this.wantsCheer){
      if(this.action!=='cheer'&&(this.action==='idle'||age>.38)){
        this.wantsCheer=false
        this.play('cheer')
      }else if(this.action==='cheer')this.wantsCheer=false
    }else if(this.action==='idle'){
      if(this.needsGreeting){
        this.needsGreeting=false
        this.play('greet')
      }else if(this.time>=this.nextAt){
        const personal=hikers[this.id].actions
        const preferred=this.activity(stage)
        const choices:HikerAction[]=['look',preferred,...personal]
        const available=choices.filter(action=>action!==this.lastAction)
        this.lastAction=available[Math.floor(this.random()*available.length)]
        this.play(this.lastAction)
      }
    }
    return this.pose(reduced)
  }

  pose(reduced:boolean){
    const age=this.time-this.started
    const current=hikerPose(this.id,this.action,age,this.time,this.focus,reduced)
    if(reduced||!this.previousPose||age>=.22)return current
    const weight=smooth(age/.22)
    const previous=this.previousPose
    for(const key of ['body','breath','head','turn','down','blink','lift','left','leftElbow','right','rightElbow'] as const){
      current[key]=previous[key]+(current[key]-previous[key])*weight
    }
    return current
  }

  get celebrating(){return this.wantsCheer||this.action==='cheer'}
}
