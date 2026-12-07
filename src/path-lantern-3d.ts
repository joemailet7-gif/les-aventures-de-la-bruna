import * as T from 'three'
import { lanternSpark, paintLanternSpark, paintPathLantern } from './path-lantern'

export function createLanternSprite(number:number,scale:number,x:number,y:number,z:number){
  const faces=[0,1,2].map(state=>{
    const art=document.createElement('canvas')
    art.width=258;art.height=232
    paintPathLantern(art.getContext('2d')!,{x:129,y:210},101,number,state===2,state===1)
    const texture=new T.CanvasTexture(art)
    texture.colorSpace=T.SRGBColorSpace
    return texture
  })
  const sprite=new T.Sprite(new T.SpriteMaterial({map:faces[0],alphaTest:.025,toneMapped:false}))
  sprite.center.set(.5,22/232)
  sprite.position.set(x,y,z)
  sprite.scale.set(2.55*scale,2.30*scale,1)
  const litArt=faces[2].image as HTMLCanvasElement
  const brush=litArt.getContext('2d')!
  let lastFrame=0
  return {
    sprite,
    update(lit:boolean,active:boolean,time:number){
      sprite.material.map=faces[lit?2:active?1:0]
      if(!lit)return
      const frame=Math.floor(time*15)
      if(frame===lastFrame)return
      lastFrame=frame
      brush.clearRect(0,0,litArt.width,litArt.height)
      paintPathLantern(brush,{x:129,y:210},101,number,true,false,frame/15)
      faces[2].needsUpdate=true
    },
    dispose(){sprite.material.dispose();faces.forEach(face=>face.dispose())},
  }
}

export function createLanternStar(){
  const canvas=document.createElement('canvas');canvas.width=48;canvas.height=48
  paintLanternSpark(canvas.getContext('2d')!,24,24,20,1)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,opacity:0,depthWrite:false,toneMapped:false}))
  sprite.scale.setScalar(.34)
  return {
    sprite,
    update(time:number,index:number,active:boolean,lit:boolean,reduced:boolean){
      const glow=lit?0:lanternSpark(time,index,active,reduced)
      sprite.visible=glow>.02;sprite.material.opacity=glow
    },
    dispose(){map.dispose();sprite.material.dispose()},
  }
}
