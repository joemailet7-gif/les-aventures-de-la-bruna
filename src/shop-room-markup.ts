import { asset } from './assets'
import { brunaFrame, brunaImagePath } from './bruna-appearance'
import type { NewChapter } from './chapters'
import { shopItems } from './decor'
import { icon } from './icons'
import { stats, type Progress } from './progress'
import { decorImage } from './shop-catalog'
import { shopTheme } from './shop-themes'

export function shopRoomMarkup(progress:Progress,region:NewChapter|null,sideActivities=true){
  const theme=shopTheme(region)
  const stock=shopItems(region??'garden').slice(0,2)
  return `
      <div class="shop-viewport" role="group" aria-label="${theme.name}. Toca el terra per caminar."
        style="--shop-paint:${theme.paint};--shop-trim:${theme.trim};--shop-shadow:${theme.shadow}">
        <div class="shop-map">
          <img class="shop-art" src="${asset('illustrat/botigueta-diorama.png')}" alt="">
          <svg class="shop-colors" viewBox="0 0 1050 700" aria-hidden="true">
            <path class="shop-painted" d="M117 24 L442 31 L442 52 L132 61 L19 163 L13 152 Z M602 31 L926 24 L1032 153 L1027 166 L921 60 L603 53Z M117 224 L172 199 L172 406 L121 450Z M620 334 H778 V390 H620Z"/>
            <path class="shop-textile" d="M587 413 L800 413 L818 456 L580 456Z"/>
          </svg>
          <div class="shop-showcase ${theme.cabinet}" aria-hidden="true">
            <div class="shop-display" style="--tile-x:${theme.column*25}%;--tile-y:${theme.row*50}%;background-image:url('${asset('illustrat/botigues-aparadors.png')}')"></div>
            <div class="shop-stock">${stock.map(product=>`<img src="${decorImage(product)}" alt="" draggable="false">`).join('')}</div>
          </div>
          <svg class="shop-objects" viewBox="0 0 1050 700" aria-hidden="true">
            <polygon data-shop-object="shop-exit" points="102,206 171,167 183,170 184,397 202,400 204,409 151,467 122,466 105,455"></polygon>
            <polygon data-shop-object="shop-catalog" points="228,311 245,288 270,285 271,278 284,266 362,263 378,271 395,260 413,272 413,285 445,285 440,263 457,239 478,231 492,239 507,264 500,287 532,287 541,296 536,316 531,332 530,406 522,420 236,420 228,412"></polygon>
            ${sideActivities?`<polygon data-shop-object="arcade-machine" points="620,174 626,161 639,155 763,156 775,164 781,180 781,284 786,285 785,302 781,319 781,366 790,373 789,397 782,412 616,415 608,407 608,390 615,374 618,323 607,316 605,307 611,291 617,282"></polygon>`:""}
          </svg>
          <img class="shop-character" src="${brunaImagePath(brunaFrame(4))}" alt="">
        </div>
        <button class="shop-hotspot" type="button" data-action="shop-exit" data-shop-stop="shop-exit">Sortida</button>
        <button class="shop-hotspot" type="button" data-action="shop-catalog" data-shop-stop="shop-catalog">Catàleg</button>
        ${sideActivities?`<button class="shop-hotspot" type="button" data-action="arcade-machine" data-shop-stop="arcade-machine">Recreativa</button>`:""}
      </div>
      <div class="shop-toolbar">
        ${sideActivities?`<button type="button" class="secondary" data-action="journal-map">Mapa</button>`:""}
        <div class="shop-balance">${icon('wallet',20)} <span>${stats(progress).coins} monedes</span></div>
      </div>
      <p class="shop-help">Toca el terra per caminar</p>
      <p class="shop-status" role="status"></p>`
}
