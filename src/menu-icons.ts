export type MenuBadgeKind='adventure'|'games'|'catalog'|'room'|'options'|'exit'

function medallionFrame(id:string,bg:string,art:string):string{
  return `<svg class="forest-badge-svg" viewBox="0 0 88 88" aria-hidden="true"><defs><linearGradient id="mb-gold-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff0a6"/><stop offset="45%" stop-color="#eba938"/><stop offset="100%" stop-color="#8c4d11"/></linearGradient><linearGradient id="mb-rim-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffd56b"/><stop offset="100%" stop-color="#a86218"/></linearGradient><linearGradient id="mb-leaf-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9be055"/><stop offset="100%" stop-color="#3c8a26"/></linearGradient>${bg}</defs><circle cx="44" cy="45" r="35" fill="#3a1906" opacity=".55"/><circle cx="44" cy="44" r="34" fill="url(#mb-gold-${id})" stroke="#4f2509" stroke-width="2"/><circle cx="44" cy="44" r="28" fill="url(#mb-bg-${id})" stroke="#6e390e" stroke-width="1.6"/>${art}<circle cx="44" cy="44" r="28" fill="none" stroke="url(#mb-rim-${id})" stroke-width="1.5" opacity=".72"/><g stroke="#255417" stroke-width="1.2" stroke-linejoin="round"><path d="M18 66c-6-5-7-13-1-17 5 4 6 11 1 17Z" fill="url(#mb-leaf-${id})"/><path d="M26 71c-7 1-13-3-13-9 6-2 12 2 13 9Z" fill="url(#mb-leaf-${id})"/><path d="M70 66c6-5 7-13 1-17-5 4-6 11-1 17Z" fill="url(#mb-leaf-${id})"/><path d="M62 71c7 1 13-3 13-9-6-2-12 2-13 9Z" fill="url(#mb-leaf-${id})"/></g><g stroke="#d4f796" stroke-width="1" stroke-linecap="round" opacity=".75"><path d="M19 63c-2-4-2-8 0-11"/><path d="M24 68c-4 0-7-2-8-4"/><path d="M69 63c2-4 2-8 0-11"/><path d="M64 68c4 0 7-2 8-4"/></g></svg>`
}

