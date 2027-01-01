export default function ProcessStep({ number, title, description, isLast = false }) {
  return (
    <div data-reveal className="relative flex gap-6 md:gap-10">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full border border-ink flex items-center justify-center text-sm tabular-nums shrink-0">
          {number}
        </div>
        {!isLast && <div className="w-px flex-1 bg-line mt-2" aria-hidden="true" />}
      </div>
      <div className="pb-16">
        <h3 className="heading-lg text-xl mb-2">{title}</h3>
        <p className="text-muted leading-relaxed max-w-lg">{description}</p>
      </div>
    </div>
  )
}
