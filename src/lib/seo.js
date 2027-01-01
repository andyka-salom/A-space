import { site } from './site'

/**
 * Metadata lengkap satu halaman: title, description, canonical, Open Graph, Twitter.
 * `title` tanpa nama studio (ditambahkan otomatis); kosongkan untuk beranda.
 * `image` opsional ({ url, alt }); tanpa itu dipakai gambar share bawaan situs.
 */
export function pageMetadata({ title, description = site.description, path, image }) {
  const fullTitle = title ? `${title} — ${site.name}` : site.title
  const shareImage = image ?? { url: '/opengraph-image', width: 1200, height: 630, alt: site.title }

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [shareImage]
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [shareImage]
    }
  }
}

/** Data terstruktur bisnis + situs, dipasang di semua halaman. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        description: site.description,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}/opengraph-image`,
        email: site.email,
        ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Surabaya',
          addressRegion: 'Jawa Timur',
          addressCountry: 'ID'
        },
        sameAs: site.socials.map((s) => s.href)
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        name: site.name,
        url: site.url,
        inLanguage: 'id-ID',
        publisher: { '@id': `${site.url}/#organization` }
      }
    ]
  }
}

/** `items`: [{ name, path }] berurutan dari induk ke halaman ini, tanpa Beranda. */
export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: site.url },
      ...items.map(({ name, path }, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name,
        item: `${site.url}${path}`
      }))
    ]
  }
}
