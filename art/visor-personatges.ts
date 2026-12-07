import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { loadModel } from '../src/actors'
import { asset } from '../src/assets'
import { personatges } from './personatges.mjs'

type Character=typeof personatges[number]
type Filter='all'|'3D'|'2D'
const $=<E extends HTMLElement>(id:string)=>document.getElementById(id) as E
const gallery=$('gallery'), render=$('render'), hint=$('hint'), tools=$('tools'), poses=$('poses')
const portrait=$<HTMLImageElement>('portrait')
const exportModel=$<HTMLAnchorElement>('export-model')
const exportArt=$<HTMLAnchorElement>('export-art')
const cards=new Map<Character,HTMLButtonElement>()
const picture=(name:string)=>asset('illustrat/'+name)
let selected=personatges[0]
let viewer:ReturnType<typeof makeViewer>|undefined
let renderingFailed=false
let selection=0

function makeViewer(){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.18
  renderer.domElement.setAttribute('aria-label','Vista interactiva del personatge en 3D')
  render.append(renderer.domElement)
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(35,1,.05,40)
  const controls=new OrbitControls(camera,renderer.domElement)
  controls.enablePan=false
  controls.minDistance=1.4
  controls.maxDistance=8
  controls.minPolarAngle=.15
  controls.maxPolarAngle=Math.PI*.67

  scene.add(new T.HemisphereLight('#fff5de','#aeb2b6',2.25))
  const key=new T.DirectionalLight('#ffebcb',2.45)
  key.position.set(-3,7,4)
  const rim=new T.DirectionalLight('#d4ebff',1.55)
  rim.position.set(3,3,-5)
  scene.add(key,rim)

  const group=new T.Group()
  scene.add(group)
  const show=()=>{if(!render.hidden)renderer.render(scene,camera)}
  controls.addEventListener('change',show)
  let distance=4
  function resize(){
    const {clientWidth:w,clientHeight:h}=render
    if(!w||!h)return
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    show()
  }
  new ResizeObserver(resize).observe(render)
  function angle(degrees:number,zoom=distance){
    const yaw=T.MathUtils.degToRad(degrees)
    camera.position.set(Math.sin(yaw)*zoom,1.23,Math.cos(yaw)*zoom)
    controls.target.set(0,.86,0)
    controls.update()
    show()
  }
  return {
    model(model:T.Object3D){
      group.clear()
      const bounds=new T.Box3().setFromObject(model)
      const center=bounds.getCenter(new T.Vector3())
      const size=bounds.getSize(new T.Vector3())
      const scale=1.7/Math.max(size.y,size.x*.9,size.z*.9)
      const display=new T.Group()
      display.scale.setScalar(scale)
      display.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale)
      display.add(model)
      group.add(display)
      distance=3.65*Math.max(1,render.clientHeight/Math.max(1,render.clientWidth)*.85)
      angle(24)
      resize()
    },
    angle,
    zoom(scale:number){controls.dollyIn(scale);controls.update();show()},
  }
}

const models=new Map<string,Promise<T.Object3D>>()
function model(id:string){
  let pending=models.get(id)
  if(!pending){
    pending=loadModel(id).catch(error=>{models.delete(id);throw error})
    models.set(id,pending)
  }
  return pending
}

function setPortrait(name:string){
  portrait.src=picture(name)
  exportArt.href=picture(name)
  exportArt.download=name
}

function addPoseTools(character:Character){
  poses.replaceChildren()
  poses.hidden=character.art.length<2
  if(poses.hidden)return
  for(const [index,name] of character.art.entries()){
    const button=document.createElement('button')
    button.className='control'
    button.textContent='Posa '+(index+1)
    button.setAttribute('aria-pressed',String(index===0))
    button.onclick=()=>{
      setPortrait(name)
      poses.querySelectorAll('button').forEach(node=>node.setAttribute('aria-pressed',String(node===button)))
    }
    poses.append(button)
  }
}

async function select(character:Character){
  const revision=++selection
  selected=character
  for(const [entry,card] of cards)card.setAttribute('aria-pressed',String(entry===character))
  $('name').textContent=character.name
  $('zone').textContent=character.zone
  $('kind').textContent=character.model?'Model 3D':'Referència il·lustrada'
  setPortrait(character.art[0])
  portrait.alt=character.name
  portrait.hidden=false
  render.hidden=true
  tools.hidden=true
  exportModel.hidden=!character.model
  if(character.model){
    exportModel.download=character.model+'.glb'
    exportModel.href=asset('models/'+exportModel.download)
  }
  addPoseTools(character)
  hint.textContent=character.model?'Carregant el model…':''
  if(!character.model)return
  try{
    if(renderingFailed)throw Error('WebGL no disponible')
    if(!viewer){
      try{viewer=makeViewer()}catch(error){renderingFailed=true;throw error}
    }
    const mesh=await model(character.model)
    if(revision!==selection)return
    render.hidden=false
    viewer.model(mesh)
    portrait.hidden=true
    tools.hidden=false
    poses.hidden=true
    hint.textContent='Arrossega per girar el model. Fes pinça o usa + i − per apropar-lo.'
  }catch{
    if(revision===selection){
      render.hidden=true
      hint.textContent='El navegador mostra el retrat. Encara pots descarregar el model 3D.'
    }
  }
}

function makeCard(character:Character){
  const card=document.createElement('button')
  card.className='card'
  const img=new Image()
  img.alt=''
  img.loading='lazy'
  img.src=picture(character.art[0])
  const name=document.createElement('span')
  name.textContent=character.name
  card.append(img,name)
  if(character.model){
    const tag=document.createElement('small')
    tag.textContent='3D'
    card.append(tag)
  }
  card.onclick=()=>{
    void select(character)
    if(matchMedia('(max-width:720px)').matches)$('detail').scrollIntoView({block:'start'})
  }
  cards.set(character,card)
  gallery.append(card)
}

function filter(value:Filter){
  document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===value)))
  for(const [character,card] of cards)card.hidden=value!=='all'&&!!character.model!==(value==='3D')
  if(cards.get(selected)?.hidden){
    const next=personatges.find(character=>!cards.get(character)?.hidden)
    if(next)void select(next)
  }
}

document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button=>button.onclick=()=>filter(button.dataset.filter as Filter))
document.querySelectorAll<HTMLButtonElement>('[data-angle]').forEach(button=>button.onclick=()=>viewer?.angle(Number(button.dataset.angle)))
document.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach(button=>button.onclick=()=>viewer?.zoom(Number(button.dataset.zoom)))
personatges.forEach(makeCard)
void select(selected)
