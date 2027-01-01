import { houseDrawing } from '@/lib/houseDrawing'

const tones = {
  strong: 'stroke-ink/80',
  detail: 'stroke-ink/55',
  faint: 'stroke-ink/25'
}

/** Sketsa rumah 3D yang tergambar bertahap dari belakang ke depan. */
export default function HouseSketch({ className = '' }) {
  const { viewBox, shapes } = houseDrawing

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      strokeDasharray="1"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      {shapes.map(({ d, tone, filled }, i) => (
        <path
          key={i}
          d={d}
          pathLength="1"
          className={`animate-draw ${tones[tone]} ${filled ? 'fill-paper' : ''}`}
          style={{ animationDelay: `${((i / shapes.length) * 1.4).toFixed(2)}s` }}
        />
      ))}
    </svg>
  )
}
