import { NerineModel } from '../src/nerine-model'
import { skatingColumns, skatingFrames, skatingSeconds } from '../src/skating-motion'

const model=await NerineModel.create()
function nerineAtlas(){
  const atlas=document.createElement('canvas'),side=160
  atlas.width=skatingColumns*side;atlas.height=Math.ceil(skatingFrames/skatingColumns)*side
  const c=atlas.getContext('2d')!
  for(let i=0;i<skatingFrames;i++){
    c.drawImage(model.render(i*skatingSeconds/skatingFrames,side),(i%skatingColumns)*side,Math.floor(i/skatingColumns)*side)
  }
  return atlas.toDataURL('image/webp',.90)
}
const nerinePortrait=(seconds:number)=>model.render(seconds,448,true).toDataURL('image/webp',.95)
Object.assign(window,{nerineAtlas,nerinePortrait})
