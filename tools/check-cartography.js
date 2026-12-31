// Offline route book regression. Instrument the returned label hit regions
// without changing either the game or a player's save. Optional --sizes
// repeats at laptop and Retina resolutions, --pictures keeps actual frames.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..'),work=path.join(root,'.work','lettering-map')
function probe(){
  const S=game,B=S.cartography,original=B.ink,$=q=>document.querySelector(q)
  const report={w:innerWidth,h:innerHeight,scale:devicePixelRatio,n:0,pages:0,roads:0,labels:0}
  let boxes,page,elapsed=[]
  const check=(ok,text)=>{if(!ok)throw Error(text+' at '+[innerWidth,innerHeight]);report.n++}
  B.ink=(ctx,spec)=>{
    page=spec.page
    const start=performance.now()
    boxes=original(ctx,spec)
    elapsed.push(performance.now()-start)
    return boxes
  }
  function search(q){
    const box=$('#search')
    box.value=q;box.dispatchEvent(new Event('input',{bubbles:true}))
  }
  function choose(selector,text){
    const b=[...document.querySelectorAll(selector+' button')].find(b=>b.textContent===text)
    check(!!b,text+' missing')
    b.click()
  }
  function point(o){
    const plan=$('#plan'),e={clientX:o.x,clientY:o.y,offsetX:o.x,offsetY:o.y}
    plan.setPointerCapture=()=>{}
    try{plan.onpointerdown(e);plan.onpointerup(e)}finally{delete plan.setPointerCapture}
  }
  function checkPage(label){
    const canvas=$('#plan').getBoundingClientRect()
    const top=Math.max($('#key').getBoundingClientRect().bottom,$('#tools').getBoundingClientRect().bottom)
    const bottom=$('#pin').hidden?canvas.bottom:$('#pin').getBoundingClientRect().top
    check(page.w===Math.round(canvas.width)&&page.h===Math.round(canvas.height),label+' canvas size')
    check(!$('#pin').hidden&&$('#pin').scrollWidth<=$('#pin').clientWidth+1,label+' card width')
    check($('#results').scrollWidth<=$('#results').clientWidth+1,label+' list width')
    report.pages++
    for(const box of boxes){
      report.labels++
      const name=label+' '+box.p.name
      check(box.x-box.dx>0&&box.x+box.dx<=page.w,name+' clipped side')
      check(box.y-box.dy+canvas.top>top&&box.y+box.dy+canvas.top<bottom,name+' under a control')
      check(B.pick(boxes,box.x,box.y)===box,name+' obscured centre')
      for(const a of [-1,1])for(const b of [-1,1]){
        const x=box.x+.93*(box.c*box.w*a-box.s*box.h*b),y=box.y+.93*(box.s*box.w*a+box.c*box.h*b)
        check(B.pick(boxes,x,y)===box,name+' overlaps another label')
      }
      // Permanent place pins like The Parade deliberately land on a pavement.
      if(box.p.kind!=='street'||atlas.pois.includes(box.p))continue
      report.roads++
      const nearest=world.segments.filter(s=>s.road.name===box.p.name)
      check(nearest.some(s=>{
        const dx=box.p.x-s.a.x,dz=box.p.z-s.a.z
        const t=Math.max(0,Math.min(s.l,s.sin*dx-s.cos*dz))
        return Math.hypot(dx-s.sin*t,dz+s.cos*t)<=s.w/2
      }),name+' pin off the street')
    }
  }
  try{
    S.ui.map()
    check(S.panel==='map'&&$('.indexNote').textContent.includes('Straight line'),'Distance legend')
    checkPage('First opening')
    check(boxes.some(b=>b.p.name==='Newbold Terrace'),'Missing Newbold Terrace')
    for(const [query,place] of [['Leamington','The Parade'],['Coventry','Broadgate'],['Cannon Park','Cannon Park Shopping Centre'],['Cannon Park stop','Cannon Park'],['Spencer Street','Spencer Street'],['MS.02','Mathematics'],['AMMC','Advanced Materials Manufacturing Centre'],
      ['pub','The Benjamin Satchwell'],['bus','Parade'],['Nissan','My red Pixo'],['my car','My red Pixo'],
      ['Warwick','The Piazza'],['Warwick Street','Warwick Street'],['home','Jo’s house'],['Train Station','Royal Leamington Spa station'],['business','Warwick Business School']]){
      search(query)
      check($('#pin h2')?.textContent===place,query+' led to '+$('#pin h2')?.textContent)
      checkPage(query)
    }
    // 'pub' once returned the Public Library. 'bus' preferred Business
    // School. A category should be complete, ordered by distance and
    // respect the currently selected district.
    function category(q,expected){
      search(q)
      const items=[...document.querySelectorAll('#results button span:first-child')].map(b=>b.firstChild.textContent)
      check(items.length===expected.length&&expected.every(n=>items.includes(n)),q+' found '+items.join(', '))
    }
    const pubs=['The Benjamin Satchwell',"Kelsey's",'The Dirty Duck','The Jet','The Aardvark']
    const clubs=['Smack','Neon','Shades','The Copper Rooms','Kasbah']
    category('pubs',pubs);category('clubs',clubs);category('nightclub',clubs);category('nightlife',[...pubs,...clubs])
    const rail=atlas.pois.filter(p=>p.kind==='rail').map(p=>p.name)
    category('train',rail)
    category('Railway Station',[...rail,'Railway Station'])
    check(document.querySelector('#results .stopRow')?.textContent.startsWith('Railway Station'),'U1 stop lost among rail pins')
    category('café',['Procaffeinate','Curiositea','Rootes Building'])
    for(const q of ['bus','U1','11'])category(q,bus.platforms.filter(p=>q==='bus'||p.lines.includes(q)).map(p=>p.name))
    choose('#regions','Warwick')
    category('pub',['The Dirty Duck']);category('nightlife',['The Dirty Duck','The Copper Rooms'])
    choose('#regions','All')
    search('zzz no stop')
    check($('#pin').hidden&&!$('#matches').textContent.startsWith('1 '),'Stale search target')
    for(const district of ['Leamington','Warwick','Kenilworth','Coventry','All']){
      choose('#regions',district)
      checkPage(district)
    }
    for(const name of ['Leamington','Warwick','Kenilworth','Coventry'])
      check(boxes.some(b=>b.p.name===name),name+' missing on overview')
    point(boxes.find(b=>b.p.name==='Warwick'))
    check($('#pin h2')?.textContent==='The Piazza','Clicking Warwick')
    checkPage('Warwick hit')
    choose('#regions','All')
    search('Bath Street')
    const rd=boxes.find(b=>b.p.name==='Spencer Street')||boxes.find(b=>b.p.kind==='street'&&Math.abs(b.s)>.5)
    check(rd,'Missing clickable street')
    point(rd)
    check($('#pin h2')?.textContent===rd.p.name,'Clicking '+rd.p.name)
    checkPage('Street hit')
    choose('#tools','＋');checkPage('Zoom in')
    choose('#tools','−');checkPage('Zoom out')
    S.guide.keys({code:'KeyW',target:document})
    checkPage('Pan north')
    choose('#regions','All')
    check(S.renderer.gl.getError()===0,'WebGL')
    report.median=elapsed.sort((a,b)=>a-b)[elapsed.length>>1]
  }catch(e){report.error=e.stack}
  document.body.dataset.lettering=encodeURIComponent(JSON.stringify(report))
}
fs.mkdirSync(work,{recursive:true})
const file=path.join(work,'route.html')
fs.writeFileSync(file,fs.readFileSync(path.join(root,'Last Bus Home.html'),'utf8')
  .replace('<head>','<head><base href="'+pathToFileURL(root+path.sep).href+'">')
  .replace('</body>',()=>'<script>('+probe+')()</script></body>'))
