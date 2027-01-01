import Image from 'next/image'

export default function HeroSection({
  eyebrow,
  title,
  description,
  image,
  imageAlt = '',
  compact = false,
  dark = false,
  actions,
  as: Heading = 'h1' // pakai 'h2' jika bukan bagian pembuka halaman
}) {
  const isOpening = Heading === 'h1'
  // Pembuka halaman muncul langsung; hero di tengah halaman muncul saat digulir.
  const appear = (step) =>
    isOpening
      ? { className: 'animate-fadeUp', style: { animationDelay: `${step * 0.08}s` } }
      : { className: '', 'data-reveal': step }
  const [eyebrowIn, titleIn, descriptionIn, actionsIn] = [0, 1, 2, 3].map(appear)

  return (
    <section className={`relative overflow-hidden ${dark ? 'bg-ink text-paper' : 'border-b border-line'}`}>
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="100vw"
            loading={isOpening ? 'eager' : 'lazy'}
            fetchPriority={isOpening ? 'high' : 'auto'}
            className={`object-cover ${dark ? 'opacity-40' : ''}`}
          />
          <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
        </>
      )}

      <div
        className={`relative max-w-content mx-auto container-px ${compact ? 'py-20 md:py-28' : 'py-28 md:py-44'} ${image ? 'text-paper' : ''}`}
      >
        {eyebrow && <p {...eyebrowIn} className={`eyebrow mb-6 ${eyebrowIn.className} ${image ? 'text-paper/70!' : ''}`}>{eyebrow}</p>}
        <Heading
          {...titleIn}
          className={`heading-xl ${titleIn.className} ${compact ? 'text-4xl md:text-5xl' : 'text-4xl md:text-6xl'}`}
        >
          {title}
        </Heading>
        {description && (
          <p
            {...descriptionIn}
            className={`mt-7 text-lg max-w-2xl leading-relaxed ${descriptionIn.className} ${image ? 'text-paper/80' : 'text-muted'}`}
          >
            {description}
          </p>
        )}
        {actions && (
          <div {...actionsIn} className={`mt-10 flex flex-wrap gap-4 ${actionsIn.className}`}>
            {actions}
          </div>
        )}
      </div>
    </section>
  )
}
