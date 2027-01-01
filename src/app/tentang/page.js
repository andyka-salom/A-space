import HeroSection from '@/components/HeroSection'
import PageTransition from '@/components/PageTransition'
import Photo from '@/components/Photo'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import { photos } from '@/data/photos'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Tentang Kami',
  description:
    'Kenali ASPACE Studio, studio arsitektur dan desain yang merancang rumah, kantor, dan ruang komersial dengan pendekatan personal.',
  path: '/tentang'
})

const reasons = [
  {
    title: 'Pengalaman',
    description: 'Tim kami telah menangani beragam tipe proyek, dari hunian pribadi hingga ruang komersial skala menengah.'
  },
  {
    title: 'Pendekatan Personal',
    description: 'Setiap desain dimulai dari percakapan mendalam dengan klien, bukan template yang diulang-ulang.'
  },
  {
    title: 'Kualitas Material',
    description: 'Kami selektif memilih material yang tepat guna, tahan lama, dan sesuai anggaran proyek.'
  },
  {
    title: 'Ketepatan Waktu',
    description: 'Timeline proyek disusun realistis di awal dan dipantau ketat hingga serah terima.'
  }
]

export default function AboutPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Tentang Kami', path: '/tentang' }])} />
      <HeroSection
        eyebrow="Tentang Kami"
        title="Ruang fisik, dirancang seteliti sistem digital"
        description="ASPACE Studio lahir dari keyakinan bahwa desain yang baik adalah hasil dari mendengarkan, bukan mendikte."
        compact
      />

      <Photo photo={photos.about} sizes="100vw" eager className="aspect-[4/3] md:aspect-auto md:h-[min(70vh,720px)]" />

      <section className="max-w-content mx-auto container-px py-24">
        <div className="grid md:grid-cols-2 gap-16">
          <div data-reveal className="space-y-5 text-muted leading-relaxed text-[1.05rem]">
            <p>
              <strong className="text-ink">ASPACE Studio</strong> adalah studio arsitektur dan desain. Kami merancang
              rumah, kantor, dan ruang yang dihuni sehari-hari.
            </p>
            <p>
              Filosofi kami sederhana: ruang yang baik tercipta dari pemahaman mendalam terhadap penghuninya —
              kebiasaan, kebutuhan, dan cara mereka bergerak dalam ruang tersebut.
            </p>
          </div>
          <div data-reveal="1" className="space-y-5 text-muted leading-relaxed text-[1.05rem]">
            <p>
              Nama <em>ASPACE</em> berasal dari bentuk segitiga yang stabil — fondasi dari hampir semua struktur
              arsitektur. Bentuk ini kami jadikan identitas visual: sederhana, kokoh, dan tidak lekang oleh tren.
            </p>
            <p>
              Kami bekerja lintas skala proyek, dari renovasi rumah tinggal hingga ruang komersial baru, selalu dengan
              standar detail yang sama.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone border-y border-line">
        <div className="max-w-content mx-auto container-px py-24">
          <p data-reveal className="eyebrow mb-4">Mengapa Memilih Kami</p>
          <h2 data-reveal="1" className="heading-lg text-2xl md:text-3xl mb-14 max-w-xl">
            Empat alasan klien kembali bekerja sama dengan kami
          </h2>
          <div className="grid gap-12 md:grid-cols-12 md:gap-10">
            <Photo
              data-reveal
              photo={photos.aboutReasons}
              sizes="(min-width: 768px) 35vw, 90vw"
              className="aspect-[4/3] md:col-span-4 md:aspect-auto"
            />
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-12 md:col-span-8">
              {reasons.map((r, i) => (
                <div key={r.title} data-reveal={i % 2} className="border-t border-ink pt-6">
                  <span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="heading-lg text-xl mt-3 mb-2">{r.title}</h3>
                  <p className="text-muted leading-relaxed text-sm">{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  )
}
