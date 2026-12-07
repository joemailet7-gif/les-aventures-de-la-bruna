import * as T from 'three'

type Point={x:number;y:number}
export const lanternRestHeight=.54
export const lanternRestScale=1.27
export const handLightRadius=3.13

export function paintHandLight(c:CanvasRenderingContext2D,flame:Point,scale:number){
  const {x,y}=flame,r=scale*handLightRadius
  const light=c.createRadialGradient(x,y,0,x,y,r)
  light.addColorStop(0,'rgba(0,0,0,.94)')
  light.addColorStop(.21,'rgba(0,0,0,.84)')
  light.addColorStop(.49,'rgba(0,0,0,.51)')
  light.addColorStop(.72,'rgba(0,0,0,.21)')
  light.addColorStop(.91,'rgba(0,0,0,.043)')
  light.addColorStop(1,'transparent')
  c.fillStyle=light;c.fillRect(x-r,y-r,r*2,r*2)
}

const arms=[-.32,-.29,-.22,.26,.33,.32,.34,-.26] as const
export function handLanternAnchor(feet:Point,scale:number,facing:number,walk:number,bob=0,explorer=false){
  const step=Math.sin(walk)*.065
  return {x:feet.x+(arms[facing%8]+step*.35)*scale,
    y:feet.y-((explorer?.70:.64)+step+bob)*scale}
}
export function handLanternFlame(handle:Point,scale:number){return {x:handle.x,y:handle.y+scale*.243}}

export function drawHandLantern(c:CanvasRenderingContext2D,handle:Point,scale:number){
  c.save();c.translate(handle.x,handle.y);c.scale(scale,scale)
  const brass=c.createLinearGradient(-.18,0,.17,0)
  brass.addColorStop(0,'#5d3528');brass.addColorStop(.35,'#ca9559');brass.addColorStop(.48,'#ffdf96');brass.addColorStop(1,'#77482d')
  c.strokeStyle='#704a32';c.lineWidth=.035
  c.beginPath();c.ellipse(0,.055,.095,.105,0,Math.PI*.97,Math.PI*2.05);c.stroke()
  c.strokeStyle='#dbb072';c.lineWidth=.013
  c.beginPath();c.ellipse(-.009,.052,.090,.108,0,Math.PI*1.1,Math.PI*1.73);c.stroke()
  c.fillStyle=brass
  c.beginPath();c.moveTo(-.18,.139);c.quadraticCurveTo(-.078,.105,0,.074);c.quadraticCurveTo(.069,.11,.18,.139)
  c.lineTo(.137,.187);c.lineTo(-.137,.187);c.closePath();c.fill()
  const glass=c.createRadialGradient(-.03,.24,.01,0,.261,.163)
  glass.addColorStop(0,'#fff7c4');glass.addColorStop(.37,'#ffe389');glass.addColorStop(1,'#d67b2d')
  c.fillStyle=glass;c.strokeStyle='#6d4230';c.lineWidth=.025
  c.beginPath();c.moveTo(-.129,.165);c.lineTo(.129,.165);c.lineTo(.102,.338);c.lineTo(0,.366)
  c.lineTo(-.102,.338);c.closePath();c.fill();c.stroke()
  c.strokeStyle='#975b31';c.lineWidth=.021
  c.beginPath();c.moveTo(.065,.174);c.lineTo(.049,.341);c.moveTo(-.062,.174);c.lineTo(-.047,.341);c.stroke()
  c.fillStyle='#fff5b5'
  c.beginPath();c.moveTo(-.035,.307);c.quadraticCurveTo(-.052,.25,.009,.209);c.quadraticCurveTo(.018,.267,.044,.285)
  c.quadraticCurveTo(.036,.32,-.035,.307);c.fill()
  c.fillStyle=brass;c.beginPath();c.roundRect(-.122,.331,.244,.061,.019);c.fill()
  c.restore()
}

export class HandLantern{
  private prop=new T.Group()
  private inverse=new T.Quaternion()
  private origin=new T.Vector3()
  private grip=new T.Vector3()
  private from=new T.Vector3()
  constructor(){
    const metal=new T.MeshStandardMaterial({color:'#b3824f',metalness:.36,roughness:.42})
    const dark=new T.MeshStandardMaterial({color:'#664233',roughness:.61})
    const glass=new T.MeshStandardMaterial({color:'#ffe19a',emissive:'#ffa53d',emissiveIntensity:.90,roughness:.32})
    const piece=(geometry:T.BufferGeometry,material:T.Material,y:number)=>{
      const mesh=new T.Mesh(geometry,material);mesh.position.y=y;this.prop.add(mesh);return mesh
    }
    const ring=piece(new T.TorusGeometry(.087,.0125,6,15),metal,-.050)
    ring.rotation.y=.16
    piece(new T.CylinderGeometry(.028,.148,.085,6),metal,-.16)
    piece(new T.CylinderGeometry(.105,.092,.174,6),glass,-.275)
    piece(new T.CylinderGeometry(.123,.119,.051,8),metal,-.382)
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3
      const bar=piece(new T.CylinderGeometry(.0095,.012,.183,5),dark,-.28)
      bar.position.set(.104*Math.cos(a),-.28,.104*Math.sin(a))
    }
  }
  place(scene:T.Scene,x:number,y:number,z:number){
    scene.add(this.prop)
    this.from.set(x,y+lanternRestHeight,z)
    this.prop.position.copy(this.from)
    this.prop.scale.setScalar(lanternRestScale)
  }

  setVisible(visible:boolean){this.prop.visible=visible}

  update(root:T.Object3D,sway:number,pickup=1){
    let hand=root.getObjectByName('handR')
    if(!hand)root.traverseVisible(object=>{if(object.name==='armR'&&!hand||object.name==='elbowR')hand=object})
    if(hand&&this.prop.parent!==hand){
      hand.add(this.prop)
      const elbow=hand.name==='elbowR'
      if(hand.name==='handR')this.grip.set(.025,-.025,.045)
      else this.grip.set(elbow?.085:.119,elbow?-.209:-.383,elbow?.082:.041)
    }
    if(!this.prop.parent)return
    this.prop.position.copy(this.grip)
    if(pickup<1)this.prop.position.lerp(this.prop.parent.worldToLocal(this.origin.copy(this.from)),1-pickup)
    this.prop.scale.setScalar(1+(lanternRestScale-1)*(1-pickup))
    this.prop.quaternion.copy(this.prop.parent.getWorldQuaternion(this.inverse).invert())
    this.prop.rotateZ(sway)
  }
  flame(){return this.prop.localToWorld(this.origin.set(0,-.275,0))}
}
