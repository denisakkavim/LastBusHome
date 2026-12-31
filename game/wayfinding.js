/* Screen-space furniture attached to the actual playable thresholds. */
(() => {
'use strict'
const S=game, {cos,sin,abs,min,max,hypot,tan}=Math;
const plane=document.createElement('canvas'),ctx=plane.getContext('2d');
plane.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';
plane.id='thresholds';S.$('hud').prepend(plane);
function project(v,p,y){
  const dx=p.x-v.x,dz=p.z-v.z,h=y-v.y;
  const along=dx*sin(v.yaw)-dz*cos(v.yaw),depth=along*cos(v.pitch)+h*sin(v.pitch);
  if(depth<.5)return;
  const scale=innerHeight/(2*tan(v.fov/2)*depth);
  const x=innerWidth/2+(dx*cos(v.yaw)+dz*sin(v.yaw))*scale,
    z=innerHeight/2-(h*cos(v.pitch)-along*sin(v.pitch))*scale;
  if(x<20||x>innerWidth-20||z<30||z>innerHeight-36)return;
  return [x,z]
}
function visible(v,g,d){
  if(rooms.local(g,v).z>.3)return false;
  if(d<4)return true;
  for(let i=1.1;i<d-1.1;i+=1.21)if(world.blocked(v.x+(g.x-v.x)*i/d,v.z+(g.z-v.z)*i/d,.02))return false;
  return true
}
function icon(x,y,size,door,label,done){
  const mint='#87f2cb',gold='#ffd377',color=door?mint:done?'#cad7ce':gold;
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle='#0a2027ed';ctx.strokeStyle=color;
  ctx.lineWidth=1.7;ctx.lineCap='round';ctx.lineJoin='round';
  if(label){
    ctx.font='bold 13px "Avenir Next", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const w=ctx.measureText(label).width+22,cx=max(w/2+12-x,min(0,innerWidth-12-x-w/2));
    ctx.beginPath();ctx.roundRect(cx-w/2,-size-35,w,26,4);ctx.fill();
    ctx.fillStyle='#fff5dd';ctx.fillText(label,cx,-size-21);ctx.fillStyle='#0a2027ed'
  }
  ctx.beginPath();ctx.arc(0,0,size,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.scale(size/14,size/14);ctx.lineWidth=1.85;
  ctx.beginPath();
  if(door){
    ctx.moveTo(1,-4.5);ctx.lineTo(1,-7);ctx.lineTo(-6,-7);ctx.lineTo(-6,7);ctx.lineTo(1,7);ctx.lineTo(1,4.5);
    ctx.moveTo(-1,0);ctx.lineTo(7,0);ctx.moveTo(4,-3);ctx.lineTo(7,0);ctx.lineTo(4,3)
  }else if(done){
    ctx.moveTo(-6,0);ctx.lineTo(-2,4);ctx.lineTo(6,-5)
  }else{
    ctx.arc(0,-4,3.9,0,Math.PI*2);ctx.moveTo(-6,7);ctx.quadraticCurveTo(0,-2,6,7)
  }
  ctx.stroke();ctx.fillStyle=color;
  ctx.beginPath();ctx.moveTo(-4,18);ctx.lineTo(4,18);ctx.lineTo(0,23);ctx.fill();
  ctx.restore()
}
function paint(v){
  const k=min(devicePixelRatio||1,2),w=Math.round(innerWidth*k),h=Math.round(innerHeight*k)
  if(w!==plane.width||h!==plane.height){plane.width=w;plane.height=h;ctx.setTransform(k,0,0,k,0,0)}
  ctx.clearRect(0,0,innerWidth,innerHeight);S.markerCount=0;
  if(S.aisle?.active||S.episode||S.menu||S.panel||S.portrait||S.photo||S.$('hud').hidden)return;
  const a=S.room,list=[];
  function point(p,y,door,name,done=false){
    // At a walk-through entrance the camera can still be on the pavement.
    // Don't project the exit behind Jo onto the bar in front of her.
    if(door&&a?.seamless&&(p.x-S.p.x)*sin(v.yaw)-(p.z-S.p.z)*cos(v.yaw)<0)return;
    const d=world.dist(p,v);if(d>(a?32:56)||d<1.12)return;
    const xy=project(v,p,y);
    if(!xy||!a&&!S.p.onBridge&&!visible(v,p,d))return;
    if(a)for(let t=.55;t<d-1.25;t+=.25){
      if(rooms.wall(a,v.x+(p.x-v.x)*t/d,v.z+(p.z-v.z)*t/d,.01))return
    }
    list.push({p,d,xy,door,name,done})
  }
  if(!a){
    if(S.p.onBridge)for(const g of S.bridge.doors)point(g.mark,7.4,true,g.name);
    else for(let g of rooms.gates)point(g,(atlas.union?.level?.(g.x,g.z)??0)+2.15,true,g.name)
  }else{
    for(const m of a.exitMarks?.()||a.doors.map(x=>({x,z:.18})))
      point(rooms.worldPoint(a,m.x,m.z),a.floor(m.x,m.z)+2.04,true,m.name||'Exit');
    const here=rooms.local(a,S.p);
    for(let spot of a.spots){
      if(spot.radius&&world.dist(here,spot)>=(spot.visibleRadius??spot.radius))continue;
      point(rooms.worldPoint(a,spot.x,spot.z),a.floor(spot.x,spot.z)+1.57,false,spot.title,S.finds?.includes(a.name+'/'+spot.title))
    }
  }
  const drawn=[];let text=false;
  for(let o of list.sort((a,b)=>a.d-b.d)){
    const [x,y]=o.xy;
    if(drawn.some(p=>hypot(x-p[0],y-p[1])<36))continue;
    const label=!text&&o.d<(a?9:25)&&x>innerWidth*.14&&x<innerWidth*.86&&y>100?o.name:'';
    const size=o.door?max(9,16-o.d*.134):11;
    icon(x,y,size,o.door,label,o.done);
    text||=!!label;drawn.push(o.xy);S.markerCount++
  }
}
S.markers={paint}
})();
