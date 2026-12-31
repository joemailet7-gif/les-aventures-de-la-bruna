import { asset } from './assets'

/** Independent illustrated logic screens. CSS and art do not alter any puzzle state. */
export function decorateRestB(host:HTMLElement){
 if(!host.classList||!host.style)return
 host.classList.add('rest-b-game')
 const files={
  '--b-soil':'logic-b-soil.webp','--b-tower':'logic-b-tower.webp','--b-clock':'logic-b-clock.webp','--b-card':'logic-b-card.webp',
  '--b-wood':'reptes-fusta-clara.webp','--b-wood-dark':'reptes-fusta-fosca.webp','--b-board':'reptes-tauler-fusta.webp',
  '--b-lantern':'vall-fanalet-magic.webp','--b-firefly':'reptes-cuca.webp','--b-forest':'menu-bosc.webp',
  '--b-landscape':'arcade-paisatge.webp','--b-rock':'field-pedra.webp','--b-roc':'memory-roc.png','--b-treasure':'cofre.webp',
 }
 for(const [key,file] of Object.entries(files))host.style.setProperty(key,`url("${asset('illustrat/'+file)}")`)
}
const storyRows=[0,1,2,3,4,5]
const trialRows=[3,6,7,8,9,10]
export function restBStoryArt(round:number,trial:boolean,step:number){
 const row=(trial?trialRows:storyRows)[round%6]
 const filename=row===0&&step===2?'logic-b-story-0-2-rinse.webp':`logic-b-story-${row}-${step}.webp`
 return `<img class="b-story-art" src="${asset(`illustrat/${filename}`)}" alt="" draggable="false">`
}
export function restBMapArt(symbol:string){
 return symbol==='🧰'?'<i class="b-map-art b-map-treasure" aria-hidden="true"></i>':symbol==='🪨'?'<i class="b-map-art b-map-rock" aria-hidden="true"></i>':symbol
}
