import * as T from 'three'
import { contactShadow } from './lighting'
import { magicStoneImage, paintMagicStone } from './magic-stone'
import { fireflyArt, fireflyCount, type StoneFireflies } from './stone-fireflies'

export function createStoneSprite(index:number,scale:number,x:number,z:number,y=0){
  const canvas=document.createElement('canvas')
  canvas.width=220;canvas.height=230
  const c=canvas.getContext('2d')!
  const image=magicStoneImage()
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const sprite=new T.Sprite(new T.SpriteMaterial({map,alphaTest:.035,toneMapped:false}))
  sprite.center.set(.5,25/canvas.height)
  sprite.position.set(x,y+.025,z)
  const shadow=contactShadow()
  shadow.position.set(x-.36*scale,y+.027,z+.02*scale)
  shadow.scale.set(1.88*scale,.88*scale,1)
  shadow.material.uniforms.strength.value=.72
  sprite.scale.set(canvas.width/100*scale,canvas.height/100*scale,1)
  let previous=''
  return {
    sprite,shadow,
    update(lit:boolean,burst:number){
      const key=[lit,image.complete,lit?Math.floor(burst*24):0].join()
      if(previous===key)return
      previous=key
      c.clearRect(0,0,canvas.width,canvas.height)
      paintMagicStone(c,image,{x:110,y:205},100,index,lit,burst,false)
      map.needsUpdate=true
    },
    dispose(){sprite.material.dispose();map.dispose();shadow.geometry.dispose();shadow.material.dispose()},
  }
}

export class FireflySprites{
  private map=new T.CanvasTexture(fireflyArt())
  private sprites=Array.from({length:fireflyCount},()=>{
    const material=new T.SpriteMaterial({map:this.map,transparent:true,depthWrite:false,toneMapped:false})
    const sprite=new T.Sprite(material)
    sprite.scale.setScalar(.33)
    return sprite
  })

  constructor(scene:T.Scene){
    this.map.colorSpace=T.SRGBColorSpace
    scene.add(...this.sprites)
  }

  update(swarm:ReturnType<StoneFireflies['swarm']>){
    this.sprites.forEach((sprite,index)=>{
      const bug=swarm[index]
      sprite.visible=!!bug
      if(!bug)return
      sprite.position.set(bug.x,bug.height,bug.y)
      sprite.material.opacity=bug.glow
      sprite.material.rotation=bug.angle
    })
  }

  dispose(){
    this.sprites.forEach(sprite=>sprite.material.dispose())
    this.map.dispose()
  }
}
