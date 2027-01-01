import Link from 'next/link'

export default function CTASection({
  title = 'Punya ruang yang ingin dirancang?',
  description = 'Ceritakan kebutuhan proyek Anda, tim kami akan membalas dalam 1x24 jam kerja.'
}) {
  return (
    <section className="bg-ink text-paper">
      <div className="max-w-content mx-auto container-px py-24 md:py-28 text-center">
        <h2 data-reveal className="heading-lg text-3xl md:text-4xl max-w-2xl mx-auto">{title}</h2>
        <p data-reveal="1" className="mt-5 text-paper/60 max-w-lg mx-auto leading-relaxed">{description}</p>
        <div data-reveal="2" className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/kontak"
            className="inline-flex items-center bg-paper text-ink text-sm px-8 py-4 hover:bg-paper/85 transition-colors"
          >
            Konsultasi Desain
          </Link>
          <Link
            href="/portofolio"
            className="inline-flex items-center border border-paper/30 text-paper text-sm px-8 py-4 hover:border-paper/60 transition-colors"
          >
            Lihat Portofolio
          </Link>
        </div>
      </div>
    </section>
  )
}
