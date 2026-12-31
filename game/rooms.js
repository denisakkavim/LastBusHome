/* Buildings with a front door. The pub shares the pavement mesh. For other
   rooms the threshold joins two scenes, retaining metric world coordinates. */
(() => {
'use strict';
const {sin,cos,hypot,abs,PI,max,min}=Math,all=[],gates=[];
function worldPoint(a,x,z){return {x:a.x+x*cos(a.yaw)-z*sin(a.yaw),z:a.z+x*sin(a.yaw)+z*cos(a.yaw)}}
function local(a,p){
  const x=p.x-a.x,z=p.z-a.z;
  return {x:x*cos(a.yaw)+z*sin(a.yaw),z:z*cos(a.yaw)-x*sin(a.yaw)}
}
const norm=s=>s.toLowerCase().replace(/[’' .]/g,'').replace(/^the/,'');
function add(spec){
  let a={door:2.3,doors:[0],blocks:[],lights:[],spots:[],zones:[],aliases:[],anchors:[],yaw:0,floor:()=>.12,...spec};
  all.push(a);
  for(let gate of [...a.doors.map(u=>({...worldPoint(a,u,0),u,yaw:a.yaw,name:a.name})),...a.anchors]){
    gate.room=a;gate.u??=0;gates.push(gate);
    let p=atlas.pois.find(p=>norm(p.name)===norm(gate.name));
    if(!p){p={name:gate.name,area:a.z> -660?'Leamington':a.z< -4900?'Coventry':'Warwick',kind:'landmark'};atlas.pois.push(p)}
    if(!p.entry)Object.assign(p,worldPoint(gate,0,-1.9),{yaw:gate.yaw+PI,entry:true,aliases:(gate.aliases||a.aliases).join(' ')});
    gate.pin=p
  }
  return a
}
function setup(){
  for(let a of all){
    const w=a.w/2,d=a.d;
    a.solids=a.blocks.map(([x,z,w,d,yaw=0])=>({x,z,w:w/2,d:d/2,yaw}));
    a.lamps=a.lights.map(([x,y,z,n])=>{let p=worldPoint(a,x,z);return [p.x,y,p.z,n]});
    a.prepare?.();
    if(!a.seamless)continue;
    function solid(x,z,w,d,yaw=0){
      const p=worldPoint(a,x,z);world.addBlock(p.x,p.z,w,d,a.yaw+yaw)
    }
    for(let b of a.blocks)solid(...b);
    for(let k of [-1,1])solid(k*w,d/2,.22,d);
    solid(0,d,a.w,.22);
    let edge=-w;
    for(let u of [...a.doors,w+a.door/2]){
      const end=u-a.door/2;
      solid((end+edge)/2,0,end-edge,.28);
      edge=u+a.door/2
    }
    const mid=worldPoint(a,0,d/2);
    world.feature(mid.x,mid.z,hypot(d,a.w)/2,lod=>{if(lod===0)drawLocal(a,()=>a.draw(0))})
  }
}
function drawLocal(a,fn){G.push(a.x,0,a.z,a.yaw);fn();G.pop()}
function groups(a){
  if(!a.group){G.begin();drawLocal(a,()=>a.draw(0));a.group=G.end()}
  if(a.outlook&&a.canSeeOut?.(local(a,game.view))){
    if(!a.outside){G.begin();a.outlook();a.outside=G.end()}
    return [a.outside,a.group]
  }
  return [a.group]
}
function actors(S){
  for(const a of all)if(a.animate&&(S.room===a||!S.room&&a.seamless&&world.dist(a,S.p)<40)){
    drawLocal(a,()=>a.animate(S.time))
    if(S.room===a)a.outsideActors?.(S)
  }
}
function wall(a,x,z,r,cam=false){
  let p=local(a,{x,z});
  if(a.boundary){if(a.boundary(p,r,cam))return true}
  else if(abs(p.x)>a.w/2-r||p.z>a.d-r||p.z<r&&(cam||!a.doors.some(u=>abs(p.x-u)<a.door/2-r)))return true;
  for(let b of a.solids){
    let q=local(b,p);if(abs(q.x)<b.w+r&&abs(q.z)<b.d+r)return true
  }
  return false
}
function reset(S){
  Object.assign(S,{room:null,gate:null,spot:null,nearDoor:null,zone:null,redraw:true})
}
function enter(S,g,auto=false){
  let a=g.room;
  S.p.air=S.p.jump=0;S.p.onBridge=false;S.room=a;S.gate=g;S.nearDoor=null;S.nearCar=S.nearStop=S.near=null;
  S.take=0;S.canRecord=false;S.pitch=S.first?-.065:-.15;S.redraw=true;
  if(!(a.seamless&&auto)){
    const door=a.arrival?.(g)||{x:g.u,z:1.35,yaw:PI};
    S.yaw=a.yaw+door.yaw;
    Object.assign(S.p,worldPoint(a,door.x,door.z),{yaw:S.yaw,bearing:S.yaw,y:a.floor(door.x,door.z),umbrella:false})
  }
  S.say(a.name+'  ·  V changes view',2.3);
  S.audio?.pulse(362,153,.25,.098,'noise');
  S.visits??=[];if(!S.visits.includes(a.name))S.visits.push(a.name);
  if(!S.discovered.includes(g.pin.name))S.discovered.push(g.pin.name)
}
function street(S){
  const g=S.gate;
  for(let r of [1.9,1.2,2.65,3.35])for(let u of [0,1,-1,2,-2]){
    let p=worldPoint(g,u,-r);
    if(!world.blocked(p.x,p.z,.26))return {...p,yaw:g.yaw}
  }
  return {...atlas.start,yaw:PI}
}
function leave(S,auto=false){
  const point=S.gate.upper||street(S),keep=S.room.seamless&&auto;
  S.p.onBridge=!!S.gate.upper;
  reset(S);
  if(!keep){
    Object.assign(S.p,point,{y:point.y??world.surface(point.x,point.z),speed:0});S.yaw=point.yaw
  }
  S.pitch=S.first?-.05:-.12;S.say('Back outside',1)
}
function walk(S,forward){
  S.nearDoor=null;S.spot=null;
  const p=S.p;
  if(!S.room){
    let best=3.25;
    for(let g of gates){
      const d=world.dist(g,p);if(d>best)continue;
      let q=local(g,p);
      if(q.z>.7&&!g.room.seamless)continue;
      if(abs(q.x)<g.room.door/2-.18&&
        (g.room.seamless?q.z>.015:forward&&q.z> -1.02&&cos(S.yaw-g.yaw)<-.52)){
          enter(S,g,true);break
      }
      best=d;S.nearDoor=g
    }
  }
  if(!S.room)return;
  const a=S.room,q=local(a,p);
  if(a.walkDeck?a.walkDeck(S,q):q.z<-.025){leave(S,true);return}
  S.zone=a.zones.find(o=>o.contains?o.contains(q):world.dist(q,o)<o.r);
  if(!a.walkDeck)S.nearDoor=a.doors.some(u=>hypot(q.x-u,q.z)<2.65)?S.gate:null;
  let near=2.65;
  for(let o of a.spots){
    let d=world.dist(q,o);
    if(d<near&&d<(o.radius??near)){S.spot=o;near=d}
  }
  return a.floor(q.x,q.z)
}
function use(S){
  if(S.room){
    if(S.nearDoor)leave(S);else if(S.spot)inspect(S);else S.say(S.room.directions?.(local(S.room,S.p))||'Follow the green door on the plan to leave',4);
  }else if(S.nearDoor)enter(S,S.nearDoor)
}
function inspect(S){
  const a=S.room,o=S.spot;if(!o)return S.say('Approach a gold spot on the plan');
  S.finds??=[];let key=a.name+'/'+o.title;
  if(!S.finds.includes(key))S.finds.push(key);
  S.ui.card('souvenir',S.zone?.name||a.name,o.title,'<p>'+o.text+'</p>',o.actions||[['Put it back']]);
  S.audio?.click();S.save?.()
}
function plan(S,ctx){
  const a=S.room,p=local(a,S.p),w=ctx.canvas.width,k=w/min(38,max(18,a.w+3));
  ctx.fillStyle='#132e35';ctx.fillRect(0,0,w,w);ctx.save();ctx.translate(w/2,w/2);
  ctx.rotate(a.yaw-S.yaw);ctx.scale(k,k);ctx.translate(-p.x,-p.z);
  ctx.fillStyle='#355255';ctx.strokeStyle='#9aa79d';ctx.lineWidth=.17;
  if(a.floorPlan)a.floorPlan(ctx);
  else{
    ctx.fillRect(-a.w/2,0,a.w,a.d);
    ctx.strokeRect(-a.w/2,0,a.w,a.d)
  }
  ctx.fillStyle='#1f3c42';
  for(let b of a.solids){ctx.save();ctx.translate(b.x,b.z);ctx.rotate(b.yaw);ctx.fillRect(-b.w,-b.d,2*b.w,2*b.d);ctx.restore()}
  ctx.fillStyle='#6ef5b8';for(let d of a.doors)ctx.fillRect(d-a.door/2,-.34,a.door,.69);
  for(let o of a.spots){
    if(o.radius&&world.dist(p,o)>=(o.visibleRadius??o.radius))continue;
    ctx.fillStyle=S.finds?.includes(a.name+'/'+o.title)?'#8baeaa':'#ffce72';
    ctx.beginPath();ctx.arc(o.x,o.z,8/k,0,PI*2);ctx.fill()
  }
  ctx.restore();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(w/2,w/2-18);
  for(let [x,z] of [[13,12],[0,7],[-13,12]])ctx.lineTo(w/2+x,w/2+z);
  ctx.fill()
}
function view(S,v){
  const a=S.room||all.find(a=>a.seamless&&world.dist(a,v)<27);
  if(!a)return;
  if(S.room&&!S.room.openAir){v.rain=0;v.indoor=a.seamless?.76:1}
  v.lights=a.lighting?a.lighting(v):[...a.lamps,...(v.lights||[])].slice(0,12)
}
window.rooms={add,all,gates,setup,local,worldPoint,wall,groups,actors,reset,walk,street,inspect,use,plan,view};
})();
