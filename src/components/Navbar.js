'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LogoMark from './LogoMark'

const links = [
  { href: '/', label: 'Home' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/proses', label: 'Proses' },
  { href: '/portofolio', label: 'Portofolio' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const close = () => setOpen(false)
  const isActive = (href) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className={`sticky top-0 z-50 border-b transition-colors duration-500 ${
        scrolled || open ? 'border-line bg-paper/95 backdrop-blur-sm' : 'border-transparent bg-paper'
      }`}
    >
      <nav
        className="max-w-content mx-auto container-px h-20 flex items-center justify-between"
        aria-label="Navigasi utama"
      >
        <Link href="/" className="shrink-0" aria-label="ASPACE Studio — Beranda" onClick={close}>
          <LogoMark />
        </Link>

        <ul className="hidden lg:flex items-center gap-10 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`relative py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-400 hover:text-ink hover:after:scale-x-100 ${
                  isActive(link.href) ? 'text-ink font-medium' : 'text-ink/60'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/kontak"
          className="hidden lg:inline-flex items-center border border-ink text-ink text-sm px-6 py-2.5 hover:bg-ink hover:text-paper transition-colors"
        >
          Konsultasi Desain
        </Link>

        <button
          type="button"
          className="lg:hidden inline-flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          aria-expanded={open}
          aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setOpen(!open)}
        >
          <span className={`block w-6 h-[1.5px] bg-ink transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-ink transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-line bg-paper animate-slideDown">
          <ul className="flex flex-col px-6 py-4 gap-1 text-base">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`block py-3 ${isActive(link.href) ? 'text-ink font-medium' : 'text-ink/80'}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link href="/kontak" onClick={close} className="block text-center border border-ink px-5 py-3">
                Konsultasi Desain
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
