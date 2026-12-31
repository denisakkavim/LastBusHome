// The kitty. All the prices, letters and lines on the shelf are fictional.
// See Noor C’s first Cannon Park chapter for the local precedent.
;(()=>{
'use strict'
const mall=rooms.all.find(r=>r.kitty)
if(!mall)return
const shelf=['veg','dry','chill'],names=['Fruit & veg','Food cupboard','Chilled']
const money=p=>'£'+(p/100).toFixed(2)
const title='The kitty',mugs=mall.kitty.mugs
// Prices in pence, then portions and an optional yellow sticker price.
// One basket holds just one packet from each section. A swap is always free.
const nights=[
 {title:'Can I bring one more?',pot:500,count:4,
  message:'“It’s four of us now. He’s carrying the good pan over from Claycroft. Pasta tonight?”',
  aisles:[
   [['Cherry tomatoes',75,2],['Six tomatoes',125,4,78],['Mixed peppers',185,5]],
   [['Spaghetti',64,5],['Ravioli tin',175,2],['Lasagne kit',245,4]],
   [['Grated cheddar',195,4,115],['Two mozzarella balls',211,4],['Ricotta for two',110,2]]],
  end:'He’s brought a wok. It takes up two rings and all of the draining board. Everyone stays for the washing up.',
  line:'There are four of us now.'},
 {title:'On the night bus',pot:550,count:5,
  message:'“The coach gets in at eleven. Five hungry people. Wraps we can eat standing up, please. Remember last time we had to cut a chair loose from the table?”',
  aisles:[
   [['Bag of salad',96,3],['Whole lettuce',85,6],['Avocados',245,5,150]],
   [['Four pittas',65,4],['Six wraps',119,6],['Eight flatbreads',195,8]],
   [['Big tub of houmous',175,6],['Fajita strips',311,5,217],['Two dip pots',120,3]]],
  end:'The first wrap disappears in the corridor. The last one gets left in foil on a plate with a post-it reading “In case”.',
  line:'The light above the hob stays on'},
 {title:'The borrowed table',pot:600,count:6,
  message:'“Six for breakfast. We’ve got the table out of the laundry. Fruit, cereal, milk. I’ll see whether the teaspoons have come back.”',
  aisles:[
   [['Bunch of bananas',123,6],['Four pears',99,4],['Strawberries',315,6,189]],
   [['Corn flakes',147,8],['Oats',95,9],['Little granola box',165,4]],
   [['One pint',55,3],['Four pints',115,8],['Two cartons of oat drink',295,6,230]]],
  end:'One proper bowl, three mugs, the jug and a saucepan. The new person asks whether you do this every week.',
  line:'in case there’s five.'}
]
const summary=k=>nights[k.round%3]
const data=()=>window.game?.jobs?.kitty||{round:0,cart:{},best:[],change:0}
const spend=k=>shelf.reduce((n,id)=>n+(k.cart[id]?.paid||0),0)
const stamped=k=>k.best.filter(Number.isFinite).length
function save(k){
  game.jobs.kitty=k
  game.save?.()
}
function destination(k){
  const n=summary(k)
  for(const [i,id] of shelf.entries()){
    if(!k.cart[id]||n.aisles[i][k.cart[id].index][2]<n.count)return id
  }
  if(spend(k)<=n.pot)return 'till'
  // A full but expensive basket. Point to the aisle with most room to save.
  const saving=id=>k.cart[id].paid-Math.min(...n.aisles[shelf.indexOf(id)]
    .filter(([,price,count])=>count>=n.count).map(([,price,,offer])=>late()&&offer||price))
  return shelf.reduce((a,b)=>saving(a)>saving(b)?a:b)
}
function where(k){
  const id=destination(k)
  return id==='till'?'Tills by the entrance':names[shelf.indexOf(id)]
}
function receipt(k){
  const n=summary(k),cost=spend(k)
  const row=(left,right)=>'<div style="display:flex;justify-content:space-between"><span>'+left+'</span><span>'+right+'</span></div>'
  const lines=shelf.map((id,i)=>{
    const item=k.cart[id],sku=item&&n.aisles[i][item.index]
    const sticker=sku&&sku[1]!==item.paid?'<mark style="background:#ffdf53;color:#16272d;padding:0 .45em">★ REDUCED</mark> ':''
    return row(sku?sku[0]:names[i],sticker+(sku?money(item.paid):'—'))
  })
  const left=cost>n.pot?money(cost-n.pot)+' OVER':money(n.pot-cost)+' LEFT'
  return '<div style="background:#fff7df;color:#24383e;margin-bottom:12px;padding:12px 16px;font:600 14px/1.55 ui-monospace,monospace;text-shadow:none">'+
    '<div style="font-size:12px;letter-spacing:.1em;color:#396067;margin-bottom:5px">'+row('CANNON PARK  /  COVENTRY','SHOP '+String(k.round+1).padStart(3,'0'))+'</div>'+
    lines.join('')+'<div style="margin-top:6px;border-top:1px dashed #717b7d;padding-top:5px">'+
    row('BASKET '+money(cost)+' / POT '+money(n.pot),left)+'</div></div>'
}
function strip(text){
  return '<div style="display:table;background:#acdcef;box-shadow:0 2px 5px #14293740;transform:rotate(-1.25deg);font:italic 22px/1.25 Georgia,serif;color:#122c47;margin:8px 2px 18px;padding:9px 18px;text-shadow:none">'+text+'</div>'
}
function problem(k){
  const n=summary(k)
  for(const [i,id] of shelf.entries()){
    const item=k.cart[id]
    if(!item)return 'Still need '+names[i].toLowerCase()+'.'
    const [name,,portions]=n.aisles[i][item.index]
    if(portions<n.count)return name+' only covers '+portions+'. Swap it in '+names[i].toLowerCase()+'.'
  }
  return spend(k)>n.pot?'Over by '+money(spend(k)-n.pot)+'. Swap something before you pay.':''
}
function line(k){
  const n=summary(k)
  return '<strong>'+n.count+' people &nbsp; · &nbsp; '+money(n.pot)+'</strong> &nbsp; '+n.message
}
function late(){return (window.game?.hour??15)>=18}
function aisle(i){
  const k=data(),n=summary(k),id=shelf[i]
  return {
    text:line(k)+'</p>'+receipt(k)+'<p>Take one. You can swap it. '+(late()?'★ Yellow stickers':'Yellow stickers from 6 pm.'),
    actions:n.aisles[i].map(([name,price,serves,reduced],index)=>{
      const offer=late()&&reduced,paid=offer||price
      return [(offer?'★ ':'')+name+' · '+serves+' portions · '+money(paid),()=>{
        k.cart[id]={index,paid};k.tracking=true
        game.audio?.pulse(3600,200,.11,.042,'noise')
        save(k)
        const next=problem(k)
        game.say(money(spend(k))+' / '+money(n.pot)+' &nbsp; · &nbsp; '+(next||'Ready for the tills'),4)
      }]
    }).concat([['Keep looking']])
  }
}
function menu(){
  const k=data(),n=summary(k)
  const warning=problem(k)
  return {
    text:line(k)+'</p>'+receipt(k)+'<p>'+
      (warning||'Enough for everyone. '+money(n.pot-spend(k))+' for the jam jar.')+
      (k.best[k.round%3]!=null?' Best so far '+money(k.best[k.round%3])+'.':''),
    actions:[...(!warning?[['Pay '+money(spend(k)),()=>checkout(k)]]:[]),['Back to the aisles'],...actions()]
  }
}
function checkout(k){
  if(problem(k))return
  const old=summary(k),i=k.round%3,price=spend(k),surplus=old.pot-price
  const note=stamped(k)<3?'<p>A strip of blue paper between the bags.</p>'+strip(old.line):''
  k.best[i]=Math.min(k.best[i]??Infinity,price)
  k.change+=surplus;k.cart={};delete k.tracking;k.round++
  save(k)
  for(let j=0;j<3;j++)game.audio?.pulse(1610,1610,.065,.035,'sine',j*.17)
  game.ui.card('souvenir','CANNON PARK  /  '+money(price)+' PAID',old.title,'<p>'+old.end+'</p>'+note+
    '<p>'+money(surplus)+' change. The jam jar now holds '+money(k.change)+'.</p>',
    [['Next list',list],...actions(),['Fold the receipt']])
}
function list(){
  const k=data()
  k.tracking=true;save(k)
  game.ui.card('souvenir','CANNON PARK  /  '+title,summary(k).title,'<p>'+line(k)+'</p>'+receipt(k)+
    '<p>'+help()+'</p>',[['Put the list away'],...actions()])
}
function scraps(){
  const k=data()
  const lines=nights.filter((_,i)=>k.best[i]!=null).map(n=>n.line)
  game.ui.card('souvenir','CANNON PARK  /  '+lines.length+' OF 3','On the fridge',
    strip(lines.join('<br>'))+'<p>'+(lines.length===3?
      (k.answer?'Underneath, in your handwriting, “'+(k.answer===1?'There’s room for six.':'Bring your own bowl.')+'”':
      'All three slips line up. Somebody’s left you a pen on the windowsill.'):'More of the same blue paper turns up on the next shop.')+'</p>'+
    '<p>'+k.round+' meals paid for. '+money(k.change)+' in the jam jar. '+lastStop(k)+'</p>',
    [...(lines.length===3&&!k.answer?['There’s room for six.','Bring your own bowl.'].map((s,i)=>[s,()=>{k.answer=i+1;save(k);scraps()}]):[]),['Leave it there']])
}
// At the far end of the mall, the same six pounds buys six £1 mugs.
// Keep Fran's original description for anyone who hasn't done the shops.
function lastStop(k){
  if(!mugs||!k.answer)return ''
  if(k.mugs)return 'All six mugs made it home.'
  return k.change<600?'Save £6 for six mugs at Wilko.':'Spend £6 from the jar on six mugs at Wilko, at the other end of the mall.'
}
function takeMugs(){
  const k=data()
  if(k.mugs||!k.answer||k.change<600)return
  k.mugs=true
  k.change-=600
  save(k)
  const reply=k.answer===1?'“There’s room for six.”':'“Bring your own bowl.”'
  game.ui.card('souvenir','CANNON PARK  /  WILKO','One for the road',
    '<p>You wrap each mug in a page of the student paper. On the way home the bus takes the roundabout too fast. All six of them go off together like a tiny church.</p>'+
    '<p>A photo turns up in the group chat. Six colours on the draining board, a strip of paper underneath.</p>'+strip(reply)+
    '<p>'+money(k.change)+' left in the jar.</p>',[['Read the slips',scraps],['Back to the mall']])
}
if(mugs){
  const original=mugs.text,originalActions=mugs.actions
  Object.defineProperties(mugs,{
    text:{get(){
      const k=data()
      if(k.mugs)return 'You take a photo of the new colour on the end. In the group chat, six typing bubbles appear at once.'
      if(!k.answer)return original
      return 'Six mugs, a different colour for each of you. A pound apiece. You count out '+money(k.change)+' from the jam jar.'+
        (k.change<600?' Another '+money(600-k.change)+' to go.':'')
    }},
    actions:{get(){
      const k=data()
      return k.answer?[...(!k.mugs&&k.change>=600?[['Six mugs · £6',takeMugs]]:[]),...actions(),['Keep walking']]:originalActions
    }}
  })
}
function help(){
  const k=data()
  return (lastStop(k)?lastStop(k)+' ':'')+'Feed '+summary(k).count+' with '+money(summary(k).pot)+'. Turn right into Tesco. Read the list to mark the next stop in mint on your room plan. Press F at three shelves and again at the tills. Next up · '+where(k)+'.'
}
// Each spur starts on the main aisle at z = 11.5. Reuse the exact
// stand points from the mall, including the turn around the checkout belt.
// Keep the base plan visible while the shelf goal changes.
const plan=mall.floorPlan
if(plan)mall.floorPlan=function(ctx){
  plan.call(mall,ctx)
  const S=window.game,k=S?.jobs?.kitty
  if(!k||S.room!==mall)return
  const gift=mugs&&k.answer&&!k.mugs&&k.change>=600
  if(!k.tracking&&!gift)return
  const id=k.tracking?destination(k):'mugs',p=rooms.local(mall,S.p)
  const spurs={entry:[[0,11.5],[0,1.35]],till:[[-18.5,11.5],[-18.5,mall.kitty.till[1]],mall.kitty.till]}
  for(const name of shelf)spurs[name]=[[mall.kitty[name][0],11.5],mall.kitty[name]]
  if(mugs)spurs.mugs=[[mugs.x,11.5],[mugs.x,mugs.z]]
  const target=spurs[id]
  let from=[[p.x,11.5]],best=Math.abs(p.z-11.5)
  for(const points of Object.values(spurs)){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i]
      const x1=Math.max(Math.min(x,u),Math.min(Math.max(x,u),p.x))
      const z1=Math.max(Math.min(z,v),Math.min(Math.max(z,v),p.z))
      const d=Math.hypot(x1-p.x,z1-p.z)
      if(d<best){best=d;from=[...points.slice(0,i),[x1,z1]]}
    }
  }
  const nodes=from[0]===target[0]?[from.at(-1),...target.slice(from.length-1)]:[...from.reverse(),...target]
  ctx.save()
  ctx.strokeStyle='#88ffe2';ctx.lineWidth=.36
  ctx.setLineDash([.88,.45]);ctx.beginPath()
  ctx.moveTo(...nodes[0])
  for(const point of nodes.slice(1))ctx.lineTo(...point)
  ctx.stroke()
  ctx.setLineDash([]);ctx.beginPath();ctx.arc(...target.at(-1),1.48,0,Math.PI*2);ctx.stroke()
  ctx.restore()
}
function actions(){
  const k=data(),out=stamped(k)?[['Read the blue slips',scraps]]:[]
  if(mugs&&k.answer&&k.change>=600&&!k.mugs)out.push(['Mark Wilko on the room plan',()=>{
    delete k.tracking;save(k);game.say('Wilko · follow the mint line to the £1 mugs',4)
  }])
  return out
}
const label=()=>title+'  ·  '+stamped(data())+' / 3'
for(const [i,id] of [...shelf,'till'].entries()){
  const [x,z]=mall.kitty[id],current=()=>i===3?menu():aisle(i)
  mall.spots.push({x,z,title:i===3?'The kitty · Tills':'The kitty · '+names[i],
    get text(){return current().text},get actions(){return current().actions}})
}
window.kitty={label,help,actions:()=>[['Read the list',list],...actions()]}
})()
