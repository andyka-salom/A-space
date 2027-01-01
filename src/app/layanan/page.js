import HeroSection from '@/components/HeroSection'
import PageTransition from '@/components/PageTransition'
import ServiceCard from '@/components/ServiceCard'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import { photos } from '@/data/photos'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Layanan',
  description: 'Arsitektur, perencanaan struktur, hingga desain interior & eksterior dalam satu studio.',
  path: '/layanan'
})

const services = [
  {
    index: '01',
    subtitle: 'Space',
    title: 'Arsitektur',
    photo: photos.serviceArchitecture,
    description: 'Perancangan bangunan menyeluruh — dari tata letak ruang, orientasi bangunan, hingga konsep fasad.',
    points: [
      'Desain rumah tinggal & hunian',
      'Perencanaan bangunan komersial',
      'Studi kelayakan lahan & massa bangunan',
      'Gambar kerja (DED) siap konstruksi'
    ]
  },
  {
    index: '02',
    subtitle: 'Structure',
    title: 'Perencanaan Struktur',
    photo: photos.serviceStructure,
    description: 'Perhitungan struktur yang memastikan setiap desain arsitektur dapat berdiri aman dan efisien secara biaya.',
    points: [
      'Analisis dan perhitungan struktur',
      'Perencanaan pondasi sesuai kondisi tanah',
      'Koordinasi dengan kontraktor pelaksana',
      'Pengawasan berkala saat konstruksi'
    ]
  },
  {
    index: '03',
    subtitle: 'Architecture',
    title: 'Desain Interior & Eksterior',
    photo: photos.serviceInterior,
    description: 'Menyatukan ruang dalam dan luar melalui pemilihan material, pencahayaan, dan furnitur yang konsisten.',
    points: [
      'Konsep dan visualisasi interior',
      'Desain lanskap & taman',
      'Pemilihan material & finishing',
      'Kurasi furnitur dan pencahayaan'
    ]
  }
]

export default function ServicesPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Layanan', path: '/layanan' }])} />
      <HeroSection
        eyebrow="Layanan"
        title="Tiga disiplin, satu studio"
        description="Dari perencanaan ruang hingga detail interior — seluruh proses dikerjakan oleh satu tim yang saling terhubung."
        compact
      />

      <section className="max-w-content mx-auto container-px py-20">
        <h2 className="sr-only">Daftar layanan</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} revealStep={i} />
          ))}
        </div>
      </section>

      <CTASection
        title="Belum yakin layanan mana yang Anda butuhkan?"
        description="Ceritakan tantangan ruang Anda, tim kami akan bantu menentukan pendekatan yang paling tepat."
      />
    </PageTransition>
  )
}
