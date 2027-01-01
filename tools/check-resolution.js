// Replay synthetic browser clocks through the actual game controller.
// This checks policy, not frame rate. See benchmark.js for wall-clock motion.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function session(search=''){
  const storage=new Map();
  const browser={URLSearchParams,location:{search},world:{parked:[]},atlas:{start:{}},
    innerWidth:1512,innerHeight:839,devicePixelRatio:2,scrollX:0,scrollY:0,visualViewport:{},
    addEventListener(){},document:{hidden:false,hasFocus:()=>true},
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}};
  browser.window=browser;
  vm.createContext(browser);
  for(const file of ['core','save'])vm.runInContext(fs.readFileSync(__dirname+'/../game/'+file+'.js','utf8'),browser);
  const {game:S}=browser;
  let now=0;
  function replay(n,dt=1000/60){
    for(let j=0;j<n;j++)S.resolution.observe(now+=dt)
  }
  return {S,browser,replay,scale:(base=1)=>S.resolution.scale(base)}
}
let checks=0;
function expect(value,want,name){
  assert(Math.abs(value-want)<1e-8,name+' got '+value+' expected '+want);
  checks++
}
{
  const {S,browser,replay,scale}=session();
  replay(500,30);expect(scale(),1,'fixed by default');
  S.adaptive=true;S.options();S.adaptive=false;S.readOptions();
  expect(+S.adaptive,1,'option reload');
  replay(90);replay(1,96);replay(90);replay(20,26);replay(200);
  expect(scale(),1,'streaming hitch and short burst');
  replay(115,25);expect(scale(),.94,'first drop');
  replay(100,25);expect(scale(),.94,'cooldown');
  replay(600,25);expect(scale(),.82,'persistent pressure');
  expect(scale(1.65),1.65*.82,'Fine relative to selected scale');
  expect(scale(.8),.8*.82,'Economy relative to selected scale');
  expect(scale(.65),540/839,'small raster floor');
  expect(scale(.5),.5,'never enlarge');
  replay(900,19);expect(scale(),.82,'hysteresis');
  replay(400);expect(scale(),.82,'slow recovery');
  replay(200);expect(scale(),.88,'one step up');
  replay(1800);expect(scale(),1,'recovered');
  replay(240,25);S.photo=true;expect(scale(),1,'full photo quality');
  S.photo=false;S.portrait={};expect(scale(),1,'full dialogue quality');
  S.portrait=null;S.detail=0;replay(1);expect(scale(),1,'preset change');
  replay(240,25);browser.innerWidth=1300;replay(1);expect(scale(),1,'resize');
  replay(240,25);S.limit=true;replay(600,1000/30);
  expect(scale(),1,'30 fps cap');
  S.limit=false;replay(60);expect(scale(),1,'cap released');
  replay(240,25);S.adaptive=false;replay(1);expect(scale(),1,'fixed restored')
}
{
  const {S,browser,replay,scale}=session();
  browser.innerWidth=844;browser.innerHeight=390;
  S.adaptive=true;S.touch={active:true};
  replay(800,25);expect(scale(.8),.8*.82,'small touch viewport can adapt');
  S.touch.active=false;expect(scale(.8),.8,'mouse restores desktop raster floor');
  S.touch.active=true;S.limit=true;expect(scale(.8),.8,'capped touch stays fixed')
}
for(const state of ['panel','menu','photo','portrait','hidden','unfocused','scroll','overscroll','test']){
  const {S,browser,replay,scale}=session(state==='test'?'?test':'');
  S.adaptive=true;
  if(state==='hidden')browser.document.hidden=true;
  else if(state==='unfocused')browser.document.hasFocus=()=>false;
  else if(state==='scroll')browser.scrollY=-21;
  else if(state==='overscroll')browser.visualViewport.offsetLeft=16;
  else if(state!=='test')S[state]=true;
  replay(800,25);
  browser.document.hidden=false;browser.document.hasFocus=()=>true;
  browser.scrollY=0;browser.visualViewport.offsetLeft=0;
  if(state!=='test')S[state]=false;
  replay(20);expect(scale(),1,'exclude '+state)
}
console.log(checks+' adaptive resolution checks passed using synthetic frame intervals.')
