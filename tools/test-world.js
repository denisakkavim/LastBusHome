// The launcher defines script order. Do not fork a second geography for tests.
'use strict';
global.window=global;
const fs=require('node:fs');
const html=fs.readFileSync(__dirname+'/../Last Bus Home.html','utf8');
const order=[...html.matchAll(/<script src="(game\/[^"]+)"/g)].map(m=>m[1]);
if(!order.includes('game/core.js'))throw Error('No game in launcher');
for(const name of order){
  if(name==='game/core.js')break;
  require('../'+name);
}
rooms.setup();
