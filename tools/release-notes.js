// Generate Markdown from the tagged checkout. Only published releases are baselines.
'use strict'
const {execFileSync} = require('node:child_process')
const fs = require('node:fs')
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim()
const version = /^v\d+\.\d+(?:\.\d+)?$/

function notes(tag, published, repo) {
  if (!version.test(tag)) throw Error('Invalid release tag')
  const url = 'https://github.com/' + repo
  const current = 'refs/tags/' + tag
  const available = new Set(published.filter(t => version.test(t) && t !== tag))
  const previous = git('tag', '--merged', current, '--sort=-version:refname')
    .split('\n').find(t => available.has(t))
  const lines = ['## What changed', '']
  if (previous) {
    const range = 'refs/tags/' + previous + '..' + current
    const entries = git('log', '--no-merges', '--format=%H %s', '-n', '41', range)
      .split('\n').filter(Boolean)
    lines.push('Changes since [' + previous + '](' + url + '/releases/tag/' + previous + ')', '')
    for (const entry of entries.slice(0, 40)) {
      const sha = entry.slice(0,40)
      const title = entry.slice(41,241).replace(/[`\r\n]/g, ' ')
      lines.push('- `' + title + '` [' + sha.slice(0,7) + '](' + url + '/commit/' + sha + ')')
    }
    if (entries.length > 40) lines.push('', 'Showing the 40 most recent changes.')
    lines.push('', '[Full comparison](' + url + '/compare/' + previous + '...' + tag + ')')
  } else {
    lines.push('First published edition on this release line.')
  }
  lines.push('', '[Project changelog](' + url + '/blob/' + tag + '/CHANGELOG.md)')
  return lines.join('\n')
}

if (require.main === module) {
  const published = fs.readFileSync(0, 'utf8').split(/\s+/)
  console.log(notes(process.env.GITHUB_REF_NAME, published, process.env.GITHUB_REPOSITORY))
}
module.exports = notes
