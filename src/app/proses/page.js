import HeroSection from '@/components/HeroSection'
import PageTransition from '@/components/PageTransition'
import ProcessStep from '@/components/ProcessStep'
import Photo from '@/components/Photo'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import { photos } from '@/data/photos'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Proses Kerja',
  description: 'Konsultasi, konsep desain, perencanaan teknis, konstruksi, hingga serah terima — alur kerja kami.',
  path: '/proses'
})

const steps = [
  {
    number: '01',
    title: 'Konsultasi',
    description: 'Diskusi awal untuk memahami kebutuhan, anggaran, dan visi Anda terhadap ruang yang akan dibangun.'
  },
  {
    number: '02',
    title: 'Konsep Desain',
    description: 'Penyusunan konsep tata ruang dan visualisasi awal yang mencerminkan gaya hidup penghuni.'
  },
  {
    number: '03',
    title: 'Perencanaan Teknis',
    description: 'Gambar kerja detail, perhitungan struktur, dan spesifikasi material untuk tahap konstruksi.'
  },
  {
    number: '04',
    title: 'Konstruksi',
    description: 'Pengawasan berkala di lapangan untuk memastikan hasil pembangunan sesuai desain dan standar mutu.'
  },
  {
    number: '05',
    title: 'Serah Terima',
    description: 'Pemeriksaan akhir menyeluruh sebelum ruang resmi diserahkan dan siap digunakan.'
  }
]

export default function ProcessPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Proses Kerja', path: '/proses' }])} />
      <HeroSection
        eyebrow="Proses Kerja"
        title="Lima tahap menuju ruang yang selesai dengan baik"
        description="Alur kerja yang konsisten kami terapkan di setiap proyek, agar hasil akhir sesuai rencana — dari kertas hingga bangunan berdiri."
        compact
      />

      <section className="max-w-content mx-auto container-px py-24">
        <h2 className="sr-only">Tahapan kerja</h2>
        <div className="grid gap-14 md:grid-cols-12 md:items-start md:gap-10">
          <Photo
            data-reveal="1"
            photo={photos.process}
            sizes="(min-width: 1240px) 460px, (min-width: 768px) 40vw, 90vw"
            className="aspect-[4/3] md:sticky md:top-28 md:order-last md:col-span-5 md:aspect-[4/5]"
          />
          <div className="md:col-span-7">
            {steps.map((s, i) => (
              <ProcessStep key={s.number} {...s} isLast={i === steps.length - 1} />
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Siap memulai tahap konsultasi?" />
    </PageTransition>
  )
}
