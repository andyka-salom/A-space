import { ViewTransition } from 'react'

/** Bungkus isi setiap page.js agar perpindahan halaman beranimasi (gaya di globals.css). */
export default function PageTransition({ children }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}
