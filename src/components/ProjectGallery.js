'use client'

import { useState } from 'react'
import ProjectCard from './ProjectCard'

const ALL = 'Semua'

// Baris berselang-seling lebar-sempit lalu sempit-lebar. Foto lebar menentukan
// tinggi baris, foto sempit mengisinya, sehingga tepi bawah selalu sejajar.
const wide = {
  className: 'md:col-span-7',
  aspect: 'aspect-[4/3]',
  sizes: '(min-width: 1240px) 660px, (min-width: 768px) 55vw, 90vw'
}
const narrow = {
  className: 'md:col-span-5',
  aspect: 'aspect-[4/3] md:aspect-auto md:flex-1',
  sizes: '(min-width: 1240px) 470px, (min-width: 768px) 40vw, 90vw'
}
const full = {
  className: 'md:col-span-12',
  aspect: 'aspect-[4/3] md:aspect-[2/1]',
  sizes: '(min-width: 1240px) 1144px, 90vw'
}
const pattern = [wide, narrow, narrow, wide]

function layoutFor(index, total) {
  const aloneInRow = index === total - 1 && index % 2 === 0
  return aloneInRow ? full : pattern[index % 4]
}

export default function ProjectGallery({ projects }) {
  const [active, setActive] = useState(ALL)
  const categories = [ALL, ...new Set(projects.map((p) => p.category))]
  const byCategory = (cat) => (cat === ALL ? projects : projects.filter((p) => p.category === cat))
  const filtered = byCategory(active)

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap gap-x-7 gap-y-1 border-b border-line"
        role="group"
        aria-label="Filter kategori proyek"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={active === cat}
            className={`-mb-px border-b py-3 text-sm transition-colors ${
              active === cat ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
            }`}
            onClick={() => setActive(cat)}
          >
            {cat} <span className="ml-1 text-muted tabular-nums">{byCategory(cat).length}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-16">
        {filtered.map((p, i) => (
          <ProjectCard key={p.slug} project={p} eager={i < 2} revealStep={i % 2} {...layoutFor(i, filtered.length)} />
        ))}
      </div>
    </div>
  )
}
