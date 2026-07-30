<script setup>
import HeroSection from '../components/HeroSection.vue'
import ContactForm from '../components/ContactForm.vue'

const email = import.meta.env.VITE_CONTACT_EMAIL || 'hello@aspacestudio.id'
const waNumber = import.meta.env.VITE_WHATSAPP_NUMBER || ''

const info = [
  { label: 'Email', value: email, href: `mailto:${email}` },
  { label: 'WhatsApp', value: waNumber ? `+${waNumber}` : '—', href: waNumber ? `https://wa.me/${waNumber}` : null },
  { label: 'Studio', value: 'Sidoarjo, Jawa Timur, Indonesia', href: null }
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Kontak"
      title="Mari mulai obrolan tentang ruang Anda"
      description="Isi form di bawah atau hubungi kami langsung. Konsultasi desain awal selalu gratis, tanpa komitmen."
      compact
    />

    <section class="max-w-content mx-auto container-px py-20">
      <div class="grid md:grid-cols-[0.85fr_1.15fr] gap-16">
        <div>
          <h2 class="heading-lg text-xl mb-7">Informasi Kontak</h2>
          <ul class="space-y-7">
            <li v-for="i in info" :key="i.label">
              <p class="eyebrow mb-1.5">{{ i.label }}</p>
              <a v-if="i.href" :href="i.href" target="_blank" rel="noopener noreferrer" class="text-ink hover:text-muted transition-colors">
                {{ i.value }}
              </a>
              <p v-else class="text-ink">{{ i.value }}</p>
            </li>
          </ul>
        </div>

        <div class="border border-line p-8 md:p-12">
          <ContactForm />
        </div>
      </div>
    </section>
  </div>
</template>