export function menuBadge(kind:MenuBadgeKind):string{
  if(kind==='adventure'){
    const bg=`<radialGradient id="mb-bg-adventure" cx="42%" cy="35%" r="65%"><stop offset="0%" stop-color="#fffbef"/><stop offset="65%" stop-color="#f2d699"/><stop offset="100%" stop-color="#c49448"/></radialGradient>`
    const art=`<circle cx="44" cy="7.5" r="4.5" fill="none" stroke="#f0b649" stroke-width="2.6"/><circle cx="44" cy="7.5" r="4.5" fill="none" stroke="#4f2509" stroke-width=".9"/><g stroke="#7d5326" stroke-width="1.4" stroke-linecap="round"><line x1="44" y1="19" x2="44" y2="23"/><line x1="44" y1="65" x2="44" y2="69"/><line x1="19" y1="44" x2="23" y2="44"/><line x1="65" y1="44" x2="69" y2="44"/></g><path d="M44 26l4 14 14 4-14 4-4 14-4-14-14-4 14-4Z" fill="#c99c52" opacity=".45"/><path d="M56 32l-9 15-6-6Z" fill="#de3d2a" stroke="#5b1b11" stroke-width="1.2" stroke-linejoin="round"/><path d="M32 56l9-15 6 6Z" fill="#5e3618" stroke="#361c0a" stroke-width="1.2" stroke-linejoin="round"/><circle cx="44" cy="44" r="3.4" fill="#ffd977" stroke="#5e320d" stroke-width="1.3"/>`
    return medallionFrame('adventure',bg,art)
  }
  if(kind==='games'){
    const bg=`<radialGradient id="mb-bg-games" cx="40%" cy="30%" r="70%"><stop offset="0%" stop-color="#38a69d"/><stop offset="65%" stop-color="#1d6f6c"/><stop offset="100%" stop-color="#0d4245"/></radialGradient><linearGradient id="mb-piece-games" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff09a"/><stop offset="55%" stop-color="#f5b836"/><stop offset="100%" stop-color="#ba6d12"/></linearGradient>`
    const art=`<path d="M31 28h9a4.5 4.5 0 1 1 8 0h9a2 2 0 0 1 2 2v9a4.5 4.5 0 1 1 0 8v9a2 2 0 0 1-2 2h-9a4.5 4.5 0 1 0-8 0h-9a2 2 0 0 1-2-2v-9a4.5 4.5 0 1 0 0-8v-9a2 2 0 0 1 2-2Z" fill="url(#mb-piece-games)" stroke="#5b2e07" stroke-width="2" stroke-linejoin="round"/><path d="M33 31h7m9 0h6v6" fill="none" stroke="#fff7c4" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>`
    return medallionFrame('games',bg,art)
  }
  if(kind==='catalog'){
    const bg=`<radialGradient id="mb-bg-catalog" cx="42%" cy="32%" r="68%"><stop offset="0%" stop-color="#6b3e57"/><stop offset="70%" stop-color="#3b1d30"/><stop offset="100%" stop-color="#220e1b"/></radialGradient>`
    const art=`<path d="M51 54l1 12 3.5-2.5 3.5 2.5-1-12Z" fill="#8b3bb5" stroke="#36134a" stroke-width="1.2"/><path d="M23 32c6-3 14-2 21 3 7-5 15-6 21-3v25c-7-3-15-2-21 3-6-5-14-6-21-3Z" fill="#7c3aa6" stroke="#37124e" stroke-width="1.8" stroke-linejoin="round"/><path d="M26 29c6-2 13-1 18 4 5-5 12-6 18-4v23c-6-2-13-1-18 4-5-5-12-6-18-4Z" fill="#fff8e3" stroke="#7c5634" stroke-width="1.4" stroke-linejoin="round"/><line x1="44" y1="33" x2="44" y2="56" stroke="#9e744c" stroke-width="1.6"/><path d="M30 35h9M30 40h9M30 45h8" stroke="#b6936a" stroke-width="1.6" stroke-linecap="round"/><path d="M53.5 34.5l1.9 4.1 4.5.5-3.4 3.1.9 4.4-3.9-2.2-3.9 2.2.9-4.4-3.4-3.1 4.5-.5Z" fill="#ffc93c" stroke="#7d4a0c" stroke-width="1.1" stroke-linejoin="round"/>`
    return medallionFrame('catalog',bg,art)
  }
  if(kind==='room'){
    const bg=`<radialGradient id="mb-bg-room" cx="40%" cy="32%" r="68%"><stop offset="0%" stop-color="#3a8071"/><stop offset="68%" stop-color="#1e4d45"/><stop offset="100%" stop-color="#11302c"/></radialGradient>`
    const art=`<path d="M27 31c0-3 3-5 8-5h14c5 0 8 2 8 5v11H27Z" fill="#b4672c" stroke="#4d2409" stroke-width="1.7"/><rect x="31" y="30" width="10" height="7" rx="3" fill="#fffaf0" stroke="#93998f" stroke-width="1.1"/><rect x="43" y="30" width="10" height="7" rx="3" fill="#fffaf0" stroke="#93998f" stroke-width="1.1"/><path d="M25 43c0-3 3-5 7-5h24c4 0 7 2 7 5v10H25Z" fill="#5cc2b3" stroke="#1e574f" stroke-width="1.6"/><path d="M25 49h38v8a2 2 0 0 1-2 2H27a2 2 0 0 1-2-2Z" fill="#c97936" stroke="#4d2409" stroke-width="1.7"/><path d="M27 59v4m34-4v4" stroke="#4d2409" stroke-width="3" stroke-linecap="round"/><path d="M44 41.5l1.3 2.8 3.1.4-2.3 2.1.6 3-2.7-1.5-2.7 1.5.6-3-2.3-2.1 3.1-.4Z" fill="#ffd95a" stroke="#7a4c0b" stroke-width=".9"/>`
    return medallionFrame('room',bg,art)
  }
  if(kind==='options'){
    const bg=`<radialGradient id="mb-bg-options" cx="40%" cy="35%" r="68%"><stop offset="0%" stop-color="#7c451e"/><stop offset="68%" stop-color="#47210b"/><stop offset="100%" stop-color="#281004"/></radialGradient><linearGradient id="mb-gear-options" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff09d"/><stop offset="55%" stop-color="#efa937"/><stop offset="100%" stop-color="#a85b14"/></linearGradient>`
    const art=`<g stroke="#512406" stroke-width="1.8" stroke-linejoin="round" fill="url(#mb-gear-options)"><path d="M41 24h6l1.3 4.8 3.3 1.4 4.3-2.6 4.2 4.2-2.6 4.3 1.4 3.3 4.8 1.3v6l-4.8 1.3-1.4 3.3 2.6 4.3-4.2 4.2-4.3-2.6-3.3 1.4L47 64h-6l-1.3-4.8-3.3-1.4-4.3 2.6-4.2-4.2 2.6-4.3-1.4-3.3L24 47v-6l4.8-1.3 1.4-3.3-2.6-4.3 4.2-4.2 4.3 2.6 3.3-1.4Z"/></g><circle cx="44" cy="44" r="7.5" fill="url(#mb-bg-options)" stroke="#512406" stroke-width="2"/><circle cx="44" cy="44" r="11" fill="none" stroke="#fff3b5" stroke-width="1.2" opacity=".6"/>`
    return medallionFrame('options',bg,art)
  }
  const bg=`<radialGradient id="mb-bg-exit" cx="40%" cy="35%" r="68%"><stop offset="0%" stop-color="#9b4c35"/><stop offset="68%" stop-color="#5b2517"/><stop offset="100%" stop-color="#351109"/></radialGradient><linearGradient id="mb-arr-exit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff09d"/><stop offset="55%" stop-color="#f0ad3c"/><stop offset="100%" stop-color="#ad6115"/></linearGradient>`
  const art=`<path d="M40 30L25 44l15 14v-8h13c4 0 7-2.5 7-6s-3-6-7-6H40Z" fill="url(#mb-arr-exit)" stroke="#512406" stroke-width="1.8" stroke-linejoin="round"/>`
  return medallionFrame('exit',bg,art)
}

