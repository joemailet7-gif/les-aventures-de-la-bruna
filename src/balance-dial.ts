/** A mechanical upper yoke: the needle shares the beam's central fulcrum.
 * The marks show left/centre/right only, never the numerical answer. */
const gaugeTilt=(tilt:number)=>tilt===0?0:Math.sign(tilt)*Math.min(24,Math.max(8,Math.abs(tilt)*1.8))
export function balanceDial(previousTilt:number,tilt:number){
  return `<div class="balance-gauge balance-gauge-yoke" style="--gauge-angle:${gaugeTilt(tilt)}deg" aria-hidden="true">
    <svg viewBox="0 0 100 76">
      <path class="gauge-rim" d="M5 17 Q50 -7 95 17 L59 70 Q50 76 41 70Z"/>
      <path class="gauge-face" d="M12 19 Q50 1 88 19 L56 65 Q50 71 44 65Z"/>
      <path class="gauge-mark" d="M50 10V24 M29 17L35 29 M71 17L65 29 M17 25L25 33 M83 25L75 33"/>
      <g class="gauge-needle" style="--gauge-before:${gaugeTilt(previousTilt)}deg;--gauge-after:${gaugeTilt(tilt)}deg">
        <path d="M50 17 L56 65 H44Z"/><circle cx="50" cy="65" r="4.5"/>
      </g>
      <circle class="gauge-hub" cx="50" cy="65" r="2.1"/>
      <path class="gauge-glint" d="M12 17 Q50 -2 88 17"/>
    </svg>
  </div>`
}
