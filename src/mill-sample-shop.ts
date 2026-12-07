import { asset } from './assets'
import { decorItem, readDecoration, type DecorItem } from './decor'
import { icon } from './icons'
import type { MillHillProgress } from './mill-hill-progress'
import { Save, stats } from './progress'
import type { sceneSample } from './scene-sample'
import { catalogCoin, catalogFilter, catalogItems, shopCatalog, type CatalogFilter } from './shop-catalog'
import { shopTheme } from './shop-themes'
import { shopRoomMarkup } from './shop-room-markup'
import { ShopWorld } from './shop-world'
import './decor.css'
import './arcade.css'

const storage='aventures-bruna-prova-turo-botiga-v1'
export function mountMillShop(ui:ReturnType<typeof sceneSample>,mill:MillHillProgress){
  const shop='workshop', theme=shopTheme(shop)
  const mainSave=new Save().current
  const wallet=new Save({...mainSave,decoration:readDecoration(mainSave.decoration)})
  try{
    const saved=localStorage.getItem(storage)
    if(saved)wallet.current.decoration=readDecoration(JSON.parse(saved))
  }catch{/* The shop can still be visited in this session. */}
  let filter:CatalogFilter='all', item:DecorItem|null=null, confirming=false
  let roomPosition:ReturnType<ShopWorld['position']>|null=null
  const loadBalance=()=>{wallet.current.challengeCoins=mainSave.challengeCoins+mill.state.solved*3}
  function showRoom(entering:boolean){
    loadBalance()
    const body=ui.open(theme.name,shopRoomMarkup(wallet.current,shop,false),'arcade-panel shop-world-panel',true)
    const world=new ShopWorld(body,roomPosition,entering,action=>{
      roomPosition=world.position();world.dispose()
      if(action==='shop-catalog')show()
      else ui.close()
    })
    body.onclick=event=>{
      const marker=(event.target as Element).closest<HTMLButtonElement>('[data-shop-stop]')
      if(marker)world.use(marker.dataset.shopStop==='shop-catalog'?'shop-catalog':'shop-exit')
    }
  }
  function show(message='',focus=''){
    loadBalance()
    const balance=stats(wallet.current).coins
    const content=ui.open(theme.name,`<img class="catalog-room-art" src="${asset('illustrat/catalog-botiga.webp')}" alt="">
      <div class="catalog-bar"><button type="button" class="catalog-back" data-action="${item?'decor-back':'shop-room'}">${icon('back',24)} <span>${item?'Tots els productes':'Torna a la botigueta'}</span></button>
      <div class="catalog-balance">${catalogCoin()} <span>Monedes<strong>${balance}</strong></span></div></div>
      ${shopCatalog(wallet.current,shop,filter,item,confirming,message)}`,'arcade-panel catalog-panel',true)
    if(focus)content.querySelector<HTMLElement>(focus)?.focus({preventScroll:true})
    content.onclick=event=>{
      const {action,value}=((event.target as Element).closest('button') as HTMLButtonElement|null)?.dataset??{}
      if(action==='shop-room'){showRoom(false);return}
      if(action==='decor-category'&&value&&catalogFilter(value)){filter=value;item=null;confirming=false}
      if(action==='decor-item'){item=catalogItems(shop,filter).find(p=>p.id===value)??null;confirming=false}
      if(action==='decor-back'){item=null;confirming=false}
      if(item&&(action==='decor-prev'||action==='decor-next')){
        const items=catalogItems(shop,filter),i=items.indexOf(item)+(action==='decor-next'?1:-1)
        item=items[(i+items.length)%items.length];confirming=false
      }
      if(action==='decor-buy'&&value===item?.id&&item){confirming=true;show(`Vols gastar ${item.price} monedes?`,'[data-action="decor-confirm"]');return}
      if(action==='decor-cancel')confirming=false
      if(action==='decor-confirm'&&confirming&&value===item?.id&&decorItem(value)){
        confirming=false
        const bought=wallet.buyDecor(value!)
        if(bought){try{localStorage.setItem(storage,JSON.stringify(wallet.current.decoration))}catch{/* Keep the purchase in memory. */}}
        show(bought?'Ja és teu!':'La compra no s’ha pogut completar.','#decor-item-title');return
      }
      if(action)show('',item?'#decor-item-title':'[aria-pressed="true"]')
    }
  }
  return ()=>{filter='all';item=null;confirming=false;roomPosition=null;showRoom(true)}
}
