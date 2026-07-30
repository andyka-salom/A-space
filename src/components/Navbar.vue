<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'

const open = ref(false)
const route = useRoute()

const links = [
  { to: '/tentang', label: 'Tentang' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/proses', label: 'Proses' },
  { to: '/portofolio', label: 'Portofolio' }
]

watch(
  () => route.fullPath,
  () => (open.value = false)
)
</script>

<template>
  <header class="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-line">
    <nav class="max-w-content mx-auto container-px h-20 flex items-center justify-between" aria-label="Navigasi utama">
      <router-link to="/" class="shrink-0" aria-label="ASPACE Studio — Beranda">
        <LogoMark />
      </router-link>

      <ul class="hidden md:flex items-center gap-10 text-sm">
        <li v-for="link in links" :key="link.to">
          <router-link
            :to="link.to"
            class="text-ink/60 hover:text-ink transition-colors tracking-wide"
            active-class="!text-ink"
          >
            {{ link.label }}
          </router-link>
        </li>
      </ul>

      <router-link
        to="/kontak"
        class="hidden md:inline-flex items-center border border-ink text-ink text-sm px-6 py-2.5 hover:bg-ink hover:text-paper transition-colors"
      >
        Konsultasi Desain
      </router-link>

      <button
        type="button"
        class="md:hidden inline-flex flex-col justify-center items-center w-10 h-10 gap-1.5"
        :aria-expanded="open"
        aria-label="Buka menu navigasi"
        @click="open = !open"
      >
        <span class="block w-6 h-[1.5px] bg-ink transition-transform" :class="open && 'translate-y-[7px] rotate-45'" />
        <span class="block w-6 h-[1.5px] bg-ink transition-opacity" :class="open && 'opacity-0'" />
        <span class="block w-6 h-[1.5px] bg-ink transition-transform" :class="open && '-translate-y-[7px] -rotate-45'" />
      </button>
    </nav>

    <transition name="slide">
      <div v-if="open" class="md:hidden border-t border-line bg-paper">
        <ul class="flex flex-col px-6 py-4 gap-1 text-base">
          <li v-for="link in links" :key="link.to">
            <router-link :to="link.to" class="block py-3 text-ink/80" active-class="!text-ink font-medium">
              {{ link.label }}
            </router-link>
          </li>
          <li class="pt-3">
            <router-link to="/kontak" class="block text-center border border-ink px-5 py-3">
              Konsultasi Desain
            </router-link>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
