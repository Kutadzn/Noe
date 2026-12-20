import { createServer } from 'node:http'
import { watch } from 'node:fs'
import { readFile, realpath } from 'node:fs/promises'
import { extname, sep } from 'node:path'
import { execFileSync } from 'node:child_process'
import { tunnel } from './tunnel.mjs'

const [, , mode, ...emails] = process.argv
const share = mode === '--share'
if (emails.some(value => !/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/.test(value) || value.startsWith('-'))) {
  console.error('Utilisation : npm run share -- nom@exemple.fr')
  process.exit(1)
}
const root = await realpath('public')
const types = {
  '.webmanifest':'application/manifest+json', '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.woff2':'font/woff2', '.jpg':'image/jpeg',
  '.webp':'image/webp', '.png':'image/png', '.txt':'text/plain; charset=utf-8'
}
const build = () => execFileSync(process.execPath, ['build.mjs'], { stdio:'inherit' })
build()

let revision = Date.now()
let rebuild, refresh
function changed() {
  clearTimeout(refresh)
  refresh = setTimeout(() => { revision = Date.now() }, 100)
}
function compile() {
  clearTimeout(rebuild)
  rebuild = setTimeout(() => {
    try { build(); changed() }
    catch { console.error('Corrige le fichier puis enregistre-le pour réessayer.') }
  }, 100)
}
watch('src', { recursive:true }, compile)
watch('.', (_, name) => { if (name === 'build.mjs') compile() })
watch(root, { recursive:true }, changed)

// A short HTTP request also works through a temporary tunnel without streaming.
const live = () => `<script>
setInterval(async () => {
  if (document.hidden) return
  try {
    const response = await fetch('/__revision', { cache:'no-store' })
    if (response.ok && Number(await response.text()) > ${revision}) location.reload()
  } catch {}
}, ${share ? 2500 : 650})
</script>`

const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
  const path = req.url.split('?')[0]
  if (path === '/__revision') return res.writeHead(200, {'Content-Type':'text/plain'}).end(String(revision))
  const name = path === '/' ? '/index.html' : path
  const ext = extname(name)
  if (!/^\/(?:assets\/|fonts\/)?[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(name) || !types[ext]) {
    return res.writeHead(404).end()
  }
  try {
    const file = await realpath(root + name)
    if (!file.startsWith(root + sep)) return res.writeHead(404).end()
    const content = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[ext] })
    res.end(ext === '.html' ? content.toString().replace('</body>', live() + '</body>') : content)
  } catch { res.writeHead(404).end() }
})

let child
function stop(code = 0) {
  child?.kill()
  server.close()
  process.exit(code)
}
process.on('SIGINT', () => stop())
process.on('SIGTERM', () => stop())
server.on('error', error => {
  if (error.code === 'EADDRINUSE') return server.listen(0, '127.0.0.1')
  console.error(error.message)
  stop(1)
})
server.on('listening', async () => {
  const url = 'http://127.0.0.1:' + server.address().port
  console.log('Aperçu local ➜ ' + url + '   (Ctrl+C pour arrêter)')
  if (!share) return
  try {
    child = await tunnel(url, emails)
    child.on('error', error => { console.error(error.message); stop(1) })
    child.on('exit', code => stop(code ?? 1))
  } catch (error) { console.error(error.message); stop(1) }
})
server.listen(share ? 0 : 5173, '127.0.0.1')
