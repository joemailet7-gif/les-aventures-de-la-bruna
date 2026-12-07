declare global {
  interface Window {
    brunaAssets?: Record<string,string>
  }
}

export function asset(path:string) {
  return window.brunaAssets?.[path] ?? new URL(path,document.baseURI).href
}

export function embeddedModel(path:string): ArrayBuffer|undefined {
  const entry=window.brunaAssets?.[path]
  if(!entry) return
  const base64=entry.slice(entry.indexOf(',')+1)
  return Uint8Array.from(atob(base64),character=>character.charCodeAt(0)).buffer
}
