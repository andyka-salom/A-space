<script setup>
import LogoMark from './LogoMark.vue'

const year = new Date().getFullYear()

const nav = [
  { to: '/tentang', label: 'Tentang' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/proses', label: 'Proses Kerja' },
  { to: '/portofolio', label: 'Portofolio' },
  { to: '/kontak', label: 'Kontak' }
]

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/aspacestudio' },
  { label: 'Pinterest', href: 'https://pinterest.com/aspacestudio' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/aspacestudio' }
]
</script>

<template>
  <footer class="bg-ink text-paper">
    <div class="max-w-content mx-auto container-px py-20 grid gap-14 md:grid-cols-[1.3fr_1fr_1fr]">
      <div>
        <LogoMark variant="light" />
        <p class="mt-5 text-sm text-paper/55 max-w-xs leading-relaxed">
          Designing Physical Space. Saudara arsitektur dari
          <span class="text-paper/80">DSpace Labs</span>, merancang ruang fisik seteliti sistem digital.
        </p>
      </div>

      <div>
        <h2 class="eyebrow !text-paper/50 mb-5">Navigasi</h2>
        <ul class="space-y-3 text-sm">
          <li v-for="item in nav" :key="item.to">
            <router-link :to="item.to" class="text-paper/65 hover:text-paper transition-colors">
              {{ item.label }}
            </router-link>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="eyebrow !text-paper/50 mb-5">Terhubung</h2>
        <ul class="space-y-3 text-sm">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener noreferrer" class="text-paper/65 hover:text-paper transition-colors">
              {{ s.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-paper/10">
      <div class="max-w-content mx-auto container-px py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-paper/45">
        <p>© {{ year }} ASPACE Studio. Seluruh hak cipta dilindungi.</p>
        <p>Bagian dari keluarga <span class="text-paper/65">DSpace Labs</span></p>
      </div>
    </div>
  </footer>
</template>
