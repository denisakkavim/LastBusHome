// Probe the little three-cylinder engine that drives both the in-car
// key and the two turns in the field recorder. No microphone or speaker.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
global.game={}
require('../game/sound')
function take(){
  const rows=[]
  const pulse=()=>assert.fail('The Pixo cue fell back to an oscillator')
  pulse.wave=(samples,offset)=>rows.push({samples,offset})
  game.audio.cue('car',pulse,G.rand(1))
  return rows
}
const first=take(),repeat=take()
assert.deepEqual(first.map(r=>r.offset),[0,1.01])
const rate=24000
const db=(samples,a,b)=>{
  const s=samples.subarray(a*rate,b*rate)
  return 10*Math.log10(s.reduce((sum,x)=>sum+x*x,0)/s.length)
}
for(const [i,{samples,offset}] of first.entries()){
  assert.equal(samples,repeat[i].samples,'Repeated key turn should reuse the same clip')
  assert(samples instanceof Float32Array)
  assert(samples.length/rate+offset<=(i?2.49:1.01))
  assert(samples.every(t=>Number.isFinite(t)&&Math.abs(t)<.55))
  assert(Math.abs(samples[0])<.001&&Math.abs(samples.at(-1))<.001)
  const cranking=db(samples,.16,.49)
  assert(cranking>-48&&cranking<-16,'Cranking level')
  const tail=db(samples,.73,.85)
  if(i)assert(tail>-38&&db(samples,.93,1.12)>-38,'Motor runs after the second attempt')
  else assert(tail<cranking-18,'The first attempt should die away')
  console.log(i?'Running':'First click',samples.length,'samples · crank',cranking.toFixed(1),'dBFS, tail',tail.toFixed(1))
}
