import { mkdir, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'

const [encoder, night, woods, work] = process.argv.slice(2).map(value=>resolve(value))
const shots=[7,6,5.5,5.5,6.5,6,5.5,8]
const hz=48000, fps=24, blend=.5, duration=46.5
const count=hz*duration
const left=new Float32Array(count), right=new Float32Array(count)
const frequency=key=>440*2**((key-69)/12)
const add=(start,duration,key,gain,pan,kind)=>{
  const offset=Math.round(start*hz)
  const end=Math.min(Math.round(duration*hz),count-offset)
  const pitch=2*Math.PI*frequency(key)
  const l=Math.sqrt((1-pan)/2),r=Math.sqrt((1+pan)/2)
  for(let index=0;index<end;index++){
    const t=index/hz
    const wave=pitch*t
    const pad=kind==='pad'
    const envelope=pad?Math.min(1,t/.42)*Math.min(1,(duration-t)/.68):
      Math.min(1,t/.014)*Math.exp(-t*(kind==='bell'?2.3:3.3))*Math.min(1,(duration-t)/.22)
    const timbre=pad?.72*Math.sin(wave+.28*Math.sin(t*4.1))+.19*Math.sin(wave*2)+.085*Math.sin(wave*3.004):
      .77*Math.sin(wave)+.17*Math.sin(wave*(kind==='bell'?2.76:2.002))+.067*Math.sin(wave*3.012)
    const value=timbre*envelope*gain
    left[offset+index]+=value*l
    right[offset+index]+=value*r
  }
}

const chords=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59],
  [50,57,62,65],[41,48,53,57],[45,52,57,60],[43,50,55,62],[48,55,60,64],[41,48,53,60],
  [43,50,55,59],[48,55,60,64]]
const melodies=[[67,64,62,64],[64,69,67],[65,64,60],[62,67,71],[69,65,64],
  [67,65,69,72],[72,69,67],[71,67,74],[76,72,67,64],[69,72,76],[74,71,67],[72,67,64,60]]
for(const [bar,chord] of chords.entries()){
  const at=bar*3.86
  for(const [i,key] of chord.entries())add(at+.08,4.34,key,.033+i*.003,(i-1.5)*.26,'pad')
  for(let i=0;i<7;i++)add(at+.18+i*.51,1.04,chord[(i*3)%chord.length]+(i>3?12:0),.047,i%2?.34:-.31,'piano')
  melodies[bar].forEach((key,i)=>{
    const time=at+.44+i*.82
    add(time,1.66,key,.089,i%2?-.24:.24,'bell')
    add(time+.16,1.41,key,.018,i%2?.61:-.58,'bell')
  })
}
for(const [at,key] of [[6.2,84],[16.9,79],[21.9,88],[28.1,84],[38.4,86],[42.3,84]]){
  add(at,1.7,key,.041,.50,'bell')
  add(at+.14,1.5,key+7,.022,-.45,'bell')
}

const wave=Buffer.alloc(44+count*4)
wave.write('RIFF',0);wave.writeUInt32LE(wave.length-8,4)
wave.write('WAVEfmt ',8);wave.writeUInt32LE(16,16)
wave.writeUInt16LE(1,20);wave.writeUInt16LE(2,22)
wave.writeUInt32LE(hz,24);wave.writeUInt32LE(hz*4,28)
wave.writeUInt16LE(4,32);wave.writeUInt16LE(16,34)
wave.write('data',36);wave.writeUInt32LE(count*4,40)
for(let i=0;i<count;i++){
  const fade=Math.min(1,i/(hz*.65),(count-i)/(hz*2.1))
  wave.writeInt16LE(Math.round(31000*fade*Math.tanh(left[i]*1.8)),44+i*4)
  wave.writeInt16LE(Math.round(31000*fade*Math.tanh(right[i]*1.8)),46+i*4)
}
await mkdir(work,{recursive:true})
await mkdir('public/media',{recursive:true})
const soundtrack=join(work,'trailer.wav')
await writeFile(soundtrack,wave)

const run=options=>{
  const result=spawnSync(encoder,['-y','-hide_banner','-loglevel','error',...options],{stdio:'inherit'})
  if(result.status!==0)throw result.error??new Error('FFmpeg: '+result.status)
}
const size='960x640'
const graph=['[0:v]split=4[n0][n1][n2][n3]','[1:v]split=4[d0][d1][d2][d3]']
for(const [index,length] of shots.entries()){
  const source=(index<4?'n':'d')+(index%4)
  const cropX=index%2?'iw/2+3':'3'
  const cropY=index%4>=2?'ih/2+3':'3'
  const e='(1-cos(PI*on/'+(length*fps-1)+'))/2'
  const zoom=index===4||index===7?`1.12-.079*${e}`:`1.035+.086*${e}`
  const x=`(iw-iw/zoom)*(${index%2?.53:.43}+.09*${e})`
  const y=`(ih-ih/zoom)*(${index===2?.35:.46}+.12*${e})`
  graph.push(`[${source}]crop=iw/2-6:ih/2-6:${cropX}:${cropY},scale=1536:1024,zoompan=z='${zoom}':x='${x}':y='${y}':d=${length*fps}:s=${size}:fps=${fps},setsar=1,format=yuv420p,split=${index===0||index===7?2:3}${index>0?`[in${index}]`:''}[mid${index}]${index<7?`[out${index}]`:''}`)
  graph.push(`[mid${index}]trim=start=${index===0?0:blend}:end=${index===7?length:length-blend},setpts=PTS-STARTPTS[m${index}]`)
  if(index>0)graph.push(`[in${index}]trim=end=${blend},setpts=PTS-STARTPTS[i${index}]`)
  if(index<7)graph.push(`[out${index}]trim=start=${length-blend},setpts=PTS-STARTPTS[o${index}]`)
}
for(let i=0;i<7;i++)graph.push(`[o${i}][i${i+1}]blend=all_expr='A*(1-min(T/${blend},1))+B*min(T/${blend},1)':shortest=1[b${i}]`)
graph.push(shots.map((_,i)=>`[m${i}]${i<7?`[b${i}]`:''}`).join('')+`concat=n=15:v=1:a=0,fade=t=in:st=0:d=0.45,fade=t=out:st=45.8:d=0.7[v]`)
const script=join(work,'montatge.txt')
await writeFile(script,graph.join(';\n'))
run(['-i',night,'-i',woods,'-i',soundtrack,'-filter_complex_threads','2','-filter_complex_script',script,
  '-map','[v]','-map','2:a','-c:v','libx264','-threads','3','-preset','fast','-crf','23','-pix_fmt','yuv420p',
  '-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest','public/media/bruna-trailer.mp4'])
run(['-i',night,'-vf','crop=iw/2-6:ih/2-6:3:3','-frames:v','1','-q:v','2','public/illustrat/bruna-trailer-cartell.jpg'])
console.log('Generat public/media/bruna-trailer.mp4')
