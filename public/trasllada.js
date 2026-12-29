'use strict';
// Closed list from the Bruna source: game state + user/custom game settings only.
const KEYS=Object.freeze(['aventures-bruna-v1','aventures-bruna-personatges-v2','aventures-bruna-prova-turo-9-v1','aventures-bruna-prova-molins-v1','aventures-bruna-prova-turo-botiga-v1','aventures-bruna-jocs-v1','bruna-vall-animacions','bruna-vall-25d-v1','bruna-mercat-25d-v1']);
const MAIN=KEYS[0],MAX=1024*1024;
const el=id=>document.getElementById(id);
let pending=null;
const msg=t=>{el('status').textContent=t};
function isObject(x){return x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;}
function safeJson(x,depth=0){
  if(depth>32)return false;
  if(x===null||typeof x==='boolean'||typeof x==='string'||(typeof x==='number'&&Number.isFinite(x)))return true;
  if(Array.isArray(x))return x.length<=20000&&x.every(v=>safeJson(v,depth+1));
  return isObject(x)&&Object.keys(x).length<=20000&&Object.entries(x).every(([k,v])=>!['__proto__','constructor','prototype'].includes(k)&&safeJson(v,depth+1));
}
function parseValue(key,raw){
  if(typeof raw!=='string'||raw.length>MAX)throw Error('Fitxer incorrecte.');
  const value=JSON.parse(raw);
  if(!isObject(value)||!safeJson(value))throw Error('Partida no vàlida.');
  if(key===MAIN&&(![1,2].includes(value.version)||!Number.isInteger(value.solved)||value.solved<0))throw Error('Versió de partida no reconeguda.');
  return value;
}
function validate(pack){
  if(!isObject(pack)||pack.app!=='les-aventures-de-la-bruna'||pack.format!==1||!isObject(pack.saves)||!Object.hasOwn(pack.saves,MAIN)||Object.keys(pack.saves).some(k=>!KEYS.includes(k)))throw Error('No és una còpia de la Bruna.');
  for(const [key,raw] of Object.entries(pack.saves))parseValue(key,raw);
  return pack.saves;
}
function exportSave(){
  try{
    const saves=Object.create(null);
    for(const key of KEYS){const raw=localStorage.getItem(key);if(raw!==null){parseValue(key,raw);saves[key]=raw;}}
    if(!Object.hasOwn(saves,MAIN))return msg('Aquí encara no hi ha cap partida. Obre el joc abans de descarregar-la.');
    const pack=JSON.stringify({app:'les-aventures-de-la-bruna',format:1,saves});
    if(new TextEncoder().encode(pack).length>MAX)throw Error('La còpia és massa gran.');
    const url=URL.createObjectURL(new Blob([pack],{type:'application/json'}));
    const link=document.createElement('a');link.href=url;link.download='bruna-partida-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
    msg('Còpia creada. Conserva el fitxer i obre la nova adreça quan vulguis.');
  }catch{msg('No s’ha pogut descarregar la còpia. El progrés original no s’ha modificat.');}
}
el('export').addEventListener('click',exportSave);
el('file').addEventListener('change',async()=>{
  pending=null;el('import').disabled=true;el('preview').hidden=true;msg('');
  const file=el('file').files[0];if(!file)return;
  try{if(file.size>MAX)throw Error('El fitxer supera 1 MB.');const saves=validate(JSON.parse(await file.text()));
    // Do not accept a file from a stale selection if the user re-selects rapidly.
    if(el('file').files[0]!==file)return;
    pending=saves;el('preview').textContent='Còpia vàlida. Prem «Recupera la partida» i confirma la substitució del progrés d’aquesta adreça.';el('preview').hidden=false;el('import').disabled=false;
  }catch{if(el('file').files[0]===file)msg('No s’ha pogut llegir el fitxer. Tria una còpia vàlida de la Bruna.');}
});
el('import').addEventListener('click',()=>{
  if(!pending)return;
  if(!confirm('Vols recuperar aquesta partida? El progrés que ja tinguis en aquesta adreça se substituirà. Si el vols conservar, descarrega’n una còpia abans.'))return;
  // Snapshot first, then write only the keys from this file. Never delete or clear storage.
  let original;
  try{original=Object.fromEntries(Object.keys(pending).map(key=>[key,localStorage.getItem(key)]));}
  catch{msg('El navegador no permet accedir al progrés. No s’ha modificat res.');return;}
  const written=[];
  try{for(const [key,raw] of Object.entries(pending)){localStorage.setItem(key,raw);written.push(key);}
    pending=null;el('file').value='';el('import').disabled=true;el('preview').hidden=true;
    msg('Partida recuperada. Prem «Torna a la Bruna» per continuar.');
  }catch{
    let restored=true;
    for(const key of written.reverse())try{if(original[key]===null)localStorage.removeItem(key);else localStorage.setItem(key,original[key]);}catch{restored=false;}
    msg(restored?'No hi ha prou espai o no es pot guardar. El progrés anterior es manté.':'No s’ha pogut completar la recuperació. Conserva el fitxer de còpia i torna-ho a provar.');
  }
});
