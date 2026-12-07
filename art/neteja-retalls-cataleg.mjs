import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const [input,output,ffmpeg]=process.argv.slice(2)

function convert(args,pixels){
  const r=spawnSync(ffmpeg,['-v','error',...args],{input:pixels,maxBuffer:8*1024*1024})
  if(r.error||r.status!==0)throw r.error??Error(r.stderr.toString())
  return r.stdout
}

function separate(rgba,width,height){
  // Find opaque shapes first, so weak excursions do not join different sprites.
  const group=new Uint16Array(width*height)
  const queue=new Int32Array(group.length)
  const islands=[]
  for(let start=0;start<group.length;start++){
    if(group[start]||rgba[start*4+3]<112)continue
    const id=islands.length+1
    let count=1,minX=width,minY=height,maxX=-1,maxY=-1
    queue[0]=start
    group[start]=id
    for(let i=0;i<count;i++){
      const at=queue[i]
      const x=at%width,y=Math.floor(at/width)
      minX=Math.min(x,minX);maxX=Math.max(x,maxX)
      minY=Math.min(y,minY);maxY=Math.max(y,maxY)
      for(const next of [x>0?at-1:-1,x<width-1?at+1:-1,y>0?at-width:-1,y<height-1?at+width:-1]){
        if(next<0||group[next]||rgba[next*4+3]<112)continue
        group[next]=id
        queue[count++]=next
      }
    }
    islands.push({id,count,minX,maxX,minY,maxY})
  }
  if(!islands.length)throw Error('No s’ha trobat cap producte al retall.')
  islands.sort((a,b)=>b.count-a.count)
  const main=islands[0]
  const retained=new Set([main.id])
  for(const item of islands.slice(1)){
    const nearEdge=item.minX<8||item.minY<8||item.maxX>=width-8||item.maxY>=height-8
    const withinMain=item.maxX>=main.minX-24&&item.minX<=main.maxX+24&&item.maxY>=main.minY-24&&item.minY<=main.maxY+24
    if(item.count>main.count*.10||(!nearEdge&&withinMain&&item.count>Math.max(90,main.count*.022)))retained.add(item.id)
  }

  const allowed=new Uint8Array(group.length)
  let left=width,top=height,right=-1,bottom=-1
  for(let p=0;p<group.length;p++){
    if(!retained.has(group[p]))continue
    const x=p%width,y=Math.floor(p/width)
    left=Math.min(left,x);right=Math.max(right,x)
    top=Math.min(top,y);bottom=Math.max(bottom,y)
    for(let row=Math.max(0,y-2);row<=Math.min(height-1,y+2);row++){
      allowed.fill(1,row*width+Math.max(0,x-2),row*width+Math.min(width,x+3))
    }
  }
  const w=right-left+13,h=bottom-top+13
  const clean=Buffer.alloc(w*h*4)
  for(let y=Math.max(0,top-2);y<=Math.min(height-1,bottom+2);y++){
    for(let x=Math.max(0,left-2);x<=Math.min(width-1,right+2);x++){
      const p=y*width+x
      if(allowed[p]&&rgba[p*4+3]>=12)rgba.copy(clean,((y-top+6)*w+x-left+6)*4,p*4,p*4+4)
    }
  }
  return {clean,w,h}
}

for(const file of readdirSync(input).filter(name=>name.startsWith('shop-')&&name.endsWith('.png'))){
  const source=join(input,file)
  const png=readFileSync(source)
  const width=png.readUInt32BE(16),height=png.readUInt32BE(20)
  const raster=convert(['-i',source,'-frames:v','1','-pix_fmt','rgba','-f','rawvideo','pipe:1'])
  const {clean,w,h}=separate(raster,width,height)
  convert(['-y','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-i','pipe:0','-frames:v','1','-c:v','libwebp','-quality','89',join(output,file.replace(/\.png$/,'.webp'))],clean)
}
