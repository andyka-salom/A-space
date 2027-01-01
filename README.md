# ASPACE Studio — Company Profile Website

Website company profile untuk **ASPACE Studio**, studio arsitektur & desain,
dibangun dengan Next.js (App Router), React, dan Tailwind CSS.
Identitas visual monokrom (hitam/putih), tanpa aksen warna.

## Tech Stack

- Next.js 16 (App Router, semua halaman dirender statis)
- React 19
- Tailwind CSS 4 (tema didefinisikan di `src/app/globals.css`)
- `next/font` (Hanken Grotesk) dan `next/image`
- Google Analytics 4 via `@next/third-parties`

## Struktur Folder

```
src/
  app/
    layout.js            # layout utama: font, Navbar, Footer, JSON-LD, GA4
    globals.css          # Tailwind + tema (warna, font, animasi)
    page.js              # Beranda
    tentang/  layanan/  proses/  portofolio/  kontak/
    portofolio/[slug]/   # halaman detail tiap proyek
    not-found.js         # halaman 404
    sitemap.js           # /sitemap.xml
    robots.js            # /robots.txt
    opengraph-image.js   # gambar pratinjau share (1200x630)
    icon.svg             # favicon
  components/            # Navbar, Footer, HeroSection, ProjectGallery, dll.
  data/projects.js       # data portofolio
  data/photos.js         # foto di halaman lain
  lib/
    site.js              # identitas situs, env, daftar route
    seo.js               # helper metadata & data terstruktur
```

## Menjalankan

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
cp .env.example .env
npm run dev
```

Buka `http://localhost:3000`.

## Konfigurasi Environment

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_GA_ID` | Measurement ID Google Analytics 4 (`G-XXXXXXXXXX`). Kosongkan untuk menonaktifkan tracking. |
| `NEXT_PUBLIC_SITE_URL` | URL production final, dipakai untuk canonical, Open Graph, sitemap.xml, dan robots.txt. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | (Opsional) URL endpoint penerima form kontak via `fetch` POST. Jika kosong, form hanya diteruskan lewat WhatsApp. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Nomor WhatsApp bisnis, format internasional tanpa `+`. Juga dipakai sebagai nomor telepon di data terstruktur. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email kontak yang ditampilkan di halaman Kontak. |

Nilai ini ditanam saat build, jadi jalankan build ulang setelah mengubahnya.

Perpindahan halaman dicatat GA4 lewat Enhanced Measurement ("Page changes based
on browser history events"), yang aktif secara default di properti GA4.

## SEO

- Title, description, canonical, Open Graph, dan Twitter card tiap halaman
  dibuat oleh `pageMetadata()` di `src/lib/seo.js`.
- Data terstruktur: `ProfessionalService` + `WebSite` di semua halaman,
  `BreadcrumbList` di halaman dalam.
- Saat menambah halaman: buat `src/app/<path>/page.js`, bungkus isinya dengan
  `<PageTransition>` (animasi perpindahan halaman), ekspor
  `metadata = pageMetadata({ ... })`, lalu tambahkan path ke `routes` di
  `src/lib/site.js` agar masuk sitemap.

## Animasi

- **Muncul saat digulir:** tambahkan atribut `data-reveal` pada elemen.
  `data-reveal="1"` sampai `"5"` menunda kemunculan agar berurutan.
- **Kursor kustom:** `src/components/Cursor.js`. Membesar di atas tautan dan tombol;
  tambahkan `data-cursor-expand` untuk elemen lain. Nonaktif di layar sentuh.

## Build & Deploy

```bash
npm run build
npm run start
```

Production berjalan di VPS sebagai container Docker di `/opt/a-space`, di belakang
Caddy bersama (`/opt/infra`). Isi `.env` di server, lalu:

```bash
docker compose up -d --build
```

Bisa juga di Vercel atau server Node.js. Situs ini tidak lagi berupa folder `dist/`
statis, karena optimasi gambar `next/image` berjalan di server.

## CI/CD (GitHub Actions)

Workflow: `.github/workflows/ci-cd.yml`.

- **CI** (setiap pull request dan push ke `main`): build image Docker, jalankan,
  lalu cek semua halaman utama.
- **Deploy** (push ke `main`, setelah CI lolos): kirim kode ke `/opt/a-space`, build
  di VPS, dan jalankan ulang container. Jika container baru tidak sehat, image
  sebelumnya dijalankan kembali.

Deploy baru aktif setelah ini diisi di GitHub → Settings → Secrets and variables → Actions:

| Jenis | Nama | Isi |
|---|---|---|
| Secret | `VPS_HOST` | IP atau domain VPS |
| Secret | `VPS_USER` | User SSH yang boleh menjalankan Docker dan menulis ke `/opt/a-space` |
| Secret | `VPS_SSH_KEY` | Private key khusus deploy, tanpa passphrase |
| Secret | `VPS_KNOWN_HOSTS` | Hasil `ssh-keyscan -p <port> <host>`; cocokkan dulu sidik jarinya dengan VPS |
| Secret | `VPS_PORT` | (Opsional) port SSH, default `22` |
| Variable | `DEPLOY_ENABLED` | `true` |

VPS butuh `rsync`. Nilai `NEXT_PUBLIC_*` tetap dibaca dari `/opt/a-space/.env` di
server, dan mengalahkan nilai bawaan di `src/lib/site.js`.

## Data Portofolio

Semua proyek ada di `src/data/projects.js`. Menambah satu entri otomatis membuat
halaman detail `/portofolio/<slug>`, kartu di galeri, dan entri sitemap.
`year` dan `area` opsional.

Nama, deskripsi, dan foto saat ini masih placeholder. Ganti sebelum go-live, lalu
ubah `isPlaceholder` menjadi `false` untuk menghilangkan catatan ilustrasi. Untuk foto: simpan di `public/images/`, lalu isi `src`
dengan `/images/nama-file.jpg`. Jika memakai hosting gambar lain, daftarkan
domainnya di `images.remotePatterns` pada `next.config.mjs`.

Foto di halaman lain (Tentang, Layanan, Proses, Kontak, 404) diatur di
`src/data/photos.js` dan juga masih ilustrasi.

Filter kategori di halaman Portofolio otomatis mengikuti kategori di data.
