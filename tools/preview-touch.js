#!/usr/bin/env node
// Serve the player from a working tree to devices on a trusted private network.
// Use a stable port for Continue and a fresh, unguessable URL for each session.
'use strict'
const fs = require('node:fs')
const http = require('node:http')
const os = require('node:os')
const path = require('node:path')
const {createHash, randomBytes} = require('node:crypto')
const {execFile, execFileSync} = require('node:child_process')
const {parseArgs} = require('node:util')
const root = fs.realpathSync(path.resolve(__dirname, '..'))
const usage = 'node tools/preview-touch.js [--loopback | --host PRIVATE_IP] [--port 8018]'

function address({loopback, host}) {
  if (loopback && host) throw Error(usage)
  if (loopback) return '127.0.0.1'
  const interfaces = Object.entries(os.networkInterfaces())
  for (const [name, rows] of interfaces) {
    // Prefer physical adapters. Never automatically pick a VPN or a public IP.
    if (!host && !/^(en|eth|wl|Wi-Fi|Ethernet)/i.test(name)) continue
    for (const row of rows) {
      if (row.internal || row.family !== 'IPv4') continue
      if (!/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(row.address)) continue
      if (!host || row.address === host) return row.address
    }
  }
  throw Error('No matching private IPv4 network. Join your trusted Wi-Fi, or use --loopback to test on this computer.')
}

