'use client'

import { useEffect } from 'react'

/**
 * Memunculkan elemen ber-atribut `data-reveal` saat masuk layar (gaya di globals.css).
 * `data-reveal="1"` sampai `"5"` menunda kemunculan agar berurutan.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.setAttribute('data-visible', '')
          visibility.unobserve(target)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    const watch = (node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return
      if (node.matches('[data-reveal]')) visibility.observe(node)
      node.querySelectorAll('[data-reveal]').forEach((el) => visibility.observe(el))
    }

    // Halaman baru dan hasil filter galeri menambah elemen setelah pemuatan awal.
    const additions = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(watch))
    })

    watch(document.body)
    additions.observe(document.body, { childList: true, subtree: true })
    return () => {
      visibility.disconnect()
      additions.disconnect()
    }
  }, [])

  return null
}
