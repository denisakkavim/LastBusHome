/* Mill Weir • the view beyond the last streamed street.
   Geometry is stationary. Distant suburbs and coppices are illustrative.
   Foundations, a few characteristic roof lines and trees come from the
   same atlas as the street-level models. No distant shape is collidable. */
(() => {
'use strict'
const {sin,cos,PI,hypot}=Math
const step=820
function plan(){
  const cells=new Map()
  const rnd=G.rand(12102018)
  // Instance layout (three vec4 attributes). 0 tree, 1 terrace, 2 block,
  // 3 tower, 4 taper. 10–12 are illustrative. 20 is an open field margin.
  function place(x,z,w,h,d,a,rise,c,kind){
    const i=Math.floor(x/step),j=Math.floor(z/step),key=i*64+j
    let cell=cells.get(key)
    if(!cell){
      cell={x:(i+.5)*step,z:(j+.5)*step,trees:[],buildings:[]}
      cells.set(key,cell)
    }
    const list=kind%10===0?cell.trees:cell.buildings
    list.push(x,z,w,h,d,cos(a),sin(a),rise,(c>>16)/255,(c>>8&255)/255,(c&255)/255,kind)
  }
  const brick=[0x935a44,0xa16753,0x9c6654,0x8b5041,0xb17662,0x9b624e]
  const stone=[0x967369,0xa5aaab,0xb1765a,0xcdc4af,0x96867c,0x9a9b99]
  const leaf=[0x625d34,0x77713f,0x6c6c42,0x9e6736,0x754b2d,0x555b41,0x8a713c,0x67734a]
  for(const b of atlas.buildings){
    let {x,z,w,h,d,yaw:a=0,type,seed}=b
    if(!(w>=3&&d>=3&&h>3))continue
    const index=Math.abs(seed|0)%6
    function part(u,v,w,h,d,rise,kind=3){
      place(x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v,w,h,d,a,rise,0x996251,kind)
    }
    if(type==='ruins'){
      part(0,6.79-d/2,9.14,48,9.14,0)
      part(0,6.79-d/2,7.96,89.8,7.96,48,4)
    }
    if(type==='trinity'){
      part(1,0,7.46,30,7.46,0)
      part(1,0,6.7,71.25,6.7,30,4)
      part(0,0,35.5,12.16,8.6,1.54)
      continue
    }
    if(type==='saints'){
      part(-10.87,4.8-d/2,8.24,25,9.6,0)
      part(0,0,13.7,18.3,d,5.61)
      h=11.5
    }
    if(type==='townhall'){
      part(-w/2+3.55,4.2-d/2,7.41,24,8.61,0)
      part(-w/2+3.55,4.2-d/2,7.41,32.4,8.61,24,4)
    }
    const row=['terrace','cottage','pub','highstreet','farm'].includes(type)
    const pale=type==='regency'
    place(x,z,w,h,d,a,row?2.7:0,pale?0xe5d7c5:(row?brick:stone)[index],row||pale?1:2)
  }
  for(const {x,z,h} of world.trees)place(x,z,h*.94,h,0,0,0,leaf[Math.abs((x*53+z*73)|0)%8],0)

  // Paired rows running along a shared street. No named tower or surveyed
  // address is inferred here. The low roofs settle below ground as the
  // camera approaches, leaving the playable map entirely to the atlas.
  function district(cx,cz,rx,rz,course,city){
    for(let i=-rx;i<=rx;i+=108)for(let j=-rz;j<=rz;j+=95){
      const t=hypot(i/rx,j/rz)
      if(t>1||rnd()<.175+.51*t*t*t)continue
      const x=cx+cos(course)*i-sin(course)*j,z=cz+cos(course)*j+sin(course)*i
      const a=course+.29*(rnd()-.5)+(rnd()<.32?PI/2:0)
      const h=5.2+rnd()*2.74
      for(const dz of [-29,0,29]){
        const block=city&&rnd()<.081
        const kind=block?12:11
        const span=block?20+rnd()*18:42+rnd()*38
        const top=block?13+rnd()*22:h+.94*rnd()
        const u=x-sin(a)*dz,v=z+cos(a)*dz,c=(block?stone:brick)[Math.floor(rnd()*6)]
        let clear=true
        for(let q=-2;q<=2;q++)if(world.nearestRoad(u+q*span*.25*cos(a),v+q*span*.25*sin(a)).gap<12){
          clear=false;break
        }
        if(clear)place(u,v,span,top,block?19:11,a,block?0:3,c,kind)
      }
    }
  }
  district(1430,-5960,2060,1840,-.14,true)
  district(-283,-5305,1230,571,.16,false)
  district(-790,-2490,955,784,-.25,false)
  district(-42,-175,1465,1470,.04,false)
  for(let x=-3600;x<4000;x+=58)for(let z=-8350;z<2650;z+=52){
    if(rnd()<.14)continue
    const h=8+rnd()*10, w=h*(1.32+rnd()*2.09)
    const u=x+rnd()*58,v=z+rnd()*52,c=leaf[Math.floor(rnd()*8)]
    const gap=world.nearestRoad(u,v).gap
    // Open land beyond the settled streets. Keep the approach to
    // campus open and let field margins show at a shorter distance.
    const field=gap>32&&v< -900&&v> -5310&&(u>60||v> -3850)&&!world.blocked(u,v,1)
    if(gap>12)place(u,v,w,h,0,0,0,c,field?20:10)
  }

  return cells
}
function build(g){
  const cells=plan()
  // A common gabled silhouette covers terraces, flat roofs and spires.
  // Two end triangles collapse on a flat roof. X and Z span [-.5,.5].
  const walls=[],plane=[]
  function tri(list,n,...points){for(const p of points)list.push(p[0]/2,p[1],p[2]/2,p[3]||0,...n)}
  function quad(list,n,a,b,c,d){tri(list,n,a,b,c,a,c,d)}
  for(const s of [-1,1]){
    quad(walls,[0,0,s],[-1,0,s],[1,0,s],[1,1,s],[-1,1,s])
    quad(walls,[s,0,0],[s,0,-1],[s,0,1],[s,1,1],[s,1,-1])
    quad(walls,[0,1,s],[-1,1,s],[1,1,s],[1,1,0,1],[-1,1,0,1])
    tri(walls,[s,0,0],[s,1,-1],[s,1,1],[s,1,0,1])
  }
  quad(plane,[0,1,0],[-1,0,-1],[-1,1,1],[1,1,1],[1,0,-1])
  const buf=g.ARRAY_BUFFER
  let bytes=0
  function upload(items){
    const b=g.createBuffer();g.bindBuffer(buf,b)
    g.bufferData(buf,new Float32Array(items),g.STATIC_DRAW)
    bytes+=4*items.length
    return b
  }
  const house=upload(walls),card=upload(plane)
  function group(mesh,data,ground=false){
    if(!data.length)return
    const vao=g.createVertexArray();g.bindVertexArray(vao);g.bindBuffer(buf,mesh)
    for(let i=0;i<2;i++){
      g.enableVertexAttribArray(i);g.vertexAttribPointer(i,i===0?4:3,g.FLOAT,false,28,i*16)
    }
    upload(data)
    for(let i=2;i<5;i++){
      g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,48,16*(i-2));g.vertexAttribDivisor(i,ground?2304:1)
    }
    return {vao,n:ground?2304:data.length/12,verts:(mesh===house?walls:plane).length/7}
  }
  const ground=group(card,[0,0,0,0,0,0,0,0,0,0,0,-1],true)
  for(const c of cells.values()){
    c.trees=group(card,c.trees)
    c.buildings=group(house,c.buildings)
  }
  g.bindVertexArray(null)
  return {bytes,draw(submit,x,z,dx,dz,side,tanW,limit){
    const r=step*.708+76
    submit(ground)
    for(const c of cells.values()){
      const u=c.x-x,v=c.z-z,ahead=u*dx+v*dz
      if(u*u+v*v>(1970+r)**2)continue
      if(side>0&&(ahead<=-r||Math.abs(u*dz-v*dx)*side>ahead*tanW+r*limit))continue
      if(c.buildings)submit(c.buildings)
      if(c.trees)submit(c.trees)
    }
  }}
}
window.skyline={plan,build}
})();