const sizes=[[1210,760,1]]
if(process.argv.includes('--sizes'))sizes.push([900,600,1],[1512,982,2],[1024,640,1],[1280,720,2])
for(const [w,h,dpr] of sizes){
  const args=['--headless','--user-data-dir='+path.join(work,'profile'),'--host-resolver-rules=MAP * ~NOTFOUND',
    '--disable-background-networking','--disable-component-update','--no-first-run','--no-default-browser-check',
    '--disable-extensions','--disable-sync','--disable-breakpad','--disable-crash-reporter',
    '--window-size='+[w,h],'--force-device-scale-factor='+dpr,'--virtual-time-budget=1700','--hide-scrollbars','--dump-dom']
  if(process.argv.includes('--pictures'))args.push('--screenshot='+path.join(work,'overview-'+w+'.png'))
  args.push(pathToFileURL(file).href+'?test=1')
  const r=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args,
    {encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024})
  if(r.error)throw r.error
  const data=r.stdout.match(/data-lettering="([^"]+)"/)?.[1]
  if(r.status||!data)throw Error(r.stdout.match(/id="fault"[^>]*>([^<]+)/)?.[1]||r.stderr.slice(-260))
  const report=JSON.parse(decodeURIComponent(data))
  console.log('Route book',JSON.stringify(report))
  if(report.error)process.exitCode=1
}
