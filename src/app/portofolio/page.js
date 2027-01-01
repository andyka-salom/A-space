import ProjectGallery from '@/components/ProjectGallery'
import PageTransition from '@/components/PageTransition'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import { isPlaceholder, projects } from '@/data/projects'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Portofolio Proyek',
  description: 'Kumpulan proyek residensial, komersial, dan interior yang telah kami rancang.',
  path: '/portofolio'
})

export default function PortfolioPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Portofolio', path: '/portofolio' }])} />

      <section className="max-w-content mx-auto container-px pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <h1 className="heading-xl text-4xl md:col-span-7 md:text-5xl">Proyek yang telah kami rancang</h1>
          <p className="text-muted leading-relaxed md:col-span-5">
            Kumpulan proyek residensial, komersial, dan interior.
            {isPlaceholder && ' Foto dan detail masih ilustrasi, akan diganti dokumentasi proyek nyata.'}
          </p>
        </div>

        <h2 className="sr-only">Daftar proyek</h2>
        <ProjectGallery projects={projects} />
      </section>

      <CTASection
        title="Ingin proyek Anda menjadi karya berikutnya?"
        description="Ceritakan ruang yang ingin Anda wujudkan."
      />
    </PageTransition>
  )
}
