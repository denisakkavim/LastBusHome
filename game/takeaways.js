/* Two doors in South Leam. Origins are the centres of the frontages.
   Read TAKEAWAYS.md for what survives in the record. */
(() => {
'use strict'
const {box:B,cyl:C,ball:E,sign:L,push:T,pop:P,shadow:A}=G
const {sin,cos,PI}=Math,Q=PI/2,both=[-1,1]
const ink=0x202028,steel=0x9aa4a6,ivory=0xf4ede1,clay=0x91563f,slate=0x484447,
  oat=0xd2bd97,honey=0xe29d2e,cream=0xf3d285,ochre=0xc47936,olive=0x517241,
  tomato=0xb72922,pine=0x124431,milk=0xf7f6ed,orange=0xf07820,colavine=0x671c22
const old=window.building
const names=['Dev','Immy','Ruth'],sauces=['garlic mayo','chilli','none']
const saucesInk=[ivory,tomato,0x949090]
const state=()=>game.jobs.supper??={pizza:0,chips:0,perfect:0}
const update=patch=>{Object.assign(state(),patch);game.save?.()}
const tell=(shop,title,line,actions)=>game.ui.card('souvenir',shop,title,'<p>'+line+'</p>',actions)
const sic='Sicilian Pizza',spice='Spicy Bites'
function order(){
  const h=state()
  if(h.packet)return game.say('Two boxes at the collection shelf  ·  F',4)
  tell(sic,'The other one','You’ve ordered a ten-inch margherita. “And your free one?”<br><br>In the house chat Dev is typing. He’s been typing for a very long time.',
    ['Paneer for Dev','Olives for Immy','Two margheritas for tomorrow'].map((label,i)=>[label,()=>{
      update({packet:i+1});game.say('Ready at the collection shelf  ·  F',5)
      game.audio?.pulse(960,916,.26,.08)
    }]))
}
function collect(){
  const h=state()
  if(!h.packet)return game.say('The till is just across the counter.',3)
  const i=h.packet-1
  update({pizza:h.pizza+1,shared:h.packet,packet:0})
  game.audio?.pulse(2100,430,.4,.1,'noise')
  tell(sic,'Two warm boxes',[
    'Dev finally sends it. “Anyone want half a garlic bread?”<br><br>You send him a photograph of the lid. PANEER has been written on it in tiny, impeccable capitals. Three dots appear. “Come home quick.”',
    'Immy wants to know how much she owes you. You tell her to pay in olives. The phone rings almost immediately. “You know the whole point of an olive pizza is the olives.”',
    'You’ve been carrying tomorrow’s breakfast for eleven seconds when you lift the lid to check it. You could take out a slice and push the rest back together.'
  ][i],[['Fold the receipt into your pocket']])
}
// A five-penny argument about the order of three identical folded cartons.
const wants=h=>[0,1,2].map(i=>(Math.floor(h.chips/3)+(h.chips%3===1?2-i:i)+h.chips)%3)
function read(){
  const h=state()
  const introduction=h.shared===1?'Dev has sent a picture of half a garlic bread. Under it, three requests.':
    h.shared===2?'“I’m still paying for that pizza,” writes Immy. “Have the change in chips.”':'The house chat is moving faster than the queue.'
  tell(spice,h.cartons?'Read that again':'Three lots of chips',introduction+'<br><br>'+wants(h).map((q,i)=>'<b>'+names[i]+'</b>  ·  '+(q===2?'plain, please':sauces[q])).join('<br>')+'<br><br>Pick the right sauces at the window ledge.',
    [[h.cartons?'Back to the ledge':'Take three cartons',()=>{
      if(!h.cartons)update({cartons:[]})
      game.say('Dress the chips at the window ledge  ·  F',4)
    }],['Leave the chat open']])
}
function pour(){
  const h=state(),queue=h.cartons
  if(!queue)return game.say('Pick up the order at the grill first.',3)
  const i=queue.length
  tell(spice,'For '+names[i],['First carton. Dev’s.','Second one. Immy’s.','Ruth’s is the last.'][i]+'<br><br>'+(i?queue.map((q,j)=>names[j]+' · '+sauces[q]).join(' &nbsp; / &nbsp; '):'Someone’s left the lids off both bottles.'),
    [...['Garlic mayo','Chilli','Plain'].map((label,k)=>[label,()=>{
      const all=queue.concat(k)
      if(k!==2)game.audio?.pulse(375,133,.17,.085,'noise')
      if(all.length<3){update({cartons:all});return pour()}
      const marks=all.filter((n,j)=>n===wants(h)[j]).length
      const line=marks===3?['Immy’s made a short recording of the three of them unwrapping the chips in turn. It sounds like an enormous bird trying to get in.',
        'Ruth sends you a photo of three clean forks, laid out in order of height. “I’m going to miss this bit.”'][h.perfect%2]:
        'A fork in each hand, Dev scrapes off the bits he doesn’t fancy. “Do you reckon the plain one’s under here somewhere?”'
      update({cartons:null,chips:h.chips+1,perfect:h.perfect+(marks===3?1:0)})
      tell(spice,marks+' / 3 orders right',line,[['Save the little wooden forks']])
    }]),['Read the chat again',read]])
}
// The upper part belongs to the terrace. A much newer shop fills the bay below it.
function front(b,lod){
  const {x,z,w,d,yaw,h,hot,door}=b,trim=hot?ink:pine,accent=hot?orange:tomato,
    render=hot?0xe2d4b9:0xdbccb5,half=w*.5
  T(x,0,z,yaw);T(0,0,-d*.5)
  B(0,h*.5,d*.5+.045,w,h,d-.09,render,'stone')
  G.roof(0,h+1.064,d*.5,w+.07,2.08,d+.3,slate,'slate')
  B(half-.51,h+1.62,d*.5,.85,2.77,1.19,clay,'brick')
  B(0,1.795,.033,w-.05,3.49,.218,trim)
  B(0,1.525,-.1,w-.47,2.27,.056,0x3c515e,'display')
  B(0,3.041,-.175,w-.13,.85,.32,hot?ink:tomato)
  if(lod===2){P();P();return}
  for(let j=0;j<2;j++){
    const y=4.94+2.72*j,H=j?1.43:1.89
    for(let i of hot?[-1,1]:[-1,0,1]){
      const u=i*w*(hot?.21:.312),ww=hot?1.45:1.24
      B(u,y,.014,ww+.15,H+.16,.211,hot?0x857b6d:0x552f2c)
      B(u,y,-.092,ww,H,.08,ivory)
      B(u,y,-.145,ww-.13,H-.14,.05,i===0?0x5f646d:0x455963,'sash')
      B(u,y-H/2-.075,-.115,ww+.49,.127,.33,oat,'stone')
      if(lod)continue
      B(u,y+H/2+.157,-.046,ww+.34,.286,.201,hot?0xefe8d4:oat,'stone')
      B(u,y+H/2+.17,-.144,.197,.377,.11,ivory,'stone')
      B(u,y,-.181,.046,H,.032,ivory)
      B(u,y+.012,-.194,ww,.086,.08,ivory)
      for(let s of both)B(u,y+s*H*.25,-.176,ww,.033,.031,ivory)
      if(hot&&!j){
        for(let s of both)B(u,.15*s+4.179,-.462,ww+.24,.046,.047,ink,'metal')
        for(let c=-8;c<=8;c++)C(u+c*.101,4.179,-.462,.019,.332,.019,ink,'metal')
      }
    }
  }
  if(!hot){
    B(0,6.886,-.084,w,.111,.246,ivory,'stone')
    B(0,h-.362,-.071,w,.329,.236,ivory,'stone')
    for(let s of both){
      B(s*(half-.157),6.36,-.093,.253,5.647,.242,0xe5d8c2,'stone')
      B(s*(half-.157),9.124,-.157,.344,.162,.312,ivory,'stone')
    }
  }
  B(0,h+.033,-.04,w,.171,.31,0xcbbaa2,'stone')
  C(0,h+.12,-.219,.13,w,.13,ink,'metal',0,0,Q)
  B(0,3.527,-.14,w,.124,.572,ivory,'stone')
  B(0,2.578,-.19,w-.14,.059,.342,0xffdf9a,'lit')
  L(.06,3.044,-.346,w-1.61,.756,hot?'SPICY BITES':'SICILIAN PIZZA',hot?ink:tomato,hot?honey:milk)
  for(const s of both){
    B(s*(half-.14),1.498,-.189,.22,2.94,.39,trim,'metal')
    B(door+s*.64,1.315,-.156,.087,2.57,.157,ivory,'metal')
    B(s*(half-.441),3.014,-.32,.571,.639,.058,hot?ink:tomato)
    if(hot){
      T(s*(half-.441),3.014,-.358)
      E(.01,.045,0,.23,.38,.036,tomato,'lit',0,0,.41)
      E(.095,-.08,0,.135,.271,.037,tomato,'lit',0,0,.68)
      B(-.072,.234,.001,.049,.145,.031,olive,'lit',0,0,.46)
      P()
    }else{
      B(s*(half-.441),3.034,-.357,.448,.398,.021,ivory)
      for(const k of both)B(s*(half-.441)-k*.15,3.034,-.377,.149,.398,.021,k<0?pine:0xcf2725)
    }
  }
  B(door,1.318,-.144,1.22,2.542,.059,0x29414c,'darkglass')
  B(door,2.303,-.212,1.21,.105,.115,ivory,'metal')
  B(door,.307,-.193,1.21,.321,.108,steel,'metal')
  L(door,2.445,-.225,.55,.221,hot?'14':'37',trim,ivory)
  const panel=(a,c)=>{
    const u=(a+c)/2,W=c-a
    B(u,.29,-.162,W,.552,.162,trim,'metal')
    B(u,.572,-.23,W,.071,.255,steel,'metal')
    B(u,2.22,-.166,W,.083,.144,trim,'metal')
    if(W<1.06)return
    L(u,2.384,-.171,W-.05,.224,W>2.25?(hot?'PIZZA   •   GRILL':'PIZZA   •   KEBABS'):(hot?'Nº 14':'Nº 37'),trim,ivory)
    B(u,.729,-.188,W,.282,.075,accent)
    L(u,.731,-.233,W-.058,.243,W>2.25?(hot?'TAKE AWAY':'COLLECTION'):'DELIVERY',accent,ivory)
    if(lod)return
    if(W>2.25)B(u,1.528,-.212,.063,1.994,.16,trim,'metal')
    const px=W>2.25?u-.236*W:u
    B(px,1.39,-.218,.699,.864,.081,ivory)
    L(px,1.716,-.265,.605,.179,W>2.25?(hot?'CHIPS':'2 FOR 1'):'MENU',accent,ivory)
    for(let k=0;k<7;k++)B(px,1.528-k*.079,-.261,.551-k%3*.064,.026,.011,k%3?ink:accent)
    if(W>2.25){
      B(u+W*.245,1.741,-.21,.744,.334,.084,ink)
      L(u+W*.245,1.741,-.259,.688,.261,'OPEN',ink,0xff8046)
    }
  }
  panel(-half+.237,door-.667);panel(door+.667,half-.237)
  if(!lod){
    C(door-.41,1.202,-.277,.042,.593,.042,steel,'metal')
    for(const s of both){
      C(door-.41,1.202+s*.264,-.224,.041,.156,.041,steel,'metal',0,Q)
      C(half-.51,h+3.16,d*.5+s*.296,.237,.383,.237,ochre,'brick')
      C(half-.51,h+3.327,d*.5+s*.296,.271,.099,.271,clay,'brick')
    }
    B(half-.51,h+2.946,d*.5,.97,.148,1.282,oat,'stone')
    C(-half+.096,h*.5,-.369,.094,h,.094,ink)
    for(let i=.4;i<h;i+=1.83)C(-half+.096,i,-.369,.127,.097,.127,steel,'metal')
    B(0,3.449,-.435,w-.49,.043,.111,0xecddbf,'lamp')
    B(0,.071,-.975,w,.082,1.95,0xad9f8d,'paving')
    B(door,.16,-.376,1.384,.073,.476,0x58565a,'stone')
    B(-half+.68,3.371,-.791,.055,.066,1.347,ink,'metal')
    B(-half+.68,2.939,-1.049,.1,.7,.772,accent)
    for(const s of both)L(-half+.68+s*.054,2.931,-1.049,.722,.411,hot?'BITES':'PIZZA',accent,milk,s*Q)
  }
  P();P()
}
window.building=(b,lod)=>b.type==='southFood'?front(b,lod):old(b,lod)
// All food models are little arrangements of the renderer's solids.
function pizza(x,y,z,r){
  C(x,y,z,r,.03,r,ochre)
  C(x,y+.016,z,r*.87,.012,r*.87,tomato)
  C(x,y+.024,z,r*.82,.008,r*.82,cream)
  for(let i=0;i<22;i++){
    const a=i*2.4,rr=r*.074*Math.sqrt(i)
    E(x+sin(a)*rr,y+.033,z+cos(a)*rr,.037,.011,.044,[tomato,olive,0xb97b55][i%3])
  }
}
function carton(x,y,z,sauce=-1){
  B(x,y+.029,z,.245,.059,.166,ivory)
  for(let j=0;j<18;j++)B(x+sin(j*7)*.084,y+.068+j*.001,z+cos(j*4)*.057,.085,.014,.014,j%3?honey:cream,'plain',.6*j,.14,.21)
  if(sauce===0||sauce===1)for(let j=-2;j<=2;j++)E(x+.038*j,y+.099,z,.027,.012,.14,saucesInk[sauce],'plain',.23)
}
function bottle(x,y,z,c){
  C(x,y+.108,z,.073,.216,.073,c)
  E(x,y+.212,z,.072,.051,.072,c)
  C(x,y+.239,z,.046,.029,.046,ivory)
  G.cone(x,y+.272,z,.025,.053,.025,ivory)
}
function ceiling(w,d,hot){
  const trim=hot?orange:pine
  B(0,.04,d*.5,w,.16,d,hot?0x6c645f:0xc0b39f,'stone')
  for(let i=-7;i<=7;i++)B(i*.45,.122,d*.5,.007,.004,d,0x534d48)
  for(let i=.3;i<d;i+=.45)B(0,.122,i,w,.004,.007,0x534d48)
  B(0,3.198,d*.5,w,.138,d,0xbab6af)
  for(let i=-5;i<=5;i++)B(i*.592,3.114,d*.5,.018,.035,d,0xe1ddca)
  for(let i=.413;i<d;i+=.592)B(0,3.114,i,w,.024,.018,0xe1ddca)
  for(let x of [-1.776,1.776])for(let z of [1.90,4.26,7.814]){
    B(x,3.073,z,1.182,.146,.504,steel,'metal')
    B(x,2.994,z,1.141,.015,.456,0xfff9d3,'lit')
    for(let j=-4;j<=4;j++)B(x+.12*j,2.983,z,.009,.016,.455,steel,'metal')
  }
  for(const s of both){
    B(s*(w/2+.063),1.615,d*.5,.126,3.23,d,hot?0xd6c7b3:ivory)
    B(s*(w/2-.024),.689,d*.5,.069,1.128,d,hot?0x382d28:0x80603e,'wood')
    B(s*(w/2-.04),1.243,d*.5,.101,.117,d,trim)
    B(s*(w/2-.053),.203,d*.5,.119,.155,d,ink)
    B(0,1.615,s<0?-.077:d+.077,w,3.23,.154,hot?ink:0xeee7dc)
    T(s*(w/2-.062),1.98,2.36,-s*Q)
    B(0,0,0,1.33,1.002,.137,ink)
    B(0,0,-.064,1.22,.879,.057,hot?honey:colavine)
    L(0,.185,-.1,1.121,.319,hot?'CHILLI':'PIZZA',hot?honey:colavine,hot?ink:milk)
    L(0,-.177,-.1,1.121,.245,hot?'OR GARLIC?':'BUY 1 GET 1',hot?honey:colavine,hot?ink:milk)
    P()
    T(s*(w/2-.084),1.994,3.988,-s*Q)
    B(0,0,0,1.46,.929,.091,hot?ink:pine)
    L(0,.156,-.067,1.36,.373,hot?'Spicy Bites':'Sicilian',hot?ink:pine,ivory)
    L(0,-.19,-.067,1.36,.186,hot?'Clemens Street':'High Street',hot?ink:pine,hot?honey:ivory)
    P()
  }
  if(hot){
    for(let x of [-2.313,.82]){
      C(x,2.874,3.193,.02,.555,.02,ink)
      G.cone(x,2.582,3.193,.451,.317,.451,ink,'metal')
      C(x,2.412,3.193,.439,.021,.439,0xffd98a,'lit')
    }
    B(0,2.459,5.361,w-.18,.025,.108,honey,'lit')
  }else{
    for(let s of both)for(let i=0;i<21;i++)B(s*(w/2-.052),1.359,.213+i*.414,.033,.082,.397,i%2?tomato:pine)
  }
}
function threshold(w,door,hot){
  const trim=hot?ink:pine
  T(0,0,.05,PI)
  B(0,1.53,0,w-.26,2.88,.091,trim,'metal')
  for(let [a,b] of [[-w/2+.21,-door-.67],[-door+.67,w/2-.21]]){
    const x=(a+b)/2
    B(x,1.45,-.081,b-a,1.865,.084,0x41515c,'darkglass')
    B(x,1.33,-.124,b-a,.091,.065,ivory)
    B(x,.534,-.137,b-a,.104,.263,steel)
  }
  B(-door,1.4,-.094,1.254,2.534,.128,ivory)
  B(-door,1.45,-.171,1.132,1.856,.059,0x475465,'darkglass')
  B(-door,1.19,-.211,1.2,.094,.091,steel,'metal')
  L(-door,2.841,-.104,1.146,.301,'↓   EXIT',0x19734d,ivory)
  A(-door,.129,-.55,1.706,1.082)
  P()
}
function fridge(x,z){
  B(x,1.15,z,.976,2.05,.848,ink,'metal')
  B(x,1.134,z-.39,.873,1.86,.085,0x33494e,'darkglass')
  L(x,2.026,z-.445,.823,.181,'COLD DRINKS',tomato,ivory)
  for(let k=-1;k<=1;k+=2)B(x+k*.41,1.068,z-.444,.03,1.66,.048,0xa0cdfa,'lit')
  for(let j=0;j<6;j++){
    B(x,.323+j*.256,z-.515,.84,.038,.211,steel,'metal')
    for(let i=-3;i<=3;i++){
      const c=[orange,tomato,0x256f8b,pine,0x823d73][(j*3+Math.floor((i+3)/3))%5]
      C(x+i*.109,.437+j*.256,z-.506,.09,.181,.09,c,'metal')
      C(x+i*.109,.451+j*.256,z-.506,.094,.043,.094,milk)
      C(x+i*.109,.528+j*.256,z-.506,.086,.01,.086,steel,'metal')
    }
  }
}
function cook(hot,d){
  for(let j=0;j<12;j++)B(-3.448+j*.588,1.183,d-.015,.014,1.742,.041,hot?0x373337:0xd4ccc2)
  for(let j=0;j<4;j++)B(0,1.115+j*.232,d-.012,6.971,.014,.04,hot?0x373337:0xd4ccc2)
  B(0,.917,d-.619,6.64,.134,1.178,steel,'metal')
  B(0,.477,d-.619,6.53,.764,1.074,ink,'metal')
  B(1.271,2.564,d-.684,3.667,.41,1.316,steel,'metal')
  B(1.271,2.344,d-.684,3.448,.065,1.133,ink)
  for(let j=0;j<10;j++)B(.033+j*.263,2.341,d-.684,.071,.112,1.076,steel,'metal')
  B(-2.043,1.352,d-.641,1.516,.704,.873,hot?0x404045:0x743732,'metal')
  for(let j=0;j<2;j++){
    B(-2.041,1.206+j*.303,d-1.101,1.425,.211,.081,ink)
    B(-2.041,1.204+j*.303,d-1.143,1.272,.125,.023,0xef7d30,'lit')
    B(-2.041,1.315+j*.303,d-1.169,1.319,.029,.051,steel,'metal')
  }
  if(hot){
    for(let i=0;i<2;i++){
      const x=.68+i*1.29,z=d-.692
      B(x,1.651,z+.324,.692,1.253,.09,steel,'metal')
      for(let k=0;k<6;k++)B(x,1.172+.172*k,z+.253,.599,.055,.074,0xef7b39,'lit')
      C(x,1.661,z,.044,1.357,.044,steel,'metal')
      C(x,1.016,z,.511,.041,.511,steel,'metal')
      for(let j=0;j<16;j++){
        let r=.18+.016*j+.019*sin(j)
        C(x,1.138+j*.064,z,r,.073,r,[0x8b5439,0xab6432,0xcc8c56][j%3],'plain',j*.413)
      }
    }
  }else{
    for(let e of both)B(-.851+e*1.698,1.782,d-.205,.122,1.576,.293,steel,'metal')
    B(-.875,1.758,d-.596,3.518,.082,.951,steel,'metal')
    for(let j=0;j<3;j++)for(let i=0;i<11-j*3;i++){
      B(-1.962+j*.814,1.834+i*.061,d-.688,.759,.057,.582,i%2?oat:ivory,'plain',sin(i*6)*.017)
    }
    pizza(1.54,1.006,d-.757,.457)
  }
}
function counter(w,hot){
  const tile=hot?ink:pine,wood=hot?0x905338:0x825e40
  B(0,.609,5.102,w,1.017,.781,tile)
  for(let j=0;j<3;j++)for(let i=0;i<14;i++)
    B((i-6.5)*.495,.38+j*.272,4.704,.489,.263,.035,hot?((i+j)%2?0x3e322b:0x4a3c32):((i+j)%2?0x285045:0x244b42))
  B(0,1.084,5.097,w,.106,.953,hot?wood:ivory,hot?'wood':'stone')
  B(0,1.012,4.65,w,.022,.027,0xffc678,'lit')
  B(0,.192,4.676,w,.139,.049,steel,'metal')
  B(0,2.721,5.528,w,.703,.296,tile)
  const list=hot?['GRILL','BURGERS','CHIPS','PIZZA']:['REGULAR','MEDIUM','LARGE','X-LARGE']
  for(let i=0;i<4;i++){
    const x=(1.5-i)*1.679
    B(x,2.709,5.366,1.661,.652,.078,ivory)
    L(x,2.874,5.314,1.592,.235,list[i],hot?honey:tomato,hot?ink:ivory)
    L(x,2.609,5.31,1.571,.243,(hot?['CHICKEN','QUARTER','CHEESE','ANY TWO']:['7 INCH','10 INCH','12 INCH','15 INCH'])[i],ivory,ink)
  }
  // Receipt roll, key pad, little plastic reader on a joint.
  const u=hot?-.72:1.22
  B(u,1.206,5.207,.558,.145,.358,ink)
  B(u,1.334,5.175,.063,.359,.058,steel,'metal')
  B(u,1.498,5.218,.47,.289,.092,ink,'plain',0,-.163)
  B(u,1.512,5.15,.385,.202,.011,0x81b38b,'lit',0,-.163)
  B(u-.421,1.19,4.808,.157,.082,.207,ink,'plain',0,.15)
  for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)B(u-.421+i*.038,1.243-j*.006,4.772+j*.037,.031,.009,.031,j===2?[tomato,honey,olive][i+1]:steel)
  B(u+.327,1.201,5.09,.159,.134,.21,ink)
  B(u+.327,1.331,5.087,.088,.18,.008,ivory,'plain',0,.27)
  if(hot){
    for(let j=0;j<4;j++){
      B(.421+j*.538,1.141,5.129,.513,.048,.491,steel,'metal')
      B(.421+j*.538,1.176,5.129,.458,.036,.43,[honey,olive,ochre,tomato][j])
    }
    for(let s of both)B(1.2+1.13*s,1.42,4.811,.048,.653,.063,steel,'metal')
    B(1.2,1.737,4.988,2.336,.074,.499,steel,'metal')
    B(1.2,1.696,4.841,2.215,.021,.166,0xffe9ba,'lit')
    for(let j=0;j<3;j++)bottle(-1.64+.118*j,1.15,5.08,[tomato,ivory,honey][j])
    B(2.904,.812,1.021,.793,.111,1.919,wood,'wood')
    B(2.963,.44,1.021,.681,.751,1.831,ink)
    for(let j=0;j<2;j++)bottle(3.153,.871,1.14+j*.137,saucesInk[j])
    L(2.883,1.455,.311,.963,.236,'SAUCES',ink,honey,PI)
  }else{
    B(-1.819,1.19,5.203,2.39,.102,.625,steel,'metal')
    for(let s of both)B(-1.819+s*1.138,1.533,5.207,.046,.653,.049,steel,'metal')
    B(-1.819,1.864,5.141,2.394,.116,.659,pine)
    L(-1.819,1.874,4.802,1.834,.153,'COLLECTION',pine,ivory)
    B(-1.819,1.801,5.148,2.186,.025,.324,0xffedcd,'lit')
    L(1.271,.625,4.674,1.432,.294,'ORDER HERE',pine,ivory)
    pizza(.075,1.147,5.128,.512)
    for(let j=0;j<4;j++)C(.507+j*.051,1.217,5.163,.039,.164,.039,j%2?ivory:tomato)
  }
}
function waiting(w,hot){
  const x=hot?-2.937:2.934,tint=hot?colavine:pine
  T(x,0,2.481,hot?Q:-Q)
  B(0,.34,.097,2.659,.417,.678,ink)
  B(0,.556,.097,2.67,.194,.704,tint,'cloth')
  B(0,.811,.368,2.674,.62,.162,tint,'cloth',0,.12)
  for(let i=-3;i<=3;i++)E(i*.37,.914,.29,.042,.042,.042,oat)
  B(-1.046,.716,.015,.474,.146,.384,ink,'cloth',.25)
  B(-.953,.72,.025,.182,.168,.386,honey,'cloth',.25)
  P()
  T(-x,0,3.878,hot?.335:-.335);fridge(0,0);P()
  if(!hot){
    B(-3.181,.771,1.192,.573,.119,1.798,0x806043,'wood')
    for(let i=0;i<2;i++){
      C(-2.498,.457,.734+i*.866,.079,.664,.079,steel,'metal')
      C(-2.498,.744,.734+i*.866,.391,.101,.391,tomato)
    }
  }
}
function register(lot){
  const hot=lot.kind==='spicy',name=hot?spice:sic,w=lot.w-.14,d=8.587,door=hot?-.774:1.033
  const b={...lot,...rooms.worldPoint(lot,0,lot.d/2),type:'southFood',name,h:hot?9.293:9.506,hot,door,seed:hot?14:37}
  atlas.buildings.push(b)
  const detail=hot?[{x:-.686,z:4.787,title:'Three lots of chips',text:'Three messages and a final “did you get all that?”',actions:[['Check the chat',read],['Still looking']]},
    {x:2.745,z:1.205,title:'The sauce bottles',text:'The chilli bottle has a white top and the garlic one has a red top. Look closely.',actions:[['Dress the chips',pour],['Leave it']]}]:
    [{x:1.222,z:4.763,title:'Two for one',text:'The man behind the till runs a fingernail along the fold of an empty box.',actions:[['Order a pizza',order],['Just looking']]},
    {x:-1.81,z:4.733,title:'The collection shelf',text:'The lid keeps springing up at one corner.',actions:[['Pick up the order',collect],['Wait here']]}]
  rooms.add({...lot,w,d,name,door:1.28,doors:[door],spots:detail,aliases:hot?['14 Clemens Street','Spicy Bites Pizza and Grill','chips','takeaway']:['37 High Street','Sicilians','Siciians','Sicilian Pizza and Kebab','takeaway'],
    lights:[[-1.74,2.647,1.88,1.42],[1.74,2.647,1.88,1.45],[-1.74,2.647,4.26,1.79],[1.74,2.647,4.26,1.81],[.14,2.145,6.61,2.31]],
    blocks:[[0,6.635,w,4.024],[hot?-2.94:2.94,2.481,.82,2.75],[hot?2.94:-2.94,3.781,1.027,1.22],hot?[2.99,1.036,.95,2.03]:[-2.992,1.19,1.423,1.857]],
    draw(){ceiling(w,d,hot);threshold(w,door,hot);waiting(w,hot);cook(hot,d);counter(w,hot)},
    animate(t){
      const h=window.game?.jobs?.supper
      cast.person({x:hot?-.369:.68,y:.122,z:6.089,seed:hot?89:223,phase:.923*t,rest:2,social:true,yaw:.09*sin(.93*t),speed:0},0)
      if(hot&&h?.cartons)for(let i=0;i<3;i++)carton(2.739,.877,.612+i*.424,h.cartons[i])
      if(!hot&&h?.packet)for(let i=0;i<2;i++){
        B(-1.794,1.292+i*.09,5.108,.551,.083,.491,oat,'plain',-.04*i)
        B(-1.794,1.323+i*.09,5.108,.557,.027,.497,tomato,'plain',-.04*i)
      }
    }})
}
for(const lot of atlas.takeaways||[])register(lot)
})()
