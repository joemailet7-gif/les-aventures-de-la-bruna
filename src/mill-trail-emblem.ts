export const millBookClue=[.831,.631] as const

/** Wheat appears both in the chapter painting and beside the way out of the hill. */
export function drawMillTrailEmblem(c:CanvasRenderingContext2D,x:number,y:number,r:number){
  c.save();c.translate(x,y);c.scale(r,r)
  c.beginPath();c.arc(0,0,.98,0,Math.PI*2);c.fillStyle='#234d39';c.fill()
  c.lineWidth=.09;c.strokeStyle='#e2b663';c.stroke()
  c.strokeStyle='#ffe0a2';c.lineWidth=.075;c.lineCap='round'
  c.beginPath();c.moveTo(0,.66);c.quadraticCurveTo(-.04,.02,0,-.55);c.stroke()
  c.fillStyle='#ffe0a2'
  for(const side of [-1,1])for(const offset of [-.24,.02,.28]){
    c.beginPath();c.ellipse(side*.20,offset,.12,.24,side*-.78,0,Math.PI*2);c.fill()
  }
  c.beginPath();c.ellipse(0,-.53,.1,.20,0,0,Math.PI*2);c.fill()
  c.restore()
}
