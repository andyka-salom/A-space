// DATA PLACEHOLDER: nama, deskripsi, dan foto di bawah hanya contoh.
// Ganti dengan proyek nyata, lalu ubah `isPlaceholder` menjadi false untuk
// menghilangkan catatan "ilustrasi" di halaman portofolio dan detail.
export const isPlaceholder = true

// Tiap proyek:
// - slug        alamat halaman detail: /portofolio/<slug> (harus unik)
// - year, area  opsional, mis. 2025 dan '240 m²'; tidak tampil jika null
// - cover       foto utama (kartu galeri, kepala halaman detail, pratinjau share)
// - gallery     foto lain di halaman detail; jumlahnya bebas

function img(id, w = 1800) {
  return `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`
}

export const projects = [
  {
    slug: 'rumah-kayu-minimalis',
    title: 'Rumah Kayu Minimalis',
    category: 'Residensial',
    location: 'Sidoarjo, Jawa Timur',
    year: null,
    area: null,
    scope: ['Arsitektur', 'Lanskap'],
    summary: 'Hunian dua lantai dengan massa gelap di atas dan ruang keluarga berlapis kayu yang terbuka ke taman.',
    description: [
      'Rumah ini disusun dari dua volume sederhana. Lantai atas yang tertutup menampung ruang tidur, sementara lantai bawah dibuka selebar mungkin ke arah taman.',
      'Pohon besar di tengah tapak menjadi titik acuan tata ruang. Kisi vertikal di lantai atas menyaring cahaya dan menjaga privasi tanpa menutup pandangan keluar.'
    ],
    cover: {
      src: img('1600585154340-be6161a56a0c'),
      alt: 'Rumah dua lantai dengan ruang keluarga berlapis kayu yang terbuka ke taman saat senja'
    },
    gallery: [
      { src: img('1600585153490-76fb20a32601'), alt: 'Fasad depan dengan kisi vertikal yang menyala dari dalam' },
      { src: img('1600585154526-990dced4db0d'), alt: 'Detail pertemuan panel gelap dan bilah kayu di area masuk' },
      { src: img('1600585152220-90363fe7e115'), alt: 'Dapur putih dengan meja island dan empat bangku kayu' }
    ]
  },
  {
    slug: 'kantor-kolaboratif',
    title: 'Kantor Kolaboratif',
    category: 'Komersial',
    location: 'Surabaya, Jawa Timur',
    year: null,
    area: null,
    scope: ['Interior', 'Perencanaan ruang'],
    summary: 'Ruang kerja terbuka dengan sekat kaca yang memisahkan fungsi tanpa memutus cahaya alami.',
    description: [
      'Area kerja bersama ditempatkan di sisi jendela, sedangkan ruang rapat dan ruang fokus berada di sepanjang koridor dalam.',
      'Sekat kaca berbingkai hitam menjaga kedap suara sekaligus meneruskan cahaya. Lantai dan langit-langit dibiarkan polos agar tata letak mudah diubah.'
    ],
    cover: {
      src: img('1497366811353-6870744d04b2'),
      alt: 'Ruang rapat terbuka dengan meja kayu panjang dan jendela setinggi langit-langit'
    },
    gallery: [
      { src: img('1497366754035-f200968a6e72'), alt: 'Koridor kantor dengan sekat kaca berbingkai hitam' },
      { src: img('1497366216548-37526070297c'), alt: 'Lorong utama kantor dengan rak rendah dan dinding gelap' }
    ]
  },
  {
    slug: 'suite-interior-kontemporer',
    title: 'Suite Interior Kontemporer',
    category: 'Interior',
    location: 'Malang, Jawa Timur',
    year: null,
    area: null,
    scope: ['Interior', 'Kurasi furnitur'],
    summary: 'Ruang keluarga, makan, dan dapur dalam satu alur, dengan palet abu-abu dan aksen kayu hangat.',
    description: [
      'Tiga fungsi digabung dalam satu ruang panjang. Perbedaan area dibentuk oleh karpet, pencahayaan, dan arah furnitur, bukan oleh dinding.',
      'Palet dasar dibuat netral agar tekstur kayu dan beton menonjol. Bukaan besar menjaga ruang tetap terang sepanjang hari.'
    ],
    cover: {
      src: img('1600607687939-ce8a6c25118c'),
      alt: 'Ruang keluarga kontemporer dengan sofa abu-abu dan dinding kayu, menyatu dengan dapur'
    },
    gallery: [
      { src: img('1600607687920-4e2a09cf159d'), alt: 'Ruang makan dengan meja hitam dan dinding beton' },
      { src: img('1600210492486-724fe5c67fb0'), alt: 'Sudut duduk dengan kursi kulit dan deretan bingkai foto' }
    ]
  },
  {
    slug: 'rumah-tropis-modern',
    title: 'Rumah Tropis Modern',
    category: 'Residensial',
    location: 'Gresik, Jawa Timur',
    year: null,
    area: null,
    scope: ['Arsitektur', 'Interior'],
    summary: 'Rumah beratap miring dengan teritis lebar, ruang tinggi, dan halaman dalam yang teduh.',
    description: [
      'Atap miring dengan teritis lebar melindungi bukaan dari panas dan hujan. Ruang keluarga dibuat setinggi dua lantai agar udara panas naik dan keluar.',
      'Kayu dipakai menerus dari fasad hingga pagar halaman, sehingga bagian dalam dan luar terasa sebagai satu rangkaian.'
    ],
    cover: {
      src: img('1600566753190-17f0baa2a6c3'),
      alt: 'Fasad rumah berlapis kayu dengan atap miring dan teritis lebar'
    },
    gallery: [
      { src: img('1600566753086-00f18fb6b3ea'), alt: 'Ruang keluarga tinggi dengan tangga kayu terbuka' },
      { src: img('1600573472592-401b489a3cdc'), alt: 'Halaman dalam dengan area duduk di bawah teritis' },
      { src: img('1600573472550-8090b5e0745e'), alt: 'Pandangan dari ruang makan ke teras dan kolam renang' }
    ]
  },
  {
    slug: 'retail-concept-store',
    title: 'Retail Concept Store',
    category: 'Komersial',
    location: 'Surabaya, Jawa Timur',
    year: null,
    area: null,
    scope: ['Interior', 'Pencahayaan'],
    summary: 'Toko pakaian dengan rak modular dan lampu gantung yang mengarahkan perhatian ke produk.',
    description: [
      'Meja display di tengah menjadi perhentian pertama, lalu pengunjung diarahkan berkeliling mengikuti rak di sepanjang dinding.',
      'Rak dirancang modular agar tampilan mudah berganti setiap musim. Di bagian dalam tersedia area duduk untuk pengunjung yang menunggu.'
    ],
    cover: {
      src: img('1441986300917-64674bd600d8'),
      alt: 'Interior toko pakaian dengan rak kayu, meja display, dan lampu gantung'
    },
    gallery: [{ src: img('1524758631624-e2822e304c36'), alt: 'Area duduk dengan kursi abu-abu dan lampu baca besar' }]
  },
  {
    slug: 'kamar-tidur-utama',
    title: 'Kamar Tidur Utama',
    category: 'Interior',
    location: 'Sidoarjo, Jawa Timur',
    year: null,
    area: null,
    scope: ['Interior'],
    summary: 'Kamar tidur dan kamar mandi dalam dengan warna netral dan bukaan langsung ke luar.',
    description: [
      'Tempat tidur dihadapkan ke bukaan utama sehingga pandangan pertama di pagi hari adalah ke luar. Tirai tebal mengatur cahaya dan privasi.',
      'Kamar mandi memakai warna yang lebih gelap. Jendela tinggi memberi cahaya alami tanpa mengurangi privasi.'
    ],
    cover: {
      src: img('1600607687644-c7171b42498f'),
      alt: 'Kamar tidur utama bernuansa abu-abu dengan pintu kaca besar'
    },
    gallery: [
      { src: img('1600566752355-35792bedcfea'), alt: 'Kamar mandi gelap dengan bathtub putih dan jendela tinggi' }
    ]
  }
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export function getNextProject(slug) {
  const index = projects.findIndex((p) => p.slug === slug)
  return projects[(index + 1) % projects.length]
}
