<script setup>
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

const route = useRoute()
const siteUrl = import.meta.env.VITE_SITE_URL || 'https://aspacestudio.id'

const title = computed(() => route.meta.title || 'ASPACE Studio — Designing Physical Space')
const description = computed(
  () => route.meta.description || 'ASPACE Studio — studio arsitektur dan desain ruang.'
)
const canonical = computed(() => siteUrl.replace(/\/$/, '') + route.fullPath)

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'ASPACE Studio' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: () => siteUrl.replace(/\/$/, '') + '/og-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description }
  ],
  link: [{ rel: 'canonical', href: canonical }]
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-paper text-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2"
    >
      Lompat ke konten
    </a>
    <Navbar />
    <main id="main-content" class="flex-1">
      <router-view v-slot="{ Component, route: r }">
        <transition name="fade" mode="out-in">
          <component :is="Component" :key="r.path" />
        </transition>
      </router-view>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
