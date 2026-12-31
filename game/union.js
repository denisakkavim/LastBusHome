// Warwick SU South. One continuous, multilevel interior, two independent
// stairs and a lift. Dimensions are an interpretation. See UNION-SURVEY.md.
;(()=>{
'use strict'
const {PI,abs,hypot,min,max}=Math, U=window.unionInterior={}, A=atlas
const panels=[],moving=[],stairs=[],floors=[0,1].map(()=>({blocks:[],spots:[],zones:[]}))
let lift,level=0
const exterior=A.union
const main=exterior.main
const frame={...rooms.worldPoint(main,-14,0),yaw:main.yaw}
const portals=[
  {...main,name:'Students’ Union',u:14,level:0},
  {...exterior.copper,name:'The Copper Rooms',aliases:['Copper 1','Copper 2','Bar Rouge','POP!'],u:11,level:0},
  {...exterior.duck,name:'The Dirty Duck',aliases:['Graduate','Cleverducks','Whitefields steps'],u:24.65,level:1,back:frame.yaw+PI/2},
  {...exterior.tea,name:'Curiositea',aliases:['Tea shop','Curiosi tea'],u:-12.5,level:0}
]
// Through the doors and both balconies, show the same campus as the street.
// Shift to the Atrium floor datum and omit our own external envelope. Keep
// static surroundings separate from the pedestrians and Big Screen loop.
// The west glazing is broader here than on the exterior. A small lateral
// shift keeps the screen, paths and white sail in view from both venues.
function outlook(){
  G.push(0,-1.43,7,0)
  G.box(main.x,-.213,main.z,500,.2,500,0x808941,'grass')
  for(const cell of world.cells.values()){
    const d=world.dist(cell,main)
    if(d>249)continue
    for(const model of cell.models){
      if(model.plot===exterior.south||model.plot===A.piazzaPlan.su)continue
      if(model.location){
        const p=rooms.local(hall,model.location)
        if(p.x>-31&&p.x<29&&p.z>-.35&&p.z<57)continue
      }
      const near=model.plot?.name==='Whitefields'||model.plot===A.piazzaPlan.rootes||world.dist(model.location,main)<68
      model(near?0:d<145?1:2)
    }
  }
  G.pop()
}
const hall=U.room=rooms.add({
  ...frame,name:'Students’ Union',w:52,d:56,door:2.48,doors:[],anchors:portals,
  aliases:['Warwick SU','SU South','Atrium','The Bread Oven','Terrace Bar','T Bar','TBar'],
  sound:'hall',floor:height,
  draw(){for(const f of panels)f()},
  outlook,canSeeOut:q=>q.z<23||level&&q.x>4&&q.z>22,
  outsideActors(S){
    const eye=rooms.local(hall,S.view)
    if(!hall.canSeeOut(eye))return
    G.push(0,-1.43,7,0)
    if(eye.z<24){piazza.screen(S);life.draw(S,true)}
    for(const p of cast.people){
      if(world.dist(p,S.view)>83)continue
      const z=p.x-main.x
      if(eye.z<24?z> -4:z<61)continue
      cast.person(p,world.dist(p,S.view)<35?1:2)
    }
    G.pop()
  },
  directions(q){
    if(level&&q.x<5&&q.z>=41)return 'Down the stairs to Bar Rouge, through Room 1, then out via the Atrium'
    if(level&&q.z>22)return 'Whitefields exit beside the booths · Back to the Atrium past the Graduate'
    if(level)return 'Take the Atrium stairs or the lift down to the Piazza'
    if(q.z>22)return 'Through Room 1 into the Atrium, then right past the stairs'
    return 'Piazza exit at the foot of the stairs'
  },
  animate(t){for(const f of moving)f(t)},
  prepare(){
    for(const deck of floors)deck.solids=deck.blocks.map(([x,z,w,d,yaw=0])=>({x,z,w:w/2,d:d/2,yaw}))
    select(0)
  },
  arrival(g){
    select(g.level)
    return {x:g.u,z:level?45:1.35,yaw:level?-PI/2:PI}
  },
  boundary(q,r,cam){
    const s=flight(q)
    if(s&&!cam&&abs(s.y-heightOfPlayer())>.46&&window.game?.room===hall)return true
    const front=!level&&q.x>9.5+r&&q.x<18-r||!level&&abs(q.x+12.5)<1.3-r
    const side=level&&abs(q.z-45)<1.5-r
    if(q.z<(front&&!cam?-.5:r)||q.z>56-r||q.x< -26+r||q.x>(side&&!cam?26.5:26-r))return true
    return false
  },
  walkDeck(S,q){
    const s=flight(q)
    if(s)select(s.t>.5?1:0)
    let gate,leave=false
    if(level===1&&abs(q.z-45)<1.5){
      if(q.x>23.5)gate=portals[2]
      leave=q.x>26.025
    }else if(!level&&abs(q.x+12.5)<1.3){
      if(q.z<2.55)gate=portals[3]
      leave=q.z<-.025
    }else if(!level&&q.x>9.5&&q.x<18){
      if(q.z<2.55)gate=q.x<12.5?portals[1]:portals[0]
      leave=q.z<-.025
    }
    if(gate)S.gate=gate
    S.nearDoor=gate||null
    return leave
  },
  exitMarks(){return level?[{x:25.8,z:45,name:'Whitefields'},{x:12.5,z:16.7,name:'Atrium stairs'},{x:-13.3,z:45,name:'Bar Rouge stairs'}]:[{x:12.5,z:.18,name:'Piazza exit'},{x:-12.5,z:.18,name:'Curiositea exit'}]},
  floorPlan(ctx){
    ctx.fillRect(-26,0,52,56);ctx.strokeRect(-26,0,52,56)
    for(const s of stairs){
      ctx.save();ctx.translate(s.x,s.z);ctx.rotate(Math.atan2(s.dz,s.dx))
      ctx.fillStyle='#447678';ctx.fillRect(0,-s.w/2,s.l,s.w)
      ctx.fillStyle='#95d4c7'
      for(let i=.15;i<s.l;i+=.63)ctx.fillRect(i,-s.w/2,.13,s.w)
      const end=level?s.l:0
      ctx.fillStyle=level?'#6ef5b8':'#c8dbe3'
      ctx.beginPath();ctx.moveTo(end,0);ctx.lineTo(end+(level?-1:1),-.78);ctx.lineTo(end+(level?-1:1),.78);ctx.fill()
      ctx.restore()
    }
    ctx.fillStyle='#6ef5b8'
    if(level)ctx.fillRect(25.42,43.5,.58,3)
    else ctx.fillRect(9.5,-.18,8.5,.58)
  },
  lighting(v){
    const cost=b=>(v.x-b[0])**2+(v.z-b[2])**2+4*(v.y-b[1])**2
    return [...hall.lamps].sort((a,b)=>cost(a)-cost(b)).slice(0,12)
  }
})
function select(n){
  level=n;hall.deck=n
  const deck=floors[n]
  if(deck.solids)hall.solids=deck.solids
  hall.spots=deck.spots;hall.zones=deck.zones
  hall.doors=n?[]:[14,11,-12.5]
}
function flight(q){
  for(const s of stairs){
    const x=q.x-s.x,z=q.z-s.z,t=(x*s.dx+z*s.dz)/s.l
    if(t>=0&&t<=1&&abs(z*s.dx-x*s.dz)<s.w/2)return {t,y:.12+4.5*t}
  }
}
function height(x,z){return flight({x,z})?.y??(.12+level*4.5)}
function heightOfPlayer(){return window.game?.p?.y??(.12+level*4.5)}
function block(n,...box){floors[n].blocks.push(box)}
function draw(fn){panels.push(fn)}
function wall(n,x,z,w,d,c,mat='plain',yaw=0){
  const y=n?4.62:.12,h=n?4.56:4.22
  draw(()=>G.box(x,y+h/2,z,w,h,d,c,mat,yaw))
  block(n,x,z,w,d,yaw)
}
function zone(n,x,z,w,d,name,sound){
  floors[n].zones.push({x,z,name,sound,contains:q=>abs(q.x-x)<w/2&&abs(q.z-z)<d/2})
}
function spot(n,x,z,title,text,actions,options){
  const data={x,z,title,text,actions,...options}
  floors[n].spots.push(data)
  return data
}
function stair(x,z,X,Z,w){
  const l=hypot(X-x,Z-z)
  stairs.push({x,z,w,l,dx:(X-x)/l,dz:(Z-z)/l})
}
function lamp(...l){hall.lights.push(l)}
Object.assign(U,{floors,stairs,select,liftPoint(x,z){lift={x,z}},
  lift(n){
    const S=game
    if(!lift||S.room!==hall)return
    select(n)
    Object.assign(S.p,rooms.worldPoint(hall,lift.x,lift.z),{y:.12+n*4.5,speed:0,air:0,jump:0,yaw:hall.yaw})
    S.yaw=S.p.yaw;S.pitch=-.08;S.keys.clear();S.spot=null;S.redraw=true
    S.audio?.pulse(756,741,.4,.078,'sine');S.say(n?'First floor  ·  Terrace Bar and The Dirty Duck':'Ground floor  ·  Atrium and The Copper Rooms')
    rooms.walk(S,false)
  },
  add(name,fn){
    fn({block,wall,draw,zone,spot,stair,lamp,animate:f=>moving.push(f)})
  }
})
select(0)
})()