export function menuVine():string{
  return `<svg class="forest-vine-svg" viewBox="0 0 92 48" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 42c17-3 32-11 45-21 10-8 23-12 37-8" stroke="#df9d54" stroke-width="2.4" opacity=".45" transform="translate(0 1)"/><path d="M4 42c17-3 32-11 45-21 10-8 23-12 37-8" stroke="#4a2008" stroke-width="2.2"/><path d="M35 31c4-7 11-11 16-9-2 6-8 10-16 9Zm14-10c1-7 7-12 13-11-1 6-6 10-13 11Zm14-5c5-5 12-5 15 0-5 4-10 4-15 0Zm-10 9c6 1 11 5 11 10-6 0-10-4-11-10Z" fill="#4a2008" stroke="#df9d54" stroke-width=".7" stroke-opacity=".4"/></g></svg>`
}

export function menuAdminShield():string{
  return `<svg class="forest-admin-shield" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="ma-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffef9e"/><stop offset="100%" stop-color="#c47e1d"/></linearGradient></defs><path d="M16 3l10 4v8c0 6.5-4.3 11.6-10 14C10.3 26.6 6 21.5 6 15V7Z" fill="#1d4f37" stroke="url(#ma-gold)" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 9.5l1.8 3.8 4.2.5-3.1 2.9.8 4.1-3.7-2-3.7 2 .8-4.1-3.1-2.9 4.2-.5Z" fill="#ffd966" stroke="#6d430b" stroke-width=".8" stroke-linejoin="round"/></svg>`
}

export function menuAdminLeaves(side:'left'|'right'):string{
  const transform=side==='right'?' transform="translate(26 0) scale(-1 1)"':''
  return `<svg class="forest-admin-leaves" viewBox="0 0 26 22" aria-hidden="true"><g${transform} stroke="#1d4714" stroke-width="1" stroke-linejoin="round"><path d="M6 15c-3-4-2-9 2-11 2 4 1 8-2 11Z" fill="#7ec947"/><path d="M11 18c-5 0-8-4-7-8 4-1 7 3 7 8Z" fill="#4d992c"/></g></svg>`
}

export function menuTitleLeaf(side:'left'|'right'):string{
  const transform=side==='right'?' transform="translate(28 0) scale(-1 1)"':''
  return `<svg class="forest-title-leaf" viewBox="0 0 28 22" aria-hidden="true"><g${transform} stroke="#234e15" stroke-width="1.1" stroke-linejoin="round"><path d="M24 14C16 14 9 9 6 4c8-2 15 3 18 10Z" fill="#8ad14d"/><path d="M22 16c-6 3-13 2-16-2 5-3 12-2 16 2Z" fill="#4c962b"/></g></svg>`
}

export function menuTitleFlower():string{
  return `<svg class="forest-title-flower-svg" viewBox="0 0 68 34" aria-hidden="true"><g stroke="#214d15" stroke-width="1.2" stroke-linejoin="round"><path d="M27 20C18 22 9 18 6 12c8-3 17 1 21 8Z" fill="#74bf40"/><path d="M41 20c9 2 18-2 21-8-8-3-17 1-21 8Z" fill="#74bf40"/></g><g stroke="#4a1d69" stroke-width="1.2"><circle cx="34" cy="9" r="6" fill="#c97ef2"/><circle cx="27" cy="14" r="6" fill="#b463e6"/><circle cx="41" cy="14" r="6" fill="#b463e6"/><circle cx="30" cy="21" r="6" fill="#a251d6"/><circle cx="38" cy="21" r="6" fill="#a251d6"/></g><circle cx="34" cy="15" r="4.2" fill="#ffd95a" stroke="#7c4d0c" stroke-width="1.1"/></svg>`
}
