#!/usr/bin/env node
/* Mill Weir Studio · editorial build. Run with node tools/press.js.
   The reader itself uses only the generated file and neighbouring images. */
'use strict';
const fs=require('node:fs'), path=require('node:path'), cp=require('node:child_process');
const root=path.resolve(__dirname,'..'), books=path.join(root,'chronicles');
const read=p=>fs.readFileSync(path.join(root,p),'utf8').trim();
const list=(folder,re)=>fs.readdirSync(path.join(books,folder)).filter(f=>re.test(f))
  .sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(f=>folder+'/'+f);
const git=(...args)=>cp.execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>(''+n).padStart(3,'0');
const pretty=s=>s.split('/').pop().replace(/\.[^.]+$/,'').replace(/^\d+[-_]/,'').replace(/[-_]/g,' ').replace(/^\w/,v=>v.toUpperCase());
const pictures=list('screenshots',/\.(png|jpe?g|webp)$/i).map((src,id)=>({id,src,alt:pretty(src)}));
const ideaFiles=list('experiments',/^[^\.]/), firstIn={}, commits=[];
let tags=[];
try {
  const log=git('log','--reverse','--date=iso','--format=!%h%x09%ad%x09%s','--name-status');
  for(const line of log.split('\n')){
    const [op,src,msg]=line.split('\t');
    if(op.startsWith('!')) commits.push({id:op.slice(1),date:src.slice(0,19),title:msg});
    else if(op[0]==='A' && src.startsWith('chronicles/')) firstIn[src.slice(11)]=commits.at(-1).id;
  }
  tags=git('tag','--sort=creatordate','--format=%(refname:short)%09%(subject)').split('\n').filter(Boolean)
    .map(line=>{const [name,title]=line.split('\t');return {name,title,id:git('rev-parse','--short',name+'^{}')}});
} catch(err){console.warn('Incomplete Git metadata',err.message)}
function link(src){
  if(/^https:\/\//i.test(src))return src;
  if(/^https?:|^data:|^javascript:|^\//i.test(src))return '#';
  return esc(path.posix.normalize('entries/'+src));
}
const notes=[...list('entries',/\.md$/),...list('retrospectives',/\.md$/)].map(src=>{
  const [h,line,...rest]=read('chronicles/'+src).split(/\r?\n/);
  const [date,who,stage]=line.split(/\s*\|\s*/);
  if(!stage)console.warn('Check byline',src);
  const [author,role]=(who||'Studio').split(/\s+[·•]\s+/);
  const title=h.replace(/^#+\s*(\d+\s*[·–-]\s*)?/,'');
  const body=(stage?rest:[line,...rest]).join('\n').trim();
  return {date,author,role,stage,title,body,src,commit:firstIn[src],retro:src.startsWith('retro')};
}).sort((a,b)=>a.date.localeCompare(b.date));
notes.forEach((n,i)=>{
  n.num=pad(i+1); n.key=(n.retro?'retro-':'')+n.src.split('/')[1].slice(0,-3);
  for(const [,alt,src] of n.body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)){
    const p=pictures.find(p=>p.src===link(src));
    if(p&&!p.note){p.alt=alt;p.note=n}
  }
});
const people=list('contributors',/\.md$/).map(src=>{
  const [h,...rest]=read('chronicles/'+src).split(/\r?\n/);
  const [name,role]=h.replace(/^#+\s*/,'').split(/\s+[·•]\s+/);
  const chapters=notes.filter(n=>n.author===name);
  return {name,role:role||chapters[0]?.role,chapters,body:rest.join('\n').trim(),src}
});
const sign=a=>a.toLowerCase().replace(/\W/g,'-');
// Reserve the space for each lazy plate. A new chapter shouldn't jump away
// from its anchor while the browser decodes pictures earlier in the book.
const dims=new Map();
function dimensions(src){
  if(dims.has(src))return dims.get(src);
  let w,h,fd;
  try {
    fd=fs.openSync(path.join(books,src),'r');
    const data=Buffer.alloc(8192);
    const n=fs.readSync(fd,data);
    if(data.readUInt32BE(0)===0x89504e47){
      w=data.readUInt32BE(16);h=data.readUInt32BE(20);
    } else if(data.readUInt16BE(0)===0xffd8) {
      for(let p=2;p<n-9 && data[p]===255;p+=2+data.readUInt16BE(p+2)){
        if([192,193,194].includes(data[p+1])){h=data.readUInt16BE(p+5);w=data.readUInt16BE(p+7);break}
      }
    }
  } catch(e){console.warn('Unavailable image',src)} finally{if(fd!==undefined)fs.closeSync(fd)}
  const attr=w&&h?' width="'+w+'" height="'+h+'"':'';
  dims.set(src,attr);return attr;
}
function inline(s){
  return esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g,'<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,caption,src)=>`<a href="${link(src)}">${caption}</a>`);
}
function pic(p,cls='',lazy=true){
  return `<a class="image ${cls}" href="${esc(p.src)}" data-plate="${p.id}" aria-label="Enlarge ${esc(p.alt)}"><img${dimensions(p.src)} ${lazy?'loading="lazy"':''} src="${esc(p.src)}" alt="${esc(p.alt)}"></a>`
}
function prose(body){
  return body.split(/\n\s*\n/).map(block=>{
    if(block.startsWith('```'))return '<pre>'+esc(block.split('\n').slice(1,-1).join('\n'))+'</pre>';
    if(block.startsWith('##'))return '<h4>'+inline(block.replace(/^#+\s*/,''))+'</h4>';
    if(block.startsWith('- '))return '<ul>'+block.split(/\n- /).map(x=>'<li>'+inline(x.replace(/^- /,''))+'</li>').join('')+'</ul>';
    return block.split(/(!\[[^\]]*\]\([^)]+\))/).filter(x=>x.trim()).map(part=>{
      const m=part.match(/^!\[(.*?)\]\((.*?)\)$/);
      if(!m)return '<p>'+inline(part)+'</p>';
      const src=link(m[2]),p=pictures.find(p=>p.src===src);
      return `<figure>${p?pic(p):'<img'+dimensions(src)+' loading="lazy" src="'+src+'" alt="'+esc(m[1])+'">'}<figcaption>${esc(m[1])}</figcaption></figure>`;
    }).join('');
  }).join('')
}
function hash(id){
  return id?`<a class="hash" href="#git-${id}">${id}</a>`:'';
}
function by(n){return `<b>${esc(n.author)}</b> · ${esc(n.role)}`}
function chip(n){return `<a href="#${n.key}" class="chip">${n.num}</a>`}
function chapter(n,i){
  const prev=notes[i-1],next=notes[i+1];
  return `<article id="${n.key}" class="chapter" data-author="${esc(n.author)}">
  <header>
   <div class="serial"><span class="code">${n.num}</span> ${esc(n.stage)} ${n.retro?' / Retrospective':''}</div>
   <h3>${esc(n.title)}</h3>
   <div class="info">${people.some(p=>p.name===n.author)?'<a href="#writer-'+sign(n.author)+'">'+by(n)+'</a>':'<span>'+by(n)+'</span>'} <time>${esc(n.date)}</time></div>
  </header>
  <div class="copy">${prose(n.body)}</div>
  <footer><span><a href="${n.src}">Manuscript</a> ${n.commit?' · First filed '+hash(n.commit):''}</span>
    <span>${prev?'<a href="#'+prev.key+'">← Previous</a>':''} <a href="${next?'#'+next.key:'#plates'}">${next?'Next':'Gallery'} →</a></span></footer>
  </article>`;
}
const textCount=notes.reduce((sum,n)=>sum+(n.body.replace(/\]\([^)]+\)/g,']').match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)||[]).length,0);
const catalog=[...notes.map(n=>[n.key,n.num+' · '+n.title,n.author+' · '+n.stage+' · '+n.date,n.body+' '+(n.commit||'')]),
  ...people.map(p=>['writer-'+sign(p.name),p.name,'Studio · '+p.role,p.body]),
  ...tags.map(t=>['git-'+t.id,t.name+' · '+t.title,'Release · '+t.id,'']),
  ...commits.map(c=>['git-'+c.id,c.title,'Commit '+c.id+' · '+c.date,'']),
  ...pictures.map(p=>['p'+p.id,p.alt,'Screenshot '+pad(p.id+1),p.src])];
