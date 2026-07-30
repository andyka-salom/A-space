<script setup>
import HeroSection from '../components/HeroSection.vue'
import CTASection from '../components/CTASection.vue'

const reasons = [
  {
    title: 'Pengalaman',
    description: 'Tim kami telah menangani beragam tipe proyek, dari hunian pribadi hingga ruang komersial skala menengah.'
  },
  {
    title: 'Pendekatan Personal',
    description: 'Setiap desain dimulai dari percakapan mendalam dengan klien, bukan template yang diulang-ulang.'
  },
  {
    title: 'Kualitas Material',
    description: 'Kami selektif memilih material yang tepat guna, tahan lama, dan sesuai anggaran proyek.'
  },
  {
    title: 'Ketepatan Waktu',
    description: 'Timeline proyek disusun realistis di awal dan dipantau ketat hingga serah terima.'
  }
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Tentang Kami"
      title="Ruang fisik, dirancang seteliti sistem digital"
      description="ASPACE Studio lahir dari keyakinan bahwa desain yang baik adalah hasil dari mendengarkan, bukan mendikte."
      compact
    />

    <section class="max-w-content mx-auto container-px py-24">
      <div class="grid md:grid-cols-2 gap-16">
        <div class="space-y-5 text-muted leading-relaxed text-[1.05rem]">
          <p>
            ASPACE Studio adalah saudara arsitektur dari <strong class="text-ink">DSpace Labs</strong>, studio
            teknologi yang merancang ruang digital. Ketika DSpace Labs membangun sistem dan antarmuka, ASPACE Studio
            membangun rumah, kantor, dan ruang yang dihuni sehari-hari.
          </p>
          <p>
            Filosofi kami sederhana: ruang yang baik tercipta dari pemahaman mendalam terhadap penghuninya —
            kebiasaan, kebutuhan, dan cara mereka bergerak dalam ruang tersebut.
          </p>
        </div>
        <div class="space-y-5 text-muted leading-relaxed text-[1.05rem]">
          <p>
            Nama <em>ASPACE</em> berasal dari bentuk segitiga yang stabil — fondasi dari hampir semua struktur
            arsitektur. Bentuk ini kami jadikan identitas visual: sederhana, kokoh, dan tidak lekang oleh tren.
          </p>
          <p>
            Kami bekerja lintas skala proyek, dari renovasi rumah tinggal hingga ruang komersial baru, selalu dengan
            standar detail yang sama.
          </p>
        </div>
      </div>
    </section>

    <section class="bg-stone border-y border-line">
      <div class="max-w-content mx-auto container-px py-24">
        <p class="eyebrow mb-4">Mengapa Memilih Kami</p>
        <h2 class="heading-lg text-3xl md:text-4xl mb-14 max-w-xl">Empat alasan klien kembali bekerja sama dengan kami</h2>
        <div class="grid sm:grid-cols-2 gap-x-10 gap-y-12">
          <div v-for="(r, i) in reasons" :key="r.title" class="border-t border-ink pt-6">
            <span class="eyebrow">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="heading-lg text-xl mt-3 mb-2">{{ r.title }}</h3>
            <p class="text-muted leading-relaxed text-sm">{{ r.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </div>
</template>
