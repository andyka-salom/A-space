import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageTransition from '@/components/PageTransition'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import { getNextProject, getProject, isPlaceholder, projects } from '@/data/projects'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

// Hanya slug yang ada di data yang dibuat; selain itu 404.
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const project = getProject((await params).slug)
  if (!project) return {}

  return pageMetadata({
    title: project.title,
    description: `${project.summary} Proyek ${project.category.toLowerCase()} di ${project.location}.`,
    path: `/portofolio/${project.slug}`,
    image: { url: project.cover.src, alt: project.cover.alt }
  })
}

export default async function ProjectPage({ params }) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  const next = getNextProject(project.slug)
  const facts = [
    { label: 'Kategori', value: project.category },
    { label: 'Lokasi', value: project.location },
    { label: 'Lingkup', value: project.scope.join(', ') },
    { label: 'Luas', value: project.area },
    { label: 'Tahun', value: project.year }
  ].filter((f) => f.value)

  return (
    <PageTransition>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Portofolio', path: '/portofolio' },
          { name: project.title, path: `/portofolio/${project.slug}` }
        ])}
      />

      <article>
        <header className="max-w-content mx-auto container-px pt-10 pb-10 md:pt-14 md:pb-14">
          <Link href="/portofolio" className="text-sm text-muted transition-colors hover:text-ink">
            ← Semua proyek
          </Link>
          <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-12 md:items-end">
            <h1 className="heading-xl text-4xl md:col-span-7 md:text-5xl">{project.title}</h1>
            <p className="text-muted leading-relaxed md:col-span-5">{project.summary}</p>
          </div>
        </header>

        <ViewTransition name={`proyek-${project.slug}`} share="morph" default="none">
          <div className="relative aspect-[4/3] bg-stone md:aspect-auto md:h-[min(78vh,820px)]">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
        </ViewTransition>

        <div className="max-w-content mx-auto container-px grid gap-12 py-16 md:grid-cols-12 md:gap-6 md:py-24">
          <dl data-reveal className="md:col-span-4">
            {facts.map((f) => (
              <div key={f.label} className="flex gap-4 border-b border-line py-3 text-sm first:border-t">
                <dt className="w-20 shrink-0 text-muted">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal="1" className="md:col-span-7 md:col-start-6">
            <h2 className="sr-only">Tentang proyek</h2>
            <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
              {project.description.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            {isPlaceholder && (
              <p className="mt-8 text-sm text-muted">Foto dan detail di halaman ini masih ilustrasi.</p>
            )}
          </div>
        </div>

        {project.gallery.length > 0 && (
          <section className="max-w-content mx-auto container-px pb-20 md:pb-28">
            <h2 className="sr-only">Galeri foto</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {project.gallery.map((photo, i) => {
                // Jumlah ganjil: foto pertama selebar halaman, sisanya berpasangan.
                const isFull = i === 0 && project.gallery.length % 2 === 1
                return (
                  <div
                    key={photo.src}
                    data-reveal={isFull ? 0 : i % 2}
                    className={`relative bg-stone ${isFull ? 'aspect-[3/2] md:col-span-2 md:aspect-[16/9]' : 'aspect-[4/5]'}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={
                        isFull
                          ? '(min-width: 1240px) 1144px, 90vw'
                          : '(min-width: 1240px) 560px, (min-width: 768px) 45vw, 90vw'
                      }
                      className="object-cover"
                    />
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </article>

      <nav aria-label="Proyek berikutnya" className="border-t border-line">
        <Link
          href={`/portofolio/${next.slug}`}
          className="group max-w-content mx-auto container-px flex items-center justify-between gap-6 py-10 md:py-14"
        >
          <span>
            <span className="block text-sm text-muted">Proyek berikutnya</span>
            <span className="heading-lg mt-2 block text-2xl underline-offset-4 decoration-1 group-hover:underline md:text-3xl">
              {next.title}
            </span>
          </span>
          <ViewTransition name={`proyek-${next.slug}`} share="morph" default="none">
            <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden bg-stone md:w-48">
              <Image src={next.cover.src} alt="" fill sizes="192px" className="object-cover" />
            </span>
          </ViewTransition>
        </Link>
      </nav>

      <CTASection title="Punya proyek serupa?" description="Ceritakan ruang yang ingin Anda wujudkan." />
    </PageTransition>
  )
}
