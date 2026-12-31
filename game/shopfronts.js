// Fictional infill only. Hand-authored frontages, pubs and occupied rooms
// keep their own signs. Scenery here never adds a marker, light or solid.
;(()=>{
'use strict'
const {push:T,pop:P,box:B,panel:F}=G
const cream=0xefe2ca,warm=0xffc883,ink=0x23313c,ice=0x6891a5
// A shared colour per sign keeps repeated distant branches in one lettering
// atlas slot. Short projecting signs describe the trade as you walk past.
const groups=[
 ['CAFÉ',0x5d493e,'CHAI STOP|BEAN THERE|CAFE 97|COFFEE BREAK|THE POT OF TEA|JAM & TOAST|SUGAR CUBE|BROWN MUG|DAILY GRIND|BREAD & BEAN|GINGER TEA'],
 ['HOT',0x952f32,'WOK 2 GO|DANCING WOK|MINT LEAF|PIZZA PAN|PASTA CLUB|MOON PALACE|CHILLI HOUSE|CURRY CORNER|TANDOORI NIGHTS|GINGER WOK|PIZZA PLAZA'],
 ['FISH',0x295266,'CROWN FISH BAR|THE COD SHOP|BATTERED|BLUE FIN|FRIDAY NIGHT|THE COD ROD|FRESH FRY|FISH & CHIPS|THE FISH FRYER|COD & PLAICE|CATCH OF THE DAY'],
 ['FOOD',0x386141,'EURO FOOD|LATE SHOP|NIGHT OWL|LOCAL EXPRESS|MARKET STORES|FRESH MART|THE OPEN SHOP|EVERYDAY FOOD|FRUIT & VEG|ASIAN GROCER|THE CORNER SHOP'],
 ['HAIR',0x2c3037,'BARBERS|FRESH CUTS|GOLDEN SCISSORS|THE FADE|JUST HAIR|CLIPPERS|THE CUTTING BAR|THE FLAT TOP|STYLE ROOM|THE SHAVE SHOP|RAZOR CUTS'],
 ['PRINT',0x295581,'PRINT 4 U|INK & PAPER|REPROGRAPHICS|THE COPY SHOP|RAPID PRINT|A1 DIGITAL|ART SUPPLIES|COLOUR PRESS|PRINT HUB|INK STOP|POSTER LAB'],
 ['MUSIC',0x4b3249,'VINYL VAULT|SOUND CHECK|SPIN RECORDS|B SIDE|OFF THE RECORD|THE RHYTHM SHOP|PRESSING PLANT|ORIGINAL MIX|LOST TAPES|BLACK VINYL|45 RPM'],
 ['REPAIR',0x274743,'PHONE FIX|MOBILE WORLD|FONE TECH|PHONE HUT|THE REPAIR LAB|TECHNO FIX|CALL BOX|MOBILE CENTRE|FONE ZONE|SMART REPAIRS|FIX MY PHONE'],
 ['LETS',0x405571,'STUDENT LETS|KEY LETTINGS|FIND A HOME|NEST LETTINGS|OPEN DOORS|CITY HOMES|THE LETTING SHOP|CITY & COUNTRY|VIEWINGS|HIGH STREET LETS|HOME SEARCH'],
 ['BOOKS',0x5f3531,'PAPERBACKS|DOG EARS|THE SECOND PAGE|PAPER TRAIL|IN PRINT|THE BOOK EXCHANGE|CHAPTER TWO|BOOKS FOR ALL|WELL READ|PAPERBACK CORNER|BACK ISSUES'],
 ['HOME',0x674331,'CURTAIN CALL|LINEN SHOP|CARPET CENTRE|RUG ROOM|BED & BATH|INTERIOR FABRICS|THE BLIND SHOP|SOFA HOUSE|PILLOW TALK|THE LAMP ROOM|KITCHEN WARE'],
 ['STYLE',0x763e43,'SEWN UP|VINTAGE FIND|RED THREAD|DRESS AGENCY|ALMOST NEW|CLOTHES HORSE|GOLDEN HANGER|REWORK|CASHMERE|STITCH IN TIME|CHARITY BOUTIQUE'],
 ['BEAUTY',0x743854,'STAR NAILS|POLISH|THE NAIL BAR|SPA BEAUTY|BROW STUDIO|LASHES|FIVE STAR BEAUTY|THE BEAUTY ROOM|GLOSS|TREATMENTS|THE SALON'],
 ['CAKES',0x745332,'THE PIE SHOP|CRUST & CRUMB|DAILY BREAD|THE BATCH BAR|HOT ROLLS|PASTRY HOUSE|LUNCH BOX|THE CAKE STOP|THE OVEN|CRUMBLES|SANDWICH BAR'],
 ['WASH',0x326067,'THE SPIN CYCLE|FRESH LINEN|CLEAN & PRESS|RAPID WASH|THE LAUNDRY|SPINNERS|BUBBLES|LAUNDERETTE|EXPRESS CLEANERS|STEAM PRESS|WASH DAY']
]
const stock=groups.flatMap(([blade,paint,names],kind)=>names.split('|').map(name=>({name,kind,paint,blade,display,pane:kind<3||[6,7,8,14].includes(kind)?'darkglass':'display'})))
const chosen=new WeakMap()
function allocate(){
  const locations=stock.map(()=>[])
  const blocks=atlas.buildings.filter(b=>b.type==='highstreet'&&!b.name&&!b.venue)
  // Visit lots in a stable geographic order. Work
  // never depends on the order in which the player discovers a street.
  blocks.sort((a,b)=>a.z-b.z||a.x-b.x)
  for(const b of blocks){
    const count=Math.max(1,Math.round(b.w/7.35)),row=[]
    for(let j=0;j<count;j++){
      const x=b.w*((j+.5)/count-.5),u=b.x+x*Math.cos(b.yaw)+b.d*.5*Math.sin(b.yaw),v=b.z+x*Math.sin(b.yaw)-b.d*.5*Math.cos(b.yaw)
      let pick=-1,score=-Infinity
      // Prefer no repeated name in a 700 m circle, no repeated trade
      // in this terrace. Use the lot's own seed only to settle ties.
      const first=(((b.seed>>>5)+j*37)>>>0)%stock.length
      for(let i=0;i<stock.length;i++){
        const id=(first+23*i)%stock.length,entry=stock[id],list=locations[id]
        let room=700*700
        for(let r=0;r<list.length;r+=2)room=Math.min(room,(u-list[r])**2+(v-list[r+1])**2)
        const value=room-(row.some(q=>q.kind===entry.kind)?4500:0)
        if(value>score){score=value;pick=id}
        if(value===700*700)break
      }
      locations[pick].push(u,v)
      row.push(stock[pick])
    }
    chosen.set(b,row)
  }
}
let ready=false
window.streetFitting=(b,i)=>{
  if(!ready){allocate();ready=true}
  return chosen.get(b)?.[i]
}
// Use mostly front-facing quads. Two or three previous graphics now give
// way to a trade-specific silhouette at each side of the door.
function display(x,w,s,i){
  const k=this.kind
  const basis=[0xb97859,0xeacb85,0x80a49e,0xa74046,0x617391]
  const c=basis[(k+i+(s>0?1:3))%basis.length]
  const q=(x,y,a,b,col,front=0)=>F(x*w,y,-.486-.009*front,a*w,b,col,'plain')
  T(x,0,0)
  B(0,2.581,-.478,w*.851,.045,.032,warm,'lit')
  if(k<3||k===13){
    if(s>0){
      q(.23,1.61,.36,1.031,cream)
      for(let j=0;j<5;j++)q(.23,1.967-.159*j,.249-.026*(j%3),.056,ink,1)
      q(-.23,.992,.419,.104,warm)
    }else{
      B(-w*.24,2.125,-.468,.032,.39,.032,ink)
      G.cone(-w*.24,1.925,-.472,.364,.205,.077,0xc0853a,'lamp')
      for(let j=0;j<3;j++)q(.224,1.077+.124*j,.201,.094,cream)
      q(0,.944,.969,.081,c)
    }
  }else if(k===7||k===8){
    for(let j of [-1,1]){
      q(j*.243,1.479,k===8?.38:.239,.814,k===8?cream:ink)
      F(j*.243*w,1.59,-.496,w*(k===8?.281:.189),.372,c,'plain')
      F(j*.243*w,1.268,-.493,w*.143,.061,steel,'plain')
    }
  }else if(k===4||k===6||k===14){
    for(let j of [-1,1]){
      const u=j*.239*w
      if(k===4){
        q(j*.238,1.227,.208,.104,ink)
        q(j*.238,1.774,.279,.681,ice)
        q(j*.238,.984,.026,.368,steel)
      }else{
        if(k===14)q(j*.239,1.316,.437,1.043,cream)
        G.cyl(u,1.357,-.508,w*.324,.041,w*.324,ink,'metal',0,Math.PI/2)
        G.cyl(u,1.357,-.531,w*(k===6?.118:.237),.014,w*(k===6?.118:.237),k===6?c:ice,'plain',0,Math.PI/2)
      }
    }
  }else if(k===10||k===11){
    q(.24,1.987,.228,.241,cream)
    q(.24,1.57,.239,.581,c)
    q(.24,1.074,.299,.381,ink)
    q(-.237,1.522,.351,1.076,ink)
    F(-.237*w,1.612,-.493,.277*w,.629,c,'plain')
  }else{
    q(0,.938,.958,.081,cream)
    for(let j=0;j<6;j++){
      const h=.128+((i+j+3*k)%4)*.065+(k===9?.152:0)
      q((j-2.5)*.155,.992+h*.5,.108,h,basis[(j+k+i)%basis.length])
    }
  }
  P()
}
const steel=0x939390
})()
