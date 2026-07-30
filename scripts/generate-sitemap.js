import { writeFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

function loadEnv() {
  try {
    const dotenv = readFileSync(resolve('.env'), 'utf-8')
    const env = {}
    dotenv.split('\n').forEach((line) => {
      const match = line.match(/^([^#=]+)=(.*)$/)
      if (match) env[match[1].trim()] = match[2].trim()
    })
    return env
  } catch {
    return {}
  }
}

const env = loadEnv()
const siteUrl = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || 'https://aspacestudio.id').replace(/\/$/, '')

const routes = ['/', '/tentang', '/layanan', '/proses', '/portofolio', '/kontak']

const today = new Date().toISOString().split('T')[0]

const body = routes
  .map(
    (route) => `  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.7'}</priority>
  </url>`
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`

writeFileSync(resolve('dist/sitemap.xml'), xml, 'utf-8')
console.log(`sitemap.xml generated for ${routes.length} routes at ${siteUrl}`)
