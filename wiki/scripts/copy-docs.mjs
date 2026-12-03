// The paper and the slides live at the repo root, one level above wiki/, so they are easy
// to find on GitHub. The wiki serves them from public/, so copy them there at build time.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const files = {
  'NOVA_documentation.pdf': 'public/papers/NOVA_documentation.pdf',
  'NOVA_presentation.pdf': 'public/slides/NOVA_presentation.pdf',
}

for (const [from, to] of Object.entries(files)) {
  fs.mkdirSync(path.dirname(path.join(root, to)), { recursive: true })
  fs.copyFileSync(path.join(root, '..', from), path.join(root, to))
}
