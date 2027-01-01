import Link from 'next/link'
import PageTransition from '@/components/PageTransition'
import HomeHero from '@/components/HomeHero'
import HeroSection from '@/components/HeroSection'
import ServiceCard from '@/components/ServiceCard'
import ProjectCard from '@/components/ProjectCard'
import CTASection from '@/components/CTASection'
import { photos } from '@/data/photos'
import { projects } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({ path: '/' })

const services = [
  {
    index: '01',
    subtitle: 'Space',
    title: 'Arsitektur',
    description: 'Perancangan bangunan dari nol — konsep tata ruang yang selaras dengan cara Anda hidup dan bekerja.'
  },
  {
    index: '02',
    subtitle: 'Structure',
    title: 'Perencanaan Struktur',
    description: 'Perhitungan struktur yang aman dan efisien, memastikan setiap desain dapat dibangun dengan tepat.'
  },
  {
    index: '03',
    subtitle: 'Architecture',
    title: 'Desain Interior & Eksterior',
    description: 'Detail material, pencahayaan, dan furnitur yang menyatukan ruang dalam dan luar secara utuh.'
  }
]

const featured = projects.slice(0, 3)

export default function HomePage() {
  return (
    <PageTransition>
      <HomeHero />

      <div id="pembuka" className="scroll-mt-20">
        <HeroSection
          as="h2"
          title={
            <>
              Merancang ruang untuk ditinggali, <br className="hidden md:block" />
              bukan sekadar dilihat
            </>
          }
          description="Kami merancang rumah, ruang komersial, dan interior dengan pendekatan personal — dari konsep hingga serah terima kunci."
          image={photos.homeBand.src}
          imageAlt={photos.homeBand.alt}
          actions={
            <>
              <Link
                href="/kontak"
                className="inline-flex items-center bg-paper text-ink text-sm px-8 py-4 hover:bg-paper/85 transition-colors"
              >
                Konsultasi Desain
              </Link>
              <Link
                href="/portofolio"
                className="inline-flex items-center border border-paper/40 text-paper text-sm px-8 py-4 hover:border-paper/70 transition-colors"
              >
                Lihat Portofolio
              </Link>
            </>
          }
        />
      </div>

      <section className="max-w-content mx-auto container-px py-24">
        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
          <div>
            <p data-reveal className="eyebrow mb-4">Tentang Kami</p>
            <h2 data-reveal="1" className="heading-lg text-2xl md:text-3xl">Studio arsitektur yang dimulai dari mendengarkan</h2>
          </div>
          <div data-reveal="2" className="space-y-5 text-muted leading-relaxed">
            <p>
              ASPACE Studio merancang rumah, ruang komersial, dan interior. Kami percaya arsitektur yang baik lahir
              dari mendengarkan kebutuhan penghuninya, lalu menerjemahkannya menjadi bentuk yang fungsional dan
              bertahan lama.
            </p>
            <Link
              href="/tentang"
              className="inline-flex items-center gap-2 text-ink hover:text-muted transition-colors border-b border-ink pb-0.5"
            >
              Selengkapnya tentang kami →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-stone border-y border-line">
        <div className="max-w-content mx-auto container-px py-24">
          <div className="flex items-end justify-between mb-14 gap-6 flex-wrap">
            <div>
              <p data-reveal className="eyebrow mb-4">Layanan</p>
              <h2 data-reveal="1" className="heading-lg text-2xl md:text-3xl">Tiga disiplin, satu studio</h2>
            </div>
            <Link
              href="/layanan"
              className="text-sm text-ink hover:text-muted transition-colors border-b border-ink pb-0.5"
            >
              Lihat semua layanan →
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-10">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} revealStep={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-content mx-auto container-px py-24">
        <div className="flex items-end justify-between mb-14 gap-6 flex-wrap">
          <div>
            <p data-reveal className="eyebrow mb-4">Proyek Terpilih</p>
            <h2 data-reveal="1" className="heading-lg text-2xl md:text-3xl">Sebagian karya kami</h2>
          </div>
          <Link
            href="/portofolio"
            className="text-sm text-ink hover:text-muted transition-colors border-b border-ink pb-0.5"
          >
            Lihat semua portofolio →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} revealStep={i} />
          ))}
        </div>
      </section>

      <CTASection />
    </PageTransition>
  )
}
