// Foto suasana di halaman non-portofolio. Semuanya masih ilustrasi dari Unsplash;
// ganti `src` dengan foto studio sendiri (mis. '/images/studio.jpg') beserta `alt`-nya.

function img(id, w = 1800) {
  return `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`
}

export const photos = {
  homeBand: {
    src: img('1600585154340-be6161a56a0c'),
    alt: 'Fasad rumah modern dengan garis arsitektur bersih di sore hari'
  },
  about: {
    src: img('1600047509807-ba8f99d2cdde'),
    alt: 'Rumah modern dengan volume bata merah, teras kaca, dan jalan setapak di taman'
  },
  aboutReasons: {
    src: img('1524230572899-a752b3835840'),
    alt: 'Lorong putih dengan deretan lengkung dan anak tangga'
  },
  serviceArchitecture: {
    src: img('1600596542815-ffad4c1539a9'),
    alt: 'Rumah putih dua lantai dengan kolam renang'
  },
  serviceStructure: {
    src: img('1504307651254-35680f356dfd'),
    alt: 'Pekerja konstruksi merakit tulangan baja di lokasi proyek'
  },
  serviceInterior: {
    src: img('1600210491892-03d54c0aaf87'),
    alt: 'Ruang keluarga terang dengan balok kayu dan jendela lengkung'
  },
  process: {
    src: img('1503387762-592deb58ef4e'),
    alt: 'Tangan menggambar denah bangunan di atas meja kayu'
  },
  contact: {
    src: img('1618221195710-dd6b41faaea6'),
    alt: 'Ruang duduk bernuansa hangat dengan sofa abu-abu dan lampu lengkung'
  },
  notFound: {
    src: img('1581858726788-75bc0f6a952d'),
    alt: 'Ruang kosong berlantai kayu dengan bukaan pintu'
  }
}
