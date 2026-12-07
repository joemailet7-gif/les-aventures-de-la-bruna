import { BridgeRepair, repairPlankCount, repairPlankWidth } from './bridge-repair'
import * as T from 'three'
import { Sculpture, orb } from './scenery'
import { bridgeHeight, bridgeZ, bridgeDeckHalfWidth, river } from './land'

export class Bridge {
  readonly group = new T.Group()
  private readonly planks: T.Mesh[] = []
  readonly repair:BridgeRepair
  get ready(){return this.repair.ready}
  constructor(solved:number) {
    this.repair=new BridgeRepair(solved)
    const wood = new T.BoxGeometry(1,1,1)
    const center = river(bridgeZ)
    const supports = new Sculpture()
    const dark = '#855839'
    const rail = '#b47f4d'
    for(const x of [-2.3,-1.42,1.42,2.3]) {
      const h=bridgeHeight(x+center)
      for(const z of [-.77,.77]) {
        supports.add(wood,dark,x+center,h+.15,z+bridgeZ,.17,.88,.19,0,.1,.04)
        supports.add(orb,'#9e744a',x+center,h+.61,z+bridgeZ,.128,.065,.131)
      }
    }
    for (const s of [-1,1]) for (const z of [-.77,.77]) {
      supports.add(wood,rail,s*1.88+center,.77,z+bridgeZ,.99,.088,.092,0,.012,-s*.08)
      supports.add(wood,dark,s*1.89+center,.57,z+bridgeZ,.99,.054,.062,0,.012,-s*.08)
    }
    this.group.add(supports.mesh())
    const colors=['#d3a572','#be8d5b','#c09260','#d4ad80','#ab784c']
    for(let i=0;i<8+repairPlankCount;i++) {
      const gap=i>=8
      const slot=i<4?i-8:i+1
      const x=gap?0:center+slot*.274
      const h=bridgeHeight(x)
      const sculpture=new Sculpture()
      sculpture.add(wood,colors[i%colors.length],0,0,0,gap?repairPlankWidth:.254,.127,2*bridgeDeckHalfWidth)
      for(const z of [-.60,.60]) sculpture.add(orb,'#685c50',0,.068,z,.034,.013,.032)
      const plank=sculpture.mesh()
      plank.position.set(x,h-.068,bridgeZ)
      if(gap)this.planks.push(plank)
      this.group.add(plank)
    }
    this.drawRepair()
  }
  drawRepair(){
    this.planks.forEach((plank,i)=>{
      const pose=this.repair.pose(i)
      plank.visible=!!pose
      if(!pose)return
      plank.position.set(pose.x,pose.y,pose.z)
      plank.rotation.set(pose.turn*.42,pose.turn,pose.turn*.22)
    })
  }
}
