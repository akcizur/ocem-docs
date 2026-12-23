import { readdir, readFile } from 'node:fs/promises'
import { join, relative } from 'node:path'

const root = 'docs'
const ignored = new Set(['.vitepress', 'public'])
const files = []

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) await walk(join(dir, entry.name))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(join(dir, entry.name))
    }
  }
}

await walk(root)
files.sort()
if (files.length === 0) throw new Error('No Markdown documentation pages found in docs/.')

const empty = []
for (const file of files) {
  const content = await readFile(file, 'utf8')
  if (!content.trim()) empty.push(relative(root, file))
}

if (empty.length) {
  console.error('Empty Markdown pages:', empty.join(', '))
  process.exitCode = 1
} else {
  console.log(`Documentation rescan complete: ${files.length} Markdown pages checked.`)
  for (const file of files) console.log(`  ✓ ${relative(root, file)}`)
}
