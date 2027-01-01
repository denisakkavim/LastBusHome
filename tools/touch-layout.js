// Called by check-touch.js on the Parade and again in the stationary Pixo.
// Measure the live hit targets in CSS pixels, including the shorter viewport
// left by browser controls. No simulation steps while either thumb is down.
'use strict'
const assert=require('node:assert/strict')

module.exports=async function tabletLayout({page,frame,tick,size,touch,finger,point,capture,drivingZoom}){
  const car=await page('!!game.car'), mode=car?'car':'walk'
  const left=car?['KeyA','KeyD']:['stick']
  const right=car?['KeyS','KeyW']:['KeyF','Space']
  const controls=left.concat(right,car?['Space']:[])
  const selector=k=>k==='stick'?'#touchStick':
    (left.includes(k)?'#touchSteering':'#touchActions')+' [data-touch-key="'+k+'"]'
  async function resize(w,h){
    await size(w,h)
    await frame()
    await tick(0)
  }
  for(const [w,h] of [[1133,744],[744,1133],[1024,650]]){
    const label=mode+'-'+w+'x'+h
    await resize(w,h)
    await capture(label)
    const centre={},boxes={}
    for(const k of controls){
      const css=selector(k)
      centre[k]=await point(css)
      const r=boxes[k]=await page('document.querySelector('+JSON.stringify(css)+').getBoundingClientRect().toJSON()')
      const secondary=car&&k==='Space'
      const minimum=secondary?44:car?74:k==='stick'?160:65
      const name=label+' '+k+' '+Math.round(r.width)+'×'+Math.round(r.height)+' at '+Math.round(r.left)+','+Math.round(r.top)
      assert(Math.min(r.width,r.height)>=minimum,name+' is too small')
      assert(Math.min(r.left,w-r.right,r.top,h-r.bottom)>=50,name+' crowds an edge')
      if(!secondary){
        const reach=left.includes(k)?centre[k].x:w-centre[k].x
        assert(reach<w*.4&&centre[k].y>h*.5,name+' outside lower thumb area')
      }
      for(const [other,b] of Object.entries(boxes)){
        if(k!==other)assert(r.right<=b.left||r.left>=b.right||r.bottom<=b.top||r.top>=b.bottom,
          name+' overlaps '+other)
      }
    }
    if(car){
      assert(centre.KeyA.x<centre.KeyD.x&&centre.KeyS.x<centre.KeyW.x,label+' steering or pedals reversed')
      if(w===1133)await drivingZoom(centre)
      const gas=finger(centre.KeyW),turn=k=>finger(centre[k],2)
      await touch('touchStart',gas)
      await touch('touchStart',gas,turn('KeyA'))
      assert(await page("game.down('KeyA')&&!game.down('KeyD')&&game.down('KeyW')"),label+' left under power')
      await touch('touchMove',gas,turn('KeyD'))
      await frame()
      assert(await page("game.down('KeyD')&&!game.down('KeyA')&&game.down('KeyW')"),label+' slide across steering under power')
      await touch('touchCancel')
      assert(await page("!game.down('KeyA','KeyD','KeyW')"),label+' cancelled steering or gas stuck')
      for(const k of ['KeyS','Space']){
        await touch('touchStart',finger(centre[k]))
        assert(await page("game.down('"+k+"')&&!game.down('KeyW')"),label+' independent '+k)
        await touch('touchEnd')
      }
    }else{
      await touch('touchStart',finger(centre.stick))
      await touch('touchMove',finger(centre.stick,1,0,-Math.round(boxes.stick.height*.35)))
      await frame()
      assert(await page('game.touch.y>.8&&Math.abs(game.touch.x)<.05'),label+' full forward travel')
      await touch('touchEnd')
    }
    await frame()
    assert(await page('!game.touch.x&&!game.touch.y&&!game.touch.held.size&&!game.keys.size&&!game.panel'),
      label+' input remaining after release')
  }
  // The action prompt used to run straight through a raised thumb on phones.
  for(const [w,h] of [[390,844],[320,568],[568,320]]){
    await resize(w,h)
    if(w===390)await capture(mode+'-phone-portrait')
    for(const k of controls)await point(selector(k))
    const blocked=await page(`(()=>{
      const p=game.$('prompt').getBoundingClientRect()
      return [...document.querySelectorAll('#touchControls button,#touchStick')].filter(e=>{
        const r=e.getBoundingClientRect()
        return r.width&&r.height&&p.width&&p.height&&p.left<r.right&&p.right>r.left&&p.top<r.bottom&&p.bottom>r.top
      }).map(e=>e.dataset.touchKey||e.id)
    })()`)
    assert.deepEqual(blocked,[],mode+' prompt collides at '+w+'×'+h)
  }
  await resize(844,390)
  console.log('Tablet '+mode+' reach, hit testing and gestures passed at 1133×744, 744×1133 and 1024×650')
}
