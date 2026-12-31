// Decode the physical display without consulting its digit table.
'use strict'
const a=require('node:assert/strict')
require('./test-world')
global.game={jobs:{},time:0}
let pulses=0
game.audio={pulse:()=>pulses++}
const [pixo,other]=world.parked
const journal=pixoLog
a.equal(journal.dial(pixo),'071628')
const base=journal.dial(other)
journal.move(other,1.1,0)
a.equal(+journal.dial(other), +base+1)
a.equal(game.jobs.pixoLog,undefined)
function read(){
  const digits=Array.from({length:6},()=>[])
  const save=G.box
  G.box=(x,y)=>{
    const i=Math.round(x/.0093+2.5), dx=Math.round((x-(i-2.5)*.0093)/.00289), dy=Math.round((y+.047)/.00294)
    digits[i].push([[0,2],[1,1],[1,-1],[0,-2],[-1,-1],[-1,1],[0,0]].findIndex(([u,v])=>u===dx&&v===dy))
  }
  try{journal.draw(pixo,0)}finally{G.box=save}
  return digits.map(d=>['012345','12','01346','01236','1256','02356','023456','012','0123456','012356'].indexOf(d.sort().join(''))).join('')
}
a.equal(read(),'071628')
pixo.speed=5.4
journal.move(pixo,.92,4)
a.equal(pulses,6)
a.equal(read(),'071628')
pixo.speed=-3
journal.move(pixo,.09,0)
a.equal(read(),'071629')
game.jobs.pixoClip=4
a.ok(journal.shelf(game))
game.jobs.pixoLog.fitted=true
game.time=59
pixo.speed=6
journal.move(pixo,1,0)
a.equal(pulses,6)
a.ok(!journal.shelf(game))
for(let i=0;i<10;i++){
  game.jobs.pixoLog.miles=1000000+i*111111-71628
  a.equal(read(),String(i).repeat(6))
}
console.log('Pixo · independent LCD decode, carry, rollover, separate car, reverse and repair passed')
