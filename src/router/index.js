import { createRouter, createWebHistory } from 'vue-router'
import { trackPageView } from '../composables/useAnalytics'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
    meta: {
      title: 'ASPACE Studio — Designing Physical Space',
      description:
        'ASPACE Studio merancang ruang tinggal, komersial, dan interior dengan pendekatan presisi, personal, dan tepat waktu.'
    }
  },
  {
    path: '/tentang',
    name: 'about',
    component: () => import('../views/About.vue'),
    meta: {
      title: 'Tentang Kami — ASPACE Studio',
      description:
        'Kenali ASPACE Studio, saudara arsitektur dari DSpace Labs. Kami merancang ruang fisik seteliti sistem digital.'
    }
  },
  {
    path: '/layanan',
    name: 'services',
    component: () => import('../views/Services.vue'),
    meta: {
      title: 'Layanan — ASPACE Studio',
      description: 'Arsitektur, perencanaan struktur, hingga desain interior & eksterior dalam satu studio.'
    }
  },
  {
    path: '/proses',
    name: 'process',
    component: () => import('../views/Process.vue'),
    meta: {
      title: 'Proses Kerja — ASPACE Studio',
      description: 'Konsultasi, konsep desain, perencanaan teknis, konstruksi, hingga serah terima — alur kerja kami.'
    }
  },
  {
    path: '/portofolio',
    name: 'portfolio',
    component: () => import('../views/Portfolio.vue'),
    meta: {
      title: 'Portofolio Proyek — ASPACE Studio',
      description: 'Kumpulan proyek residensial, komersial, dan interior yang telah kami rancang.'
    }
  },
  {
    path: '/kontak',
    name: 'contact',
    component: () => import('../views/Contact.vue'),
    meta: {
      title: 'Kontak — ASPACE Studio',
      description: 'Ceritakan proyek ruang Anda. Konsultasi desain awal gratis dengan tim ASPACE Studio.'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFound.vue'),
    meta: { title: 'Halaman Tidak Ditemukan — ASPACE Studio', description: 'Halaman yang Anda cari tidak tersedia.' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  trackPageView(to.fullPath, to.meta?.title)
})

export default router
