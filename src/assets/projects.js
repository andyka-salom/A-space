// Data proyek placeholder — ganti `image` dan detail lain dengan proyek nyata.
// Gambar memakai Unsplash CDN dengan parameter ukuran & kualitas untuk performa.

function img(id, w = 1200) {
  return `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`
}

export const projects = [
  {
    title: 'Rumah Kayu Minimalis',
    category: 'Residensial',
    location: 'Sidoarjo, Jawa Timur',
    image: img('photo-1600585154340-be6161a56a0c'),
    alt: 'Fasad rumah minimalis dua lantai dengan aksen kayu dan taman depan'
  },
  {
    title: 'Kantor Kolaboratif',
    category: 'Komersial',
    location: 'Surabaya, Jawa Timur',
    image: img('photo-1600607687939-ce8a6c25118c'),
    alt: 'Ruang kantor terbuka dengan meja kerja bersama dan pencahayaan alami'
  },
  {
    title: 'Suite Interior Kontemporer',
    category: 'Interior',
    location: 'Malang, Jawa Timur',
    image: img('photo-1600210492486-724fe5c67fb0'),
    alt: 'Ruang tamu bergaya kontemporer dengan sofa netral dan pencahayaan hangat'
  },
  {
    title: 'Rumah Tropis Modern',
    category: 'Residensial',
    location: 'Gresik, Jawa Timur',
    image: img('photo-1600585152220-90363fe7e115'),
    alt: 'Rumah bergaya tropis modern dengan void terbuka dan banyak tanaman'
  },
  {
    title: 'Retail Concept Store',
    category: 'Komersial',
    location: 'Surabaya, Jawa Timur',
    image: img('photo-1600566753190-17f0baa2a6c3'),
    alt: 'Interior toko retail dengan rak display kayu dan pencahayaan sorot'
  },
  {
    title: 'Kamar Tidur Utama',
    category: 'Interior',
    location: 'Sidoarjo, Jawa Timur',
    image: img('photo-1600607688969-a5bfcd646154'),
    alt: 'Kamar tidur utama dengan palet warna netral dan jendela besar'
  }
]
