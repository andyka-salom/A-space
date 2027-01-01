import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Gambar pratinjau saat link dibagikan (WhatsApp, Facebook, LinkedIn, X).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0A0A0A',
          color: '#FFFFFF'
        }}
      >
        <svg width="140" height="140" viewBox="0 0 64 64">
          <path d="M32 12 L50 46 H42.5 L32 26.5 L21.5 46 H14 Z" fill="#FFFFFF" />
          <rect x="27.5" y="36" width="9" height="4" fill="#0A0A0A" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, letterSpacing: -2 }}>ASPACE Studio</div>
          <div style={{ fontSize: 38, marginTop: 16, color: '#B5B3AD' }}>Designing Physical Space</div>
        </div>
      </div>
    ),
    size
  )
}
