// South Leam. Street-to-street joins checked in SOUTH.md. Local metres,
// increasing Z south. Loaded after town.js so the central layout and seeds stand.
(() => {
'use strict';
const A=window.atlas,{PI,hypot,atan2,cos,sin,round}=Math;
const S=PI,E=PI/2,W=-PI/2,N=0;
let seq=31501;
const seed=()=>seq=Math.imul(seq,1664525)+1013904223>>>0;
const names=new Set(['Ranelagh Terrace','Brunswick Street','Tachbrook Road','Clemens Street','Tachbrook Street','Radcliffe Gardens','Shrubland Street']);
A.roads=A.roads.filter(r=>!(names.has(r.name)&&r.points[0][1]>=228));
A.buildings=A.buildings.filter(b=>!(b.type==='terrace'&&b.z>=280&&b.z<480&&b.x>=-187&&b.x<207));
const high=A.roads.find(r=>r.name==='High Street'&&r.points[0][1]===228);
high.points.splice(4,0,[81,228]);
A.buildings=A.buildings.filter(b=>!(b.type==='highstreet'&&b.z===213&&b.x>60&&b.x<116));
// The odd-numbered row (including Kelsey’s and Sicilian) is on the
// north. Relocate the actual venue lots before doors, queues and routes
// are compiled, then refit the intervening shops around Wise Street.
for(const b of A.buildings){
  if(b.venue==="Kelsey's")Object.assign(b,{yaw:S,z:212.5,d:13});
  if(b.venue==='Shades')Object.assign(b,{yaw:N,z:242.5});
  if(b.type!=='highstreet'||b.venue)continue;
  if(b.x===-28.75&&b.z===213)Object.assign(b,{x:-33.75,w:13.35});
  if(b.x===-5.45&&b.z===213.5)Object.assign(b,{yaw:N,z:242.5});
  if(b.x===-6.5&&b.z===243)Object.assign(b,{yaw:S,z:213});
}
A.buildings.push({x:-24.9,z:243,w:15.86,d:12,h:8.38,type:'highstreet',yaw:N,name:'',seed:2408});
const streets=[];
function road(name,points,width=7,kind='street'){
  A.roads.push({name,points,width,kind});
  for(let i=1;i<points.length;i++)streets.push({name,a:points[i-1],b:points[i],width,kind})
}
function pin(name,x,z,kind='street'){
  A.pois.push({name,x,z,kind,area:'Leamington'})
}
// Both approaches go under the railway, cross the canal and meet Ranelagh.
road('Clemens Street',[[9,228],[9,291],[9,304],[9,322],[9,340]],8);
road('Clemens Street',[[9,340],[9,365]],8,'bridge');
road('Brunswick Street',[[9,365],[30,410]],8);
road('Tachbrook Road',[[-73,228],[-78,286],[-82,311],[-86,329]],8.6);
road('Tachbrook Road',[[-86,329],[-90,356]],8.6,'bridge');
road('Tachbrook Road',[[-90,356],[-96,394],[-110,530],[-118,610],[-128,710],[-138,810]],8.6);
road('Gas Street',[[-78,286],[-147,275],[-205,274]],6.6);
road('Priory Street',[[-82,311],[-148,300]],6);
road('West Street',[[9,322],[-49,315]],6.2);
road('Grand Union towpath',[[-245,327],[-149,329],[-86,329],[9,340],[88,349],[151,352],[266,358]],3.6,'path');
road('Canal approach',[[-148,300],[-149,329]],3,'path');
road('Althorpe cut-through',[[127,314],[151,352]],3,'path');
Object.assign(A.pois.find(p=>p.name==='Grand Union Canal'),{x:13.8,z:353});
road('Ranelagh Terrace',[[-96,394],[-22,396],[30,410]],7.3);
road('Frances Havergal Close',[[-22,396],[-18,372]],5.7);
road('Brunswick Street',[[30,410],[40,455],[54,506],[65,550],[75,590],[88,642],[107,718],[126,794]],7.9);
road('Charlotte Street',[[-110,530],[-60,505],[40,455]],6.7);
road('Claremont Road',[[-60,505],[-39,554],[-118,610]],6.4);
road('St George’s Road',[[-118,610],[-53,603],[-9,593]],6.5);
road('St John’s Road',[[-9,593],[7,658],[16,710]],6.5);
road('Shrubland Street',[[-128,710],[7,658],[88,642],[148,627],[190,617.56],[237,607]],7);
road('Ranelagh Street',[[30,410],[128,389]],6.4);
road('Clarence Street',[[40,455],[139,432]],6.4);
road('Aylesford Street',[[65,550],[164,526]],6.4);
road('Grove Place',[[128,389],[139,432],[164,526],[190,617.56]],6.5);
road('Tachbrook Street',[[-138,810],[38,800],[126,794],[224,769]],7);
road('Alexandra Road',[[16,710],[38,800]],6.4);
road('Eagle Street',[[237,607],[224,769]],6.5);
road('Bury Road',[[-110,530],[-186,526],[-263,521]],6.5);
road('Cashmore Avenue',[[-118,610],[-195,604],[-271,598]],6.6);
road('Baker Avenue',[[-128,710],[-204,699],[-281,692]],6.5);
road('Kingsway',[[-263,521],[-271,598],[-281,692],[-294,796],[-138,810]],7.6);
pin('Charlotte Street',-62.25,500.5);pin('Tachbrook Road',-115.4,529.5);
pin('Ranelagh Terrace',-23,401);pin('Brunswick Street',49,507);
pin('Shrubland Street',149,632);pin('Clemens Street',3.6,304);
pin('High Street',56,222);pin('Tachbrook Street',39,805);
// Lock adjoining teams' reserved footprints even when their scripts are absent.
A.jet={x:85,z:590,yaw:W-Math.atan(.25)};
A.takeaways=[{kind:'sicilian',x:81,z:219,yaw:S,w:7.2,d:11},
  {kind:'spicy',x:0,z:291,yaw:E,w:7.2,d:11}];
function lot(south,type,x,z,w,d,h,yaw){
  A.buildings.push({south,x,z,w,d,h,yaw,type,name:'',seed:seed()})
}
function front(south,type,x,z,w,d,h,yaw){
  lot(south,type,x-sin(yaw)*d/2,z+cos(yaw)*d/2,w,d,h,yaw)
}
function section(a,b,side,setback,from,to,name,type='terrace',d=10,h=6.3,count=Math.max(1,round((to-from)/30))){
  const yaw=atan2(b[1]-a[1],b[0]-a[0]),step=(to-from)/count;
  for(let i=0;i<count;i++){
    const t=from+step*(i+.5);
    front(name,type,a[0]+cos(yaw)*t-side*sin(yaw)*setback,a[1]+sin(yaw)*t+side*cos(yaw)*setback,
      step-.07,d,h,yaw+(side<0?PI:0))
  }
}
const c=[-110,530],e=[40,455];
section(c,e,-1,7.8,23,145,'Charlotte Street','terrace',10,6.3,4);
section(c,e,1,7.8,11,46,'Charlotte Street');
section(c,e,1,7.8,66,150,'Charlotte Street');
front('High Street','highstreet',69.2,219,16.3,11,8.9,S);
front('High Street','highstreet',101.8,219,34.3,11,9.1,S);
front('Clemens Street','highstreet',0,284.14,6.4,11,8.7,E);
front('Clemens Street','highstreet',0,304.72,19.0,11,9.2,E);
front('Clemens Street','highstreet',18,290.4,18,11,8.6,W);
front('Clemens Street','highstreet',18,319,20.8,11,8.8,W);
front('Clemens Street','highstreet',18,256.9,15.5,11,8.7,W);
front('Clemens Street','highstreet',0,260,12,11,8.7,E);
// Stagger the frontage seeds. The generic shop selector walks the list
// in strides of seven, so two matching starting indices repeat an entire row.
let shopIndex=2;
for(const b of A.buildings)if(b.south&&b.type==='highstreet'){
  b.seed+=64*((shopIndex-(b.seed>>>6)%22+22)%22);
  shopIndex=(shopIndex+7*Math.round(b.w/7.35))%22
}
// A pocket café at the end of the Booth’s Terrace row facing the canal.
front('Clemens Street','highstreet',18,333.65,8.3,11,8.8,W);
const cafe=A.buildings.at(-1);
cafe.name='The Coffee Box';cafe.seed+=64*((4-(cafe.seed>>>6)%22+22)%22);
// Fill street edges only where a whole house fits. A separating-axis test
// preserves diagonal corner lots, exits and the towpath without grid rounding.
const used=[];
function keep(x,z,w,d,yaw){
  used.push({x,z,w:w/2,d:d/2,c:cos(yaw),s:sin(yaw),r:hypot(w,d)/2})
}
for(const b of A.buildings)if(b.z>185)keep(b.x,b.z,b.w,b.d,b.yaw);
for(const r of A.roads)for(let i=1;i<r.points.length;i++){
  const [x,z]=r.points[i-1],[u,v]=r.points[i];
  if(z<190&&v<190)continue;
  keep((x+u)/2,(z+v)/2,hypot(u-x,v-z)+4,r.width+4.4,atan2(v-z,u-x))
}
for(const {x,z,yaw,w,d} of [...A.takeaways,{x:18,z:304,yaw:W,w:9,d:11},{...A.jet,w:42,d:25}]){
  keep(x-sin(yaw)*d/2,z+cos(yaw)*d/2,w,d,yaw)
}
function fits(x,z,w,d,c,s){
  const r=hypot(w,d);
  for(const o of used){
    const a=o.x-x,b=o.z-z;
    if(Math.abs(a)>r+o.r||Math.abs(b)>r+o.r)continue;
    const p=Math.abs(c*o.c+s*o.s),q=Math.abs(c*o.s-s*o.c);
    if(Math.abs(a*c+b*s)<w+o.w*p+o.d*q&&Math.abs(b*c-a*s)<d+o.w*q+o.d*p&&
       Math.abs(a*o.c+b*o.s)<o.w+w*p+d*q&&Math.abs(b*o.c-a*o.s)<o.d+w*q+d*p)return false
  }
  return true
}
for(const {a,b,width,name,kind} of streets){
  if(kind!=='street'||name==='Charlotte Street'||name==='Clemens Street'||name==='Frances Havergal Close')continue;
  const l=hypot(a[0]-b[0],a[1]-b[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l;
  const industrial=['Gas Street','Priory Street'].includes(name),d=industrial?12:10;
  const setback=(name==='Tachbrook Road'?8.6:name==='Brunswick Street'?8.35:width/2+4.1)+d*.5;
  for(const side of [-1,1]){
    if(a[1]<350&&name==='Tachbrook Road')continue;
    if(name==='West Street'&&side<0||name==='Ranelagh Street'&&side<0&&a[1]<400)continue;
    const at=t=>[a[0]+u*t-side*v*setback,a[1]+v*t+side*u*setback];
    const l2=l-7,units=Math.floor((l2-7)/5.4),w=(l2-7)/units;
    let run=0;
    for(let i=0;i<=units;i++){
      const [x,z]=at(7+w*(i+.5));
      const free=i<units&&z>279&&!(z>315&&z<380)&&fits(x,z,w*.5,d*.5,u,v);
      if(free&&run<6){run++;continue}
      if(run){
        const [x,z]=at(7+w*(i-run*.5)),yaw=atan2(v,u)+(side<0?PI:0);
        lot(name,industrial?'industrial':'terrace',x,z,w*run-.08,d,industrial?6:6.3,yaw);
        keep(x,z,w*run-.08,d,yaw)
      }
      run=+free
    }
  }
}
})();
