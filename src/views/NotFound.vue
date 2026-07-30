<script setup></script>

<template>
  <section class="max-w-content mx-auto container-px py-32 text-center">
    <p class="eyebrow mb-4">404</p>
    <h1 class="heading-xl text-4xl md:text-5xl mb-5">Halaman tidak ditemukan</h1>
    <p class="text-muted mb-10 max-w-md mx-auto">
      Ruang yang Anda cari mungkin sudah dipindahkan atau belum ada.
    </p>
    <router-link
      to="/"
      class="inline-flex items-center bg-ink text-paper text-sm px-8 py-4 hover:bg-ink/85 transition-colors"
    >
      Kembali ke Beranda
    </router-link>
  </section>
</template>
