import { asset } from './assets'
import { collections, decorItem, decorSlots, emptyDecoration, projectorModes, fitsDecorSlot, shopItems, isBedTextile,
  type Collection, type DecorItem, type DecorSlot } from './decor'
import type { NewChapter } from './chapters'
import { regionIds } from './regions'
import { stageAvailable } from './interstage'
import { shopTheme } from './shop-themes'
import { icon } from './icons'
import { stats, type Progress } from './progress'

export type CatalogFilter=Collection|'all'
export const catalogItems=(shop:NewChapter,filter:CatalogFilter)=>shopItems(shop).filter(item=>filter==='all'||item.collection===filter)
export const catalogFilter=(value:string):value is CatalogFilter=>value==='all'||Object.hasOwn(collections,value)

export function decorImage(item:DecorItem){
  return asset('illustrat/'+item.image+'.webp')
}

const itemType:Record<Collection,string>={
  posters:'Pòster o quadre',shirts:'Samarreta',lights:'Il·luminació',furniture:'Mobiliari',toys:'Joguina','wall-decor':'Decoració de paret',textiles:'Roba de llit',ornaments:'Ornament',
}

export function catalogCoin(){
  return '<span class="catalog-coin" aria-hidden="true">★</span>'
}

export function shopDirectory(progress:Progress){
  return `<ul class="shop-directory">${regionIds.map(shop=>{
    const theme=shopTheme(shop),open=stageAvailable(shop,progress)
    return `<li><button type="button" class="secondary" data-action="decor-shop" data-value="${shop}" ${open?'':'disabled'}>
      ${icon(theme.symbol,24)} <span>${theme.name}${open?'':'<small>Disponible quan hi arribis</small>'}</span></button></li>`
  }).join('')}</ul>`
}

const categoryIcon:Record<CatalogFilter,string>={
  all:'basket',posters:'scroll',shirts:'star',lights:'lantern',furniture:'bed',toys:'chest','wall-decor':'leaf',textiles:'bed',ornaments:'star',
}

export function shopCatalog(progress:Progress,shop:NewChapter,filter:CatalogFilter,item:DecorItem|null,confirming:boolean,message:string){
  const inventory=progress.decoration?.owned??{}
  const types=[...new Set(shopItems(shop).map(product=>product.collection))]
  const filters:CatalogFilter[]=['all',...types]
  return `<div class="decor-catalog exclusive-catalog${item?' catalog-has-detail':''}">
      <nav class="decor-categories" aria-label="Tipus d’articles">${filters.map(kind=>{
        const example=kind==='all'?undefined:catalogItems(shop,kind)[0]
        const picture=example?`<img src="${decorImage(example)}" alt="" draggable="false">`:icon(categoryIcon[kind],22)
        return `<button type="button" data-action="decor-category" data-value="${kind}" aria-pressed="${filter===kind}">${picture}<span>${kind==='all'?'Tots':collections[kind]}</span></button>`
      }).join('')}</nav>
      <section class="decor-shelves" aria-label="Productes de la botiga">
        <ul class="decor-products">${catalogItems(shop,filter).map(product=>{
          const bought=Object.hasOwn(inventory,product.id)
          return `<li data-collection="${product.collection}"><button type="button" data-action="decor-item" data-value="${product.id}" aria-pressed="${item?.id===product.id}">
            <span class="decor-product-art"><img src="${decorImage(product)}" alt="" loading="lazy" draggable="false"></span>
            <span class="decor-product-name">${product.name}</span>
            <span class="decor-product-tag ${bought?'bought':''}">${bought?'✓ Ja comprat':`${catalogCoin()} ${product.price}<span class="sr-only"> monedes</span>`}</span>
          </button></li>`
        }).join('')}</ul>
      </section>
      ${item?shopProduct(progress,item,confirming,message):''}
  </div>`
}

