// Last Bus Home • Warwick, South Leamington and Broadgate at night.
// Existing hard lights follow the player. Lights further away leave a softer
// pool of colour on the floor, people and surrounding buildings, even when
// seen from the Terrace Bar. Datum in game metres. These cues are art direction.
;(()=>{
'use strict'
const {sail,rootes,arts}=atlas.piazzaArt,{worldPoint:at}=rooms
const {max,min,ceil,floor,hypot,sin,cos,PI}=Math
const {box:B,cyl:C,ball:E,push:T,pop:P,sign:L}=G
const warm=[1,.638,.297],pear=[1,.833,.564],ice=[.472,.757,1],rose=[1,.353,.184]
const amber=0xffd48b,ivory=0xfff2cd,steel=0x525b66,coal=0x222931
const edge=144,slices=10,pages=[],posts=[],pools=[]
// Each geographically separate area uses ten horizontal slices, with a
// different vertical scale where the landmarks are taller. Store the pages
// contiguously so crossing town boundaries never triggers a texture upload.
function area(x,z,step){
  const base=[floor(x)-edge/2,floor(z)-edge/2,pages.length*slices+.5,1/step]
  pages.push(base)
  return (frame,u,y,v,w,h,d,tint,power)=>{
    const p=at(frame,u,v)
    pools.push({base,x:p.x-base[0]-.5,z:p.z-base[1]-.5,y:y/step,w,h:h/step,d,a:frame.yaw,tint,power})
  }
}
function bake(){
  const layers=slices*pages.length,data=new Uint8Array(edge*edge*layers*4)
  for(const {base,x,y,z,w,h,d,a,tint,power} of pools){
    const c=cos(a),s=sin(a),dx=Math.abs(c*w)+Math.abs(s*d),dz=Math.abs(s*w)+Math.abs(c*d)
    // A black rim prevents edge texels streaking across the world when
    // clamped. A one-metre gradient continues into this outer ring.
    const x1=min(edge-2,floor(x+dx)),z1=min(edge-2,floor(z+dz)),y1=min(slices-2,floor(y+h))
    for(let j=max(0,ceil(y-h));j<=y1;j++){
      const height=((j-y)/h)**2,layer=j+floor(base[2])
      for(let k=max(1,ceil(z-dz));k<=z1;k++)for(let i=max(1,ceil(x-dx));i<=x1;i++){
        const u=((i-x)*c+(k-z)*s)/w,v=(-(i-x)*s+(k-z)*c)/d
        const r=height+u*u+v*v
        if(r>=1)continue
        const gain=power*(1-r)**2*127.5,index=4*((layer*edge+k)*edge+i)
        for(let t=0;t<3;t++)data[index+t]=min(255,data[index+t]+tint[t]*gain+.5)
        data[index+3]=min(255,data[index+3]+gain*4+.5)
      }
    }
  }
  return {size:edge,layers,data}
}
const wash=area(arts.x+15,arts.z+44,2)
const portal=pages[0],balcony=[portal[0],portal[1]+7,portal[2]+1.43*portal[3],portal[3]],dark=[0,0,0,0]
function origin(view){
  if(view.indoor){
    if(window.game?.room===unionInterior.room)return balcony
    if(window.game?.room?.name!=='IIPSI')return dark
  }
  // The two campus pages are less than twice the Fine draw distance
  // apart. Fade to zero before the closer of the two changes.
  let near=dark,reach=222
  for(const p of pages){
    const r=hypot(view.x-p[0]-edge/2,view.z-p[1]-edge/2)
    if(r<reach){near=p;reach=r}
  }
  return near
}
window.evening={origin,bake,posts}

// Warm uplighting from the corner masts of the sail falls through pale cloth.
// The two stays over the raised steps catch the colder light of the screen.
for(const s of [-1,1])for(const t of [-1,1]){
  const h=10.34+1.205+4.32*s*t
  wash(sail,10*s,h*.872,8.6*t,11,6,11,s===t?pear:warm,.943)
  wash(sail,11.4*s,.72,9.4*t,12,8,12,warm,.745)
}
wash(sail,0,10.6,0,17,5.4,17,pear,.565)
wash(sail,0,1,0,20,8,18,pear,.375)
wash(rootes,0,4.7,-1,10,7,6,ice,.83)
wash(rootes,0,0,-4,8,4,10,ice,.577)
for(const x of [-18,-12,-6,5,12,19]){
  wash(rootes,x,3,-1.1,6,6.3,7,pear,.821)
  wash(rootes,x,.41,-3.9,6,3.6,8.8,warm,.438)
}
for(const x of [-30,-24,-18,-12,-5,2,8]){
  wash(arts,x,2.6,1.49,6.8,4.8,5.9,pear,.973)
  wash(arts,x,.27,-3.2,7.34,4.7,8.31,warm,.73)
}
wash(arts,-8,8.32,-.73,21,4.9,4.3,pear,.979)
for(const x of [3,8,14,19,25,30]){
  wash(arts,x,13.69,-3,5.26,5,9.62,ice,.732)
  wash(arts,x,3.26,-3.1,5,6,5.2,warm,.62)
}

// Slim twin-headed standards at the open edge. Reserve the base before
// adding either the mesh or its light, leaving paths and doorsteps clear.
function standard(u,v,yaw){
  const spot={...at(arts,u,v),yaw}
  if(!world.furniture('lamp',spot.x,spot.z,.32,.32,yaw))return
  posts.push(spot)
  world.feature(spot.x,spot.z,8,lod=>{
    T(spot.x,0,spot.z,yaw)
    C(0,3.05,0,.139,6.21,.139,steel,'metal')
    C(0,.46,0,.309,1.02,.309,coal,'metal')
    if(!lod){
      C(0,1,0,.229,.117,.229,steel,'metal')
      B(0,.573,-.151,.081,.326,.014,0x7c807a,'metal')
    }
    for(const s of [-1,1]){
      B(.493*s,6.071,0,1.06,.124,.098,steel,'metal',0,0,.221*s)
      B(.948*s,6.119,0,.439,.116,.516,coal,'metal')
      C(.946*s,6.016,0,.392,.129,.405,ivory,'lamp')
    }
    P()
  })
  wash(spot,0,5.31,0,5.21,4.26,5.21,pear,.797)
  for(const s of [-1,1])wash(spot,2.06*s,.24,0,10.824,6.11,13.45,warm,.617)
}
for(const [u,v,yaw] of [[26,-18,0],[28,-38,0],[30,-58,0],[32,-78,0],[-22,-23,-.4],[-19,-44,-.4],[-17,-62,-.4]])standard(u,v,yaw)

// Through the windows, continue the three colours of the interior set
// and the two graphics on the construction hoardings, even at middle LOD.
const oak=0x974d33,maple=0xc68b4a,plum=0x883950,slate=0x33495d
const artPosters=[['LIGHT LEAK','14 – 28 OCT',0xce8434,slate],['AFTER HOURS','THU   /   8 PM',plum,ivory]]
function poster(x,y,z,style,near){
  const [title,date,bg,fg]=artPosters[style]
  B(x,y,z,1.473,2.242,.131,coal,'metal')
  B(x,y,z-.082,1.331,2.093,.057,bg)
  E(x,y+.353,z-.135,1.092,1.092,.039,fg)
  B(x,y+.365,z-.17,1.247,.106,.041,bg,'plain',0,0,style?.58:-.58)
  if(near){
    L(x,y-.403,z-.179,1.252,.296,title,bg,ivory)
    L(x,y-.694,z-.174,.829,.123,date,bg,ivory)
  }
}
world.feature(arts.x,arts.z,45,lod=>{
  if(lod===2)return
  const near=lod===0
  T(arts.x,0,arts.z,arts.yaw)
  B(-9,.064,1.645,49.64,.132,3.348,0x675e5b,'paving')
  B(-9,4.169,1.681,49.64,.091,3.388,coal,'metal')
  B(-9,3.961,.067,49.64,.369,.196,steel,'metal')
  // Site safety beacons on the crane and the ends of the scaffold.
  T(32.4,0,9.27,.26)
  for(const x of [-29,8.1,.41]){
    const y=x===.41?30.83:27.965
    C(x,y-.113,0,.227,.196,.211,steel)
    E(x,y+.083,0,.253,.23,.265,0xf84822,'lamp')
  }
  P()
  for(const x of [14.24,23.32,32.4]){
    B(x,9.64,-1.415,.57,.268,.167,coal,'metal')
    B(x,9.596,-1.528,.492,.168,.068,amber,'lamp',0,-.59)
  }
  // Keep the open door in precisely the same place as the room gate.
  for(const s of [-1,1]){
    const x=-5+.745*s
    B(x,1.545,.094,1.454,2.944,.12,coal,'metal')
    B(x,1.641,.025,1.352,2.573,.05,0x4e706f,'darkglass')
    B(x,1.442,-.024,1.389,.057,.022,ivory)
    B(x,.211,-.016,1.405,.271,.049,steel,'metal')
    B(-5+.188*s,1.117,-.075,.063,.621,.112,ivory,'metal')
    B(-5+1.511*s,1.653,.003,.148,3.318,.214,coal,'metal')
    B(-5+1.527*s,2.119,-.154,.174,.279,.057,amber,'lamp')
    B(-5+4.412*s,1.847,.073,.213,3.61,.363,steel,'metal')
  }
  B(-5,3.178,-.557,3.189,.258,1.28,coal,'metal')
  B(-5,3.011,-.545,2.848,.082,.42,ivory,'lamp')
  B(-5,3.209,-1.201,.417,.195,.113,steel,'metal')
  B(-5,3.192,-1.274,.227,.059,.044,0x6bc7a5,'lamp')
  if(!near){
    B(-5,3.738,-1.231,9.001,.814,.271,coal,'metal')
    L(-5,3.751,-1.391,8.081,.646,'BOX OFFICE',coal,ivory)
    L(-8,8.17,-.14,24.91,1.28,'warwick arts centre',0x162128,ivory)
  }
  // A returns desk, pendant shades, playbills, and a late collection.
  for(const [x,w] of [[-14.16,6.38],[7.684,5.28]]){
    B(x,2.014,2.854,w,3.981,.179,0x984d37,'brick')
    B(x,.558,1.363,w,1.071,.677,oak,'wood')
    B(x,1.112,1.363,w+.059,.097,.831,coal,'metal')
    B(x,1.006,.963,w,.045,.028,amber,'lamp')
    if(near)for(let i=-15;i<=15;i++)B(x+i*w/32,.542,1.017,.064,.821,.053,maple,'wood')
    for(const s of [-1,1]){
      const p=x+s*1.52
      B(p,1.438,1.363,.06,.521,.073,coal,'metal')
      B(p,1.552,1.39,.533,.337,.039,coal,'metal',0,.179)
      B(p,1.554,1.356,.186,.048,.043,steel,'metal')
      B(p,3.548,1.068,.037,1.161,.032,coal)
      G.cone(p,2.829,1.075,.762,.459,.714,0xbf633f,'metal')
      E(p,2.611,1.075,.629,.073,.633,ivory,'lamp')
    }
    if(near){
      cast.person({x:x+.978,y:.129,z:2.298,seed:x<0?351:617,yaw:-.159,staff:true},1)
      for(let k=0;k<=3;k++)B(x-.422,1.189+.036*k,1.221,.22,.032,.294,k%2?plum:ivory,'plain',k*.067)
    }
  }
  B(-14.17,2.307,2.712,5.718,.531,.157,coal)
  if(near)L(-14.17,2.301,2.609,5.519,.469,'COLLECTIONS     /     RETURNS',coal,ivory)
  for(const [x,id] of [[-27.83,1],[-25.87,0],[-8.058,1],[1.341,0],[3.22,1],[11.687,0]]){
    poster(x,1.696,1.069,id,near)
  }
  for(let k=0;k<16;k++){
    const x=-32.391+k*3.109
    B(x,4.063,.978,1.449,.063,.131,ivory,'lamp')
    if(x>-6.92&&x<-3.09)continue
    B(x,1.977,.166,.068,3.936,.096,coal,'metal')
    B(x,1.069,.097,3.072,.064,.031,0xf6ebd1)
    B(x,.196,.055,3.124,.199,.127,steel,'metal')
  }
  if(near){
    for(const [x,z,seed,yaw] of [[-14.77,.481,611,PI-.51],[-23.509,1.654,718,PI-.062],[5.998,.618,163,PI+.27]]){
      cast.person({x,y:.129,z,seed,yaw},1)
    }
  }
  P()
})

// Light from the two fascia returns at Vialli’s, across to the west
// towers of All Saints. Preserve the variation from the active street
// lanterns and the lamp over the door where the queue gathers.
const lot=name=>atlas.buildings.find(b=>b.name===name)
const saints=lot('All Saints Church'),pizza=lot("Vialli's"),neon=lot('Neon')
const bath=area(saints.x-36,saints.z+8,5.2)
const foot=(b,x,y,z,w,h,d,c,k)=>bath(b,x,y,z-b.d/2,w,h,d,c,k)
foot(pizza,4,.32,6,5.5,4.6,13,rose,.465)
foot(pizza,4,3.43,6,2.91,2.724,12.5,pear,.442)
foot(pizza,2,.37,-2,7,3.6,6.3,rose,.238)
foot(pizza,3.4,8.6,1.6,5,6,5,ice,.16)
for(const s of [-1,1]){
  const tint=s<0?[.396,.369,1]:[1,.146,.504]
  foot(neon,4.4*s,.78,-1.82,5.89,5.75,6.843,tint,.779)
  foot(neon,3.9*s,5.32,-.32,5.82,4.992,2.81,tint,.382)
}
foot(neon,0,3.2,-.56,6.2,4.12,2.26,[1,.195,.413],.363)
// Paired uplights frame the western door. The dark lancets at the top
// of the tower have a cooler cast than the lower sandstone.
for(const u of [-14.4,-7.3,-3.2,3.2,10.87]){
  foot(saints,u,5.3,.02,4.633,13.14,4.261,pear,.935)
  foot(saints,u,12.5,.57,6.11,10.317,5.243,warm,.495)
}
foot(saints,-10.87,21.41,3.42,8.4,10.63,10.47,pear,1.057)
foot(saints,-10.87,34.17,4.617,8.73,15.95,10.87,pear,.885)
foot(saints,-10.87,10.98,5.83,6.118,12,9,ice,.623)
for(const u of [-1,1])for(const v of [14.87,22.37,29.87,37.37,44.87]){
  foot(saints,15.56*u,5.23,v,4.76,10.95,5.991,pear,.834)
}
foot(saints,0,.1,-2,6.25,4.982,7.583,warm,.742)

// Broadgate's paired lanterns, the bronze horse and a line of light
// along the shopfronts. Use a grazing wash, leaving quieter intervals
// between the lamps. Keep room for the cool green of the patina.
const horse=lot('Lady Godiva'),broad=area(horse.x-6,horse.z+8,2.4)
broad(horse,-.811,3.54,-.94,3.695,3.3,3.53,pear,1.172)
broad(horse,.972,4.44,.51,4.31,3.39,3.669,ice,1.136)
broad(horse,0,.13,0,6.1,3.3,5.9,pear,.563)
for(const b of atlas.buildings){
  if(b.type==='broadgateLight'){
    broad(b,0,1,-.214,15.26,9.4,14.79,pear,.807)
    broad(b,0,6.18,0,4.588,5.533,4.268,pear,.616)
  }
  if(['leofric','owen','upperPrecinct'].includes(b.type)||b.type==='highstreet'&&Math.abs(b.x-horse.x)<34&&Math.abs(b.z-horse.z)<69){
    const face=-b.d/2
    for(let x=-b.w/2+3;x<b.w/2;x+=7) {
      broad(b,x,1.828,face-1.689,6.91,5.71,7.63,warm,.691)
    }
    if(b.type==='owen')broad(b,3.33,9.114,face-.78,19.4,12,6.67,ice,.683)
    if(b.type==='leofric')broad(b,4.41,10.617,face-.66,19,10.6,5.74,pear,.382)
  }
}

// Evening in Academic Square. The existing full-height glazing, entrance
// positions and bridge clearance all belong to scholars.js.
const academic=atlas.academic
const [x0,z0]=academic.point(0,0),field={x:x0,z:z0,yaw:academic.yaw}
const [cx,cz]=academic.point(-32,48)
const study=area(cx-17,cz,2.35)
evening.fountain=(x,z)=>{
  study({x,z,yaw:0},0,.467,0,3.72,3.84,3.72,[.683,.796,.847],.793)
}
for(const name of ['Zeeman Building','Computer Science','International Digital Laboratory','Mathematical Sciences','IMC']){
  const b=lot(name),front=-b.d/2
  study(b,0,2.85,front-2.22,9.87,5.71,6.139,pear,.98)
  study(b,0,.14,front-4.78,9.21,6,8.92,warm,.728)
  for(const s of [-1,1]){
    study(b,s*b.w*.264,2.42,front-.331,b.w*.312,5.332,4.17,pear,.44)
    study(b,s*b.w*.376,9.45,front-.612,b.w*.224,10.123,3.29,ice,.327)
  }
  const maths=b.type==='maths'
  if(!maths&&b.type!=='dcs')continue
  const n=maths?9:5,step=maths?13.72/n:7.75/n,mid=maths?-2.548:0
  const pane=maths?-.301:-.529,height=maths?4:3.186
  study(b,mid,8.488,front-.831,8.853,10.34,4.21,pear,.784)
  // Through the fins, the long landings, pale undersides and lit handrails
  // give a sense of the floors even from the other bank.
  world.feature(b.x,b.z,b.d*.66,lod=>{
    if(lod===2)return
    T(b.x,0,b.z,b.yaw);T(0,0,front)
    for(let j=1;j<(maths?4:3);j++){
      const floor=j*height
      if(!maths)B(mid,floor+.132,pane-.134,n*step-.082,.174,.163,steel,'metal')
      for(let i=0;i<n;i++){
        const u=mid+(i-(n-1)/2)*step
        const pale=(i+3*j)%7<4
        B(u,floor+height*.491,pane,step-.118,height-.27,.016,pale?0x887e6c:0x50595b)
        if((i+j)%3!==1)B(u,floor+height*.859,pane-.015,step*.68,.094,.025,pale?ivory:0xd4dede,'lamp')
        if(!lod){
          B(u,floor+height*.30,pane-.064,step-.027,.062,.077,coal,'metal')
          B(u+.313*step,floor+height*.17,pane-.028,.057,height*.272,.056,steel,'metal')
          if((i+7*j)%5<2){
            B(u-.122,floor+height*.328,pane-.031,.37,height*.378,.031,0x464640)
            B(u-.099,floor+height*.42,pane-.062,.067,.343,.046,ivory)
          }
        }
      }
    }
    // Lit map cases behind the side lights of the double doors.
    const doorZ=maths?-1.635:-.784
    for(const s of [-1,1]){
      const x=s*(maths?2.79:2.53)
      B(x,1.494,doorZ-.396,1.531,2.276,.064,steel,'metal')
      B(x,1.548,doorZ-.439,1.389,1.968,.036,0xb3ad96)
      if(!lod){
        B(x,2.298,doorZ-.477,1.395,.312,.027,maths?slate:0x216971)
        L(x,2.296,doorZ-.498,1.283,.212,s>0?'W A R W I C K':maths?'MATHEMATICS':'D C S',maths?slate:0x216971,ivory)
        if(s>0){
          for(let k=0;k<4;k++){
            const y=1.897-.319*k
            const tag=(maths?['MS.01','MS.02','BSc','MSc']:['DCS','BSc','MSc','PhD'])[k]
            B(x-.343,y,doorZ-.477,.592,.219,.019,slate)
            L(x-.343,y,doorZ-.495,.522,.189,tag,slate,ivory)
            B(x+.293,y,doorZ-.477,.582,.033,.032,steel)
          }
        }else for(let i=0;i<6;i++){
          B(x-.416+i%3*.423,1.886-floor(i/3)*.633,doorZ-.471,.363,.551,.033,[0xf6e4ac,slate,plum,0x315066,0xce7a37,ivory][i])
          B(x-.416+i%3*.423,1.901-floor(i/3)*.633,doorZ-.498,.269,.049,.027,0x846459)
        }
      }
      B(x,2.809,doorZ-.431,1.499,.067,.128,ivory,'lamp')
    }
    P();P()
  })
}
study(field,-31.99,7.41,14,6.68,5.77,7.119,pear,1.13)
study(field,-31.99,.21,14,7.93,7.48,8.12,pear,.651)
study(field,-9,1.51,42,6.55,5.99,7.2,pear,.488)
// Four simple walk lights on the open edge of the paving. Preserve all
// sightlines through the gaps in the sweetgums.
for(const [u,v] of [[-70,41.71],[-35,41.63],[-19.8,41.68],[8.52,41.81]]){
  const p=at(field,u,v)
  if(!world.furniture('lamp',p.x,p.z,.212,.212,field.yaw))continue
  posts.push({...p,yaw:field.yaw})
  world.feature(p.x,p.z,5,lod=>{
    T(p.x,0,p.z,field.yaw)
    C(0,2.098,0,.119,4.321,.119,steel,'metal')
    C(0,.536,0,.211,1.181,.211,coal,'metal')
    C(0,4.381,0,.352,.453,.352,ivory,'lamp')
    C(0,4.633,0,.682,.099,.682,steel,'metal')
    G.cone(0,4.748,0,.675,.17,.675,coal,'metal')
    if(!lod)for(let k=0;k<3;k++)C(0,4.221+k*.102,0,.372,.014,.372,steel,'metal')
    P()
  })
  study(field,u,3.993,v,5.15,4.52,5.161,pear,.62)
  study(field,u,.319,v-1.05,10.24,5.75,10.72,warm,.93)
}
// The front of this case faces the doors. Make its blank rear into a
// small orientation map, read from the pond.
const back=at(field,-9,42),blue=0x275369,cream=0xeae4d3
const board=world.fittings.find(b=>b.kind==='directory'&&world.dist(b,back)<.12)
if(board)world.feature(board.x,board.z,3,lod=>{
  if(lod===2)return
  T(board.x,0,board.z,board.yaw+PI)
  B(0,1.41,-.147,1.746,1.981,.038,cream)
  B(0,2.164,-.181,1.761,.477,.067,plum)
  L(0,2.174,-.228,1.692,.272,'ACADEMIC SQUARE',plum,ivory)
  B(0,1.172,-.177,1.436,.309,.041,0x94ae68)
  B(0,1.083,-.201,1.397,.086,.036,0x61a3bf)
  B(-.446,1.605,-.198,.504,.497,.047,blue)
  B(.168,1.613,-.198,.557,.294,.047,blue)
  B(.479,1.511,-.198,.049,.221,.047,blue)
  B(.119,.842,-.197,1.246,.262,.047,blue)
  E(-.247,1.324,-.23,.098,.098,.071,0xc44f36)
  if(!lod){
    L(-.445,1.619,-.227,.385,.122,'MATHS',blue,ivory)
    L(.179,1.6,-.227,.277,.127,'DCS',blue,ivory)
    L(.106,.843,-.227,.844,.157,'DIGITAL LAB',blue,ivory)
  }
  P()
})
})()
