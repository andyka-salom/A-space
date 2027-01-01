import Link from 'next/link'
import PageTransition from '@/components/PageTransition'
import Photo from '@/components/Photo'
import { photos } from '@/data/photos'

export const metadata = {
  title: 'Halaman Tidak Ditemukan — ASPACE Studio',
  description: 'Halaman yang Anda cari tidak tersedia.'
}

export default function NotFound() {
  return (
    <PageTransition>
      <section className="max-w-content mx-auto container-px grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <p className="eyebrow mb-4">404</p>
          <h1 className="heading-xl text-4xl md:text-5xl mb-5">Halaman tidak ditemukan</h1>
          <p className="text-muted mb-10 max-w-md">Ruang yang Anda cari mungkin sudah dipindahkan atau belum ada.</p>
          <Link
            href="/"
            className="inline-flex items-center bg-ink text-paper text-sm px-8 py-4 hover:bg-ink/85 transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>
        <Photo photo={photos.notFound} sizes="(min-width: 768px) 45vw, 90vw" eager className="aspect-[4/5] max-h-[70vh] w-full" />
      </section>
    </PageTransition>
  )
}
