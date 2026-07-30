<script setup>
import HeroSection from '../components/HeroSection.vue'
import ProjectGallery from '../components/ProjectGallery.vue'
import CTASection from '../components/CTASection.vue'
import { projects } from '../assets/projects.js'
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Portofolio"
      title="Proyek yang telah kami rancang"
      description="Kumpulan proyek residensial, komersial, dan interior. Foto di bawah adalah placeholder — akan diganti dokumentasi proyek nyata."
      compact
    />

    <section class="max-w-content mx-auto container-px py-20">
      <ProjectGallery :projects="projects" />
    </section>

    <CTASection title="Ingin proyek Anda menjadi karya berikutnya?" description="Ceritakan ruang yang ingin Anda wujudkan." />
  </div>
</template>
