// Play the extracted distribution or its staged Pages copy in the installed browser.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {spawnSync} = require('node:child_process')
const assert = require('node:assert/strict')

function player(){
  if(process.argv[2]==='--site'){
    const url=new URL(process.argv[3])
    assert.equal(url.hostname,'127.0.0.1')
    return url
  }
  const root = path.resolve(process.argv[2])
  const players = fs.readdirSync(root, {withFileTypes:true})
    .filter(d => d.isDirectory() && d.name.endsWith(' Browser'))
  assert.equal(players.length, 1, 'Expected one extracted Browser edition')
  const page = path.join(root, players[0].name, 'Last Bus Home.html')
  fs.accessSync(page)
  return pathToFileURL(page)
}
const entry=player()
const chrome = process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome'
const profile = fs.mkdtempSync(path.resolve('.work', 'profile-'))
console.log(process.platform, entry.href)
for (const scene of ['smoke','seedJourney','resumeJourney']) {
  const url = new URL(entry)
  url.search = 'test=1&' + scene
  const args = ['--headless','--user-data-dir='+profile,'--no-first-run','--no-default-browser-check',
    '--disable-background-networking','--disable-component-update','--disable-sync','--disable-extensions',
    '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--window-size=1280,800',
    '--virtual-time-budget=1500','--dump-dom',url.href]
  if (process.platform === 'linux') args.unshift('--use-angle=swiftshader')
  const run = spawnSync(chrome, args, {encoding:'utf8',timeout:180000,maxBuffer:16*1024*1024})
  if (run.error) throw run.error
  const dom = run.stdout
  try {
    assert.equal(run.status, 0, 'Chrome failed')
    assert.match(dom.match(/<div id="fault"[^>]*>/)?.[0] || '', /\shidden\b/)
    const body = dom.match(/<body\b[^>]*>/)?.[0] || ''
    const stats = body.match(/data-check="([^"]+)"/)?.[1]
    assert(stats, 'Missing WebGL report')
    const check = JSON.parse(stats.replaceAll('&quot;', '"'))
    assert.equal(check.error, 0, 'WebGL error')
    assert(check.frame > 0, 'Missing frame')
    const result = body.match(/data-result="([^"]+)"/)?.[1]
    assert(result, 'Missing gameplay result')
    console.log(scene, result.slice(0,300))
  } catch (err) {
    console.error(scene, dom.match(/id="fault"[^>]*>[^<]*/)?.[0], run.stderr.slice(-2000))
    throw err
  }
}
