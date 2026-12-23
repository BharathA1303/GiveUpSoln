// Writes dist/<page path>/index.html for every ready sub-page, using the built sub.html as the shell.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve, join } from 'node:path'

const dist = resolve('dist')
const shell = await readFile(join(dist, 'sub.html'), 'utf8')
const { render } = await import(pathToFileURL(resolve('dist-ssr/server.js')).href)

for (const page of render()) {
  const out = shell.replace('<!--page-head-->', page.head).replace('<!--page-app-->', page.html)
  const dir = join(dist, page.path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), out)
  console.log('prerendered', page.path)
}
await rm(join(dist, 'sub.html'))
