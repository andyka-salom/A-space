import Link from 'next/link'
import HouseSketch from './HouseSketch'

export default function HomeHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-81px)] overflow-hidden border-b border-line">
      <p className="absolute left-8 top-1/2 hidden -translate-y-1/2 rotate-180 text-sm text-muted [writing-mode:vertical-rl] min-[1440px]:block">
        Architecture &amp; Design
      </p>

      <div className="relative max-w-content mx-auto container-px flex w-full flex-col justify-end pt-10 pb-12 md:pb-16">
        <HouseSketch className="pointer-events-none w-full stroke-2 md:absolute md:right-0 md:top-2 md:h-[calc(100%-14rem)] md:w-[72%] md:stroke-1" />

        <div className="relative mt-8 grid gap-10 md:mt-0 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow animate-fadeUp">Studio arsitektur di Sidoarjo, Indonesia</p>
            <h1
              className="mt-5 animate-fadeUp text-[clamp(3.75rem,10vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
              style={{ animationDelay: '.08s' }}
            >
              Space. <span className="block text-[#8f8d87]">Refined.</span>
            </h1>
            <p
              className="mt-8 flex animate-fadeUp items-center gap-4 text-sm text-muted"
              style={{ animationDelay: '.16s' }}
            >
              <span className="h-px w-12 bg-ink" aria-hidden="true" />
              Think, design, build
            </p>
          </div>

          <div
            className="animate-fadeUp md:col-span-5 md:flex md:flex-col md:items-end md:text-right"
            style={{ animationDelay: '.24s' }}
          >
            <p className="max-w-sm leading-relaxed">
              Studio arsitektur yang merancang ruang fungsional, estetis, dan berkelanjutan, terinspirasi dari
              kebutuhan klien dan konteks lingkungan.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 md:justify-end">
              <Link
                href="/portofolio"
                className="inline-flex items-center gap-3 border border-ink bg-ink px-7 py-4 text-sm text-paper transition-colors hover:bg-ink/85"
              >
                Lihat Proyek <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/tentang"
                className="inline-flex items-center border border-ink bg-paper px-7 py-4 text-sm transition-colors hover:bg-ink hover:text-paper"
              >
                Tentang Kami
              </Link>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#pembuka"
        className="absolute bottom-16 right-8 hidden items-center gap-3 text-sm text-muted transition-colors [writing-mode:vertical-rl] hover:text-ink min-[1440px]:flex"
      >
        <span className="h-16 w-px overflow-hidden bg-line" aria-hidden="true">
          <span className="block h-1/2 animate-scrollLine bg-ink" />
        </span>
        Scroll
      </a>
    </section>
  )
}
