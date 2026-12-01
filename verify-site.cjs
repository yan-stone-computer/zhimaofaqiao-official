const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = __dirname
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8')

new Function(script)

for (const id of ['film', 'features', 'evidence', 'showcase', 'architecture', 'awards']) {
  assert.match(html, new RegExp(`id=["']${id}["']`), `missing section #${id}`)
}

for (const [, ref] of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
  if (!ref || /^(?:https?:|#|mailto:|tel:)/.test(ref)) continue
  assert.ok(fs.existsSync(path.join(root, ref)), `missing local asset: ${ref}`)
}

const film = path.join(root, 'assets/film/zhimaofaqiao-launch-film-web.mp4')
assert.ok(fs.statSync(film).size < 8 * 1024 * 1024, 'web film must stay below 8 MB')
assert.match(script, /evidenceSteps/, 'evidence demo logic is missing')

console.log('site verification passed')