const splitIndex=Math.max(1,pictures.findLastIndex(p=>p.src.includes('parade')));
const experiments=ideaFiles.map(src=>`<a class="test" href="${esc(src)}">${/\.(png|jpe?g|webp)$/i.test(src)?'<img src="'+esc(src)+'" loading="lazy" alt="">':''}<span>${esc(src.split('/')[1])}<b>↗</b></span></a>`).join('');
const scope={window:{}};
scope.window=scope;
for(const file of ['geometry','atlas','buildings','town','campus','venues'])require('node:vm').runInNewContext(read('game/'+file+'.js'),scope,{timeout:2000});
const atlas=scope.window.atlas;
function plan(name,x,z){
  const d=390;
  const near=pts=>pts.some(([a,b])=>Math.abs(x-a)<d*1.6&&Math.abs(z-b)<d*1.6);
  const pt=([a,b])=>Math.round(a-x)+','+Math.round(b-z);
  const fill=(pl,c)=>pl.filter(f=>near(f.points)).map(f=>`<polygon points="${f.points.map(pt).join(' ')}" fill="${c}"/>`).join('');
  const roads=atlas.roads.filter(f=>near(f.points)).map(f=>`<polyline points="${f.points.map(pt).join(' ')}" fill="none" stroke="${f.kind==='rail'?'#927d64':f.kind==='path'?'#fff8df':'#fffef4'}" stroke-width="${f.width+1}"/>`).join('');
  const bld=atlas.buildings.filter(b=>near([[b.x,b.z]])).map(b=>`<rect x="${Math.round(b.x-x-b.w/2)}" y="${Math.round(b.z-z-b.d/2)}" width="${Math.round(b.w)}" height="${Math.round(b.d)}" fill="${b.name?'#a93921':'#365b55'}" transform="rotate(${Math.round(b.yaw*180/Math.PI)} ${pt([b.x,b.z])})"/>`).join('');
  return `<figure><svg viewBox="-390 -390 780 780" role="img" aria-label="Game plan of ${name}"><rect x="-390" y="-390" width="780" height="780" fill="#ddd8c6"/>${fill(atlas.parks,'#a4b68e')}${fill(atlas.water,'#71a4b4')}${roads}${bld}</svg><figcaption>${name}</figcaption></figure>`
}
const plans=[['Royal Leamington Spa',0,-65],['University of Warwick',-1050,-4350],['Coventry',1400,-5940]].map(v=>plan(...v)).join('');
const archiveMD=[
  '# Last Bus Home · development journal','',
  '[Open the illustrated edition](chronicles/index.html) · [Frames](chronicles/index.html#plates) · [Studio](chronicles/index.html#studio) · [Workshop](chronicles/index.html#workshop)','',
  'The sequence follows the times on the bylines. Each hash identifies the commit that first added the manuscript. Run `node tools/press.js` to refresh both indexes.','',
  '| No. | Chapter | Byline | Written | Milestone | First filed |','|---|---|---|---|---|---|',
  ...notes.map(n=>`| ${n.num} | [${n.title}](chronicles/${n.src}) | ${n.author} | ${n.date} | ${n.stage} | ${n.commit||'—'} |`),
  ...(tags.length?['','## Releases','',...tags.map(t=>'- **'+t.name+'** · '+t.title+' · '+t.id)]:[]),
  '','## Contributors','',...people.map(p=>'- ['+p.name+'](chronicles/'+p.src+') · '+p.role),
  '','## Screenshots','',...pictures.map(p=>'- ['+p.alt+'](chronicles/'+p.src+')'),
  '','## Experiments','',...ideaFiles.map(p=>'- ['+p.slice(12)+'](chronicles/'+p+')'),''].join('\n');

