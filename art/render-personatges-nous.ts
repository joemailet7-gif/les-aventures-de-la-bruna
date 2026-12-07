import * as T from 'three'
import { Bruna } from '../src/actors'
import { fitCharacter, inPlace, loadCharacterModel, newBrunaRig, prepareNewBruna } from '../src/imported-characters'
import { mapGestureSeconds } from '../src/map-gesture'

await prepareNewBruna()
const bruna=newBrunaRig(true)!
const roc=await loadCharacterModel('roc-nou')
fitCharacter(roc.scene,.98)
const scene=new T.Scene()
scene.add(new T.HemisphereLight('#fff1d4','#b5a0a2',2.15))
const key=new T.DirectionalLight('#ffe3bb',2.7)
key.position.set(-4,8,5);scene.add(key)
const rim=new T.DirectionalLight('#ffda9c',2)
rim.position.set(4,3,-5);scene.add(rim)
const fill=new T.DirectionalLight('#d4ecff',.75)
fill.position.set(5,2,5);scene.add(fill)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(212,212)
renderer.setClearColor(0,0)
renderer.toneMapping=T.ACESFilmicToneMapping
const camera=new T.OrthographicCamera()

function frameCamera(span:number,vertical:number){
  camera.left=camera.bottom=-span/2
  camera.right=camera.top=span/2
  camera.near=.1;camera.far=40;camera.updateProjectionMatrix()
  camera.position.set(5.4,vertical+6.2,7.6)
  camera.lookAt(0,vertical,0)
}

type Unit=Awaited<ReturnType<typeof loadCharacterModel>>
function frames(asset:Unit,actor:'bruna'|'roc',rendered:Record<string,string>){
  const model=asset.scene
  scene.add(model)
  const stand=model.position.y
  const player=new T.AnimationMixer(model)
  const tracks=new Map(asset.animations.map(clip=>[clip.name,player.clipAction(inPlace(clip,actor==='bruna'?'root':'Roc'))]))
  const prefix=actor==='bruna'?'bruna-nova-':'roc-nou-'
  const steps=actor==='bruna'?8:4
  frameCamera(actor==='bruna'?2.26:1.55,actor==='bruna'?.97:.64)

  function shot(filename:string,clip:string,time:number,direction:number,blink=false){
    player.stopAllAction()
    const action=tracks.get(clip)!
    action.reset().play()
    player.setTime(time)
    model.position.y=stand
    model.rotation.y=-direction*Math.PI/4
    if(blink)for(const side of ['L','R']){
      const eye=model.getObjectByName('blink'+side)
      if(eye)eye.scale.y*=.09
    }
    renderer.render(scene,camera)
    rendered[prefix+filename]=renderer.domElement.toDataURL('image/webp',.91).split(',')[1]
  }
  for(let i=0;i<8;i++){
    shot(String(i),'repos',.10,i)
    for(let j=0;j<steps;j++)shot(i+'-pas-'+j,'caminar',j*1.4/steps,i)
    if(actor==='bruna')shot(i+'-ulls','repos',.10,i,true)
  }
  if(actor==='roc')shot('atent','atent',.40,0)
  scene.remove(model)
}

function renderNewCharacters(){
  const rendered:Record<string,string>={}
  frames(bruna,'bruna',rendered)
  frames(roc,'roc',rendered)
  const hero=new Bruna(newBrunaRig(true))
  hero.root.scale.setScalar(1)
  hero.root.rotation.y=.24
  scene.add(hero.root)
  frameCamera(2.26,.97)
  const side=212,atlas=document.createElement('canvas')
  atlas.width=side*6;atlas.height=side*2
  const ctx=atlas.getContext('2d')!
  hero.readMap()
  for(let i=0;i<12;i++){
    hero.update(i===0?0:mapGestureSeconds/12,false,0,0)
    renderer.render(scene,camera)
    ctx.drawImage(renderer.domElement,i%6*side,Math.floor(i/6)*side)
  }
  scene.remove(hero.root)
  rendered['bruna-mapa-nova']=atlas.toDataURL('image/webp',.91).split(',')[1]
  return rendered
}
Object.assign(window,{renderNewCharacters})
