import Photo from './Photo'

export default function ServiceCard({ index = '01', title, subtitle, description, points = [], photo, revealStep = 0 }) {
  return (
    <article data-reveal={revealStep}>
      {photo && <Photo photo={photo} sizes="(min-width: 768px) 30vw, 90vw" className="mb-8 aspect-[4/3]" />}
      <div className="border-t border-ink pt-8">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <span className="eyebrow">{index}</span>
          {subtitle && <span className="text-sm text-muted">{subtitle}</span>}
        </div>
        <h3 className="heading-lg text-xl mb-3">{title}</h3>
        <p className="text-muted leading-relaxed">{description}</p>
        {points.length > 0 && (
          <ul className="mt-5 space-y-2 text-sm text-ink/70">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <span className="mt-2 w-1 h-1 bg-ink shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