const styles=`
:root{--paper:#f6f3ea;--ink:#133b38;--copy:#293631;--soft:#5b665e;--edge:#c4c6b8;--red:#ab3b25;--m:ui-monospace,"SF Mono",Menlo,Monaco,monospace;--s:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;--book:Georgia,"Times New Roman",serif}
*{box-sizing:border-box}
html{scroll-padding-top:94px;background:var(--paper);color:var(--ink);font-family:var(--s);-webkit-font-smoothing:antialiased}
body,h1,h2,h3,h4,figure,p,ul{margin:0}a,button{color:inherit;text-underline-offset:3px}a{text-decoration:none}button,select,input{font:inherit}
button{border:none;background:none;cursor:pointer;padding:0}img,svg{display:block;max-width:100%}img{width:100%}::selection{background:#f4c364;color:#1d3835}
:is(a,button):hover{color:var(--red)}:focus-visible{outline:3px solid #c6822e;outline-offset:4px}
.wrap{width:min(1340px,90vw);margin-inline:auto}
.sr{clip-path:inset(100%);position:absolute;overflow:hidden;width:1px;height:1px}
#mast{position:sticky;top:0;z-index:4;background:var(--paper);border-top:5px solid var(--ink);border-bottom:1px solid var(--edge)}
.mast,.logo,nav,nav button,.row,.info,.chapter footer,.read,.stop,.bar,.actions,.stops,.chapter footer>span:last-child{display:flex;align-items:center}
.mast,.row,.info,.chapter footer,.bar,.actions,.stops{justify-content:space-between}
.mast{min-height:70px;gap:20px}
.logo{gap:12px;font-weight:780;font-size:18px;letter-spacing:-.65px}
.logo svg{width:42px}
nav{gap:clamp(12px,2.5vw,45px);font-size:14px;font-weight:580}
nav button{gap:8px}
nav svg{width:18px}
kbd{border:1px solid var(--edge);border-radius:3px;padding:2px 6px;font:12px var(--m);color:var(--soft)}
#prog{position:absolute;bottom:-2px;height:2px;background:var(--red);width:0}
.hero{display:grid;grid-template-columns:41% 56%;justify-content:space-between;align-items:center;gap:0;padding-top:clamp(35px,5vw,72px)}
.eyebrow,.serial,.read,.stop,.info time,.hash,.chip,.meta,.code,.stat small,figcaption,.mini,.log time,.bar,.jacket,.topline{
font:600 11px/1.45 var(--m);text-transform:uppercase;letter-spacing:1.1px}
.eyebrow,.serial,.topline{color:var(--red)}
.eyebrow{display:flex;align-items:center;gap:12px}
.eyebrow:before{content:"";width:26px;border-bottom:2px solid}
h1,h2,h3{font-family:var(--book);font-weight:400}
h1{font-size:clamp(68px,10.2vw,155px);line-height:.87;letter-spacing:-.045em;margin:.18em 0 .17em -.045em}
h1 i{font-weight:400;letter-spacing:-.047em}
h1 em{color:var(--red)}
.deck{font:clamp(17px,1.52vw,24px)/1.46 var(--book);max-width:33ch;letter-spacing:-.018em;color:var(--copy)}
.read{font-size:12px;gap:22px;margin-top:clamp(22px,2.4vw,36px);width:max-content;padding-bottom:7px;border-bottom:2px solid var(--red)}
.read span{font:23px/.9 var(--s);color:var(--red)}
.image{display:block;position:relative;cursor:zoom-in;background:#d0d8cc;overflow:hidden}.image img{height:auto}
.image:after{content:"+";font:26px/1 var(--s);position:absolute;bottom:12px;right:12px;background:var(--ink);color:white;padding:4px 10px 7px;border-radius:50%;opacity:0;transition:opacity .15s}
.image:is(:hover,:focus-visible):after{opacity:1}
.cover{position:relative}
.cover img{aspect-ratio:1.46;object-fit:cover;transform:scale(1.05)}
.jacket{background:var(--red);color:#fff6e1;position:absolute;top:0;left:0;padding:8px 13px;pointer-events:none}
figcaption,.mini,.info time{font-size:11px;color:var(--soft);font-weight:500;letter-spacing:.5px}
figcaption{padding-top:10px;line-height:1.55;text-transform:none}
.cover figcaption{display:flex;justify-content:space-between;gap:22px}
.cover figcaption span{white-space:nowrap;text-transform:uppercase}
.stops{position:relative;margin:clamp(28px,4vw,64px) 0 1px;padding:19px 0;border-block:1px solid var(--ink)}
.stops:before{position:absolute;content:"";background:var(--red);height:2px;left:0;right:0}
.stop{position:relative;background:var(--paper);gap:12px;padding:0 17px;font-size:11px;letter-spacing:.8px}
.stop:first-child{padding-left:0}.stop:last-child{padding-right:0}
.stop:before{width:10px;height:10px;border:3px solid var(--red);border-radius:50%;content:""}
.stop:first-child:before,.stop:last-child:before{background:var(--red)}
.section{padding-top:68px;margin-top:20px}
#journal{display:grid;grid-template-columns:minmax(250px,29%) minmax(0,690px);gap:clamp(40px,8vw,132px);align-items:start;padding-top:58px;margin-bottom:40px}
aside{position:sticky;top:100px;display:flex;flex-direction:column;max-height:calc(100vh - 128px)}
aside h2{font-size:38px;letter-spacing:-1.3px;line-height:1.12}
aside .row{padding-bottom:16px;gap:8px}
#contents{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--edge) transparent;border-block:1px solid var(--edge)}
#contents a{display:flex;gap:17px;align-items:baseline;padding:13px 6px;border-bottom:1px solid var(--edge);position:relative}
#contents a:last-child{border-bottom:0}
#contents small{font:11px var(--m)}
#contents strong{font-size:14px;line-height:1.43;letter-spacing:-.2px;font-weight:550}
#contents a[aria-current]{color:var(--red);background:#eee9dc}
#contents a[aria-current] strong{font-weight:700}
.jump{align-self:start;margin-top:16px;font:600 12px/1.5 var(--s)}
.mobile{display:none}
.serial{display:flex;gap:12px;align-items:center}
.code{background:var(--red);padding:5px 8px 4px;color:#fff;white-space:nowrap;font-size:12px}
.chapter{margin-bottom:65px}
.chapter h3{font-size:clamp(43px,4.7vw,68px);letter-spacing:-.035em;line-height:1.02;margin:22px 0}
.info,.chapter footer{gap:10px;flex-wrap:wrap;line-height:1.5;font-size:14px}
.info{border-bottom:1px solid var(--edge);padding-bottom:18px}
.chapter footer{border-block:1px solid var(--edge);padding:15px 0;color:var(--soft);font-size:13px}
.chapter footer>span:last-child{gap:24px;font-weight:600;color:var(--ink)}
.copy{font:clamp(19px,1.5vw,22px)/1.72 var(--book);color:var(--copy);overflow-wrap:anywhere}
.copy p,.copy figure,.copy ul,.copy h4{margin:1.15em 0}
.copy a:not(.image),.bio a{text-decoration:underline;text-decoration-thickness:1px;text-decoration-color:var(--red)}
.copy p:first-of-type:first-letter{float:left;font:3.7em/.87 var(--book);padding:.075em .085em 0 0;color:var(--red)}
.copy img{height:auto}
.copy code,.bio code{font:.8em var(--m);color:var(--red)}
.hash{font:500 12px var(--m);color:var(--red);text-transform:lowercase;letter-spacing:0}
.section>.row{border-top:3px solid var(--ink);padding:20px 0 30px;gap:14px;align-items:baseline;flex-wrap:wrap}
.section h2{font-size:clamp(42px,6vw,82px);letter-spacing:-.064em}
.still{display:grid;gap:26px;grid-template-columns:repeat(3,1fr)}
.still img{aspect-ratio:1.6;object-fit:cover}
.still figcaption{font:14px/1.48 var(--s);letter-spacing:0}
.still figcaption b{color:var(--red);font:12px var(--m);margin-right:9px}
.still figcaption a{text-decoration:underline}
.compare{margin-bottom:45px;padding:clamp(15px,3vw,42px);background:var(--ink);color:var(--paper)}
.compare h3,.work h3,.profile h3{font-size:clamp(30px,3.2vw,54px);letter-spacing:-.045em;margin-bottom:12px}
.compare .actions{gap:18px;flex-wrap:wrap;margin-bottom:18px}
.compare label{display:flex;gap:9px;align-items:center;max-width:100%;font-size:13px}
select{padding:7px;border:1px solid var(--edge);background:var(--paper);color:var(--ink);border-radius:2px;max-width:min(32vw,330px)}
#split{position:relative;aspect-ratio:1.6;overflow:hidden;background:#0d2725;--at:50%}
#split img,#split input{position:absolute;width:100%;height:100%;object-fit:contain;inset:0}
#split img+img{clip-path:inset(0 0 0 var(--at))}
#split input{cursor:ew-resize;z-index:1;margin:0;opacity:0}
#split div{position:absolute;inset:0 auto 0 var(--at);border-left:2px solid white}
#split div:after{position:absolute;top:50%;left:-1px;transform:translate(-50%,-50%);content:"↔";border-radius:50%;background:#fff;color:var(--ink);padding:5px 9px 8px;font-size:24px}
#split:focus-within{outline:3px solid #f4c364}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;background:var(--ink);color:var(--paper);padding:30px}
.stat{display:grid;gap:6px;text-align:center;font:46px/1 var(--book)}
.stat small{color:#e7c883}
.byline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:36px}
.profile{border-top:1px solid var(--edge);padding:18px 0}
.bio{font:18px/1.6 var(--book);color:var(--copy);margin:14px 0}
.chip{display:inline-block;margin:2px 5px 2px 0;padding:4px 7px;border:1px solid var(--edge)}
.work h3{margin-top:35px}
.work .bio{max-width:75ch}
.mapgrid,.steps,.tests{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.steps{border-block:1px solid var(--edge);padding:24px 0}
.steps section{display:grid;gap:8px;align-content:start;font:17px/1.55 var(--book)}
.steps strong{font:650 17px var(--s)}
pre{background:#143532;color:#f5efd8;white-space:pre-wrap;overflow:auto;overflow-wrap:anywhere;font:14px/1.6 var(--m);padding:25px}
.test{display:flex;flex-direction:column;justify-content:end;background:#ece7dc;overflow-wrap:anywhere}
.test span{font:13px var(--m);display:flex;justify-content:space-between;padding:20px;gap:10px}
.test b{color:var(--red)}
.log{border-top:1px solid var(--edge)}
.log li{display:grid;grid-template-columns:auto 175px 1fr;align-items:baseline;gap:16px;padding:14px 0;border-bottom:1px solid var(--edge);font-size:15px;line-height:1.55}
.log time{font-weight:500;letter-spacing:.5px;color:var(--soft)}
.log li:target{background:#f3dfb3}
.releases{display:grid;gap:8px}.releases a{display:block;padding:12px 0;border-bottom:1px solid var(--edge);font-size:16px;line-height:1.5}.releases b{color:var(--red);padding-right:12px}
.end{margin:90px 0 0;padding:42px 0;background:var(--ink);color:var(--paper)}
.end a:hover,.compare a:hover,#viewer a:hover,#viewer button:hover{color:#e7c883}
dialog{background:var(--paper);color:var(--ink);border:none;padding:26px;width:min(690px,94vw);max-height:85vh;margin:auto}
dialog::backdrop{background:rgba(10,23,26,.8)}
.bar button{font-size:26px;line-height:1}
#search{width:100%;border:none;border-bottom:2px solid var(--ink);padding:15px 0;font:28px var(--book);background:none;color:var(--ink);border-radius:0}
#matches{max-height:46vh;overflow:auto;margin-top:15px}
#matches a{display:grid;gap:6px;padding:15px 0;border-bottom:1px solid var(--edge);font-size:16px}
#matches span,#count{font:13px/1.5 var(--s);color:var(--soft)}
#count{display:block;margin-top:12px}
#viewer{background:var(--ink);color:var(--paper);width:min(1500px,98vw);max-height:97vh;padding:20px}
#viewer img{max-height:75vh;object-fit:contain;margin:10px auto}
#viewer .actions{gap:18px;font-size:14px}
#viewer .actions button{white-space:nowrap}
#name{line-height:1.45;text-align:center}
@media(max-width:960px){
  .stop{font-size:10px;padding:0 8px;gap:7px;letter-spacing:.4px}
  .byline,.still,.tests{grid-template-columns:repeat(2,1fr)}
  #journal{gap:35px}
  .hero{grid-template-columns:44% 52%}
  .cover img{aspect-ratio:1.05}
  .deck{max-width:28ch}
}
@media(max-width:780px){
  .mast{min-height:58px}
  #journal{display:block;padding-top:34px}
  aside{position:static;max-height:none;margin-bottom:30px}
  aside .row,aside .jump,#contents,nav .label,nav kbd{display:none}
  .mobile{display:block;width:100%;max-width:none;padding:12px 8px;font-size:15px}
  .hero{display:flex;flex-direction:column;align-items:stretch;gap:25px}
  .cover img{aspect-ratio:1.56}
  h1{font-size:clamp(68px,13.5vw,107px);line-height:.97}
  h1 br{display:none}
  .deck{max-width:46ch}
  nav{font-size:13px}
  .logo{font-size:0;gap:0}
  .logo svg{width:35px}
  .stops{display:none}
  .copy{font-size:19px}
  .chapter{margin-bottom:45px}
  .section{padding-top:32px}
  .stats{grid-template-columns:repeat(2,1fr)}
  .log li{grid-template-columns:auto 1fr;gap:5px 18px}
  .log li span{grid-column:1/-1}
  .mapgrid,.steps{grid-template-columns:1fr}
  .end .row{flex-wrap:wrap;gap:20px}
}
@media(max-width:540px){
  .wrap{width:89vw}
  .mast{gap:10px}
  nav{font-size:12px;gap:14px}
  .byline,.still,.tests{grid-template-columns:minmax(0,1fr)}
  .chapter h3{font-size:39px}
  .chapter footer{gap:15px}
  .compare label{width:100%}
  select{max-width:80%}
  #viewer .actions{flex-wrap:wrap}
  #viewer .actions p{order:3;width:100%}
  #viewer img{max-height:59vh}
  #viewer{padding:12px}
}
@media print{#mast,.read,aside,.chapter footer,.compare,.end,dialog{display:none}#journal{display:block}.chapter{break-before:page}.chapter figure,header,h3,.profile{break-inside:avoid}.copy{font-size:13pt}}
`;

