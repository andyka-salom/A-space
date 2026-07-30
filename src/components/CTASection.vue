<script setup>
defineProps({
  title: { type: String, default: 'Punya ruang yang ingin dirancang?' },
  description: {
    type: String,
    default: 'Ceritakan kebutuhan proyek Anda, tim kami akan membalas dalam 1x24 jam kerja.'
  }
})
</script>

<template>
  <section class="bg-ink text-paper">
    <div class="max-w-content mx-auto container-px py-24 md:py-28 text-center">
      <h2 class="heading-lg text-3xl md:text-5xl max-w-2xl mx-auto">{{ title }}</h2>
      <p class="mt-5 text-paper/60 max-w-lg mx-auto leading-relaxed">{{ description }}</p>
      <div class="mt-10 flex flex-wrap justify-center gap-4">
        <router-link
          to="/kontak"
          class="inline-flex items-center bg-paper text-ink text-sm px-8 py-4 hover:bg-paper/85 transition-colors"
        >
          Konsultasi Desain
        </router-link>
        <router-link
          to="/portofolio"
          class="inline-flex items-center border border-paper/30 text-paper text-sm px-8 py-4 hover:border-paper/60 transition-colors"
        >
          Lihat Portofolio
        </router-link>
      </div>
    </div>
  </section>
</template>
