import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'

/** Kartu proyek yang menaut ke halaman detailnya. */
export default function ProjectCard({
  project,
  aspect = 'aspect-[4/5]',
  sizes = '(min-width: 1240px) 370px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw',
  eager = false,
  className = '',
  revealStep = 0
}) {
  return (
    <article data-reveal={revealStep} className={className}>
      <Link href={`/portofolio/${project.slug}`} className="group flex h-full flex-col">
        <ViewTransition name={`proyek-${project.slug}`} share="morph" default="none">
          <div className={`relative overflow-hidden bg-stone ${aspect}`}>
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes={sizes}
              loading={eager ? 'eager' : 'lazy'}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </ViewTransition>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-medium underline-offset-4 decoration-1 group-hover:underline">{project.title}</h3>
          <p className="shrink-0 text-sm text-muted">{project.category}</p>
        </div>
        <p className="mt-0.5 text-sm text-muted">{project.location}</p>
      </Link>
    </article>
  )
}
