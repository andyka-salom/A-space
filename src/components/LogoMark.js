export default function LogoMark({ variant = 'dark', showWordmark = true, size = 30 }) {
  const dark = variant === 'dark'

  return (
    <div className="flex items-center gap-3 select-none">
      <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M32 12 L50 46 H42.5 L32 26.5 L21.5 46 H14 Z" fill={dark ? '#0A0A0A' : '#FFFFFF'} />
        <rect x="27.5" y="36" width="9" height="4" fill={dark ? '#FFFFFF' : '#0A0A0A'} />
      </svg>
      {showWordmark && (
        <span className={`font-semibold tracking-tight text-[1.05rem] ${dark ? 'text-ink' : 'text-paper'}`}>
          ASPACE <span className="font-normal">Studio</span>
        </span>
      )}
    </div>
  )
}
