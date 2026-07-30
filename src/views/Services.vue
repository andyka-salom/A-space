<script setup>
import HeroSection from '../components/HeroSection.vue'
import ServiceCard from '../components/ServiceCard.vue'
import CTASection from '../components/CTASection.vue'

const services = [
  {
    index: '01',
    subtitle: 'Space',
    title: 'Arsitektur',
    description: 'Perancangan bangunan menyeluruh — dari tata letak ruang, orientasi bangunan, hingga konsep fasad.',
    points: [
      'Desain rumah tinggal & hunian',
      'Perencanaan bangunan komersial',
      'Studi kelayakan lahan & massa bangunan',
      'Gambar kerja (DED) siap konstruksi'
    ]
  },
  {
    index: '02',
    subtitle: 'Structure',
    title: 'Perencanaan Struktur',
    description: 'Perhitungan struktur yang memastikan setiap desain arsitektur dapat berdiri aman dan efisien secara biaya.',
    points: [
      'Analisis dan perhitungan struktur',
      'Perencanaan pondasi sesuai kondisi tanah',
      'Koordinasi dengan kontraktor pelaksana',
      'Pengawasan berkala saat konstruksi'
    ]
  },
  {
    index: '03',
    subtitle: 'Architecture',
    title: 'Desain Interior & Eksterior',
    description: 'Menyatukan ruang dalam dan luar melalui pemilihan material, pencahayaan, dan furnitur yang konsisten.',
    points: [
      'Konsep dan visualisasi interior',
      'Desain lanskap & taman',
      'Pemilihan material & finishing',
      'Kurasi furnitur dan pencahayaan'
    ]
  }
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Layanan"
      title="Tiga disiplin, satu studio"
      description="Dari perencanaan ruang hingga detail interior — seluruh proses dikerjakan oleh satu tim yang saling terhubung."
      compact
    />

    <section class="max-w-content mx-auto container-px py-20">
      <div class="grid md:grid-cols-3 gap-12">
        <ServiceCard v-for="s in services" :key="s.title" v-bind="s" />
      </div>
    </section>

    <CTASection
      title="Belum yakin layanan mana yang Anda butuhkan?"
      description="Ceritakan tantangan ruang Anda, tim kami akan bantu menentukan pendekatan yang paling tepat."
    />
  </div>
</template>