const cover=pictures[0];
const mapline=read('game/atlas.js').match(/function lot\([^]*?\n\}/)?.[0]||'';
const options=pictures.map(p=>`<option value="${p.id}">${pad(p.id+1)} · ${esc(p.alt)}</option>`).join('');
const playLink=fs.existsSync(path.join(root,'Last Bus Home.html'))?'<a href="../Last%20Bus%20Home.html">Open the game ↗</a>':'';
const page=`<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light"><title>Last Bus Home — A developer’s diary · Mill Weir Studio</title><style>${styles}</style></head>
<body id="front"><header id="mast"><div class="wrap mast">
<a href="#front" class="logo" aria-label="Mill Weir Studio, return to cover">
<svg viewBox="0 0 52 44" aria-hidden="true" fill="currentColor"><path d="M1 32V6Q1 2 5 2H46Q51 2 51 8V32H46a6 6 0 0 0-12 0H18a6 6 0 0 0-12 0Z"/><path fill="var(--paper)" d="M5 6H13V14H5ZM16 6H24V14H16ZM27 6H35V14H27ZM38 6H47V14H38ZM5 18H13V24H5ZM16 18H24V24H16ZM27 18H35V24H27ZM38 18H47V25H38Z"/><circle cx="12" cy="32" r="4.3"/><circle cx="40" cy="32" r="4.3"/><path d="M1 41H51" stroke="var(--red)" stroke-width="3"/></svg>
Mill Weir Studio</a>
<nav aria-label="Archive"><a href="#journal">Journal</a><a href="#plates">Gallery</a><a href="#studio">Studio</a><a href="#workshop">Workshop</a>
<button id="find" type="button" aria-label="Search the archive"><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="8.2" cy="8.2" r="6.3"/><path d="M13 13L19 19"/></svg><span class="label">Search</span><kbd>/</kbd></button></nav>
</div><div id="prog"></div></header>
<main class="wrap">
<section class="hero">
<div><div class="eyebrow">A developer’s diary</div>
<h1>Last Bus<br> <i>Home</i><em>.</em></h1>
<p class="deck">How we turned a student commute from Leamington Spa to the University of Warwick into a game set in autumn 2018.</p>
<a href="#${notes[0].key}" class="read">Start reading <span>↓</span></a></div>
${cover?`<figure class="cover">${pic(cover,'',false)}<span class="jacket">Frame 001</span><figcaption>${esc(cover.alt)}<span>${esc(firstIn[cover.src])}</span></figcaption></figure>`:''}
</section>
<div class="stops">${['Royal Leamington Spa','Kenilworth','University of Warwick','Coventry'].map(s=>'<span class="stop">'+s+'</span>').join('')}</div>
<div id="journal">
<aside><div class="row"><h2>Timetable</h2><span class="mini">${notes.length} entries</span></div>
<div id="contents">${notes.map(n=>`<a href="#${n.key}"><small>${n.num}</small><strong>${esc(n.title)}</strong></a>`).join('')}</div>
<select id="jump" class="mobile" aria-label="Jump to chapter">${notes.map(n=>`<option value="#${n.key}">${n.num} · ${esc(n.title)}</option>`).join('')}</select>
<a href="#${notes.at(-1).key}" class="jump">Latest entry ↘</a></aside>
<div>${notes.map(chapter).join('\n')}</div></div>
<section class="section" id="plates">
  <div class="row"><h2>Contact sheet</h2><span class="eyebrow">Game frames / ${pad(pictures.length)}</span></div>
  ${pictures.length<2?'':`<div class="compare"><h3>Across two frames</h3><div class="actions"><label>Left <select id="then">${options}</select></label><label>Right <select id="now">${options}</select></label></div><div id="split"><img alt="Left comparison"><img alt="Right comparison"><div></div><input type="range" min="0" max="100" value="50" aria-label="Reveal more of the left image"></div></div>`}
  <div class="still">${pictures.map(p=>`<figure id="p${p.id}">${pic(p)}<figcaption><b>${pad(p.id+1)}</b>${esc(p.alt)} ${p.note?'<a href="#'+p.note.key+'">Read '+p.note.num+' ↗</a>':''}</figcaption></figure>`).join('')}</div>
</section>
<section class="section" id="studio">
 <div class="row"><h2>On the rota</h2><span class="eyebrow">AI studio / ${people.length} bylines</span></div>
 <div class="stats">${[[notes.length,'entries'],[textCount.toLocaleString('en-GB'),'words in notes'],[commits.length,'commits'],[pictures.length,'frames']].map(([k,l])=>`<div class="stat">${k}<small>${l}</small></div>`).join('')}</div>
 <div class="byline">${people.map(p=>`<section id="writer-${sign(p.name)}" class="profile"><h3>${esc(p.name)}</h3><div class="topline">${esc(p.role)}</div><div class="bio">${prose(p.body)}</div>${p.chapters.map(chip).join('')}</section>`).join('')}</div>
</section>
<section class="section work" id="workshop">
 <div class="row"><h2>Workshop</h2><span class="eyebrow">Source &amp; evidence</span></div>
 <h3>From plot to pixel</h3>
 <p class="bio">Three plans drawn directly from the game’s atlas. Each shows a 780-metre square in game units, north at the top. Rust picks out named lots. The map is a compressed interpretation of the area.</p>
 <div class="mapgrid">${plans}</div>
 <p class="bio">${atlas.roads.length} named lines include paths, stretches of road and railway. Among them sit ${atlas.buildings.length} building footprints and ${atlas.stops.length} bus stops.</p>
 <div class="steps">
 <section><small class="topline">01 · Atlas →</small><strong>Describe a lot</strong>Moss places a footprint and gives it a height, orientation and seed. Victoria Bridge sits at the origin of this grid.</section>
 <section><small class="topline">02 · Geometry →</small><strong>Build the frontage</strong>Fern’s routines choose parts by viewing distance. The geometry recorder collects shapes and colours into batches.</section>
 <section><small class="topline">03 · WebGL 2</small><strong>Light the street</strong>Kit’s renderer draws batches of instances. The shaders add brick joints, rain-darkened surfaces and atmospheric haze.</section>
 </div>
 ${mapline?`<p class="bio">The footprint enters the map in <a href="../game/atlas.js"><code>game/atlas.js</code></a> with this function.</p><pre>${esc(mapline)}</pre>`:''}
 <h3>On the bench</h3>
 <p class="bio">Probes, diagnostic plates and experiments. Some tests load the current models. The pictures in the contact sheet above are preserved captures.</p>
 <div class="tests">${experiments}</div>
 <p class="bio">${['ARCHITECTURE','GEOGRAPHY','TESTING','CHANGELOG','PROGRESS','ROADMAP'].map(doc=>'<a href="../'+doc+'.md">'+doc.toLowerCase()+'</a>').join(' · ')}</p>
 ${tags.length||notes.some(n=>n.retro)?`<h3>Releases &amp; retrospectives</h3><div class="releases">${tags.map(t=>`<a href="#git-${t.id}"><b>${esc(t.name)}</b>${esc(t.title)}</a>`).join('')}${notes.filter(n=>n.retro).map(n=>`<a href="#${n.key}"><b>${n.num}</b>${esc(n.title)}</a>`).join('')}</div>`:''}
 <h3 id="history">The commit book</h3>
 <p class="bio">Edition compiled from the working tree at ${hash(commits.at(-1)?.id)}. The timetable follows the authors’ timestamps. “First filed” identifies the commit that added each manuscript.</p>
 <ul class="log">${commits.map(c=>`<li id="git-${c.id}">${hash(c.id)}<time>${esc(c.date)}</time><span>${esc(c.title)}</span></li>`).join('')}</ul>
</section></main>
<footer class="end"><div class="wrap row"><strong>Mill Weir Studio</strong>${playLink}<a href="#front">Back to the cover ↑</a></div></footer>
<dialog id="finder" aria-label="Search archive">
 <div class="bar">Search the archive<button aria-label="Close">×</button></div>
 <input id="search" type="search" aria-label="Search full text" placeholder="Title, author or keyword" autocomplete="off">
 <output id="count"></output><div id="matches"></div>
</dialog>
<dialog id="viewer" aria-label="Game frame">
 <div class="bar"><span id="number"></span><a id="original" target="_blank" rel="noopener">Original ↗</a><button aria-label="Close">×</button></div>
 <img id="large" alt=""><div class="actions"><button id="prev">← Previous</button><p id="name"></p><button id="next">Next →</button></div>
</dialog>
<script>
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const catalog=${JSON.stringify(catalog).replaceAll('<','\\u003c')};
const shots=${JSON.stringify(pictures.map(p=>[p.src,p.alt])).replaceAll('<','\\u003c')};
const viewer=$('#viewer'),finder=$('#finder'), query=$('#search'), results=$('#matches');
for(const d of [finder,viewer]){d.querySelector('.bar button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}}
function find(){
 const words=query.value.toLowerCase().trim().split(/\\s+/);
 const match=catalog.filter(r=>words.every(w=>r.join(' ').toLowerCase().includes(w)));
 results.replaceChildren();
 $('#count').textContent=match.length?match.length+(match.length===1?' match':' matches'):'No matches. Try another spelling or a shorter phrase.';
 for(const [id,title,meta,body] of match){
   const a=document.createElement('a'),s=document.createElement('span');
   a.href='#'+id;a.textContent=title;s.textContent=meta;a.append(s);
   if(body&&words[0]){
     const at=body.toLowerCase().indexOf(words[0]);
     if(at>=0){
       const text=document.createElement('span');
       text.textContent=(at>44?'…':'')+body.slice(Math.max(at-44,0),at+108)+(body.length>at+108?'…':'');a.append(text)
     }
   }
   a.onclick=()=>finder.close();results.append(a)
 }
 results.scrollTop=0;
}
$('#find').onclick=()=>{finder.showModal();query.focus();query.select();find()};
query.oninput=find;query.onkeydown=e=>{if(e.key==='Enter')results.firstElementChild?.click()};
let index=0;
function show(i){
 index=(i+shots.length)%shots.length;
 const [src,caption]=shots[index];
 $('#large').src=src;$('#large').alt=caption;$('#original').href=src;
 $('#name').textContent=caption;$('#number').textContent='Frame '+(index+1)+' of '+shots.length;
 if(!viewer.open)viewer.showModal()
}
all('[data-plate]').forEach(a=>a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();show(+a.dataset.plate)});
$('#prev').onclick=()=>show(index-1);$('#next').onclick=()=>show(index+1);
if(shots.length===1)$('#prev').hidden=$('#next').hidden=true;
document.addEventListener('keydown',e=>{
 if(viewer.open){if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}
 else if(!finder.open&&e.key==='/'&&!e.metaKey&&!e.ctrlKey){e.preventDefault();$('#find').click()}
});
if($('#split')){
 $('#now').value='${splitIndex}';
 const inputs=[$('#then'),$('#now')];
 function refresh(){all('#split img').forEach((el,i)=>{const [src,alt]=shots[+inputs[i].value];el.src=src;el.alt=alt})}
 inputs.forEach(el=>el.onchange=refresh);refresh();
 $('#split input').oninput=e=>$('#split').style.setProperty('--at',e.target.value+'%')
}
const topics=all('.chapter'),links=all('#contents a'), box=$('#contents');
let last=-1,queued=false;
function progress(){
 queued=false;
 $('#prog').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';
 const current=Math.max(0,topics.findLastIndex(e=>e.getBoundingClientRect().top<innerHeight*.36));
 if(last===current)return;
 links[last]?.removeAttribute('aria-current');last=current;
 const a=links[current];a.setAttribute('aria-current','location');$('#jump').selectedIndex=current;
 const t=a.getBoundingClientRect(),b=box.getBoundingClientRect();
 if(t.bottom>b.bottom||t.top<b.top)box.scrollTop+=t.top-b.top-box.clientHeight*.35;
}
$('#jump').onchange=e=>location.hash=e.target.value;
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(progress)}},{passive:true});
progress();
</script></body></html>`;
// Spot transcription errors while the author can still fix the source.
const markup=page.split('<script>')[0], targets=new Set();
for(const [,id] of markup.matchAll(/\bid="([^"]+)"/g)){
  if(targets.has(id))console.warn('Duplicate anchor',id);
  targets.add(id)
}
for(const [,url] of markup.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(url.startsWith('https://'))continue;
  if(url.startsWith('#')){
    if(!targets.has(url.slice(1)))console.warn('Missing bookmark',url);
  } else if(!fs.existsSync(path.join(books,decodeURI(url.split(/[?#]/)[0])))){
    console.warn('Missing local file',url);
  }
}
fs.writeFileSync(path.join(books,'index.html'),page);
fs.writeFileSync(path.join(root,'CHRONICLES.md'),archiveMD);
console.log('Published',notes.length,'chapters,',pictures.length,pictures.length===1?'frame,':'frames,',commits.length,'commits and',people.length,'profiles.');

