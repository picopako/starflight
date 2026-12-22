// Original generative score. Schedule phrases against the audio clock so
// shader compilation or a long XR frame cannot change the tempo.
export function soundtrack(){
  const ctx=new AudioContext(),bus=ctx.createGain(),master=ctx.createGain()
  const echo=ctx.createDelay(2),feedback=ctx.createGain(),soft=ctx.createBiquadFilter()
  master.gain.value=0
  master.connect(ctx.destination)
  bus.connect(master)
  echo.delayTime.value=.63
  soft.frequency.value=1850
  feedback.gain.value=.36
  bus.connect(echo).connect(soft).connect(feedback)
  feedback.connect(master);feedback.connect(echo)
  function note(hz,t,attack,duration,volume,type='sine',end=hz){
    const osc=ctx.createOscillator(),gain=ctx.createGain()
    osc.type=type
    osc.frequency.setValueAtTime(hz,t)
    osc.frequency.exponentialRampToValueAtTime(end,t+duration)
    gain.gain.setValueAtTime(.00001,t)
    gain.gain.exponentialRampToValueAtTime(volume,t+attack)
    gain.gain.exponentialRampToValueAtTime(.00001,t+duration)
    osc.connect(gain).connect(bus);osc.start(t);osc.stop(t+duration+.1)
  }
  const chords=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]]
  const hz=n=>110*2**(n/12)
  let phrase=0,next=0
  function score(){
    if(ctx.state!=='running'||document.hidden)return
    if(next<ctx.currentTime)next=ctx.currentTime+.03
    while(next<ctx.currentTime+1.8){
      const chord=chords[phrase%4]
      for(const [i,n] of chord.entries()){
        for(const detune of [.997,1.003])note(hz(n)*detune,next,1.9+i*.23,19,.051/(1+i*.63))
      }
      for(let j=0;j<4;j++){
        const key=chord[2+(j*2+phrase)%3]+(j===1?12:0)
        const t=next+[.13,2.52,4.2,6.72][j]
        note(hz(key),t,.085,6,.036)
        note(hz(key)*2.005,t,.033,2.2,.008)
      }
      next+=8.4;phrase++
    }
  }
  const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
  const samples=buffer.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  const air=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),engine=ctx.createGain()
  air.buffer=buffer;air.loop=true;engine.gain.value=0;air.connect(filter).connect(engine).connect(master);air.start()
  const bass=ctx.createOscillator(),gravity=ctx.createGain()
  bass.frequency.value=54.9;gravity.gain.value=0;bass.connect(gravity).connect(master);bass.start()
  ctx.onstatechange=score
  setInterval(score,750)
  let prev=-1
  return {
    enable(on){
      if(on){ctx.resume().then(score);score()}
      master.gain.setTargetAtTime(on?.85:0,ctx.currentTime,.09)
    },
    update(warp,near){
      const t=ctx.currentTime
      if(t-prev<.06)return
      prev=t
      engine.gain.setTargetAtTime(.54*warp,t,.18)
      filter.frequency.setTargetAtTime(135+warp*1210,t,.2)
      gravity.gain.setTargetAtTime(near*.12,t,.32)
    },
    cue(key){
      const t=ctx.currentTime+.01
      if(key==='launch')note(72,t,.14,2.35,.15,'sine',303)
      if(key==='click')note(660,t,.009,.24,.043,'sine',875)
      if(key==='touchdown')note(125,t,.023,.88,.16,'sine',40)
      if(key==='step')note(92,t,.012,.22,.065,'triangle',46)
      if(key==='unfold'){
        note(110,t,.45,4.8,.09,'sine',440)
        note(220.5,t+.35,.6,4.6,.055,'triangle',659)
        note(880,t+1.05,.25,3.4,.032,'sine',1318)
      }
      if(key==='ping')for(const [delay,f] of [[0,740],[.11,990],[1.45,1100],[1.58,830]])note(f,t+delay,.013,.26,.094)
      if(key==='arrive')for(const [i,f] of [330,494,660].entries())note(f,t+i*.17,.058,2.3,.066)
    }
  }
}
