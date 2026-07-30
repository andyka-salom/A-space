<script setup>
import HeroSection from '../components/HeroSection.vue'
import ProcessStep from '../components/ProcessStep.vue'
import CTASection from '../components/CTASection.vue'

const steps = [
  {
    number: '01',
    title: 'Konsultasi',
    description: 'Diskusi awal untuk memahami kebutuhan, anggaran, dan visi Anda terhadap ruang yang akan dibangun.'
  },
  {
    number: '02',
    title: 'Konsep Desain',
    description: 'Penyusunan konsep tata ruang dan visualisasi awal yang mencerminkan gaya hidup penghuni.'
  },
  {
    number: '03',
    title: 'Perencanaan Teknis',
    description: 'Gambar kerja detail, perhitungan struktur, dan spesifikasi material untuk tahap konstruksi.'
  },
  {
    number: '04',
    title: 'Konstruksi',
    description: 'Pengawasan berkala di lapangan untuk memastikan hasil pembangunan sesuai desain dan standar mutu.'
  },
  {
    number: '05',
    title: 'Serah Terima',
    description: 'Pemeriksaan akhir menyeluruh sebelum ruang resmi diserahkan dan siap digunakan.'
  }
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Proses Kerja"
      title="Lima tahap menuju ruang yang selesai dengan baik"
      description="Alur kerja yang konsisten kami terapkan di setiap proyek, agar hasil akhir sesuai rencana — dari kertas hingga bangunan berdiri."
      compact
    />

    <section class="max-w-content mx-auto container-px py-24">
      <div class="max-w-2xl">
        <ProcessStep
          v-for="(s, i) in steps"
          :key="s.number"
          v-bind="s"
          :is-last="i === steps.length - 1"
        />
      </div>
    </section>

    <CTASection title="Siap memulai tahap konsultasi?" />
  </div>
</template>
