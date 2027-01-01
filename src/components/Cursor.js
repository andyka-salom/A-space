'use client'

import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, select, label, [data-cursor-expand]'
const TEXT_FIELD = 'input, textarea'
// Ring menutup 12% jarak tiap frame 60 Hz; dihitung per milidetik agar sama di semua layar.
const FOLLOW_SPEED = -Math.log(1 - 0.12) / (1000 / 60)

/** Kursor titik + ring (gaya di globals.css). Hanya aktif untuk mouse, bukan layar sentuh. */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    const dot = dotRef.current
    const ring = ringRef.current
    const mouse = { x: 0, y: 0 }
    const trail = { x: 0, y: 0 }
    let started = false
    let frame = 0
    let lastTime = 0

    const place = (el, { x, y }) => {
      el.style.translate = `${x}px ${y}px`
    }

    const follow = (time) => {
      const t = instant ? 1 : 1 - Math.exp(-FOLLOW_SPEED * Math.min(time - lastTime, 50))
      lastTime = time
      trail.x += (mouse.x - trail.x) * t
      trail.y += (mouse.y - trail.y) * t
      place(ring, trail)
      const settled = Math.abs(mouse.x - trail.x) + Math.abs(mouse.y - trail.y) < 0.1
      frame = settled ? 0 : requestAnimationFrame(follow)
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!started) {
        started = true
        Object.assign(trail, mouse)
        place(ring, trail)
        root.classList.add('custom-cursor')
      }
      root.toggleAttribute('data-cursor-hidden', Boolean(e.target.closest?.(TEXT_FIELD)))
      ring.toggleAttribute('data-expanded', Boolean(e.target.closest?.(INTERACTIVE)))
      place(dot, mouse)
      if (!frame) {
        lastTime = performance.now()
        frame = requestAnimationFrame(follow)
      }
    }

    const onLeave = () => root.setAttribute('data-cursor-hidden', '')

    window.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
      root.classList.remove('custom-cursor')
      root.removeAttribute('data-cursor-hidden')
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
