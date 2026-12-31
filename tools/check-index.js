// Re-expand every indexed mesh. Compare the raw position and normal
// words, including signed zero, so a crease cannot silently disappear.
'use strict';
const assert=require('node:assert/strict');
require('./test-world');
global.game={};
require('../game/nightlight'); // The spa ribbon registers after the core.
const {indexMesh}=createRenderer;
const words=data=>new Uint32Array(data.buffer,data.byteOffset,data.length);
function check(source,name){
  const before=words(source).slice(),{data,refs}=indexMesh(source),after=words(data);
  assert.deepEqual(words(source),before,name+' mutated');
  if(refs)assert.equal(refs.length*6,source.length);
  else assert.equal(data,source);
  const seen=new Set();
  for(let j=0;j<before.length;j+=6){
    const key=before.subarray(j,j+6).join(',');
    seen.add(key);
    const pos=refs?refs[j/6]*6:j;
    assert(!refs||refs[j/6]<65535);
    for(let k=0;k<6;k++)if(before[j+k]!==after[pos+k])assert.fail(name+' changed word '+(j+k))
  }
  assert.equal(after.length,seen.size*6,name+' duplicates');
  return [data.byteLength,refs?.byteLength||0]
}
let original=0,packed=0,indices=0;
for(const [name,source] of Object.entries(G.meshes)){
  const [v,i]=check(source,name);
  original+=source.byteLength;packed+=v;indices+=i
}
assert(packed>0&&packed<original&&indices>0);
const special=new Uint32Array(6*10);
special[6]=0x80000000;special[15]=0x7fc00001;special[21]=0x7fc00002;
check(new Float32Array(special.buffer,24),'nonzero offset');
check(new Float32Array(0),'empty');
const large=new Float32Array(65536*6);
for(let i=0;i<65536;i++)large[i*6]=i;
large[0]=1;
check(large.subarray(0,65535*6),'last legal index');
const fallback=indexMesh(large);
assert.equal(fallback.data,large);
assert.equal(fallback.refs,undefined);
console.log(Object.keys(G.meshes).length+' meshes, '+original+' → '+packed+' vertex bytes, '+indices+' index bytes');
