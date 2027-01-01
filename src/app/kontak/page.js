import HeroSection from '@/components/HeroSection'
import PageTransition from '@/components/PageTransition'
import ContactForm from '@/components/ContactForm'
import Photo from '@/components/Photo'
import JsonLd from '@/components/JsonLd'
import { photos } from '@/data/photos'
import { site } from '@/lib/site'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Kontak',
  description: 'Ceritakan proyek ruang Anda. Konsultasi desain awal gratis dengan tim ASPACE Studio.',
  path: '/kontak'
})

const info = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  {
    label: 'WhatsApp',
    value: site.whatsapp ? `+${site.whatsapp}` : '—',
    href: site.whatsapp ? `https://wa.me/${site.whatsapp}` : null
  },
  { label: 'Studio', value: 'Sidoarjo, Jawa Timur, Indonesia', href: null }
]

export default function ContactPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Kontak', path: '/kontak' }])} />
      <HeroSection
        eyebrow="Kontak"
        title="Mari mulai obrolan tentang ruang Anda"
        description="Isi form di bawah atau hubungi kami langsung. Konsultasi desain awal selalu gratis, tanpa komitmen."
        compact
      />

      <section className="max-w-content mx-auto container-px py-20">
        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-16">
          <div>
            <h2 data-reveal className="heading-lg text-xl mb-7">Informasi Kontak</h2>
            <ul className="space-y-7">
              {info.map((i, index) => (
                <li key={i.label} data-reveal={index + 1}>
                  <p className="eyebrow mb-1.5">{i.label}</p>
                  {i.href ? (
                    <a
                      href={i.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink hover:text-muted transition-colors"
                    >
                      {i.value}
                    </a>
                  ) : (
                    <p className="text-ink">{i.value}</p>
                  )}
                </li>
              ))}
            </ul>
            <Photo
              data-reveal
              photo={photos.contact}
              sizes="(min-width: 768px) 40vw, 90vw"
              className="mt-12 aspect-[4/3]"
            />
          </div>

          <div data-reveal="1" className="border border-line p-8 md:p-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
