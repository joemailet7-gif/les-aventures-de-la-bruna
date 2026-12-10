declare global {
  interface Window {
    brunaAssets?: Record<string,string>
  }
}

declare const __ASSET_VERSION__: string | undefined

export function asset(path:string) {
  const embedded=window.brunaAssets?.[path]
  if(embedded) return embedded
  const url=new URL(path,document.baseURI)
  if(typeof __ASSET_VERSION__==='string'&&__ASSET_VERSION__){
    url.searchParams.set('v',__ASSET_VERSION__)
  }
  return url.href
}

export function embeddedModel(path:string): ArrayBuffer|undefined {
  const entry=window.brunaAssets?.[path]
  if(!entry) return
  const base64=entry.slice(entry.indexOf(',')+1)
  return Uint8Array.from(atob(base64),character=>character.charCodeAt(0)).buffer
}
