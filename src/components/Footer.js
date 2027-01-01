import Link from 'next/link'
import { site } from '@/lib/site'
import LogoMark from './LogoMark'

const nav = [
  { href: '/', label: 'Home' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/proses', label: 'Proses Kerja' },
  { href: '/portofolio', label: 'Portofolio' },
  { href: '/kontak', label: 'Kontak' }
]

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="max-w-content mx-auto container-px py-20 grid gap-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <LogoMark variant="light" />
          <p className="mt-5 text-sm text-paper/55 max-w-xs leading-relaxed">
            Designing Physical Space. Studio arsitektur dan desain untuk rumah, ruang komersial, dan interior.
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-paper/50! mb-5">Navigasi</h2>
          <ul className="space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/65 hover:text-paper transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-paper/50! mb-5">Terhubung</h2>
          <ul className="space-y-3 text-sm">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/65 hover:text-paper transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="max-w-content mx-auto container-px py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-paper/45">
          <p>© {new Date().getFullYear()} ASPACE Studio. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}
