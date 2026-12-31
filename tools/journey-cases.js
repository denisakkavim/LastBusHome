// Pearl. Synthetic regression cases, never player data. Supply the payload
// of a fresh save on foot on the Parade before wrapping it for transfer.
function journeyCases(base){
  const autumn={...base,first:true,hour:21.4,time:21560,rain:.62,autoRain:true,rainTarget:.69,
    stage:6,choices:{mop:0,copy:1,rent:1,title:0,ticket:1},mix:[5,0,3],recorded:false,free:false,
    discovered:['Royal Pump Rooms','River Leam',"Vialli's","Kelsey's",'The Piazza','The Copper Rooms','Jo’s house','The Dirty Duck','Mathematics','Sherbourne','Cannon Park Shopping Centre'],
    visits:['Jo’s house',"Kelsey's",'Mathematics','Sherbourne','Cannon Park Shopping Centre'],
    finds:['Jo’s house/Ring binder',"Kelsey's/Pool with Fran",'Sherbourne/The kettle'],
    jobs:{
      singles:[{from:2,to:6,at:923},{from:1,to:4,at:61},{from:6,to:1,at:1439},null],
      deck:[1,57,100,0],priors:2,aardvark:5,
      pixoLog:{miles:38.17,zero:25.5,fitted:false},run:null,left:-.004,pay:18,stamps:["Kelsey's",'The Dirty Duck'],teas:['Sherbourne'],
      campus:['Mathematics','Cannon Park Shopping Centre'],cabStop:'The Piazza',
      poolLevel:2,poolWins:3,poolBest:[1,2,4],chalk:3,lucky:true,dips:1,rail:2,
      gridEdit:2,kasbahBurger:1,rotunda:3,canal:2,coventryPhoto:1,clive:4,colly:5,
      litCandle:true,castlePostcard:true,handshake:true,ms02:false,
      publicRooms:[2,0,1],foley:[1,2],kenilworth:['Spoon','Water','Echo'],jet:{bits:7,ending:2},
      house:{plates:2,saved:1,recipes:3,food:3,ready:true,side:0,last:false,teas:2,takeaway:2},
      letting:{scene:0,attempts:2,result:'late',route:null,choice:null},
      supper:{pizza:3,chips:2,perfect:1,packet:0,shared:1,cartons:[1,1]},
      orders:{step:3,mode:'steps',leg:3,progress:0,elapsed:22.15,metres:17.728,bias:0,waiting:false,enquiry:true,end:13045},
      sherbourne:{message:'call',kept:'tea'},ducks:{played:6,best:4},
      twoCups:{order:'hot chocolate',take:'mug'},
      kitty:{round:2,change:414,best:[257,379],cart:{dry:{index:1,paid:95},veg:{index:2,paid:189}},tracking:true}
    }}
  // Night 1: 78p tomatoes + 64p spaghetti + 115p cheddar = £2.57.
  // Night 2: 85p lettuce + 119p wraps + 175p houmous = £3.79.
  if(autumn.jobs.kitty.change!==500+550-257-379)throw Error("Bad till arithmetic")
  const clone=()=>JSON.parse(JSON.stringify(autumn))
  const active=clone()
  Object.assign(active,{free:true,first:false})
  active.jobs.letting={scene:3,attempts:3,end:active.time+31.5,route:'four',choice:'dusk',result:null}
  active.jobs.run='Victoria Park';active.jobs.left=181.7
  const expired=clone()
  expired.jobs.letting={scene:2,attempts:3,end:expired.time-47,route:'two',choice:null,result:null}
  const valid={'lived-in':autumn,'delivery in free roam':active,'expired before opening B':expired}
  const invalid={}
  for(const [name,mutate] of Object.entries({
    'unknown delivery stop':j=>{j.run='Never built';j.left=160},
    'late result typo':j=>j.letting.result='expired',
    'pool layout off end':j=>j.poolLevel=3,
    'scoreboard off end':j=>j.jet.ending=4,
    'ticket without an arrival':j=>j.singles[3]={from:6,to:2,at:300},
    'wrong direction':j=>j.singles[0].to=1,
    'absent stop':j=>j.singles[1].to=8,
    'late timetable':j=>j.singles[2].at=1440,
    'extra ticket':j=>j.deck.push(12),
    'missing ticket':j=>j.deck.pop(),
    'early bell':j=>j.deck[1]=101,
    'pub quiz':j=>j.aardvark=10,
    'unmade shelf clip':j=>{j.pixoLog.fitted=true;j.pixoClip=2},
    'trip from the future':j=>j.pixoLog.zero=40,
    'takeaway with no shift':j=>j.pay=0,
    'unknown receipt':j=>j.house.takeaway=5,
    'pan with no food':j=>j.house.food=0,
    'pan with no dish':j=>j.house.side=2,
    'unpriced shelf':j=>j.kitty.cart.dry.index=3,
    'absent basket':j=>delete j.kitty.cart,
    'missing best':j=>delete j.kitty.best,
    'fractional pub quiz':j=>j.ducks.played=2.5,
    'carton already served':j=>j.supper.cartons.push(2),
    'unknown tape':j=>j.kenilworth.unshift('Wind'),
    'typing mismatch':j=>j.orders.elapsed='22.15',
    'clock with no finiteness':j=>j.letting={scene:1,route:null,choice:null,result:null,attempts:3}
  })){
    const a=clone()
    mutate(a.jobs)
    invalid[name]=a
  }
  const extra=clone()
  extra.goalRef={kind:'point',name:'Map pin',x:0,z:0,edges:true}
  invalid['foreign route graph fields']=extra
  const future=clone()
  future.mix[2]=6
  invalid['unrecorded seventh scene']=future
  return {valid,invalid}
}
if(typeof module==='object')module.exports=journeyCases
