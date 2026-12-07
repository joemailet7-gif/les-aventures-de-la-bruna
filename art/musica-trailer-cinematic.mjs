import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'

const ffmpeg=process.argv[2]??'ffmpeg'
const rate=44100, duration=42, length=duration*rate
const left=new Float32Array(length),right=new Float32Array(length)
const note=(start,hold,midi,volume,pan,voice)=>{
  const begin=Math.round(start*rate),count=Math.min(Math.round(hold*rate),length-begin)
  const omega=2*Math.PI*440*2**((midi-69)/12)
  const l=Math.sqrt((1-pan)/2),r=Math.sqrt((1+pan)/2)
  for(let sample=0;sample<count;sample++){
    const t=sample/rate,p=omega*t
    let value
    if(voice==='flu'){
      const vibrato=.13*Math.sin(t*30)*Math.min(1,t*3)
      value=(Math.sin(p+vibrato)+.23*Math.sin(p*2)+.08*Math.sin(p*3.001))
        *Math.min(1,t/.10,(hold-t)/.24)*(.85+.15*Math.sin(t*4))
    }else if(voice==='coixi'){
      value=(Math.sin(p+.25*Math.sin(t*5))+.21*Math.sin(p*2.003)+.09*Math.sin(p*3.002))
        *Math.min(1,t/.46,(hold-t)/.53)
    }else if(voice==='campana'){
      value=(.85*Math.sin(p)+.24*Math.sin(2.742*p)*Math.exp(-t*5.2)+.11*Math.sin(5.4*p))
        *Math.min(1,t/.008)*Math.exp(-3.35*t)*Math.min(1,(hold-t)/.12)
    }else{
      value=(.85*Math.sin(p)+.36*Math.sin(p*2.004)*Math.exp(-t*6)+.12*Math.sin(p*3))
        *Math.min(1,t/.011)*Math.exp(-4.15*t)*Math.min(1,(hold-t)/.13)
    }
    left[begin+sample]+=value*volume*l
    right[begin+sample]+=value*volume*r
  }
}

const chords=[
  [50,57,62,65],[46,53,57,62],[48,55,60,64],[45,52,57,64],
  [50,57,62,65],[47,54,59,62],[43,50,55,62],[45,52,57,61],
  [50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,64],
  [50,57,62,66],[48,55,60,64],[43,50,55,62],[45,52,57,61],
  [47,54,59,62],[43,50,55,62],[50,57,62,66],[45,52,57,61],[50,57,62,66],
]
const melody=[
  [[0,69],[2,65],[4,62]],[[0,65],[3,69]],[[1,67],[3,64],[4,67]],[[0,69]],
  [[0,74],[3,72]],[[0,71],[2,69],[4,66]],[[0,67],[3,71]],[[0,73],[3,69]],
  [[0,74],[2,69],[4,66]],[[0,71],[3,74]],[[0,67],[3,69]],[[0,76],[3,73]],
  [[0,74],[2,78],[3,81],[5,78]],[[0,79],[2,76],[4,72]],[[0,71],[2,67],[4,71]],[[0,73],[2,76],[3,81]],
  [[0,78],[3,74]],[[0,71],[3,74]],[[0,81],[3,78]],[[0,76],[3,73]],[[0,74]],
]
for(const [i,chord] of chords.entries()){
  const start=i*2, open=i>=4, fast=i>=12&&i<=15
  chord.forEach((key,j)=>note(start+.035*j,2.55,key-(j===0?12:0),open?.048:.031,(j-1.5)*.24,'coixi'))
  for(const step of fast?[0,1,2,3,4,5]:[0,2,3,5]){
    const pitch=chord[[0,2,1,3,2,3][step]]+(step%2===0?0:12)
    note(start+step/3,.83,pitch,fast?.094:.064,step%2?.37:-.38,'pizz')
  }
  melody[i].forEach(([step,key],j)=>{
    const t=start+step/3
    const next=melody[i][j+1]?.[0]??6
    if(open)note(t,Math.min(i===20?1.92:1.15,(next-step)/3+.11),key,.075,-.13,'flu')
    note(t,1.28,key,open?.051:.094,.20,'campana')
    note(t+.16,1.05,key,.015,.55,'campana')
  })
}
for(const [at,key] of [[7.34,86],[15.26,83],[23.74,90],[31.77,86],[36.63,93]]){
  note(at,1.88,key,.068,.30,'campana')
  note(at+.115,1.6,key-5,.036,-.27,'campana')
}

const wave=Buffer.alloc(44+length*4)
wave.write('RIFF',0);wave.writeUInt32LE(wave.length-8,4)
wave.write('WAVEfmt ',8);wave.writeUInt32LE(16,16)
wave.writeUInt16LE(1,20);wave.writeUInt16LE(2,22)
wave.writeUInt32LE(rate,24);wave.writeUInt32LE(rate*4,28)
wave.writeUInt16LE(4,32);wave.writeUInt16LE(16,34)
wave.write('data',36);wave.writeUInt32LE(length*4,40)
for(let i=0;i<length;i++){
  const fade=Math.min(1,i/(rate*.44),(length-i)/(rate*1.86))
  wave.writeInt16LE(Math.round(30500*fade*Math.tanh(left[i]*1.62)),44+i*4)
  wave.writeInt16LE(Math.round(30500*fade*Math.tanh(right[i]*1.62)),46+i*4)
}

mkdirSync('public/media',{recursive:true})
const output='public/media/bruna-promo.mp3'
const result=spawnSync(ffmpeg,['-y','-hide_banner','-loglevel','error','-f','wav','-i','-',
  '-codec:a','libmp3lame','-b:a','112k',output],{input:wave,stdio:['pipe','inherit','inherit']})
if(result.status!==0)throw result.error??new Error(`No s’ha pogut escriure ${output}`)
