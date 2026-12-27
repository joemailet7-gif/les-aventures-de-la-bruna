// Accés de conveniència al menú local de proves. No és autenticació de servidor.
const pinDigest='747ad1db126a954a4c23ad79aa71eef66768ece8f664d810921017c812f5acaf'

export async function verifyAdminPin(pin:string):Promise<boolean>{
  if(!/^\d{4}$/.test(pin)||!globalThis.crypto?.subtle)return false
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pin))
  return Array.from(new Uint8Array(hash),byte=>byte.toString(16).padStart(2,'0')).join('')===pinDigest
}

export function requestAdminAccess(onUnlock:()=>void){
  if(document.getElementById('admin-pin-dialog'))return
  const dialog=document.createElement('dialog')
  dialog.id='admin-pin-dialog'
  dialog.className='admin-pin-dialog'
  dialog.setAttribute('aria-labelledby','admin-pin-title')
  dialog.innerHTML=`
    <form>
      <header class="menu-header"><div class="menu-emblem" aria-hidden="true">🔒</div><div><h2 id="admin-pin-title">Administració</h2><p>Accés reservat al menú de proves.</p></div></header>
      <label for="admin-pin-value">Codi d'accés</label>
      <input id="admin-pin-value" type="password" inputmode="numeric" autocomplete="off" maxlength="4" pattern="[0-9]{4}" required autofocus>
      <p class="admin-pin-status" role="status" aria-live="polite"></p>
      <div class="menu-grid"><button class="menu-button" type="button" data-pin-cancel>Cancel·la</button><button class="menu-button featured" type="submit">Entra</button></div>
    </form>`
  const form=dialog.querySelector<HTMLFormElement>('form')!
  const input=dialog.querySelector<HTMLInputElement>('input')!
  const status=dialog.querySelector<HTMLElement>('.admin-pin-status')!
  const submit=dialog.querySelector<HTMLButtonElement>('button[type=submit]')!
  const finish=()=>dialog.remove()
  dialog.addEventListener('close',finish,{once:true})
  dialog.querySelector<HTMLButtonElement>('[data-pin-cancel]')!.onclick=()=>dialog.close()
  input.addEventListener('input',()=>{input.value=input.value.replace(/[^0-9]/g,'').slice(0,4);status.textContent=''})
  form.addEventListener('submit',async event=>{
    event.preventDefault()
    if(submit.disabled)return
    submit.disabled=true
    const accepted=await verifyAdminPin(input.value).catch(()=>false)
    if(!dialog.open)return
    if(accepted){
      dialog.close()
      finish()
      onUnlock()
    }else{
      submit.disabled=false
      input.value=''
      status.textContent='Codi incorrecte. Torna-ho a provar.'
      input.focus()
    }
  })
  ;(document.fullscreenElement??document.body).append(dialog)
  dialog.showModal()
  input.focus()
}
