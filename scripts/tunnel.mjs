import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'

async function binary() {
  if (process.platform !== 'win32' || process.arch !== 'x64') return 'cloudflared'
  const file = '.tools/cloudflared.exe'
  const checksum = '6957105acaf646bd45a85f651057bde93738a7124dc41d6324f8abfe530a7264'
  const valid = bytes => createHash('sha256').update(bytes).digest('hex') === checksum
  const cached = await readFile(file).catch(() => null)
  if (cached && valid(cached)) return file
  console.log('Téléchargement de cloudflared depuis Cloudflare…')
  const response = await fetch('https://github.com/cloudflare/cloudflared/releases/download/2026.12.2/cloudflared-windows-amd64.exe')
  if (!response.ok) throw new Error('Téléchargement impossible, HTTP ' + response.status)
  const bytes = Buffer.from(await response.arrayBuffer())
  if (!valid(bytes)) throw new Error('Le fichier cloudflared ne correspond pas à la version attendue.')
  await mkdir('.tools', { recursive: true })
  await writeFile(file, bytes)
  return file
}

export async function tunnel(url, emails) {
  const args = ['tunnel', '--no-autoupdate', '--url', url]
  for (const email of emails) args.push('--allowed-mail', email)
  console.log(emails.length ? 'Accès limité aux adresses indiquées.' : 'Toute personne disposant du lien pourra ouvrir cet aperçu.')
  const child = spawn(await binary(), args, { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
  for (const input of [child.stdout, child.stderr]) {
    createInterface({ input }).on('line', line => {
      const link = line.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/i)
      if (link) console.log('\nLien temporaire à partager ➜ ' + link[0] + '\n')
      else if (/\bERR\b|\bfailed\b|error:|unknown flag/i.test(line)) console.error(line)
      else if (line.includes('Registered tunnel connection')) console.log('Partage actif. Ctrl+C pour arrêter.')
    })
  }
  return child
}
