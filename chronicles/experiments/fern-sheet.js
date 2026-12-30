// One-off mesh check, no browser. Orthographic, flat colour, no materials or texture mapping.
global.window=global
require('../../game/geometry')
require('../../game/atlas')
require('../../game/buildings')
const fs=require('node:fs')
const sites=['pump','townhall','saints','station','shops','terrace','regency','highstreet','arts','su','oculus','library','cathedral','ruins','godiva','fargo','covstation','pool','precinct','cannon','maths','bluebell','dcs','pavilion']
const w=420,h=210,cols=4,rows=Math.ceil(sites.length/cols),W=w*cols,H=h*rows
const dst=Buffer.alloc(W*H*3,220)
const [yaw,elev]=[.52,.19]
const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(elev),v=Math.sin(elev)
const project=(x,y,z)=>[x*c-z*s,-u*y-v*(z*c+x*s),u*(z*c+x*s)-v*y]
for(let n=0;n<sites.length;n++){
 const type=sites[n]
 const lot=atlas.buildings.find(b=>b.type===type), b={...lot,x:0,z:0,yaw:0}
 G.begin();building(b,0);const batch=G.end()
 const tris=[]
 let xmin=1e9,ymin=1e9,xmax=-1e9,ymax=-1e9
 for(const [k,data] of Object.entries(batch)){
  const m=G.meshes[k]
  for(let r=0;r<data.length;r+=16){
   const [a,b,c,R,d,e,f,G,h,i,j,B,x,y,z,id]=data.slice(r,r+16)
   for(let t=0;t<m.length;t+=18) {
    const p=[]
    for(let l=0;l<3;l++){
      const q=t+l*6,A=m[q],D=m[q+1],H=m[q+2],pt=project(x+A*a+D*d+H*h,y+A*b+D*e+H*i,z+A*c+D*f+H*j)
      p.push(pt);xmin=Math.min(xmin,pt[0]);xmax=Math.max(xmax,pt[0]);ymin=Math.min(ymin,pt[1]);ymax=Math.max(ymax,pt[1])
    }
    const light=Math.min(1,.8+.18*m[t+4]+.26*m[t+3])
    tris.push([p,[R*255*light,G*255*light,B*255*light]])
   }
  }
 }
 const scale=Math.min((w-12)/(xmax-xmin),(h-16)/(ymax-ymin))
 const depth=new Float32Array(w*h).fill(1e10)
 for(const [p,rgb] of tris){
  const [[ax,ay,az],[bx,by,bz],[cx,cy,cz]]=p.map(([x,y,z])=>[(x-.5*(xmin+xmax))*scale+w*.5,(y-.5*(ymin+ymax))*scale+h*.5,z])
  const k=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
  if(Math.abs(k)<.0001)continue
  const ex=Math.max(ax,bx,cx),ey=Math.max(ay,by,cy)
  for(let y=Math.floor(Math.min(ay,by,cy));y<=ey;y++)for(let x=Math.floor(Math.min(ax,bx,cx));x<=ex;x++){
   const a=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/k, b=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/k
   if(a<0||b<0||a+b>1)continue
   const z=az*a+bz*b+(1-a-b)*cz
   if(z>=depth[y*w+x])continue
   depth[y*w+x]=z
   const pixel=((Math.floor(n/cols)*h+y)*W+n%cols*w+x)*3
   dst.set(rgb,pixel)
  }
 }
}
fs.writeFileSync('.work/fern-sheet.ppm',Buffer.concat([Buffer.from('P6\n'+W+' '+H+'\n255\n'),dst]))
