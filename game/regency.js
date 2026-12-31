// New Town. The bay schedules and their uncertainties are in REGENCY.md.
;(()=>{
'use strict'
const {cos,sin,PI,abs,min,max,hypot,round}=Math
const {push:T,pop:P,box:B,cyl:C,ball:E,sign:S}=G
const H=PI/2, sides=[-1,1]
// One Carron-style cast panel. The two mirrored half-hearts taper into a
// palmette. Use short, flat ribbons with mitred joins, instanced per casting.
{
  const mesh=[]
  function ribbon(points,halfWidth=.021){
    let l,r
    for(let j=0;j<points.length;j++){
      const [x,y]=points[j],a=points[max(0,j-1)],b=points[min(j+1,points.length-1)]
      const dx=b[0]-a[0],dy=b[1]-a[1],k=(Array.isArray(halfWidth)?halfWidth[j]:halfWidth)/hypot(dx,dy)
      const u=[x-dy*k,y+dx*k],v=[x+dy*k,y-dx*k]
      if(j)for(const [x,y] of [l,u,r,r,u,v])mesh.push(x,y,0,0,0,-1)
      l=u;r=v
    }
  }
  for(const s of sides){
    const line=(ps,k)=>ribbon(ps.map(([x,y])=>[s*x,y]),k)
    line([[0,-.46],[.12,-.34],[.31,-.19],[.418,-.06],[.43,.076],[.369,.165],[.254,.187],[.183,.13],[.2,.057],[.266,.041]],[.02,.022,.023,.024,.025,.025,.025,.024,.028,.038])
    line([[0,.49],[.06,.255],[.158,.13],[.33,.031],[.415,-.088],[.399,-.249],[.31,-.39],[.151,-.468],[0,-.48]],.017)
    line([[.038,.198],[.145,.372],[.307,.451]],[.012,.045,.013])
    line([[.484,-.5],[.484,.5]],.016)
    line([[0,-.33],[.102,-.224],[.117,-.114]],[.014,.042,.007])
  }
  ribbon([[0,-.48],[0,-.017],[0,.163],[0,.492]],[.025,.021,.033,.015])
  G.define('anthemion',mesh)
}

const chalk=0xf3ecdd,trim=0xded5c7,sill=0xc6bcad,slate=0x46454a,brass=0xe5bc65,iron=0x252d32,leaded=0x425059
const paint=[0x294441,0x773b33,0x25272f,0x4b5a60,0x152d44,0x53635a,0x264254]
const render=[0xf5eee0,0xe3dccf,0xeee5d6,0xe4e1d3,0xe3d5c2,0xf0ecdf,0xe0ddd2]
const clay=[0x934d38,0x915241,0x815243,0x945941]
const choices=(arr,j)=>arr[(j>>>0)%arr.length]
const U=(w,j,n)=>w*((j+.5)/n-.5)
const A=window.atlas,blocks=new Map()
function plot(x,z,yaw,kind,n){
  const b=A.buildings.find(b=>b.x===x&&b.z===z&&b.yaw===yaw)
  if(b&&!b.name&&!b.venue)blocks.set(b,{kind,n})
}
function insert(x,z,w,d,h,yaw,kind,n){
  const b={x,z,w,d,h,yaw,type:'shops',name:'',seed:(x*53+z*124)|0}
  A.buildings.push(b);blocks.set(b,{kind,n})
}
// Satchwell Court and Livery Street flank the Regent Street crossing.
// The real distance between the Parade and Park is compressed here.
const priors=A.roads.find(r=>r.name==='Royal Priors')
const livery=A.roads.find(r=>r.name==='Regent Court')
const crossing=A.roads.find(r=>r.name==='Regent Street')?.points.find(p=>p[0]===-32)
const east=A.buildings.find(b=>b.x===-18&&b.z===-271&&b.type==='shops'&&!b.name)
const park=A.buildings.find(b=>b.x===-14&&b.z===-333.5&&b.type==='shops'&&!b.name)
if(priors&&livery&&crossing&&east&&park){
  crossing[0]=-21
  priors.points.splice(2,2,[-21,-330],[-21,-298])
  livery.points.splice(2,1,[-21,-258],[-21,-298])
  Object.assign(park,{x:-11.78,d:9.56})
  Object.assign(east,{x:-14.39,d:4.92})
  blocks.set(east,{kind:'court',n:true})
  insert(-43.49,-314.1,8.9,15.4,11.88,PI,'gold',2)
  insert(-32.22,-314.65,13.28,16.3,12.05,PI,'lion',3)
  insert(-36.61,-276.75,22.45,24.23,11.708,0,'court',0)
  insert(-12,-310.6,8.57,8.2,10.96,PI,'cloth',2)
}
plot(25.5,-282,0,'post',6)
plot(30,-313,PI,'pug',6)
plot(-111.5,-282,0,'shop',4)
plot(-112,-314,PI,'shop',4)
for(const [x,z,n] of [[177,-516.5,6],[209,-516.5,7],[178,-442.5,6],[208,-442.5,7]])plot(x,z,x<193?H:-H,x<193?'mixed':'east',n)
plot(179,-369.5,H,'eighty',2)
for(const [x,z,n] of [[-307.5,-283,6],[-185,-283,4],[-246.16666666666666,-313,4],[-280.5,-313,4],[-314.8333333333333,-313,4]])
  plot(x,z,z===-283?0:PI,'west',n)

function court(b,lod,east){
  const w=east?b.d:b.w,d=east?b.w:b.d,upper=b.h,h=4.19
  const red=0x954b3d,grey=0x435058
  T(b.x,0,b.z)
  B(0,east?-.136:-.139,0,east?w+16:w+9,.242,d+9,0xaa9e8c,'paving')
  B(0,h/2,east?0:1.08,w,h,east?d:d-2.16,iron,'stone')
  B(0,(h+upper)/2,east?0:1.08,w,upper-h,east?d:d-2.16,east?red:trim,east?'brick':'stone')
  B(0,h,east?0:1.108,w+.52,.267,east?d+.51:d-1.717,chalk,'stone')
  B(0,upper,0,w+.53,.25,d+.53,slate,'metal')
  G.roof(0,upper+.665,0,d,1.36,w,slate,'slate',H)
  for(const [yaw,len,x,z,title] of [[0,w,0,-d/2,east?'REGENT COURT':'FASHION'],[PI,w,0,d/2,east?'COFFEE':'TURTLE BAY'],[east?-H:H,d,(east?-1:1)*w/2,0,null]]){
    if(!east&&yaw===0)continue
    T(x,0,z,yaw)
    const n=round(len/3.076)
    const bay=len/n
    for(let j=0;j<n;j++){
      const u=U(len,j,n)
      B(u,1.958,-.069,bay-.189,2.934,.141,title==='TURTLE BAY'?0x643832:leaded,'display')
      if(lod===2)continue
      for(let k=0;k<2;k++)B(u,5.997+k*3.15,-.077,bay*.611,1.931,.16,leaded,'sash')
      B(u-bay/2+.124,1.968,-.163,.271,3.975,.375,grey,'metal')
      if(!lod){
        if(title==='TURTLE BAY'||!title&&j>n/2){
          const colors=[0x95292d,0x46716a,0xe0b264,0x446953]
          for(let k=-1;k<=1;k++)B(u+k*.51,.647,-.152,.437,.741,.059,colors[(j+1+k)%4],'wood')
          C(u,2.934,-.179,.038,.669,.045,iron)
          G.cone(u,2.602,-.219,.55,.304,.112,0xe6a452,'lamp')
          B(u,2.469,-.195,.453,.05,.119,chalk,'lit')
        }
        B(u,2.844,-.156,bay,.074,.082,iron)
        B(u,6.955,-.212,bay*.686,.155,.39,chalk,'stone')
        B(u,1.555,-.157,.05,2.637,.065,grey)
      }
    }
    B(0,3.667,-.253,len,.704,.357,title==='TURTLE BAY'?0x2c5344:iron,'metal')
    if(!east&&!title&&lod===0){
      // A projecting blade reads on approach from Regent Street.
      B(8.74,4.763,-.788,.077,.088,1.744,iron,'metal')
      B(8.74,4.204,-1.073,.118,.95,1.131,0x325149,'wood')
      for(const side of sides){
        S(8.74+side*.069,4.362,-1.061,1.021,.259,'TURTLE',0x325149,0xf4cd77,side*H)
        S(8.74+side*.069,4.055,-1.061,.644,.238,'BAY',0x325149,0xf4cd77,side*H)
      }
    }
    if(lod!==2){
      if(title)S(0,3.663,-.451,min(len-.635,title.length*.412),.492,title,title==='TURTLE BAY'?0x2c5344:iron,title==='TURTLE BAY'?0xf8c853:chalk)
      else{
        for(let k=0;k<3;k++){
          const y=U(len,k,3)
          B(y,5.648,-.38,len/3-.14,.121,.908,chalk,'stone')
          B(y,6.094,-.784,len/3-.32,.827,.04,grey,'rail')
          B(y,6.536,-.784,len/3-.31,.071,.081,grey)
          if(!lod)S(y,3.671,-.447,3.091,.395,east?['KITCHEN','café','GRILL'][k]:['WINE','GIFTS','BRASSERIE'][k],iron,chalk)
        }
      }
    }
    P()
  }
  if(!east){
    // The name floats on a wrought frame fixed to the two façades.
    T(15.51,4.193,-d/2+.361)
    const size=8.713
    for(let i=0;i<22;i++){
      const x=U(size,i,22),rise=1.063-.018*x*x,ang=-.036*x
      for(const dy of [0,.63])B(x,rise+dy,0,size/22+.05,.081,.126,iron,'metal',0,0,ang)
      if(!lod){
        B(x,rise+.308,0,.036,.669,.047,iron,'metal')
        if(abs(x)>3.23)G.anthemion(x,rise+.31,0,size/22,.62,.047,iron,'metal',0,0,ang)
      }
    }
    B(0,1.381,0,6.423,.788,.147,iron)
    for(const s of sides){
      S(0,1.397,.086*s,5.889,.51,'R E G E N T   C O U R T',iron,0xe4c392,s===1?PI:0)
      B(s*4.249,.049,0,.445,1.869,.406,iron,'metal')
    }
    P()
  }
  P()
  if(!east)terrace({...b,d:3.2,z:b.z-b.d/2+1.729},lod,{kind:'spa',n:5})
}

function terrace(b,lod,spec){
  if(spec.kind==='court')return court(b,lod,spec.n)
  const {kind,n}=spec,{w,d,seed}=b,near=!lod,far=lod===2
  const home=['west','east','mixed','eighty','square'].includes(kind),setback=home?.995:.172
  const u=w/n
  if(kind==='gold'){
    T(-21,0,-313.9)
    B(0,-.128,0,19,.238,32,0x968f85,'paving')
    B(0,4.489,0,9.476,.958,.359,0x475258,'metal')
    B(0,5.02,0,9.55,.091,.437,trim)
    B(0,3.98,0,9.55,.089,.437,iron)
    if(!far){
      S(0,4.551,.191,6.807,.557,'ROYAL PRIORS',0x475258,chalk,PI)
      S(0,4.531,-.191,6.647,.496,'SATCHWELL COURT',0x475258,chalk)
    }
    P()
  }
  T(b.x,0,b.z,b.yaw)
  B(0,-.134,-2.085,w+.14,.241,d+4.45,0xa59e91,'paving')
  T(0,0,-d/2)
  for(let i=0;i<n;i++){
    const id=abs(seed)+i,x=U(w,i,n)
    const lion=kind==='lion'&&i===2
    const hotel=kind==='eighty'&&i===0
    const special=lion||hotel
    const short=kind==='east'||kind==='mixed'&&i!==3
    const brick=kind==='mixed'&&i!==1&&i!==3||kind==='shop'&&id%7===1
    const wall=brick?choices(clay,id):choices(render,kind==='spa'?11+(i>>1):id)
    const mat=brick?'brick':'stone',col=choices(paint,id)
    const levels=short?1:kind==='west'&&id%4===0?3:2
    const h=short?7.04+(i%3)*.142:levels===3?13.52:lion?12.32:kind==='spa'?10.99:11.1+((id>>1)%4)*.214
    const bays=kind==='eighty'?3:lion?3:kind==='west'&&i%3===1?3:2
    const step=u/bays
    T(x,0,setback)
    const depth=d-setback
    B(0,h/2,depth/2+.127,u,h,depth-.254,wall,mat)
    G.roof(0,h+.912,depth/2+.125,u,1.846,depth-.25,slate,'slate')
    B(0,h+.177,.14,u,.55,.43,wall,mat)
    B(0,h-.109,.058,u,.234,.604,chalk,'stone')
    if(!far){
      B(0,h+.52,.121,u,.125,.6,trim,'stone')
      B(0,h-.368,.073,u,.247,.371,trim,'stone')
      B(0,h-.506,.029,u,.07,.405,chalk,'stone')
      B(-u*.408,h+.98,depth*.54,.88,2.27,1.11,brick?wall:choices(clay,id),'brick')
      B(-u*.408,h+2.11,depth*.54,1.026,.169,1.28,trim)
      for(const s of sides)C(-u*.408+.199*s,h+2.406,depth*.54,.248,.523,.248,0x976147,'stone')
      if(near){
        B(-u*.5+.06,h*.48,-.071,.079,h*.96,.091,iron,'metal')
        for(let r=0;r<=levels;r++)for(let k=0;k<2;k++)
          B(U(u,k,2),1.879+r*3.23,depth+.021,1.16,1.617,.06,leaded,'sash',PI)
      }
    }
    const band=short?3.238:3.82
    for(let level=0;level<levels;level++){
      const first=!level,bottom=first?band:band+3.62+(level-1)*3.107
      const top=level===levels-1?h:band+3.62+level*3.107
      const french=first&&!short&&!lion&&kind!=='eighty'
      const height=short?1.885:lion&&first?2.48:french?2.646:first?2.282:1.697
      const width=min(step*.655,special?1.61:french?1.51:1.333)
      const foot=bottom+(french?.19:short?.412:lion&&first?.253:.577)
      // Scaled back wall behind full-height piers gives a real 16 cm reveal.
      if(far)B(0,(top+bottom)/2,.123,u,top-bottom,.29,wall,mat)
      else{
        B(0,(bottom+foot)/2,.133,u,foot-bottom,.267,wall,mat)
        B(0,(foot+height+top)/2,.133,u,top-foot-height,.267,wall,mat)
        for(let a=0;a<=bays;a++){
          const edge=a===0||a===bays,p=step-width
          const offset=a===0?p*.25:a===bays?-p*.25:0
          B(a*step-u/2+offset,foot+height/2,.133,edge?p*.5:p,height,.267,wall,mat)
        }
      }
      for(let j=0;j<bays;j++){
        const at=U(u,j,bays)
        if((kind==='spa'&&i===1&&j===0||hotel&&j===0)&&level<2){
          B(at,foot+height/2,far?-.031:.113,width,height,.062,sill,'stone')
          continue
        }
        B(at,foot+height/2,far?-.063:.196,width,height,.086,leaded,'sash')
        if(far)continue
        B(at,foot-.047,-.008,width+.274,.134,.335,trim,'stone')
        if(near){
          const centre=foot+height*.5
          for(const sign of sides){
            B(at+sign*(width/2-.05),centre,.115,.096,height,.093,chalk,'wood')
            if(french||special)B(at+sign*(width/2-.219),centre,.117,.036,height,.05,chalk,'wood')
            if(!lion)B(at,centre+sign*height*.25,.119,width,.036,.044,chalk,'wood')
            if(special||kind==='west'&&first)B(at+sign*(width/2+.089),centre,-.052,.155,height,.182,chalk,'stone')
          }
          B(at,centre-.013,.108,width,.067,.076,trim,'wood')
          if(first||special)B(at,foot+height+.071,-.037,width+.268,.158,.197,trim,'stone')
          if(id%7===3&&french){
            B(at,foot+height-.06,-.069,width+.206,.195,.31,0x63544a,'metal')
            B(at,foot+height-.161,-.107,width+.17,.043,.253,0x87755b)
          }
        }
        if(first&&lion){
          const y=foot+height+.035
          C(at,y,-.042,width+.31,.175,width+.31,chalk,'stone',0,H)
          C(at,y,-.146,width-.028,.065,width-.028,0xb4a492,'stone',0,H)
          B(at,y-width*.285,-.158,width+.272,width*.578,.152,trim,'stone')
          B(at,y+.011,-.183,width+.59,.113,.237,chalk,'stone')
          if(near)for(let k=-3;k<=3;k++){
            const a=k*.393
            E(at+.365*sin(a),y+.361*cos(a),-.187,.124,.563,.105,chalk,'stone',0,0,-a)
          }
        }
      }
    }
    const balcony=hotel||kind==='spa'&&i>=2||kind==='gold'&&i===1||kind==='west'&&(id%3!==2)
    B(0,band-.074,-.047,u,.161,.49,trim,'stone')
    if(home)house(u,band,col,wall,mat,id,i,hotel,kind==='mixed'&&i===1)
    else shop(u,band,col,kind,i,lion)
    if(!far){
      if(!short)B(0,7.168,.014,u,.092,.261,trim,'stone')
      if(special||kind==='west'&&i%3===0)for(const side of sides){
        const x=side*(u/2-.202)
        B(x,(band+h)/2,-.093,.318,h-band-.395,.215,chalk,'stone')
        B(x,h-.571,-.149,.458,.235,.312,trim,'stone')
        B(x,h-.482,-.134,.535,.105,.356,chalk,'stone')
      }
      if(balcony){
        const length=hotel?u*.323:kind==='gold'?u-.831:u
        B(0,band+.036,-.293,length,.131,.881,chalk,'stone')
        B(0,band+.983,-.684,length,.066,.067,iron,'metal')
        B(0,band+.172,-.684,length,.065,.059,iron,'metal')
        if(near){
          const count=round(length/.783)
          for(let k=0;k<count;k++)G.anthemion(U(length,k,count),band+.579,-.684,length/count,.804,.027,iron,'metal')
          for(const side of sides){
            B(side*(length/2-.034),band+.574,-.68,.062,.82,.057,iron,'metal')
            if(hotel||kind==='gold')B(side*(length/2-.031),band+.574,-.335,.688,.836,.065,iron,'rail',H)
          }
        }else B(0,band+.578,-.684,length,.816,.039,iron,'rail')
      }
    }
    P()
  }
  function house(width,band,col,wall,mat,id,index,hotel,bay){
    const dx=hotel?width*.305:width*(index%2?.31:-.31),dir=dx>0?-1:1
    B(0,band*.5,.051,width,band,.429,wall,mat)
    B(dx,1.601,-.199,1.33,2.806,.084,col,'wood')
    const win=width*.131*dir,ww=width*(bay?.51:hotel?.313:.45)
    B(win,1.92,bay?-.609:-.223,ww,1.936,.074,leaded,'sash')
    if(far)return
    B(0,.242,-.191,width,.302,.136,sill,'stone')
    B(dx,1.704,-.273,1.124,2.234,.116,col,'wood')
    B(dx,2.865,-.246,1.183,.413,.069,leaded,'glass')
    for(let sign of sides)B(dx+sign*.689,1.716,-.238,.172,2.86,.302,chalk,'stone')
    B(dx,3.055,-.332,1.778,.118,.475,chalk,'stone')
    B(dx,.35,-.489,1.641,.512,.544,sill,'stone')
    B(dx,.142,-.68,1.771,.244,.558,trim,'stone')
    B(win,.897,bay?-.455:-.253,ww+.183,.092,bay?.631:.355,chalk,'stone')
    if(near){
      for(let j=0;j<7;j++)B(0,.61+j*.341,-.169,width,.021,.013,0xa28c79,'stone')
      for(let sign of sides){
        for(const [y,h] of [[1.046,.601],[2.014,.898]]){
          B(dx+sign*.23,y,-.342,.386,h,.033,0x454342,'wood')
          B(dx+sign*.23,y,-.359,.339,h-.076,.033,col,'wood')
        }
        B(win+sign*ww*.25,1.928,bay?-.666:-.284,.051,1.954,.08,chalk,'wood')
      }
      B(dx,1.44,-.381,.352,.09,.046,brass,'metal')
      E(dx+.387,1.512,-.386,.087,.089,.089,brass,'metal')
      B(win,2.88,bay?-.495:-.187,ww+.21,.101,bay?.602:.231,trim,'stone')
      if(bay){
        for(const sign of sides)B(win+sign*(ww*.5-.009),1.914,-.413,.444,1.996,.073,leaded,'sash',H)
        B(win,.489,-.427,ww,.875,.496,wall,'stone')
      }
      if(hotel)S(dx,2.347,-.393,.267,.15,'80',col,brass)
    }
    const length=width-2.043,ax=dir*1.008
    B(ax,.196,-.86,length,.302,.278,trim,'stone')
    B(ax,.746,-.886,length,.838,.044,iron,'rail')
    B(ax,1.126,-.887,length,.052,.058,iron,'metal')
    for(const side of sides)B(ax+side*(length*.5-.039),.801,-.89,.073,.984,.074,iron,'metal')
  }
  function shop(width,band,col,type,index,lion){
    const names=['FRAME','SILVER','C A M E O','COLLAR','café  ·  lunch','DOVE','FLORIST','PICTURE HOUSE','Shoe Repairs','D E L I','BRIDAL','BAKEHOUSE','JEWELLERS','Paper & Ink','LADIESWEAR']
    const title=type==='gold'?['T U S T A I N S','KARABO'][index]:
      type==='spa'?['FARROW & BALL','PHASE EIGHT','LA COPPOLA','FAT FACE','SPACE NK'][index]:
      type==='post'?['WHITEWALL','DELICIOUS','NEAL’S YARD','THE COOK SHOP','FIRED EARTH','FLOWERS'][index]:
      type==='pug'?['The Royal Pug','THE BED FACTORY','HUDSON DESIGN','Le Café','GROUNDED','ELIXIR'][index]:
      type==='cloth'?['PARKINSONS','CLOTHING'][index]:
      type==='lion'?['CAFÉ ROUGE','REGENT NEWS','R B S'][index]:names[(abs(seed)+index)%names.length]
    const jeweller=type==='gold'&&index===0,beauty=type==='spa'&&index===4
    const cafe=title==='CAFÉ ROUGE'||title==='LA COPPOLA'
    const frame=cafe?0x802025:lion?0x113174:jeweller?0x1a2b26:beauty?0x27242b:type==='lion'?0x1c4a79:col
    const edge=width*.5,door=width<5?.577:.702
    B(0,1.794,.071,width,3.681,.288,frame,'wood')
    B(0,3.241,-.162,width-.043,.783,.32,frame,'wood')
    B(0,3.608,-.294,width,.089,.451,trim,'stone')
    B(0,3.543,-.328,width,.073,.359,iron,'metal')
    B(0,2.891,-.267,width,.069,.261,jeweller?brass:trim,'metal')
    if(far)return
    B(0,1.443,-.095,door*1.86,2.631,.092,leaded,'display')
    B(0,.127,-.207,1.445,.179,.549,sill,'stone')
    const pw=(width-.705-2*door)/2
    for(let s of sides){
      const px=(door+.131+pw/2)*s
      B(px,1.569,-.158,pw+.147,2.657,.327,frame,'wood')
      B(px,1.641,-.357,pw,2.084,.098,leaded,'display')
      B(px,2.317,-.411,pw,.065,.061,frame)
      B(px,.487,-.32,pw+.201,.199,.352,frame,'wood')
      B(s*(edge-.132),1.61,-.212,.266,2.55,.295,frame,'wood')
      if(!near)continue
      B(s*door,1.484,-.152,.147,2.617,.572,frame,'wood')
      B(s*.532,1.25,-.185,.036,.592,.049,brass,'metal')
      B(px,2.591,-.441,pw*.693,.054,.027,0xe9ce90,'lit')
      if(cafe){
        B(px,1.055,-.413,pw,.29,.062,0x663323,'wood')
        E(px,1.368,-.451,.231,.258,.082,0xd4b494)
        B(px,2.345,-.428,.044,.776,.026,iron)
        G.cone(px,2.042,-.431,.388,.285,.157,0xffbd76,'lit')
        B(px,1.934,-.427,.33,.067,.104,0xfbbf76,'lamp')
      }else if(lion){
        if(s===1){
          B(px,1.396,-.448,1.305,1.545,.129,0x9a9b95,'metal')
          B(px,1.597,-.514,.654,.481,.018,0x31558f,'display')
          B(px,1.002,-.611,.712,.071,.208,iron,'metal')
          for(let k=-1;k<=1;k++)B(px+k*.166,1.193,-.519,.116,.048,.045,0x16224f)
          S(px,2.001,-.52,.941,.132,'CASH',frame,chalk)
        }else{
          B(px,1.558,-.424,1.062,1.382,.02,0xdfddce)
          S(px,1.929,-.445,1.011,.172,'Branch closure',0xdfddce,0x113174)
          S(px,1.622,-.445,.831,.191,'28 NOV 2018',frame,chalk)
          for(let j=0;j<4;j++)B(px,1.418-j*.082,-.45,.688,.022,.014,0x595d6d)
        }
      }else if(jeweller){
        B(px,1.117,-.421,pw,.577,.042,0xb99969)
        for(let j=0;j<4;j++){
          const dx=px+U(pw*.917,j,4)
          E(dx,1.49,-.428,.382,.236,.061,0xf5eddd,'plain')
          E(dx,1.552,-.46,.119,.121,.018,brass,'metal')
        }
        B(px,1.824,-.483,pw,.048,.143,brass,'metal')
        for(let j=0;j<3;j++){
          const dx=px+U(pw*.911,j,3)
          B(dx,1.968,-.461,.151,.203,.051,chalk)
          E(dx,1.97,-.505,.11,.111,.021,iron,'metal')
        }
      }else if(beauty||type==='lion'){
        for(let k=0;k<3;k++){
          B(px,.882+k*.443,-.436,pw,.062,.12,trim)
          for(let j=0;j<6;j++){
            const y=.162+.047*((k+j)%4)
            B(px+U(pw*.914,j,6),.905+k*.443+y/2,-.441,pw*.115,y,.051,choices([...render,0x935a43],j+k))
          }
        }
      }else if((index+(s>0?1:0))%2){
        const dk=choices(paint,index+4)
        E(px,1.993,-.437,.218,.254,.043,0xdacab7)
        B(px,1.507,-.429,.477,.658,.033,dk,'cloth')
        for(let k of sides)B(px+k*.26,1.526,-.432,.133,.651,.033,dk,'cloth',0,0,k*.234)
        B(px,1.051,-.452,.482,.475,.026,sill,'cloth')
        B(px,.709,-.432,.683,.084,.125,trim)
      }else{
        B(px,1.589,-.441,.921,1.21,.026,trim)
        B(px,1.733,-.463,.786,.672,.029,choices(clay,index))
        S(px,1.219,-.471,.818,.137,index%2?'AUTUMN':'OCTOBER',trim,iron)
      }
      B(px+pw*.298*s,1.636,-.463,.057,2.041,.096,frame)
    }
    if(cafe&&near){
      B(0,2.774,-.739,width-.096,.07,1.145,frame,'cloth',0,-.24)
      B(0,2.624,-1.297,width-.112,.188,.052,frame,'cloth')
      for(let k=0;k<8;k++)B(U(width-.177,k,8),2.625,-1.326,.204,.171,.014,trim,'cloth')
    }
    S(0,3.217,-.335,min(width-.818,title.length*.31),.437,title,frame,jeweller?brass:chalk)
  }
  if(!far&&kind!=='spa')for(let side of sides){
    T(side*w/2,0,0,side*H)
    const cafe=kind==='lion'&&side===-1
    if(cafe){
      const x=-d/2
      B(x,1.811,-.049,d-.172,3.518,.173,0x812724,'wood')
      B(x,3.571,-.198,d-.116,.146,.39,chalk,'stone')
      for(let k=0;k<6;k++){
        const q=x+U(d-.638,k,6)
        B(q,1.645,-.166,2.278,2.344,.11,0x6d5041,'display')
        B(q,1.345,-.223,2.209,.286,.098,0x912f23,'wood')
        if(near){
          G.cone(q,2.22,-.281,.42,.327,.189,0xfdb750,'lit')
          B(q,2.104,-.268,.354,.052,.196,chalk,'lamp')
          B(q,2.627,-.23,.038,.6,.065,iron)
        }
      }
      if(near)S(x,3.239,-.17,3.329,.496,'CAFÉ ROUGE',0x812724,chalk)
    }
    for(let j=0;j<3;j++)for(let k=cafe?1:0;k<2;k++)
      B(side*(d*(j+1)*.234+.37),1.916+k*3.29,-.032,1.197,1.68,.082,leaded,'sash')
    P()
  }
  P();P()
}
const standard=window.building
window.building=(b,lod)=>blocks.has(b)?terrace(b,lod,blocks.get(b)):standard(b,lod)
})()
