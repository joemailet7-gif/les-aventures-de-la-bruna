const cap=(value:number,limit:number)=>Math.max(-limit,Math.min(limit,value))

/** Offsets in viewport fractions; the landscape itself keeps its own projection. */
export function senderParallax(x:number,z:number,aspect:number){
  const across=(x-.30*z)/Math.sqrt(Math.max(.48,aspect))
  return {
    stars:[cap(across*.0023,.026),cap(-z*.0014,.020)] as const,
    moon:[cap((x-.14*z)*.008/Math.sqrt(Math.max(.48,aspect)),.073),cap(-z*.0033,.043)] as const,
    far:[cap(across*.021,.18),cap(-z*.0047,.063)] as const,
    near:[cap(across*.051,.40),cap(-z*.0115,.142)] as const,
  }
}
