export const site = {
  name: 'ASPACE Studio',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://aspacestudio.id').replace(/\/$/, ''),
  title: 'ASPACE Studio — Designing Physical Space',
  description:
    'ASPACE Studio merancang ruang tinggal, komersial, dan interior dengan pendekatan presisi, personal, dan tepat waktu.',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'aspacestudio.id@gmail.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6285183276327',
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '',
  gaId: process.env.NEXT_PUBLIC_GA_ID || '',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/aspacestudio' },
    { label: 'Pinterest', href: 'https://pinterest.com/aspacestudio' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/aspacestudio' }
  ]
}

// Halaman untuk sitemap.xml. Tambahkan path baru di sini; detail proyek masuk otomatis.
export const routes = ['/', '/tentang', '/layanan', '/proses', '/portofolio', '/kontak']
