import { Hanken_Grotesk } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import Cursor from '@/components/Cursor'
import ScrollReveal from '@/components/ScrollReveal'
import { site } from '@/lib/site'
import { organizationJsonLd } from '@/lib/seo'
import './globals.css'

// Satu keluarga font untuk seluruh situs.
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' })

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name
}

export const viewport = {
  themeColor: '#0A0A0A'
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={hanken.variable}>
      <body className="bg-paper text-ink font-sans antialiased">
        <JsonLd data={organizationJsonLd()} />
        <div className="min-h-screen flex flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2"
          >
            Lompat ke konten
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <ScrollReveal />
        <Cursor />
      </body>
      {site.gaId && <GoogleAnalytics gaId={site.gaId} />}
    </html>
  )
}
