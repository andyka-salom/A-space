<script setup>
import HeroSection from '../components/HeroSection.vue'
import ServiceCard from '../components/ServiceCard.vue'
import CTASection from '../components/CTASection.vue'
import { projects } from '../assets/projects.js'

const services = [
  {
    index: '01',
    subtitle: 'Space',
    title: 'Arsitektur',
    description: 'Perancangan bangunan dari nol — konsep tata ruang yang selaras dengan cara Anda hidup dan bekerja.'
  },
  {
    index: '02',
    subtitle: 'Structure',
    title: 'Perencanaan Struktur',
    description: 'Perhitungan struktur yang aman dan efisien, memastikan setiap desain dapat dibangun dengan tepat.'
  },
  {
    index: '03',
    subtitle: 'Architecture',
    title: 'Desain Interior & Eksterior',
    description: 'Detail material, pencahayaan, dan furnitur yang menyatukan ruang dalam dan luar secara utuh.'
  }
]

const featured = projects.slice(0, 3)
</script>

<template>
  <div>
    <HeroSection
      eyebrow="ASPACE Studio — Architecture & Design"
      title="Merancang ruang untuk ditinggali, bukan sekadar dilihat"
      description="Kami merancang rumah, ruang komersial, dan interior dengan pendekatan personal — dari konsep hingga serah terima kunci."
      :image="'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop'"
      image-alt="Fasad rumah modern dengan garis arsitektur bersih di sore hari"
    >
      <template #title>
        Merancang ruang untuk ditinggali,<br class="hidden md:block" /> bukan sekadar dilihat
      </template>
      <template #actions>
        <router-link
          to="/kontak"
          class="inline-flex items-center bg-paper text-ink text-sm px-8 py-4 hover:bg-paper/85 transition-colors"
        >
          Konsultasi Desain
        </router-link>
        <router-link
          to="/portofolio"
          class="inline-flex items-center border border-paper/40 text-paper text-sm px-8 py-4 hover:border-paper/70 transition-colors"
        >
          Lihat Portofolio
        </router-link>
      </template>
    </HeroSection>

    <section class="max-w-content mx-auto container-px py-24">
      <div class="grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
        <div>
          <p class="eyebrow mb-4">Tentang Kami</p>
          <h2 class="heading-lg text-3xl md:text-4xl">Saudara arsitektur dari DSpace Labs</h2>
        </div>
        <div class="space-y-5 text-muted leading-relaxed">
          <p>
            Jika DSpace Labs merancang ruang digital, ASPACE Studio merancang ruang fisik. Kami percaya arsitektur
            yang baik lahir dari mendengarkan kebutuhan penghuninya, lalu menerjemahkannya menjadi bentuk yang
            fungsional dan bertahan lama.
          </p>
          <router-link to="/tentang" class="inline-flex items-center gap-2 text-ink hover:text-muted transition-colors border-b border-ink pb-0.5">
            Selengkapnya tentang kami →
          </router-link>
        </div>
      </div>
    </section>

    <section class="bg-stone border-y border-line">
      <div class="max-w-content mx-auto container-px py-24">
        <div class="flex items-end justify-between mb-14 gap-6 flex-wrap">
          <div>
            <p class="eyebrow mb-4">Layanan</p>
            <h2 class="heading-lg text-3xl md:text-4xl">Tiga disiplin, satu studio</h2>
          </div>
          <router-link to="/layanan" class="text-sm text-ink hover:text-muted transition-colors border-b border-ink pb-0.5">
            Lihat semua layanan →
          </router-link>
        </div>
        <div class="grid sm:grid-cols-3 gap-10">
          <ServiceCard v-for="s in services" :key="s.title" v-bind="s" />
        </div>
      </div>
    </section>

    <section class="max-w-content mx-auto container-px py-24">
      <div class="flex items-end justify-between mb-14 gap-6 flex-wrap">
        <div>
          <p class="eyebrow mb-4">Proyek Terpilih</p>
          <h2 class="heading-lg text-3xl md:text-4xl">Sebagian karya kami</h2>
        </div>
        <router-link to="/portofolio" class="text-sm text-ink hover:text-muted transition-colors border-b border-ink pb-0.5">
          Lihat semua portofolio →
        </router-link>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
        <figure v-for="p in featured" :key="p.title" class="group">
          <div class="overflow-hidden bg-stone aspect-[4/5]">
            <img
              :src="p.image"
              :alt="p.alt"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
          <figcaption class="mt-4">
            <p class="eyebrow mb-1">{{ p.category }}</p>
            <h3 class="heading-lg text-lg">{{ p.title }}</h3>
            <p class="text-sm text-muted mt-1">{{ p.location }}</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <CTASection />
  </div>
</template>
