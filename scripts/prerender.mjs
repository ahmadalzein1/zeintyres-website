// Fills each built page's empty <div id="root"> with the page's real HTML, so AI crawlers and
// other bots that don't run JavaScript can read the content. Runs after both Vite builds.
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const PAGES = {
  '/': 'index.html',
  '/about/': 'about/index.html',
  '/privacy/': 'privacy/index.html',
  '/terms/': 'terms/index.html',
  '/ar/': 'ar/index.html',
  '/ar/about/': 'ar/about/index.html',
  '/ar/privacy/': 'ar/privacy/index.html',
  '/ar/terms/': 'ar/terms/index.html',
}
const EMPTY_ROOT = '<div id="root"></div>'
// React opens its output with <link rel="preload"> tags for the images it saw. They belong in
// <head>, not in the root React takes over, and only the main photo's is worth keeping.
const LEADING_PRELOADS = /^(?:<link rel="preload"[^>]*>)*/
const HIGH_PRIORITY = /<link[^>]*fetchPriority="high"[^>]*>/g

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)

for (const [path, file] of Object.entries(PAGES)) {
  const target = resolve('dist', file)
  const html = await readFile(target, 'utf8')
  if (!html.includes(EMPTY_ROOT)) throw new Error(`prerender: ${file} has no empty ${EMPTY_ROOT} to fill`)
  const output = render(path)
  const preloads = output.match(LEADING_PRELOADS)[0]
  const body = output.slice(preloads.length)
  const keep = (preloads.match(HIGH_PRIORITY) ?? []).join('')
  await writeFile(
    target,
    html
      .replace('</head>', () => `${keep}</head>`)
      .replace(EMPTY_ROOT, () => `<div id="root" data-prerendered>${body}</div>`),
  )
  console.log(`prerender: ${file} (${(body.length / 1024).toFixed(1)} kB)`)
}