function buildID() {
  if (!fs.existsSync(path.join(root, '.git'))) return 'local preview'
  const git = (...args) => execFileSync('git', args, {cwd:root, encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim()
  try {
    const revision = git('rev-parse', '--short', 'HEAD')
    return revision + (git('status', '--porcelain', '--', 'game', 'Last Bus Home.html') ? ' + edits' : '')
  } catch {
    return 'local preview'
  }
}

// The path in a request is only ever a Map key. No directory, repository
// metadata, developer tests, saves or unlisted files are served.
function snapshot() {
  function read(name) {
    const file = path.join(root, name)
    if (fs.realpathSync(file) !== file || !fs.statSync(file).isFile()) throw Error('Invalid preview file '+name)
    return fs.readFileSync(file)
  }
  const id = buildID()
  const html = read('Last Bus Home.html').toString('utf8')
    .replace('<script src="tools/lens.js"></script>', '')
    .replace('</head>', '<script>window.previewBuild='+JSON.stringify(id)+'</script></head>')
    .replace('</title>', ' · Preview '+id+'</title>')
  const files = new Map()
  const hash = createHash('sha256').update(html)
  for (const [,name] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!/^game\/[\w-]+\.(?:js|css)$/.test(name)) throw Error('Unexpected player dependency '+name)
    const bytes = read(name)
    hash.update(name+':'+bytes.length+':').update(bytes)
    files.set(name, [name.endsWith('.css') ? 'text/css' : 'text/javascript', bytes])
  }
  if (!files.has('game/touch.js') || !files.has('game/touch-controls.css'))
    throw Error('Touch controls are missing. Start the preview from the touchscreen branch.')
  // Two phones can open the same URL while an edit lands between them.
  // Each page must keep requesting the exact files it started with.
  const version = hash.digest('hex').slice(0,16)
  const page = html.replace(/(src|href)="/g, '$1="'+version+'/')
  return {id, version, files, page:Buffer.from(page)}
}

// macOS's JavaScript bridge to Core Image reads the QR bitmap locally.
// No compiler, UI scripting, network service or temporary image files.
function qr(url) {
  if (process.platform !== 'darwin' || !process.stdout.isTTY) return
  const child = execFile('/usr/bin/osascript', ['-l','JavaScript','-'], {timeout:8000}, (err, data) => {
    if (err || !data.includes('0') || !data.includes('1')) return
    const rows = data.trim().split('\n')
    if (rows.length+8 >= process.stdout.columns) return
    const dark = (x,y) => rows[y]?.[x]==='1'
    for (let y=-4;y<rows.length+4;y+=2) {
      let line = ''
      for (let x=-4;x<rows.length+4;x++)
        line += ' ▀▄█'[Number(dark(x,y))+2*Number(dark(x,y+1))]
      console.log('\x1b[30;107m'+line+'\x1b[0m')
    }
    console.log(url+'\nScan to play · Stop with Control-C')
  })
  child.stdin.on('error',()=>{})
  child.stdin.end(`ObjC.import('CoreImage')
ObjC.import('AppKit')
const filter = $.CIFilter.filterWithName('CIQRCodeGenerator')
filter.setValueForKey($(${JSON.stringify(url)}).dataUsingEncoding($.NSUTF8StringEncoding),'inputMessage')
filter.setValueForKey($('M'),'inputCorrectionLevel')
const bitmap = $.NSBitmapImageRep.alloc.initWithCIImage(filter.outputImage)
const rows = []
for(let y=0; y<bitmap.pixelsHigh; y++) {
  let row = ''
  for(let x=0; x<bitmap.pixelsWide; x++)
    row += bitmap.colorAtXY(x,y).redComponent > .5 ? '0' : '1'
  rows.push(row)
}
rows.join('\\n')`)
}

function main() {
  const {values:args} = parseArgs({options:{
    loopback:{type:'boolean'}, host:{type:'string'}, port:{type:'string',default:'8018'}, help:{type:'boolean'}
  }})
  if (args.help) return console.log(usage)
  const host = address(args)
  const port = Number(args.port)
  if (!/^\d+$/.test(args.port) || port > 65535 || (port < 1024 && port !== 0)) throw Error(usage)
  const prefix = '/'+randomBytes(8).toString('hex')+'/'
  const initialID = snapshot().id
  const versions = new Map()
  let authority
  const server = http.createServer((req, res) => {
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Referrer-Policy','no-referrer')
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Cross-Origin-Resource-Policy','same-origin')
    res.setHeader('X-Frame-Options','DENY')
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405, {Allow:'GET, HEAD'}).end()
    if (req.headers.host !== authority || !req.url.startsWith(prefix)) return res.writeHead(404).end()
    const [key, query, extra] = req.url.slice(prefix.length).split('?')
    if (extra !== undefined || (query && !/^touch=[01]$/.test(query))) return res.writeHead(404).end()
    let item
    if (!key) {
      let player
      try {player = snapshot()}
      catch {return res.writeHead(503).end('Touch player unavailable. Check the touchscreen branch and refresh after saving all files.')}
      // Unchanged reloads share a version. Evicted asset URLs return 404,
      // never the same filename from another build.
      versions.delete(player.version)
      versions.set(player.version, player.files)
      if (versions.size > 4) versions.delete(versions.keys().next().value)
      item = ['text/html', player.page]
    } else if (key.indexOf('/')===16) {
      item = versions.get(key.slice(0,16))?.get(key.slice(17))
    }
    if (!item) return res.writeHead(404).end()
    const [type, bytes] = item
    res.writeHead(200, {'Content-Type':type+'; charset=utf-8', 'Content-Length':bytes.length})
    res.end(req.method === 'HEAD' ? undefined : bytes)
  })
  server.on('error', err => {
    console.error(err.code==='EADDRINUSE' ? 'Port in use. Stop the earlier preview or choose --port 8019.' : 'Preview failed: '+err.code)
    process.exitCode=1
  })
  server.listen(port, host, () => {
    authority = host+':'+server.address().port
    const url = 'http://'+authority+prefix+'?touch=1'
    console.log('\nLast Bus Home · Touch preview · '+initialID)
    if (!args.loopback) {
      console.log('Join the same trusted Wi-Fi on your phone or tablet. Open the link below.')
      console.log('If unreachable, check the Wi-Fi, guest isolation and Mac firewall prompts.')
      console.log('Use a trusted private network. No firewall settings are changed here.')
    }
    console.log('\n'+url+'\n\nRefresh for edits. Keep this window open. Stop with Control-C.\n')
    if (!args.loopback) qr(url)
  })
}

try {main()} catch (err) {console.error(err.message); process.exitCode=1}
