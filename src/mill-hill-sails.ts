export const brokenSailEnds=[.28,.65,.49]

function fracture(c:CanvasRenderingContext2D,length:number,height:number,tip:number,outer=false){
    const cut=length*tip,splinter=height*.19
    c.beginPath()
    c.moveTo(outer?length*1.1:-2,-height)
    c.lineTo(cut-splinter,-height)
    c.lineTo(cut+splinter,-height*.42)
    c.lineTo(cut-splinter*.45,-height*.2)
    c.lineTo(cut+splinter*.58,height*.06)
    c.lineTo(cut-splinter*.8,height*.27)
    c.lineTo(cut+splinter*.1,height)
    c.lineTo(outer?length*1.1:-2,height)
    c.closePath()
    c.clip()
}

function sail(c:CanvasRenderingContext2D,art:HTMLImageElement,length:number,height:number,tip:number){
  c.save()
  if(tip<.995)fracture(c,length,height,tip)
  c.drawImage(art,length*.024,-height*.57,length,height)
  c.restore()
}

type JoiningSail={index:number;dock:number;light:number}

function missingPiece(c:CanvasRenderingContext2D,art:HTMLImageElement,length:number,height:number,cut:number,dock:number){
  const gap=1-dock
  c.save()
  c.globalAlpha=Math.min(1,dock*4)
  c.translate(length*.28*gap,-length*.12*gap)
  c.rotate(-.16*gap)
  fracture(c,length,height,cut,true)
  c.shadowColor='#ffcf6e';c.shadowBlur=height*.34
  c.drawImage(art,length*.024,-height*.57,length,height)
  c.restore()
}

export function paintHillRotor(c:CanvasRenderingContext2D,art:HTMLImageElement,body:HTMLImageElement,
  x:number,y:number,scale:number,angle:number,repairs:readonly number[],
  length=scale*.185,bodyScale=scale,breadth=1.25,joining?:JoiningSail){
  const height=length*art.naturalHeight/art.naturalWidth*breadth
  c.save()
  c.translate(x,y)
  c.scale(1,.93)
  c.rotate(angle)
  c.shadowColor='#492c2352'
  c.shadowOffsetX=scale*.003
  c.shadowOffsetY=scale*.005
  c.shadowBlur=scale*.007
  for(let i=0;i<4;i++){
    const damaged=brokenSailEnds[i-1]
    sail(c,art,length,height,i===0?1:damaged+(1-damaged)*repairs[i-1])
    if(joining?.index===i-1){
      if(joining.dock>0&&joining.dock<1)missingPiece(c,art,length,height,damaged,joining.dock)
      if(joining.light>0){
        c.save();c.globalAlpha=joining.light
        c.strokeStyle='#ffe2a0';c.shadowColor='#ffbd68';c.shadowBlur=height*.6
        c.lineWidth=Math.max(1,height*.065);c.lineCap='round'
        c.beginPath();c.moveTo(length*damaged,-height*.21);c.lineTo(length*damaged,height*.18);c.stroke()
        c.restore()
      }
    }
    c.rotate(Math.PI/2)
  }
  c.restore()
  // The brass bearing is exactly the one painted into the tower.
  if(body.naturalWidth){
    const radius=.024,r=radius*bodyScale
    c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip()
    c.drawImage(body,(420/1254-radius)*body.naturalWidth,(511/1254-radius)*body.naturalHeight,
      radius*2*body.naturalWidth,radius*2*body.naturalHeight,x-r,y-r,r*2,r*2)
    c.restore()
  }
}
