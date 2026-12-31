// Route book lettering. View and pointer coordinates stay in game metres
// and CSS pixels respectively, including on Retina displays.
;(()=>{
'use strict'
const {min,max,abs,hypot,atan2,ceil}=Math
const S=game
const names=words=>new Set(words.split('|'))
const spines=names('The Parade|Warwick Street|Regent Street|Clarendon Street|Newbold Terrace|Bath Street|Tachbrook Road|Charlotte Street|Spencer Street|Brunswick Street|Bedford Street|Portland Street|Gibbet Hill Road|Library Road|University Road|A4053 • Ring Road|Corporation Street|Bishop Street|New Union Street|Far Gosford Street|Kenilworth Road|Warwick Road|Abbey End|Castle Road')
const compact={
  'Computer Science':'Comp Sci',
  'WMG · International Manufacturing Centre':'WMG · IMC',
  'Mathematical Sciences Building':'MSB',
  'Advanced Materials Manufacturing Centre':'AMMC',
  'Materials Engineering Centre':'MEC',
  'Engineering Management Building':'EMB',
  'International Digital Laboratory':'IDL',
  'Cannon Park Shopping Centre':'Cannon Park',
  'Students’ Union':'SU',
  'Warwick Arts Centre':'Arts Centre',
  'Coventry Cathedral':'Cathedral',
  'Warwick Medical School':'Medical School',
  'Royal Leamington Spa station':'Leamington station',
  'Coventry railway station':'Coventry station'
}
const major=names('Royal Pump Rooms|Jephson Gardens|All Saints Church|The Benjamin Satchwell|Royal Leamington Spa station|Victoria Park|The Jet|Broadgate|Coventry Cathedral|The Precinct|Coventry railway station|FarGo Village|Kasbah|Cannon Park Shopping Centre|The Piazza|Students’ Union|Mathematics|The Library|Westwood|Lakeside|Sherbourne|Gibbet Hill|Kenilworth Castle|Kenilworth railway station')
const short=t=>t.replace(/ Street$/,' St').replace(/ Road$/,' Rd').replace(/ Terrace$/,' Ter').replace(/ Avenue$/,' Ave').replace(/ Place$/,' Pl').replace('A4053 • Ring Rd','Ring Rd')
const font=(size,weight=600)=>weight+' '+size+'px "Helvetica Neue", Arial, sans-serif'
// Merge consecutive pieces of a single street across junctions. Do not
// carry a road name round a sharp bend or across a gap in the network.
function roads(){
  const runs=[]
  for(const road of atlas.roads){
    if(!['street','bridge','rural','motorway'].includes(road.kind))continue
    let run
    for(let i=1;i<road.points.length;i++){
      const [x,z]=road.points[i-1],[u,v]=road.points[i],l=hypot(u-x,v-z)
      if(l<.02)continue
      const c=(u-x)/l,s=(v-z)/l
      if(!run||c*run.c+s*run.s<.994){
        run={x,z,c,s,points:road.points,first:i-1,name:road.name,priority:spines.has(road.name),width:road.width}
        runs.push(run)
      }
      run.u=u;run.v=v;run.last=i;run.l=hypot(u-run.x,v-run.z)
    }
  }
  return runs.sort((a,b)=>b.l-a.l)
}
// The name can sit on a straight baseline across a series of gentle
// bends. Its hit target must be on the original centreline.
function anchor(run,t){
  const x=run.x+(run.u-run.x)*t,z=run.z+(run.v-run.z)*t
  let point,gap=Infinity
  for(let i=run.first;i<run.last;i++){
    const [a,b]=run.points[i],[u,v]=run.points[i+1],dx=u-a,dz=v-b
    const f=min(1,max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
    const px=a+f*dx,pz=b+f*dz,d=(px-x)**2+(pz-z)**2
    if(d<gap){point={x:px,z:pz,name:run.name,kind:'street'};gap=d}
  }
  return point
}
// A common placement test for text, symbols and route lines. Reject by
// bounds first, then by projection onto the axes of each rotated label.
function rect(x,y,w,h,c=1,s=0){
  return {x,y,w,h,c,s,dx:w*abs(c)+h*abs(s),dy:w*abs(s)+h*abs(c)}
}
function hit(a,b){
  const x=a.x-b.x,y=a.y-b.y
  if(abs(x)>=a.dx+b.dx||abs(y)>=a.dy+b.dy)return false
  if(!a.s&&!b.s)return true
  const dot=abs(a.c*b.c+a.s*b.s),cross=abs(a.c*b.s-a.s*b.c)
  return abs(x*a.c+y*a.s)<a.w+b.w*dot+b.h*cross&&abs(y*a.c-x*a.s)<a.h+b.h*dot+b.w*cross&&
    abs(x*b.c+y*b.s)<b.w+a.w*dot+a.h*cross&&abs(y*b.c-x*b.s)<b.h+a.h*dot+a.w*cross
}
const box=(a,b,r)=>{const x=b[0]-a[0],y=b[1]-a[1],d=hypot(x,y)||.001
  return rect(a[0]+x/2,a[1]+y/2,d/2,r,x/d,y/d)}
function sheet(canvas){
  const w=canvas.clientWidth,h=canvas.clientHeight,tools=S.$('tools'),key=S.$('key'),pin=S.$('pin')
  const top=max(key.offsetTop+key.offsetHeight,tools.offsetTop+tools.offsetHeight)+9
  const bottom=(pin.hidden?h:pin.offsetTop)-12
  return {w,h,top,bottom}
}
function fit(page,[region,x,z,range]){
  const {w,h,top,bottom}=page
  // The regional bounds differ in aspect. The narrow All view in
  // particular should fit from north of Swanswell to south of Tachbrook.
  const extent=region==='All'?4550:range
  const px=min(max(100,w-44)/extent,max(90,bottom-top)/range)
  return {px,view:{x,z:z+(h-top-bottom)/2/px}}
}
function ink(ctx,spec){
  const {page,xy,px,overview,selected,title,route,districts,streets}=spec
  const {w,h,top,bottom}=page
  const labels=[],marks=[],line=[],shown=new Set()
  function within(b){return b.x-b.dx>4&&b.x+b.dx<w-4&&b.y-b.dy>top-3&&b.y+b.dy<bottom+3}
  function clear(b){return within(b)&&!labels.some(q=>hit(b,q))}
  for(let i=1;i<route.length;i++){
    const b=box(xy(route[i-1]),xy(route[i]),3)
    if(b.x+b.dx>0&&b.x-b.dx<w&&b.y+b.dy>0&&b.y-b.dy<h)line.push(b)
  }
  const player=S.focus()
  marks.push(rect(...xy(player),12,15))
  // Allow for the symbols that plot() already drew underneath us.
  if(!overview&&px>.68)for(const p of [...bus.platforms,...atlas.pois]){
    const [x,y]=xy(p)
    if(x<0||y<0||x>w||y>h||p.kind==='street'||!p.lines&&!p.entry)continue
    marks.push(rect(x,y,5,6))
  }
  const free=b=>!marks.some(q=>hit(b,q))&&!line.some(q=>hit(b,q))
  function connector(x,y,b,width){
    const end=b.x+(x>b.x?width/2:-width/2)
    return box([x,y],[end,b.y],1.4)
  }
  function label(p,t,col,important=false){
    const [x,y]=xy(p)
    if(x<0||y<top-4||y>bottom+4||x>w)return
    ctx.font=font(important?14:11,important?700:600)
    const width=ctx.measureText(t).width+12
    const offsets=[10+width/2,-10-width/2]
    if(overview&&p.name==='Warwick')offsets.reverse()
    let b,backup
    for(const dy of [0,-13,13,-23,23]){
      for(const dx of offsets){
        const box=rect(x+dx,y+dy,width/2+1,10.6)
        if(!clear(box))continue
        if(dy){
          const lead=connector(x,y,box,width)
          if(labels.some(q=>hit(q,lead))||!important&&line.some(q=>hit(q,lead)))continue
        }
        if(important&&!backup)backup=box
        if(free(box)){b=box;break}
      }
      if(b)break
    }
    b??=backup
    if(!b)return
    labels.push({...b,p})
    marks.push(rect(x,y,4,5))
    const left=b.x-width/2
    if(b.y!==y){
      marks.push(connector(x,y,b,width))
      ctx.strokeStyle=col;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x,y)
      ctx.lineTo(left+(x>b.x?width:0),b.y);ctx.stroke()
    }
    ctx.fillStyle=col
    if(p.entry&&!important&&px<=.68){
      ctx.fillRect(x-3.5,y-4,7,8);ctx.fillStyle='#102127';ctx.fillRect(x-2,y-2.5,4,5.5)
    }else if(!p.entry||important){ctx.beginPath();ctx.arc(x,y,important?6:3,0,Math.PI*2);ctx.fill()}
    ctx.fillStyle=important?col:'#102127eb';ctx.fillRect(left,b.y-10,width,20)
    ctx.fillStyle=important?'#102127':col;ctx.textBaseline='middle';ctx.fillText(t,left+6,b.y+.5)
    shown.add(p.name)
  }
  const districtMap=px<.72
  if(overview){
    for(const [name,x,z] of districts.slice(1))label({x,z,name},name==='Warwick'?(w<670?'Warwick Uni':'University of Warwick'):name,'#87f2cb',true)
    // Route shields give the through roads a name at the county scale.
    // The longest run of each numbered road supplies the anchor.
    const used=new Set()
    for(const r of streets){
      const code=r.name.match(/^A[0-9]{2,3} /)?.[0].trim()
      if(!code||used.has(code))continue
      const p=anchor(r,.5),[x,y]=xy(p)
      if(x<0||x>w||y<top||y>bottom||line.some(q=>hit(q,rect(x,y,4,4))))continue
      const size=code.length*3.5+4
      for(const k of [1,-1]){
        const b=rect(x+(size+7)*k,y,size,9)
        if(!clear(b)||!free(b))continue
        ctx.strokeStyle='#748f95';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+8*k,y);ctx.stroke()
        ctx.fillStyle='#1b383f';ctx.fillRect(b.x-size,y-8,size*2,16)
        ctx.textBaseline='middle';ctx.font=font(10);ctx.fillStyle='#bcd5d8'
        ctx.fillText(code,b.x-ctx.measureText(code).width/2,y)
        labels.push({...b,p})
        used.add(code);break
      }
    }
    ctx.fillStyle='#fff5dd';ctx.beginPath();ctx.arc(...xy(player),5,0,Math.PI*2);ctx.fill()
    return labels
  }
  // Keep the name beside its road even when the midpoint is off the
  // paper. Clip the straight run to the visible page before placing it.
  const limit=min(45,ceil(w*(bottom-top)/18100))
  let count=0
  function street(run){
    if(count>=limit||run.l*px<31||shown.has(run.name))return
    const [x,y]=xy(run),[u,v]=xy({x:run.u,z:run.v})
    if(max(x,u)<0||max(y,v)<top||min(x,u)>w||min(y,v)>bottom)return
    let c=(u-x)/run.l/px,s=(v-y)/run.l/px
    let a=0,b=run.l*px
    if(c){a=max(a,((c>0?6:w-6)-x)/c);b=min(b,((c>0?w-6:6)-x)/c)}
    if(s){a=max(a,((s>0?top:bottom)-y)/s);b=min(b,((s>0?bottom:top)-y)/s)}
    if(b-a<31)return
    const mid=(a+b)/2,mx=x+c*mid,my=y+s*mid
    if(c<-.02||abs(c)<=.02&&s>0){c=-c;s=-s}
    ctx.font=font(px>.85?11.5:10.5,500)
    let word=districtMap?short(run.name):run.name
    if(ctx.measureText(word).width>b-a-2)word=short(word)
    const width=ctx.measureText(word).width,room=(b-a-width)/2
    if(room<(run.priority&&districtMap?-6:1))return
    const side=max(10,min(26,7.6+run.width*px*.35))
    for(const pos of [0,-.8,.8,-.4,.4])for(const shift of [-side,side]){
      const r=rect(mx+c*room*pos-s*shift,my+s*room*pos+c*shift,width/2+2,7.25,c,s)
      if(!clear(r)||!free(r))continue
      const t=(mid+room*pos*(c*(u-x)+s*(v-y)>0?1:-1))/(run.l*px)
      labels.push({...r,p:anchor(run,t)})
      ctx.save();ctx.translate(r.x,r.y);ctx.rotate(atan2(s,c));ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.lineWidth=3.5;ctx.strokeStyle='#102127';ctx.strokeText(word,0,.5)
      ctx.fillStyle=run.priority?'#c2d1cf':'#a4bdbb';ctx.fillText(word,0,.5)
      ctx.restore();shown.add(run.name);count++;return
    }
  }
  if(selected)label(selected,title,'#ffd377',true)
  if(selected?.name)shown.add(selected.name)
  function marksFor(p){
    if(p===selected||p.kind==='street')return
    if(districtMap&&!major.has(p.name)&&p.name.length>18&&!compact[p.name])return
    label(p,districtMap&&compact[p.name]||p.name,p.entry?'#87f2cb':'#f4ecd9')
  }
  for(const r of streets)if(r.priority&&(!districtMap||!['Bedford Street','Portland Street'].includes(r.name)))street(r)
  function stop(p){if(p!==selected)label(p,p.lines.join('·')+' '+p.name,'#86cfff')}
  for(const p of bus.platforms)if(p.name==='University Interchange')stop(p)
  for(const p of atlas.pois)if(major.has(p.name))marksFor(p)
  for(const p of bus.platforms)if(p.name!=='University Interchange')stop(p)
  for(const p of atlas.pois)if(!major.has(p.name))marksFor(p)
  if(px>.29)for(const r of streets)if(!r.priority&&runLongEnough(r,px))street(r)
  function runLongEnough(r,px){return r.l*px>=(px>1.3?42:px>.55?105:92)}
  return labels
}
function pick(labels,x,y){return labels.find(b=>hit(b,rect(x,y,.05,.05)))}
S.cartography={sheet,fit,ink,pick,roads}
})()
