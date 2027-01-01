import { projects } from '@/data/projects'
import { routes, site } from '@/lib/site'

export default function sitemap() {
  const paths = [...routes, ...projects.map((p) => `/portofolio/${p.slug}`)]

  return paths.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '/' ? 1 : 0.7
  }))
}
