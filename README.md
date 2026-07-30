# ASPACE Studio — Company Profile Website

Website company profile untuk **ASPACE Studio**, studio arsitektur & desain,
dibangun dengan Vue 3 (Composition API), Vite, Vue Router, dan Tailwind CSS.
Identitas visual monokrom (hitam/putih), tanpa aksen warna — berbeda dari
sibling brand DSpace Labs yang memakai aksen biru.

## Tech Stack

- Vue 3 + `<script setup>`
- Vite 6
- Vue Router 4 (multi-page: Home, Tentang, Layanan, Proses, Portofolio, Kontak)
- Tailwind CSS 3
- `@unhead/vue` untuk meta tag dinamis per halaman
- Google Analytics 4 (via `gtag.js`, dimuat lewat environment variable)

## Struktur Folder

```
src/
  assets/          # Tailwind entry (main.css) + data proyek (projects.js)
  components/      # Navbar, Footer, LogoMark, HeroSection, ServiceCard,
                    # ProcessStep, ProjectGallery, CTASection, ContactForm
  composables/      # useAnalytics.js (helper GA4)
  router/          # definisi route + meta SEO
  views/           # Home, About, Services, Process, Portfolio, Contact,
                    # NotFound
public/
  favicon.svg
  robots.txt
scripts/
  generate-sitemap.js   # auto-generate dist/sitemap.xml saat build
```

## Instalasi

```bash
npm install
```

## Konfigurasi Environment

```bash
cp .env.example .env
```

| Variabel | Keterangan |
|---|---|
| `VITE_GA_ID` | Measurement ID Google Analytics 4 (`G-XXXXXXXXXX`). Kosongkan untuk menonaktifkan tracking. |
| `VITE_SITE_URL` | URL production final, dipakai untuk canonical tag, Open Graph, dan sitemap.xml. |
| `VITE_CONTACT_ENDPOINT` | (Opsional) URL endpoint untuk menerima submit form kontak via `fetch` POST. Kosongkan jika belum ada backend — form tetap berfungsi lewat WhatsApp. |
| `VITE_WHATSAPP_NUMBER` | Nomor WhatsApp bisnis, format internasional tanpa `+` (contoh: `6281234567890`). |
| `VITE_CONTACT_EMAIL` | Email kontak yang ditampilkan di halaman Kontak & footer. |

## Development

```bash
npm run dev
```

Buka `http://localhost:5173`.

## Build Production

```bash
npm run build
```

Menjalankan `vite build` lalu otomatis men-generate `dist/sitemap.xml`
berdasarkan daftar route dan `VITE_SITE_URL`. `robots.txt` ikut ter-copy
otomatis dari folder `public/`.

Preview hasil build:

```bash
npm run preview
```

## Deploy

Hasil build ada di folder `dist/` — upload ke hosting static apa pun (Vercel,
Netlify, Cloudflare Pages, atau Nginx). Karena memakai Vue Router
`createWebHistory`, pastikan server melakukan fallback semua path ke
`index.html`:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Gambar Proyek

Situs ini image-heavy (khas portofolio arsitektur). Untuk mempercepat delivery
tanpa perlu menyimpan aset besar di repo:

- Gambar placeholder di `src/assets/projects.js` memakai Unsplash CDN dengan
  parameter `q=80&w=1200&auto=format&fit=crop` (otomatis terkompresi &
  responsif oleh CDN).
- Semua gambar galeri memakai `loading="lazy"` dan `decoding="async"`, kecuali
  gambar hero yang dimuat `eager` karena berada di atas layar (LCP).
- Setiap gambar memiliki `alt` deskriptif untuk SEO image search — penting
  untuk studio arsitektur.
- **Ganti** entri di `src/assets/projects.js` dengan foto proyek asli sebelum
  go-live (upload ke `/public/images/` atau layanan image hosting Anda sendiri,
  lalu update path `image`).

## Catatan Konten

- Tambahkan `public/og-image.png` (1200×630px) untuk pratinjau share sosial
  media — sudah direferensikan di meta tag tapi belum disertakan filenya.
- Filter kategori di halaman Portofolio otomatis mengikuti kategori yang ada
  di `projects.js` — tambah/ubah kategori cukup dari data, tanpa ubah komponen.
