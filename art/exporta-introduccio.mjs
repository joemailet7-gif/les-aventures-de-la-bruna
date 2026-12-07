import { spawnSync } from 'node:child_process'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const encoder=process.argv[2]
if(!encoder)throw new Error('Cal indicar el camí a FFmpeg.')
const fps=24, dissolve=10
const shots=[
  {start:8,frames:96},   // La Bruna llegeix.
  {start:322,frames:60}, // S'adorm amb el llibre.
  {start:440,frames:66}, // El bosc surt de les pàgines.
  {file:'art/trailer/bruna-entra-al-llibre.webp',frames:60,zoom:'1.015+.095*on/59'},
  {file:'public/illustrat/promo-riu.webp',frames:84,zoom:'1.10-.064*on/83'},
  {file:'public/illustrat/promo-cuques.webp',frames:96,zoom:'1.035+.065*on/95'},
  {file:'public/illustrat/promo-llac.webp',frames:120,zoom:'1.11-.078*on/119'},
]
const frames=shots.reduce((total,shot)=>total+shot.frames,0)-dissolve*(shots.length-1)
const duration=frames/fps
const inputs=['-i','public/media/bruna-trailer.mp4',
  ...shots.filter(shot=>shot.file).flatMap(({file})=>['-i',file]),
  '-i','public/media/bruna-promo.mp3']
const graph=['[0:v]split=3[reading][sleep][dream]']
const videoSources=['reading','sleep','dream']

for(const [i,shot] of shots.entries()){
  const first=i===0,last=i===shots.length-1
  const filter=shot.file
    ?`[${i-2}:v]scale=1536:864:force_original_aspect_ratio=increase,crop=1536:864,zoompan=z='${shot.zoom}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=${shot.frames}:s=960x540:fps=${fps}`
    :`[${videoSources[i]}]trim=start_frame=${shot.start}:end_frame=${shot.start+shot.frames},crop=960:540:0:62,setpts=PTS-STARTPTS`
  graph.push(filter+`,setsar=1,format=yuv420p,split=${first||last?2:3}${first?'':`[in${i}]`}[mid${i}]${last?'':`[out${i}]`}`)
  graph.push(`[mid${i}]trim=start_frame=${first?0:dissolve}:end_frame=${last?shot.frames:shot.frames-dissolve},setpts=PTS-STARTPTS[m${i}]`)
  if(!first)graph.push(`[in${i}]trim=end_frame=${dissolve},setpts=PTS-STARTPTS[i${i}]`)
  if(!last)graph.push(`[out${i}]trim=start_frame=${shot.frames-dissolve},setpts=PTS-STARTPTS[o${i}]`)
}
for(let i=0;i<shots.length-1;i++){
  graph.push(`[o${i}][i${i+1}]blend=all_expr='A*(1-min(T/${dissolve/fps},1))+B*min(T/${dissolve/fps},1)':shortest=1[b${i}]`)
}
graph.push(shots.map((_,i)=>`[m${i}]${i<shots.length-1?`[b${i}]`:''}`).join('')+
  `concat=n=${shots.length*2-1}:v=1:a=0,fade=t=in:d=0.34[v]`)

const folder=await mkdtemp(join(tmpdir(),'bruna-intro-'))
const filters=join(folder,'muntatge.txt')
await writeFile(filters,graph.join(';\n'))
const result=spawnSync(encoder,['-y','-hide_banner','-loglevel','error',...inputs,
  '-filter_complex_threads','2','-filter_complex_script',filters,'-map','[v]','-map',String(shots.filter(shot=>shot.file).length+1)+':a',
  '-af',`afade=t=in:d=0.45,afade=t=out:st=${duration-1.7}:d=1.7`,
  '-t',String(duration),'-c:v','libx264','-threads','3','-preset','fast','-crf','22','-pix_fmt','yuv420p',
  '-c:a','aac','-b:a','112k','-movflags','+faststart','public/media/bruna-introduccio.mp4'],{stdio:'inherit'})
if(result.status!==0)throw result.error??new Error('FFmpeg: '+result.status)
