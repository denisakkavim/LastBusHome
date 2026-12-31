/* Street fittings, verge and leaf fall */
(() => {
'use strict'
const {box:B,cyl:C,cone:K,ball:E,push:T,pop:P,sign:S}=G;
const {PI,abs,min,max,sin,cos,floor,ceil}=Math, sides=[-1,1];
const iron=0x2e3739,cream=0xeae2cb,yellow=0xe4af31;
const paint=(u,v,w,d,col=cream)=>B(u,.009,v,w,.009,d,col);
// A side road can meet the carriageway at a very shallow angle.
// Project each rail onto the crossing arm. A single half-width cut
// leaves the outer barrier across Croft Road even with trim applied.
function railSpan(s,k,r=s.w*.5+.31){
  const side=k*r,median=r<1
  function trim(n,through){
    // A U-turn at the edge of the map needs a gap in the median.
    if(n.edges.length===1&&median)return 7.5
    // On a bend, meet the next barrier on the angle bisector.
    // The inside rail ends short and the outside rail projects.
    if(n.edges.length===2){
      const e=n.edges.find(q=>q.to!==through&&q.road.kind==='motorway')
      if(e){
        const x=(e.to.x-n.x)/e.len,z=(e.to.z-n.z)/e.len
        const across=x*s.cos+z*s.sin,along=(x*(through.x-n.x)+z*(through.z-n.z))/s.l
        if(along<0)return side*across/(1-along)
      }
    }
    let length=0
    for(const e of n.edges){
      const {kind,width}=e.road
      if(kind==='path'||kind==='motorway')continue
      // Only the outgoing arc is listed on a one-way roundabout.
      // Set the rail back from the incoming arc and its turning lane.
      length=max(length,n.trim+1.5,kind==='roundabout'?width+1:0)
      const x=(e.to.x-n.x)/e.len,z=(e.to.z-n.z)/e.len
      const across=x*s.cos+z*s.sin,along=(x*(through.x-n.x)+z*(through.z-n.z))/s.l
      if(abs(across)<.0001)continue
      // At distance t along our road the perpendicular distance from
      // this barrier to the other arm is |side*along - t*across|.
      const apron=width*.5+(kind==='street'||kind==='bridge'?2.93:.5)
      // Both faces of a median stop against the same end cap.
      const offset=median?.39*abs(along):Math.sign(across)*side*along
      const end=(apron+offset)/abs(across)
      if(side*across+end*along>=-.45)length=max(length,end)
    }
    return length
  }
  return {lo:-s.l*.5+trim(s.b,s.a),hi:s.l*.5-trim(s.a,s.b)}
}
function street(s,lod){
  const {x,z,yaw,l,w,road,a,b,paved,path}=s,r=w/2,near=lod===0;
  T(x,0,z,yaw);
  function longBox(x,y,v,w,h,d,color,mat){
    const count=z-l*.5< -670&&z+l*.5> -3830?ceil(d/8):1;
    for(let j=0;j<count;j++)G.box(x,y,v+d*((j+.5)/count-.5),w,h,d/count+.001,color,mat)
  }
  if(s.rail){
    longBox(0,4.85,0,w+.7,.78,l+.55,0x77695e,'stone');
    for(const k of sides){
      longBox(k*w/2,5.55,0,.24,1,l+.45,0x724735,'brick');
      longBox(k*.76,5.41,0,.08,.18,l+.1,iron,'metal')
    }
    for(let j=7-l/2;j<l/2;j+=21){
      const p=world.point(s,0,j);
      if(world.nearestRoad(p.x,p.z).gap>2)B(0,2.12,j,w+.4,4.83,1.8,0x794937,'brick')
    }
    P();return
  }
  if(path){
    const trim=n=>Math.max(-.34,...n.edges.filter(e=>e.road.kind!=='path').map(e=>e.road.width*.5-.02));
    const from=trim(a),to=trim(b);
    if(l>from+to)B(0,-.04,(to-from)/2,w,.145,l-from-to,0xb7a78f,'paving');
    P();return
  }
  const motorway=road.kind==='motorway',ring=road.kind==='roundabout',rural=road.kind==='rural';
  longBox(0,-.1,0,w,.20,l+(paved?.18:1.4),0x575959,'road');
  if(ring){P();return}
  const lo=-l/2+b.trim,hi=l/2-a.trim,mid=(lo+hi)/2,span=hi-lo;
  if(paved&&span>.45){
    for(const k of sides){
      longBox(k*(r+1.36),-.04,mid,2.72,.30,span,0xa7a099,'paving');
      longBox(k*(r+.083),.06,mid,.165,.123,span,0xbfb9a9,'stone');
      if(lod<2){
        const bays=s.bays?.[k]&&span>19;
        if(bays){
          for(let v=lo+5;v<hi-5;v+=1.74)paint(k*(r-1.9),v,.084,.67);
          for(let v of [lo+4,hi-4])paint(k*(r-.96),v,1.84,.089);
          for(let j of [lo+2,hi-2])for(let i of [.16,.33])paint(k*(r-i),j,.081,4,yellow)
        }else for(let i of [.16,.33])longBox(k*(r-i),.012,mid,.081,.012,span,yellow);
        if(road.kind==='bridge'&&!road.ashlar){
          B(k*(r+2.22),.31,mid,.47,.65,span,0x998474,'stone');
          const stone=0xc2ad91;
          B(k*(r+2.22),1.18,mid,.49,.165,span,stone,'stone');
          if(near)for(let v=lo+.22;v<hi;v+=.39){
            C(k*(r+2.22),.84,v,.125,.61,.125,stone,'stone');
            E(k*(r+2.22),.78,v,.222,.31,.222,stone,'stone')
          }else B(k*(r+2.22),.85,mid,span,.58,.14,stone,'rail',PI/2);
          for(let v=lo+1;v<hi;v+=4)B(k*(r+2.23),.73,v,.53,1.26,.52,0xc2ac91,'stone')
        }
        if(near){
          for(let v=lo+2;v<hi;v+=24){
            B(k*(r-.28),.021,v,.4,.018,.58,iron);
            for(let c=0;c<6;c++)B(k*(r-.28),.035,v-.245+c*.09,.31,.011,.037,0x121416)
          }

        }
      }
    }
  }
  if(motorway||rural)for(let k of sides){
    if(motorway){
      const outer=railSpan(s,k),centre=railSpan(s,k,.33)
      if(outer.hi>outer.lo){
        const mid=(outer.lo+outer.hi)*.5,len=outer.hi-outer.lo
        longBox(k*(r-.26),.013,mid,.13,.01,len,cream)
        longBox(k*(r+.31),.62,mid,.11,.47,len,0x939b9b,'metal')
      }
      if(centre.hi>centre.lo)longBox(k*.33,.36,(centre.lo+centre.hi)*.5,.12,.71,centre.hi-centre.lo,0x9da6a3,'metal')
      worldArt.coatSteel?.(s,k,lod,outer,centre)
      continue
    }
    longBox(k*(r-.26),.013,0,.13,.01,l,cream);
    if(span>20&&!worldArt.verges){
      longBox(k*(r+2.65),.63,mid,1.8,1.58,span-9,0x515a2c,'leaf');
      if(lod<2)for(let v=lo+6;v<hi-6;v+=3.8)E(k*(r+2.65),1.04,v,2.35,1.61+sin(v)*.48,5.3,0x6a6b33,'leaf')
    }
  }
  if(lod<2||motorway||rural){
    for(let v=lo+4;v<hi-3;v+=6){
      if(motorway){for(let k of sides)paint(k*w/4,v,.12,2.8)}
      else paint(0,v,.105,2.19)
    }
  }
  for(let [n,sign] of [[a,1],[b,-1]]){
    if(n.signal&&l>17){
      paint(sign*w*.25,sign*(l/2-8),w*.48,.24);
      for(let u=-r+.56;u<r-.5;u+=.86)paint(u,sign*(l/2-6.18),.42,2.07)
    }else if(n.junction&&l>16&&!motorway){
      for(let u=.25;u<r-.2;u+=.69)paint(sign*u,sign*(l/2-n.trim-.37),.41,.12)
    }
  }
  P()
}
function signalPost(f,hour){
  const state=signal(f.node,f.yaw,hour);
  T(f.x,0,f.z,f.yaw);
  C(0,1.54,0,.115,3,.115,iron,'metal');
  B(0,2.64,0,.5,1.31,.21,0x1c2021);B(0,2.64,-.12,.56,1.36,.045,cream);
  for(let [i,c,on] of [[1,0xff2811,state==='red'||state==='prepare'],[0,0xffaa18,state==='amber'||state==='prepare'],[-1,0x41ff96,state==='green']]){
    C(0,2.64+i*.4,.126,.302,.07,.302,on?c:0x242526,on?'lit':'plain',0,PI/2);
    B(0,2.81+i*.4,.178,.34,.022,.18,iron)
  }
  B(0,1.13,0,.22,.38,.19,yellow);P()
}
function lamp(x,z,yaw,lod){
  T(x,0,z,yaw);
  C(0,2.89,0,.105,5.68,.105,iron,'metal');
  C(0,.48,0,.21,.96,.21,iron);
  B(0,5.68,-.32,.11,.083,.78,iron);
  E(0,5.7,-.77,.52,.235,.89,iron);
  B(0,5.61,-.77,.34,.085,.59,0xffce79,'lamp');
  if(!lod){C(0,1.1,0,.136,.245,.136,0xe0b437);B(0,1.51,0,.122,.34,.115,cream)}
  P()
}
function postbox(x,z,lod){
  if(lod===2)return;
  const red=0xb22220;
  C(x,.69,z,.56,1.22,.56,red);C(x,.2,z,.58,.35,.58,iron);C(x,1.3,z,.68,.11,.68,red);
  E(x,1.36,z,.56,.15,.56,red);
  for(let k of sides){
    B(x+k*.274,1.09,z,.036,.076,.28,0x171519);B(x+k*.278,.84,z,.02,.21,.14,cream)
  }
}
// Leave room for a person at the front doors and a sightline along the
// pavement. The seat, queue and poster all use this one shelter origin.
function stop(pl){
  const bases=[[0,.65,3.88,.155],[.49,.38,2.6,.5],[-2.25,0,.1,.1]];
  for(const dx of [-3.9,3.9,-3.4,3.4,-4.5,4.5,-2.85,2.85]){
    const p={...pl,...rooms.worldPoint(pl,dx,0)};
    const parts=bases.map(([u,v,w,d])=>{
      const a=rooms.worldPoint(p,u,v);
      return ['shelter',a.x,a.z,w,d,p.yaw]
    });
    if(parts.some(args=>!world.furniture(...args,true)))continue;
    for(const args of parts)world.furniture(...args);
    pl.shelter={x:p.x,z:p.z,dx};
    world.feature(p.x,p.z,4,lod=>shelter(p,lod));return
  }
  // At very tight stops a single flag replaces the full shelter.
  for(const dx of [-1.15,1.15,-3,3]){
    const p=rooms.worldPoint(pl,dx,.45);
    if(!world.furniture('bus flag',p.x,p.z,.11,.11))continue;
    world.feature(p.x,p.z,4,()=>{
      T(p.x,0,p.z,pl.yaw);C(0,1.64,0,.1,3.18,.1,iron,'metal');
      S(0,3.16,-.075,1.32,.44,'BUS STOP',yellow,iron);P()
    });return
  }
}
function shelter(p,lod){
  T(p.x,0,p.z,p.yaw);
  for(let k of sides){
    C(k*1.91,1.28,.54,.093,2.4,.093,iron);
    B(k*1.91,1.32,.18,.081,.11,1.21,yellow)
    B(k*1.91,1.25,-.404,.065,2.22,.065,iron)
  }
  B(0,2.5,.04,4.22,.154,1.65,iron);B(0,2.34,-.639,4.15,.19,.13,yellow);
  B(0,1.28,.69,3.8,1.96,.043,0x55747d,'darkglass');
  if(!lod){
    B(0,1.29,.726,3.83,.058,.028,yellow);
    S(0,2.252,.745,3.84,.33,p.name,iron,cream,PI)
  }
  B(.49,.58,.4,2.6,.14,.48,0xa12b1c);
  B(-1.42,1.33,.57,.82,1.52,.095,cream);
  B(-2.25,1.66,0,.08,3.18,.08,iron);
  S(-2.25,3.24,0,1.04,.44,'BUS STOP',yellow,iron);
  S(0,2.26,-.722,3.82,.35,p.lines.join('  ')+'   /   '+p.name,0x193641,cream);
  for(let i=0;i<12;i++)B(-1.42,1.92-i*.094,.515,.68,.027,.028,i%4?iron:0xaa3430);
  P()
}
const harvest=[0xa85322,0xca792a,0xb38532,0x8d822e,0x778039,0xc79432,0x99472d,0x686c32];
function tree(x,z,h,seed,lod){
  const r=G.rand(seed),i=floor(r()*harvest.length),color=harvest[i];
  T(x,0,z,r()*PI);
  C(0,h*.27,0,h*.047,h*.56,h*.039,0x533c2e,'bark');
  if(lod===2){E(0,h*.696,0,h*.72,h*.74,h*.65,color,'leaf');P();return}
  G.shadow(0,.133,0,h*.67,h*.56,0);
  const n=lod?5:11;
  for(let j=0;j<n;j++){
    let ang=j*2.4,radius=h*(.11+.18*r()),y=h*(.40+.32*r()),size=h*(.28+.19*r());
    T(0,0,0,ang);
    if(!lod){
      let dy=y-h*.27;
      C(radius*.5,y-dy*.5,0,h*.016,Math.hypot(dy,radius),h*.016,0x563b2a,'bark',0,0,-Math.atan2(radius,dy));
    }
    E(radius,y,0,size,size*(1.08+.49*r()),size*(.86+.29*r()),j%4?color:harvest[(i+1)%8],'leaf',ang,.1,j*.8);
    if(!lod)E(radius*1.13,y+size*.28,.32,size*.69,size*.79,size*.74,harvest[(i+1)%8],'leaf',ang*.7);
    P()
  }
  E(0,h*.81,0,h*.43,h*.38,h*.47,color,'leaf');
  if(!lod)for(let j=0;j<52;j++){
    let a=r()*6.28,b=h*.46*r(),u=b*cos(a),v=b*sin(a);
    const y=world.surface(x+u,z+v);
    B(u,y+.021,v,.065+r()*.081,.017,.058+r()*.05,harvest[floor(r()*8)],'plain',a,.12,.06)
  }
  P()
}
function land(o,kind,tris,lod){
  let wet=kind==='water',field=kind==='field',y=wet?-.026:field?-.093:-.061;
  const draw=(a,b,c)=>G.tri(...[a,b,c].map(([x,z])=>[x,y,z]),wet?0x4f7475:o.color||0x788541,wet?'water':'grass');
  for(const tri of tris){
    const [a,b,c]=tri.slice().sort((u,v)=>u[1]-v[1]);
    if(c[1]< -3850||a[1]> -665||c[1]-a[1]<10){draw(...tri);continue}
    // Intersect triangle sides with parallel strips to follow the same
    // shallow grades as the ground, without a dense grid in town.
    const at=(u,v,t)=>[u[0]+(v[0]-u[0])*(t-u[1])/(v[1]-u[1]),t];
    for(const [u,v] of [[a,b],[b,c]])for(let t=u[1];t<v[1]-.001;t+=8){
      let end=min(t+8,v[1]),l=at(u,v,t),r=at(a,c,t),m=at(u,v,end),n=at(a,c,end);
      if(abs(l[0]-r[0])>.001)draw(l,r,m);
      if(abs(m[0]-n[0])>.001)draw(m,r,n)
    }
  }
  if(wet)for(let j=0;j<o.points.length;j++){
    const [x,z]=o.points[j],[a,b]=o.points[(j+1)%o.points.length];
    B((x+a)/2,-.12,(z+b)/2,.55,.23,Math.hypot(x-a,z-b),0x79684f,'stone',Math.atan2(a-x,z-b))
  }
}
window.worldArt={stop,street,railSpan,tree,land,signalPost,shelter,postbox,lamp}
})();
