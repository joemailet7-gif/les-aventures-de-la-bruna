import { asset } from './assets'
import './campaign-art.css'

/** Dedicated campaign challenges, kept separate from the catalogue pilots. */
export const campaignSelector='.ladder-panel,.challenge-panel:has(.bridge-storybook),.lake-puzzle-panel,.grove-puzzle,.mill-repair-panel,.chapter-panel:has(.hill-puzzle,.cone-game,.skating-dance,.cave-maze)'
const campaignArt={
  '--campaign-woods':'clariana-gla.jpg', '--campaign-tree':'marc-quadern-tree.webp',
  '--campaign-river':'campaign-river.webp', '--campaign-plank':'campaign-plank.webp',
  '--campaign-arch':'campaign-arch.webp', '--campaign-lake':'arcade-paisatge.webp',
  '--campaign-mill':'campaign-mill.webp', '--campaign-mill-hill':'turo-dels-molins-mitja-lluna.jpg',
  '--campaign-wood':'reptes-fusta-clara.webp','--campaign-board':'reptes-tauler-fusta.webp', '--campaign-dark-wood':'reptes-fusta-fosca.webp',
  '--campaign-grove':'clariana-gla.jpg',
  '--campaign-hockey':'campaign-hockey.webp','--campaign-skating':'campaign-skating.webp', '--campaign-cave':'campaign-cave.webp',
  '--campaign-bug':'reptes-cuca.webp','--campaign-light':'vall-fanalet-magic.webp'
} as const
export function setCampaignArt(panel:HTMLElement){
  const active=panel.matches(campaignSelector)
  panel.classList.toggle('campaign-art',active)
  if(!active)return false
  for(const [css,file] of Object.entries(campaignArt))panel.style.setProperty(css,`url('${asset('illustrat/'+file)}')`)
  panel.style.setProperty('--storybook-art',`url('${asset('illustrat/jocs-ornaments.png')}')`)
  panel.closest<HTMLElement>('.overlay')?.style.setProperty('--storybook-woods',`url('${asset('illustrat/menu-bosc.webp')}')`)
  return true
}
