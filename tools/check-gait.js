// node tools/check-gait.js
// Read the instanced sole after the full pose and all transforms. A high
// ankle alone says nothing about whether the heel went through the ground.
'use strict'
const assert=require('node:assert/strict')
require('./test-world')
const {PI,abs,min,max,hypot,atan2}=Math
const at={x:0,y:0,z:0,yaw:0}
const jo={...at,player:true,seed:18}
function pose(p,lod=0){
  G.begin()
  cast.person(Object.freeze(p),lod)
  return G.end()
}
function low(batch,index){
  const v=G.meshes.trainer
  let floor=Infinity
  for(let j=0;j<v.length;j+=6){
    floor=min(floor,batch[index+13]+v[j]*batch[index+1]+v[j+1]*batch[index+5]+v[j+2]*batch[index+9])
  }
  return floor
}
function stride(speed){
  // One turn of p.phase, using the same distance as core.js on dry land.
  const metres=1.55+.25*max(0,speed-2)
  let worst=0,clearance=0,contact=0,slide=0,prev=null,landing=[]
  for(let i=0;i<=360;i++){
    const b=pose({...jo,z:-i*metres/360,phase:i*PI/180,speed})
    const m=b.trainer,feet=[low(m,16),low(m,48)]
    clearance=max(clearance,min(...feet))
    for(const y of feet)assert(y>-.004,'Lost a sole below the kerb at '+i)
    if(prev&&prev.y>.005&&feet[1]<=.005)landing.push(i)
    const plant=feet[1]<.005&&abs(atan2(-m[57],m[53]/.263))<.028
    if(plant){
      contact++
      if(prev?.plant)slide+=abs(m[62]-prev.z)
    }
    prev={plant,z:m[62],y:feet[1]}
    // Body scale cannot silently stretch a leg to make a stride possible.
    for(const a of [b.cutJeans,b.cutCalf])for(const j of [4,20]){
      worst=max(worst,abs(hypot(a[j],a[j+1],a[j+2])-.425))
    }
  }
  assert(worst<.003,'Leg changed length by '+worst+' metres at '+speed)
  assert(contact>40&&slide<.006,'Sliding through contact at '+speed)
  assert(landing.length===1&&abs(landing[0]-266.4)<8,'Audible footstep out of sync at '+speed)
  if(speed<2.3)assert(clearance<.005,'Both feet left the ground while walking')
  if(speed>5)assert(clearance>.054,'A sprint must have a flight phase')
  return {speed,landing:landing[0],slideMM:+(slide*1000).toFixed(2),riseMM:Math.round(clearance*1000)}
}
console.table([1.55,2.2,3.04,4.5,6.45].map(stride))

// Try the seats in all levels of detail, including a sleeping passenger
// and instructions to hold conflicting outdoor props. The seats stand on
// the floor at zero and the upper face of a cushion is 44.2 cm above it.
let riders=0
for(const [seed,role] of [[65,'Ruth'],[31,'Dev'],[24,'Immy'],[57,'Mal'],
    ...Array.from({length:36},(_,i)=>[i])])for(const turn of [-1.15,0,1.15]){
  let awake
  for(const doze of [0,1])for(let lod=0;lod<=2;lod++){
    const b=pose({...at,seed,role,turn,doze,seated:true,speed:5,umbrella:true,prop:'suitcase'},lod)
    let parts=0
    for(const m of Object.values(b)){
      assert(m.every(Number.isFinite),'Invalid rider transform')
      parts+=m.length/16
    }
    assert(parts>0&&parts<=[160,45,10][lod],'Rider part budget')
    assert(!b.bookBag&&!b.ruck&&!b.canopy,'Brought outdoor props onto the bus')
    if(!lod){
      const head=role?b['portrait'+role]:b.face
      assert(abs(atan2(-head[8],head[10])-turn)<.12,'Looked across the wrong aisle')
      assert(head[13]>1.09&&head[13]<1.31,'Head above the seat')
      const pitch=atan2(-head[9],hypot(head[8],head[10]))
      if(!doze)awake=pitch
      else assert(awake-pitch>.34,'No nod when dozing')
      for(const i of [0,16]){
        assert(abs(b.cutJeans[i+13]-.525)<.012,'Thigh off cushion')
        assert(abs(b.cutJeans[i+6])>.34,'Knee must come forward')
        assert(abs(low(b.trainer,2*i+16))<.003,'Trainer off deck')
      }
    }
    riders++
  }
}
console.log(riders+' passenger poses matched floor, knees, head turn and budgets')

// A prop should inherit both rotations of a wave before the model
// recorder unwinds them. A callback in the wrong place still runs once,
// but the object stays down by the pocket while the hand moves away.
for(const hail of [.2,.54,1]){
  let count=0
  const b=pose({...at,hail,staff:true,seed:25,grip(x,y,z){
    count++
    G.panel(x,y,z,.11,.09,0xfffcee,'plain')
  }})
  assert.equal(count,1,'Expected one attachment to the right hand')
  assert.deepEqual(b.sign.slice(12,15),b.palm.slice(-4,-1),'Lost the prop under a raised hand')
}

// Count labels and held objects independently of part totals. The first
// wet rota weighed the same as ten missing umbrella tips.
for(const [role,seed,prop,label] of [
  ['Dev',31,null],['Dev',31,'cups'],['Ruth',65,'notice','ROOM TO LET'],
  ['Ruth',65,'rota','STAFF ROTA'],['Mal',57,'flask','LOWER AVE'],['Immy',24,'ticket','COVENTRY']
]){
  for(const umbrella of role==='Ruth'?[false,true]:[false]){
    const lens={x:.4,y:1.46,z:-1.53}
    const b=pose({...at,role,seed,social:true,rest:1,lens,prop,umbrella})
    if(label){
      const signs=b.sign||[],names=[]
      for(let i=15;i<signs.length;i+=16)names.push(G.labels[Math.floor(signs[i]/32)][0])
      assert(names.includes(label),'Missing '+label+' in '+role+' close-up')
    }
    if(prop==='cups')assert.equal(b.cupGrip.length,8*16,'Both hands around their own cup')
    if(!prop)assert.equal(b.chippy.length,16,'One bag at the chip shop')
    if(umbrella)assert(b.canopy&&b.canopy[13]>2.04,'Lift umbrella to meet Jo')
    for(const m of Object.values(b))assert(m.every(Number.isFinite),'Invalid '+role+' portrait transform')
  }
}
console.log('3 raised hands and 8 story portraits checked')