function shopProduct(progress:Progress,item:DecorItem,confirming:boolean,message:string){
  const owned=Object.hasOwn(progress.decoration?.owned??{},item.id)
  const missing=Math.max(0,item.price-stats(progress).coins)
  return `<section class="decor-feature" aria-labelledby="decor-item-title">
    <span class="decor-item-kind">${icon(categoryIcon[item.collection],19)} ${itemType[item.collection]}</span>
    <div class="decor-display" data-product-swipe>
      <button class="catalog-turn" type="button" data-action="decor-prev" aria-label="Producte anterior">${icon('chevron',23)}</button>
      <img class="decor-item-hero" src="${decorImage(item)}" draggable="false" alt="${item.name}">
      <button class="catalog-turn" type="button" data-action="decor-next" aria-label="Producte següent">${icon('chevron',23)}</button>
    </div>
    <div class="decor-caption">
      <h3 id="decor-item-title" tabindex="-1">${item.name}</h3>
      <p class="decor-reference">${item.reference}</p>
      ${owned?`<span class="decor-owned">${icon('check',20)} Ja comprat</span>`:
        `<span class="decor-price">${catalogCoin()} ${item.price}<span class="sr-only"> monedes</span></span>`}
      ${owned?'':`<div class="decor-buy">
        ${confirming?`<button class="primary" type="button" data-action="decor-confirm" data-value="${item.id}">Confirma la compra</button>
          <button class="secondary" type="button" data-action="decor-cancel">Ara no</button>`:
          `<button class="primary" type="button" data-action="decor-buy" data-value="${item.id}"${missing?' disabled':''}>${missing?missing===1?'Et falta 1 moneda':`Et falten ${missing} monedes`:icon('cart',22)+' Compra'}</button>`}
      </div>`}
      <p class="decor-feedback" role="status">${message}</p>
    </div>
  </section>`
}

export function roomInventory(progress:Progress,selected:DecorSlot|null){
  const decor=progress.decoration??emptyDecoration
  const ids=Object.keys(decor.owned)
  const items=ids.map(decorItem).filter(item=>item!==undefined)
  const current=selected?decorSlots[selected]:null
  const showing=selected?items.filter(item=>fitsDecorSlot(item,selected)):items
  const at=selected?decor.placed[selected]:undefined
  const projectorPlaced=Object.values(decor.placed).includes('projector')
  return `<section class="room-inventory" aria-label="Inventari de decoració">
    <div class="room-inventory-head"><h3>${current?.name??'Inventari'}</h3></div>
    <p>${current?'Toca un objecte per posar-lo o retirar-lo.':ids.length?'Toca un objecte per posar-lo o retirar-lo. Pots triar un lloc al dibuix.':'Els objectes que compris apareixeran aquí.'}</p>
    ${current&&!showing.length?'<p>Encara no tens cap article per a aquest lloc.</p>':''}
    ${showing.length?`<ul class="room-items">${showing.map(item=>{
      const placed=Object.values(decor.placed).includes(item.id)
      const canRemove=placed&&(!selected||at===item.id)
      const needsBed=item.mount&&isBedTextile(item.mount)&&!decor.placed.bed
      return `<li><button type="button" data-action="room-place" data-value="${item.id}"${needsBed?' disabled title="Col·loca primer un llit"':''} aria-pressed="${canRemove}">
        <img src="${decorImage(item)}" alt=""><span>${item.name}</span>${canRemove?'<small>↶ Retira</small>':placed?'<small>Mou aquí</small>':''}</button></li>`
    }).join('')}</ul>`:''}
    ${projectorPlaced?`<div class="room-projector">
      ${Object.entries(projectorModes).map(([id,label])=>`<button type="button" class="secondary" data-action="room-light" data-value="${id}" aria-pressed="${decor.projector===id}">${label}</button>`).join('')}
      <button type="button" class="secondary" data-action="room-light" data-value="off" aria-pressed="${decor.projector===null}">Apaga</button>
    </div>`:''}
  </section>`
}
