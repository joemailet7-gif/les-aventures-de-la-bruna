import { asset } from './assets'
import { adventureTracks, defaultMusic, defaultMusicVolume, isMusicId, menuTrack, musicGain, musicTracks, normalizeMusicVolume } from './music'
export type AudioScene='menu'|'adventure'|'silent'
export class ForestAudio {
  private context?:AudioContext
  private volume?:GainNode
  private breeze?:GainNode
  private muted=false
  private paused=false
  private challengeMute=false
  private music=defaultMusic
  private musicVolume=defaultMusicVolume
  private scene:AudioScene='silent'
  private adventureIndex=0
  private bgm?:HTMLAudioElement
  private bgmFile=''
  private trackTimes=new Map<string,number>()
  private hidden=false
  private birdAt=0
  private stepAt=0
  constructor(muted:boolean,music=defaultMusic,musicVolume=defaultMusicVolume) {
    this.muted=muted
    this.music=isMusicId(music)?music:defaultMusic
    this.musicVolume=normalizeMusicVolume(musicVolume)
    if(typeof document!=='undefined'&&typeof document.addEventListener==='function'){
      this.hidden=Boolean(document.hidden)
      document.addEventListener('visibilitychange',()=>{
        this.hidden=Boolean(document.hidden)
        this.syncMusic()
      })
    }
  }
  start(ambient=true) {
    if (!this.context) {
      if (window.AudioContext) {
        const ctx=this.context=new AudioContext()
        const master=this.volume=ctx.createGain()
        master.gain.value=this.muted?0:.65
        master.connect(ctx.destination)
        if(ambient)this.startBreeze(ctx,master)
      }
    }
    void this.context?.resume().catch(()=>{})
    this.syncMusic()
  }
  private startBreeze(ctx:AudioContext,master:GainNode){
    const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
    const data=buffer.getChannelData(0)
    let prev=0
    for(let i=0;i<data.length;i++){
      prev=.983*prev+.017*(Math.random()*2-1)
      data[i]=prev*(.8+.18*Math.sin(i/data.length*6.28))
    }
    const air=ctx.createBufferSource()
    air.buffer=buffer
    air.loop=true
    const filter=ctx.createBiquadFilter()
    filter.type='lowpass'
    filter.frequency.value=575
    this.breeze=ctx.createGain()
    this.breeze.gain.value=.12
    air.connect(filter).connect(this.breeze).connect(master)
    air.start()
  }
  setScene(scene:AudioScene){
    if(this.scene===scene)return
    this.scene=scene
    this.syncMusic()
  }
  setMusic(id:string) {
    this.music=isMusicId(id)?id:defaultMusic
    this.syncMusic()
  }
  setMusicVolume(volume:number) {
    this.musicVolume=normalizeMusicVolume(volume)
    if(this.bgm)this.bgm.volume=this.musicGain()
    this.syncMusic()
  }
  musicGain():number{
    return musicGain(this.musicVolume,this.scene)
  }
  currentMusicFile():string|null{
    if(this.muted||this.music==='silent'||this.musicVolume<=0||this.challengeMute||this.scene==='silent'||this.hidden)return null
    if(this.music==='soundtrack')return this.scene==='menu'?menuTrack.file:adventureTracks[this.adventureIndex].file
    return musicTracks.find(track=>track.id===this.music)?.file??null
  }
  private syncMusic(){
    if(typeof Audio==='undefined')return
    const target=this.currentMusicFile()
    if(!target){
      if(this.bgm&&!this.bgm.paused){
        this.trackTimes.set(this.bgmFile,this.bgm.currentTime)
        this.bgm.pause()
      }
      return
    }
    if(!this.bgm){
      this.bgm=new Audio()
      this.bgm.preload='auto'
      this.bgm.volume=this.musicGain()
      this.bgm.addEventListener('ended',()=>{
        this.trackTimes.delete(this.bgmFile)
        if(this.music==='soundtrack'&&this.scene==='adventure'){
          this.adventureIndex=(this.adventureIndex+1)%adventureTracks.length
          this.syncMusic()
        }else if(this.bgm){
          this.bgm.currentTime=0
          void this.bgm.play().catch(()=>{})
        }
      })
    }
    if(this.bgmFile!==target){
      if(this.bgmFile&&!this.bgm.paused)this.trackTimes.set(this.bgmFile,this.bgm.currentTime)
      this.bgmFile=target
      this.bgm.src=asset(target)
      this.bgm.loop=false
      const saved=this.trackTimes.get(target)??0
      if(saved>0){
        const apply=()=>{
          if(this.bgm&&this.bgmFile===target){
            const limit=Number.isFinite(this.bgm.duration)&&this.bgm.duration>0?Math.max(0,this.bgm.duration-.5):saved
            this.bgm.currentTime=Math.min(saved,limit)
          }
        }
        this.bgm.addEventListener('loadedmetadata',apply,{once:true})
      }
    }
    this.bgm.volume=this.musicGain()
    if(this.bgm.paused)void this.bgm.play().catch(()=>{})
  }
  setMuted(muted:boolean) {
    this.muted=muted
    if(this.context && this.volume) this.volume.gain.setTargetAtTime(muted?0:.65,this.context.currentTime,.09)
    this.syncMusic()
  }
  setPaused(paused:boolean) {
    this.paused=paused
    if(this.context && this.breeze) this.breeze.gain.setTargetAtTime(paused?.034:.12,this.context.currentTime,.12)
  }
  setChallengeMute(active:boolean) {
    this.challengeMute=active
    this.syncMusic()
  }
  private note(hz:number,delay:number,duration:number,volume:number,type:OscillatorType='sine',endHz=hz) {
    if(!this.context || !this.volume || this.muted) return
    const ctx=this.context
    const t=ctx.currentTime+delay
    const osc=ctx.createOscillator()
    const gain=ctx.createGain()
    osc.type=type
    osc.frequency.setValueAtTime(hz,t)
    osc.frequency.exponentialRampToValueAtTime(endHz,t+duration)
    gain.gain.setValueAtTime(.0001,t)
    gain.gain.exponentialRampToValueAtTime(volume,t+.022)
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
    osc.connect(gain).connect(this.volume)
    osc.start(t)
    osc.stop(t+duration+.015)
  }
  private melodyNote(hz:number,delay:number,duration:number,volume:number) {
    if(!this.context)return
    const ctx=this.context,t=ctx.currentTime+delay
    const osc=ctx.createOscillator(),gain=ctx.createGain()
    osc.type='sine'
    osc.frequency.setValueAtTime(hz,t)
    gain.gain.setValueAtTime(.0001,t)
    gain.gain.exponentialRampToValueAtTime(volume,t+.022)
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t);osc.stop(t+duration+.015)
  }
  playMelody(notes:readonly number[]) {
    const frequencies=[523,659,784]
    this.start()
    notes.forEach((n,i)=>{const hz=frequencies[n];if(hz)this.melodyNote(hz,i*.38,.31,.12)})
  }
  storyPhrase(index:number){
    const phrases=[[392,494,587],[440,523,659],[392,523,784]]
    const notes=phrases[index%phrases.length]
    notes.forEach((hz,i)=>this.note(hz,i*.34,1.1,.038,'sine'))
    this.note(notes[0]/2,.04,1.8,.027,'sine')
  }
  private lockStrike(delay:number,strength:number){
    if(!this.context||!this.volume||this.muted)return
    const ctx=this.context,t=ctx.currentTime+delay
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.055),ctx.sampleRate)
    const data=buffer.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(data.length*.115))
    const contact=ctx.createBufferSource(),metal=ctx.createBiquadFilter(),tap=ctx.createGain()
    contact.buffer=buffer
    metal.type='bandpass';metal.frequency.value=2450;metal.Q.value=.75
    tap.gain.value=strength
    contact.connect(metal).connect(tap).connect(this.volume)
    contact.start(t)
    for(const [frequency,duration,weight] of [[294,.075,.42],[972,.11,.34],[1687,.165,.24],[3018,.09,.13]]){
      const ring=ctx.createOscillator(),gain=ctx.createGain()
      ring.frequency.value=frequency
      gain.gain.setValueAtTime(.0001,t)
      gain.gain.linearRampToValueAtTime(strength*weight,t+.003)
      gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
      ring.connect(gain).connect(this.volume)
      ring.start(t);ring.stop(t+duration)
    }
  }
  lockSymbol(index:number){
    const pitch=[523,587,659,784][index]
    if(!pitch)return
    this.note(pitch,0,.31,.060)
    this.note(pitch*2,.032,.23,.023)
  }
  play(kind:'step'|'talk'|'correct'|'bridge'|'chest'|'plank'|'acorn'|'lock-rattle'|'lock-open') {
    if(kind==='lock-rattle'){
      this.lockStrike(0,.18);this.lockStrike(.077,.092);this.lockStrike(.23,.115);this.lockStrike(.275,.052)
      return
    }
    if(kind==='lock-open'){
      this.lockStrike(0,.11);this.lockStrike(.12,.22)
      this.note(156,.11,.21,.068,'triangle',78)
      return
    }
    if(kind==='acorn') {
      this.note(370,0,.11,.055,'sine',172)
      return
    }
    if(kind==='plank') {
      this.note(136+Math.random()*21,0,.125,.065,'triangle',64)
      this.note(345,0,.064,.028,'sine',198)
      return
    }
    if(kind==='step') {
      this.note(100+Math.random()*65,0,.10,.035,'triangle',51)
      return
    }
    const melody={
      talk:[523,659],
      correct:[659,784,1047],
      bridge:[392,494,587,784,988,1175],
      chest:[523,659,784,1047,1319],
    }[kind]
    melody.forEach((hz,i)=>this.note(hz,i*.082,.42,.095,'sine'))
  }
  update(time:number,moving:boolean) {
    if(this.paused) return
    if(moving && time>=this.stepAt) {
      this.play('step')
      this.stepAt=time+.32
    }
    if(time>=this.birdAt) {
      this.note(1410,.02,.16,.014,'sine',1980)
      this.note(1640,.19,.21,.013,'sine',1180)
      this.birdAt=time+7+Math.random()*8
    }
  }
}
