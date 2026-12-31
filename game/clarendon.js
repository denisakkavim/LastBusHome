// Clarendon Square · compression and source notes in REGENCY.md.
// Load after foliage, before world, so map, collisions and facade cells agree.
;(()=>{
'use strict'
const {sin,cos,PI,hypot,atan2,min,max,round,abs}=Math,H=PI/2
const {push:T,pop:P,box:B,cyl:C,ball:E,sign:S}=G
const A=atlas,east=A.buildings.find(b=>b.x===-324&&b.z===-516.5&&b.type==='regency'&&!b.venue)
if(!east)return
const lead=0x49484e,glass=0x40515a,iron=0x222e32,shade=0xcabfb1,ivory=0xf7f2e6,stone=0xe3dacc,brass=0xc3a150
const stucco=[0xeee7dc,0xebe5de,0xefe9db,0xe9e4d9,0xefe7d9]
const doors=[0x1b3336,0x24262a,0x283453,0x273d2e,0x88253a,0x39555d,0x1e2f47]
const sides=[-1,1],delta=(i,n,len)=>len*((i+.5)/n-.5)
const wing=atan2(73,30)
function range(side,x,z,w,d,h,yaw){
  const b={x,z,w,d,h,yaw,type:'regency',name:'',squareSide:side,seed:Math.floor(-x*73+z*112)}
  A.buildings.push(b)
}
east.squareSide='east'
range('north',-371.9,-556.68,51.64,12.36,13.8,PI)
range('south',-367.79,-491.46,35.36,9.26,11.2,0)
range('west',-423.45,-507.35,62.08,12.27,14.1,wing)
// The public garden has a perimeter walk. Place each tree by hand in the
// decoration pass so this park never changes the seed of a Warwick oak.
const green=[[-382,-541],[-351,-541],[-347.5,-537.5],[-347.5,-505.3],[-351,-502],[-381,-502],[-388,-509],[-388,-535]]
A.parks.push({name:'Clarendon Square Gardens',points:green,trees:0,color:0x707c38})

// Static parts of the mouldings share a mesh. Real reveals at street
// distance. One frame per window even on the long east terrace.
function precast(name,build){
  const verts=[],emit=(p,n)=>verts.push(...p,...n)
  function face(a,b,c,d){
    const [x,y,z]=b.map((p,i)=>p-a[i]),[u,v,w]=c.map((p,i)=>p-a[i])
    const normal=[y*w-z*v,z*u-x*w,x*v-y*u],len=hypot(...normal)
    const n=normal.map(p=>p/len)
    for(const p of [a,b,c,a,c,d])emit(p,n)
  }
  function bar(x,y,z,w,h,d,edges=true){
    const p=Array.from({length:8},(_,i)=>[x+((i&1)-.5)*w,y+((i>>1&1)-.5)*h,z+((i>>2)-.5)*d])
    for(const q of (edges?[[0,2,3,1],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]]:[[0,2,3,1]]))face(...q.map(i=>p[i]))
  }
  build(bar,face)
  G.define(name,verts)
}
precast('clarSash',bar=>{
  for(const s of sides){
    bar(.495*s,0,-.033,.063,1.001,.074)
    bar(.386*s,0,.072,.026,1,.033,false)
    bar(0,.249*s,.072,.99,.018,.04,false)
  }
  bar(0,.013,.052,.996,.039,.059,false)
  bar(0,-.503,-.013,1.191,.053,.299)
  bar(0,.515,-.047,1.144,.044,.16)
})
precast('clarCornice',bar=>{
  bar(0,-.247,.026,1,.152,.415)
  bar(0,-.113,.015,1,.118,.542)
  bar(0,0,0,1,.117,.678)
  bar(0,.274,.096,1,.449,.31)
  bar(0,.511,.074,1,.066,.428)
})
precast('clarTent',(_,face)=>{
  // Projecting tent-roofed iron verandas. Scoop the roof inwards.
  const run=[[.06,0],[.23,-.31],[.453,-.51],[.681,-.618],[1,-.675]]
  for(let i=1;i<run.length;i++){
    const [z,y]=run[i-1],[v,u]=run[i]
    const a=[-.5,y,-z],b=[.5,y,-z],c=[.5,u,-v],d=[-.5,u,-v]
    face(a,b,c,d)
    face(a,d,c,b)
  }
})
const styles={
  // Each number is the first-floor bay count in a surviving group.
  // Abridged on three sides to keep a believable window spacing.
  west:[2,2,3,2,3,3,3,2,3,2,2],
  north:[3,3,2,2,2,2,3,3],
  east:[3,3,2,2,3,3,2,2,3,3],
  south:[3,3,3,3,3,3]
}
function row(b,lod){
  const {w,d,x,z,yaw,squareSide:side}=b
  const west=side==='west',south=side==='south',north=side==='north',east=side==='east'
  const near=!lod,far=lod===2,units=styles[side]
  const spacing=w/units.reduce((p,q)=>p+q),band=3.86
  T(x,0,z,yaw)
  T(0,0,-d*.5)
  B(0,-.126,.3,w+.082,.222,west?15:6.812,west?0x88857c:0xa79d90,'paving')
  B(0,-.151,-.932,w-.1,.299,2.383,0x8d8275,'stone')
  if(south)B(w/2+2.869,-.12,d*.466,5.887,.168,d-.093,0x958777,'paving')
  if(east)for(const s of sides)B(s*(w/2+1.292),-.126,d/2,2.737,.174,d+3.819,0x948877,'paving')
  let start=-w/2
  for(let i=0;i<units.length;i++){
    const n=units[i],len=spacing*n,cx=(east||north?-1:1)*(start+.5*len)
    start+=len
    const end=west&&(i===0||i===10),porch=west?[2,5,8].includes(i):north?i===0||i>5:south?i===0||i===3:i===4||i===7
    const bold=west?porch:east?i<2||i===4||i===5:north?i>=6:i===1
    const high=north||west&&i>=4&&i<=6
    const h=end?7.64:high?13.743:east&&bold?11.931:11.18
    const col=stucco[(i+side.length)%stucco.length],setback=end?2.41:bold?1.78:2.14
    const depth=d-setback,door=porch&&n===3?1:i%2?0:n-1,levels=end?1:high?3:2
    T(cx,0,setback)
    B(0,h*.5,depth*.5+.143,len,h,depth-.286,col,'stone')
    G.roof(0,h+.768,depth*.5,len,1.62,depth,lead,'slate')
    if(!far){
      G.clarCornice(0,h,.025,len,1,1,ivory,'stone')
      B(-len*.408,h+1.072,depth*.593,.94,2.533,1.04,0x88503e,'brick')
      B(-len*.408,h+2.32,depth*.593,1.13,.195,1.28,shade)
      for(const s of sides)C(-len*.408+s*.218,h+2.619,depth*.593,.231,.46,.231,0x965b3a)
      if(bold&&west){
        B(0,h+.642,.069,len,.551,.41,col,'stone')
        B(0,h+.931,.026,len,.118,.541,ivory,'stone')
        B(0,h+.609,-.146,len*.704,.342,.038,shade,'stone')
        if(near)for(let k=-3;k<=3;k++)G.anthemion(k*.465,h+.614,-.19,.346,.293,.1,ivory,'stone')
      }
    }else B(0,h,.183,len,.54,.692,col)
    // Rusticated ground storey. One set of steps and a porch or screen.
    const colour=doors[(b.seed+i+7*20001)%7],u=delta(door,n,len)
    B(0,band*.5,.085,len,band,.46,stone,'stone')
    if(!far){
      B(0,.287,-.138,len,.537,.224,shade,'stone')
      B(0,band,-.036,len,.202,.534,ivory,'stone')
      if(near)for(let k=0;k<8;k++)B(0,.721+k*.363,-.15,len,.018,.017,0xa29889,'stone')
    }
    for(let j=0;j<n;j++){
      const a=delta(j,n,len)
      if(door===j&&!end){
        B(a,1.789,-.197,1.16,2.56,.122,colour,'wood')
        if(!far){
          B(a,2.909,-.283,1.184,.394,.063,glass,'glass')
          for(const s of sides)B(a+s*.617,1.886,-.216,.156,2.601,.282,ivory,'stone')
          B(a,3.142,-.258,1.548,.126,.41,stone,'stone')
          B(a,.44,-.439,1.5,.452,.764,shade,'stone')
          B(a,.24,-.855,1.501,.331,.451,stone,'stone')
          B(a,.106,-1.28,1.51,.211,.431,shade,'stone')
          if(near){
            for(const s of sides)for(const [y,h] of [[1.016,.531],[1.988,.943]]){
              B(a+s*.26,y,-.266,.444,h,.031,0x131e20,'wood')
              B(a+s*.26,y,-.289,.391,h-.065,.026,colour,'wood')
            }
            B(a,1.401,-.325,.336,.089,.033,brass,'metal')
            E(a,1.832,-.344,.09,.099,.086,brass,'metal')
            if(west)S(a,2.308,-.332,.283,.133,String(21-i),colour,brass)
          }
        }
      }else{
        B(a,1.936,-.206,1.16,1.853,.131,glass,'sash')
        if(near)G.clarSash(a,1.931,-.362,1.139,1.824,.68,ivory,'wood')
      }
    }
    if(!far){
      // Return the frieze and stack of sashes round each exposed corner.
      const capSide=(i===0?-1:i===units.length-1?1:0)*(east||north?-1:1)
      if(capSide){
        T(capSide*len/2,0,depth/2,capSide*H)
        G.clarCornice(0,h,.024,depth,1,1,ivory,'stone')
        B(0,band,-.041,depth,.203,.488,ivory,'stone')
        B(0,.275,-.094,depth,.478,.198,shade,'stone')
        for(let j=0;j<(depth>8.2?3:2);j++)for(let k=0;k<=levels;k++){
          const q=delta(j,depth>8.2?3:2,depth*.862),y=[1.949,5.431,8.874,11.872][k]
          const blind=west||j===1&&k===1,wh=k===1?2.098:k===3?1.42:1.676
          B(q,y,-.047,1.161,wh,.096,blind?shade:glass,blind?'stone':'sash')
          if(near&&!blind)G.clarSash(q,y,-.194,1.15,wh,.839,ivory,'stone')
          if(blind)B(q,y-.924,-.104,1.313,.113,.242,ivory,'stone')
        }
        P()
        // Two enamel plates from the street system meet here. Return both
        // on a dedicated stone corner instead of leaving them in the air.
        if(east&&i===0){
          T(len/2,0,-setback)
          B(-.163,3.508,1.256,.349,.398,2.615,col,'stone')
          B(-1.26,3.033,.135,2.559,.527,.275,col,'stone')
          B(-1.089,3.909,-.219,2.271,.139,.568,ivory,'stone')
          B(-1.089,3.642,-.175,2.248,.534,.502,col,'stone')
          B(-1.089,3.374,-.185,2.278,.113,.522,ivory,'stone')
          B(-1.068,3.163,.847,2.194,.327,1.974,col,'stone')
          B(-.247,1.657,.395,.431,3.475,.546,stone,'stone')
          B(-.247,.198,.395,.521,.416,.587,ivory,'stone')
          C(-1.84,1.585,.294,.243,3.162,.243,ivory,'stone')
          P()
        }
      }
      // Double shafts to the projecting Doric porches, screens at the links.
      if(porch||west&&!end)for(const s of sides){
        const off=u+s*.771,out=porch?-1.165:-.421
        C(off,1.877,out,.241,2.653,.241,ivory,'stone')
        B(off,.578,out,.391,.401,.391,stone,'stone')
        B(off,3.103,out,.367,.198,.367,stone,'stone')
        if(near){
          C(off,2.974,out,.334,.085,.334,ivory,'stone')
          C(off,.796,out,.32,.103,.32,ivory,'stone')
        }
        if(s===1){
          B(u,3.406,out*.525,2.04,.437,-out+.438,col,'stone')
          B(u,3.607,out*.525,2.169,.12,-out+.56,ivory,'stone')
        }
      }
      for(const s of sides){
        const edge=s*(len/2-.082),v=u+s*.872
        const size=(edge-v)*s
        if(size<.185||end)continue
        const y=-setback+.12
        B((edge+v)/2,.212,y,size,.34,.261,shade,'stone')
        B((edge+v)/2,.812,y,size,.964,.06,iron,'rail')
        B((edge+v)/2,1.291,y,size,.051,.08,iron,'metal')
        if(near){
          for(const p of [edge,v])B(p,.841,y,.079,1.13,.079,iron,'metal')
          B(v,.891,y*.64,-y*.72,.87,.067,iron,'rail',H)
        }
      }
    }
    // Full height French windows behind the balcony and smaller sashes above.
    const width=min(1.27,spacing*.688)
    for(let k=0;k<levels;k++){
      const by=k===0?band:k===1?7.42:10.637
      const top=k===levels-1?h:k===0?7.42:10.637
      const wh=k===0?2.57:k===1?1.851:1.391
      const fy=by+(k===0?.214:.59)
      if(far)B(0,(top+by)/2,.16,len,top-by,.332,col,'stone')
      else{
        B(0,(fy+by)*.5,.15,len,fy-by,.316,col,'stone')
        B(0,(fy+wh+top)*.5,.15,len,top-fy-wh,.316,col,'stone')
        for(let j=0;j<=n;j++){
          const rem=spacing-width,edge=j===0||j===n
          B(-len*.5+j*spacing+(j===0?.25:j===n?-.25:0)*rem,fy+wh/2,.15,edge?rem/2:rem,wh,.316,col,'stone')
        }
      }
      for(let j=0;j<n;j++){
        const a=delta(j,n,len)
        B(a,fy+wh/2,far?-.041:.225,width,wh,.072,glass,'sash')
        if(near)G.clarSash(a,fy+wh/2,.034,width,wh,1,ivory,'stone')
        if(near&&k===0&&bold&&j===1&&porch&&!west){
          G.roof(a,fy+wh+.308,-.129,.351,.362,width+.435,ivory,'stone',H)
          B(a,fy+wh+.099,-.126,width+.556,.129,.381,stone,'stone')
        }
      }
    }
    if(!far){
      if(!end){
        B(0,7.307,.032,len,.118,.423,ivory,'stone')
        if(east&&bold||north&&(i<1||i>=6)||south&&i<3)for(const s of sides){
          const a=s*(len/2-.124),h=6.532
          B(a,band+h/2,-.106,.232,h,.242,col,'stone')
          B(a,band+h,-.182,.36,.221,.343,ivory,'stone')
          B(a,band+.242,-.146,.314,.331,.285,stone,'stone')
          if(near){
            B(a,band+h+.118,-.198,.42,.092,.403,stone,'stone')
            if(north||south&&i!==1){
              for(const s of sides){
                C(a+s*.123,band+h,-.372,.14,.08,.14,ivory,'stone',0,H)
                C(a+s*.123,band+h,-.418,.065,.037,.065,shade,'stone',0,H)
              }
            }
          }
        }
      }
      if(!north||i!==2){
        const by=end?.5:band+.09,length=len-.07,reach=west?1.053:.736
        B(0,by,-reach/2,length,.159,reach+.101,stone,'stone')
        B(0,by+.987,-reach,length,.065,.052,iron,'metal')
        B(0,by+.152,-reach,length,.051,.054,iron,'metal')
        const filigree=west||east&&i<3||south&&i<3
        if(near&&filigree){
          const m=round(length/.75)
          for(let j=0;j<m;j++)G.anthemion(delta(j,m,length),by+.559,-reach,length/m,.822,.041,iron,'metal')
        }else B(0,by+.551,-reach,length,.838,.041,iron,'rail')
        if(west){
          for(let j=0;j<=n;j++)C(length*(j/n-.5),by+1.439,-reach,.061,2.921,.061,iron,'metal')
          G.clarTent(0,by+3.498,0,len,1,reach+.173,lead,'metal')
          B(0,by+2.778,-reach-.116,len,.138,.13,iron,'metal')
        }
      }
      if(near)for(let j=0;j<n;j++)for(let k=0;k<=levels;k++)
        B(delta(j,n,len),1.955+k*3.175,depth+.028,1.112,1.766,.069,glass,'sash',PI)
    }
    P()
  }
  P();P()
}
const previous=window.building
window.building=(b,lod)=>b.squareSide?row(b,lod):previous(b,lod)
const decorate=worldArt.decorate
worldArt.decorate=()=>{
  decorate?.()
  garden(world)
}
function garden(W){
  const cx=-367.7,cz=-521.81
  W.feature(cx,cz,39,lod=>{
    T(cx,0,cz)
    const paver=0xb9ac94
    B(0,-.124,-25.193,52.1,.19,6.37,0x74726e,'road')
    B(0,-.124,22.571,47,.19,4.217,0x74726e,'road')
    for(const s of sides){
      B(0,-.088,s*21.178-.631,41.211,.151,.37,0xb7aea1,'stone')
      B(0,-.131,s*22-.631,41.472,.176,1.579,0x9c9488,'paving')
    }
    B(-20.634,-.129,0,3.519,.185,40.527,0x92887b,'paving')
    B(18.996,-.129,0,4.442,.19,38.112,0x91887c,'paving')
    B(22.168,-.117,0,1.866,.198,38.093,0x9b8b75,'stone')
    // Gravel walk with squared-off curves in the four corners.
    const ring=[[-10,-16],[10,-16],[13,-15],[15,-13],[16,-10],[16,10],[15,13],[13,15],[10,16],[-10,16],[-13,15],[-15,13],[-16,10],[-16,-10],[-15,-13],[-13,-15]]
    for(let i=0;i<ring.length;i++){
      const [a,b]=ring[i],[u,v]=ring[(i+1)%ring.length]
      B((a+u)/2,-.108,(b+v)/2,hypot(a-u,b-v)+.53,.135,1.977,paver,'stone',atan2(v-b,u-a))
    }
    B(19.046,-.109,0,6.376,.146,2.066,paver,'stone')
    B(-22.05,-.109,-10,12.631,.15,2.093,paver,'stone')
    B(0,-.112,18.323,2.067,.152,5.484,paver,'stone')
    B(0,-.113,-18.328,2.067,.154,6.171,paver,'stone')
    P()
  })
  for(const [dx,dz,h] of [[-7.9,-12.2,15.4],[-12.5,9.77,12.8],[8,12.4,14.78],[12.47,-9.78,12.3],[-18.61,-6,8.79],[18.48,9,10.2],[18,-5.1,7.17],[-3.24,3.71,16.2]]){
    const x=cx+dx,z=cz+dz,seed=(x*23173+z*8317)|0
    if(!W.furniture('tree',x,z,.443,.443))continue
    W.feature(x,z,h,lod=>worldArt.tree(x,z,h,seed,h<9||dx< -6?max(lod,1):lod))
    W.trees.push({x,z,h})
  }
  function place(kind,u,v,yaw,w,d,draw,r=2){
    const x=cx+u,z=cz+v
    if(!W.furniture(kind,x,z,w,d,yaw))return false
    W.feature(x,z,r,lod=>{T(x,0,z,yaw);draw(lod);P()})
    return true
  }
  for(const [u,v,a] of [[18.13,3.847,-H],[-18.183,3.851,H],[4.828,17.813,0],[-6.29,-17.811,PI]])
    place('bench',u,v,a,1.955,.652,lod=>{
      if(lod===2)return
      B(0,-.074,0,2.17,.129,1.553,0xa2947e,'paving')
      for(const s of sides){
        const p=s*.784
        for(const f of sides)C(p,.192,f*.197,.064,.462,.064,iron,'metal',0,f*.117)
        B(p,.438,.018,.066,.101,.626,iron,'metal')
        B(p,.737,.22,.067,.678,.074,iron,'metal',0,.146)
        B(p,.551,-.097,.056,.221,.05,iron,'metal')
        B(p,.688,.022,.058,.057,.469,iron,'metal')
      }
      for(let k=0;k<4;k++){
        B(0,.486,.107*k-.179,1.935,.062,.093,0x86573e,'wood')
        B(0,.655+.116*k,.141+.024*k,1.947,.101,.041,0x8e6048,'wood',0,.122)
      }
      if(!lod)B(0,.993,.184,.338,.075,.023,brass,'metal')
    })
  for(const [u,v,a] of [[18,-2.597,-H],[-18.4,-12.36,H],[2.581,18.64,0],[2.57,-18.7,PI]]){
    const ok=place('lamp',u,v,a,.199,.199,lod=>{
      if(lod===2)return
      C(0,1.747,0,.087,3.665,.087,iron,'metal')
      C(0,.435,0,.197,1.116,.197,iron,'metal')
      G.cone(0,.998,0,.23,.392,.23,iron,'metal')
      C(0,3.386,0,.213,.222,.213,iron,'metal')
      C(0,3.501,0,.393,.057,.393,iron,'metal')
      C(0,3.761,0,.364,.509,.364,0xffe5ae,'lamp')
      C(0,4.023,0,.573,.073,.573,iron,'metal')
      G.cone(0,4.146,0,.546,.235,.546,iron,'metal')
      E(0,4.29,0,.106,.118,.106,iron,'metal')
      if(!lod)for(const m of sides)for(const n of sides)B(m*.137,3.775,n*.137,.028,.508,.028,iron,'metal')
    },4.6)
    if(ok)W.lights.push([cx+u,3.736,cz+v,1.12])
  }
  for(const [u,v,a] of [[17.66,15.566,.75],[11.451,18.287,0],[4.948,-18.363,0],[-13.308,-18.489,.184],[-18.47,-2.919,H],[-17.368,15.172,-.763],[17.865,-14.918,-.813]]){
    place('hedge',u,v,a,3.514,1.18,lod=>{
      if(lod===2)return
      const r=G.rand((u*4105)|0)
      for(let i=0;i<6;i++){
        const dx=delta(i,6,3.26)
        E(dx,.311,-.08+r()*.19,.879,.781+r()*.425,1.016,[0x6a742e,0x515b29,0x394c2d][i%3],'leaf')
        if(!lod)for(const s of sides){
          E(dx,.469,s*.447,.683,.47+r()*.209,.412,0x807839,'leaf')
          B(dx+.1,.487,s*.629,.044,.044,.044,0xd44026,'plain',.61,.58)
        }
      }
    },2.38)
  }
}
})()
