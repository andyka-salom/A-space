<script setup>
import { reactive, ref } from 'vue'

const projectTypes = ['Residensial', 'Komersial', 'Interior', 'Renovasi', 'Lainnya']

const form = reactive({
  name: '',
  email: '',
  projectType: projectTypes[0],
  location: '',
  message: ''
})

const status = ref('idle') // idle | sending | success | error
const errorMsg = ref('')

const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || ''
const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT || ''

function buildWaMessage() {
  const lines = [
    `Halo ASPACE Studio, saya ${form.name || '-'}.`,
    `Email: ${form.email || '-'}`,
    `Jenis proyek: ${form.projectType}`,
    `Lokasi: ${form.location || '-'}`,
    '',
    form.message || ''
  ]
  return encodeURIComponent(lines.join('\n'))
}

async function handleSubmit() {
  errorMsg.value = ''
  if (!form.name || !form.email || !form.message) {
    status.value = 'error'
    errorMsg.value = 'Nama, email, dan pesan wajib diisi.'
    return
  }

  status.value = 'sending'

  try {
    if (contactEndpoint) {
      const res = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Gagal mengirim, coba lagi.')
    }
    status.value = 'success'

    if (whatsappNumber) {
      window.open(`https://wa.me/${whatsappNumber}?text=${buildWaMessage()}`, '_blank')
    }

    form.name = ''
    form.email = ''
    form.location = ''
    form.message = ''
    form.projectType = projectTypes[0]
  } catch (err) {
    status.value = 'error'
    errorMsg.value = err.message || 'Terjadi kesalahan. Silakan coba lagi.'
  }
}
</script>

<template>
  <form class="space-y-7" novalidate @submit.prevent="handleSubmit">
    <div class="grid sm:grid-cols-2 gap-7">
      <div>
        <label for="name" class="block text-sm mb-2">Nama</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          autocomplete="name"
          required
          class="w-full border-0 border-b border-line px-0 py-2.5 text-sm focus:border-ink outline-none transition-colors bg-transparent"
          placeholder="Nama lengkap"
        />
      </div>
      <div>
        <label for="email" class="block text-sm mb-2">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          required
          class="w-full border-0 border-b border-line px-0 py-2.5 text-sm focus:border-ink outline-none transition-colors bg-transparent"
          placeholder="nama@email.com"
        />
      </div>
    </div>

    <div class="grid sm:grid-cols-2 gap-7">
      <div>
        <label for="projectType" class="block text-sm mb-2">Jenis Proyek</label>
        <select
          id="projectType"
          v-model="form.projectType"
          class="w-full border-0 border-b border-line px-0 py-2.5 text-sm focus:border-ink outline-none transition-colors bg-transparent"
        >
          <option v-for="opt in projectTypes" :key="opt" :value="opt">{{ opt }}</option>
        </select>
      </div>
      <div>
        <label for="location" class="block text-sm mb-2">Lokasi Proyek</label>
        <input
          id="location"
          v-model="form.location"
          type="text"
          class="w-full border-0 border-b border-line px-0 py-2.5 text-sm focus:border-ink outline-none transition-colors bg-transparent"
          placeholder="Kota / Kabupaten"
        />
      </div>
    </div>

    <div>
      <label for="message" class="block text-sm mb-2">Pesan</label>
      <textarea
        id="message"
        v-model="form.message"
        required
        rows="5"
        class="w-full border border-line px-4 py-3 text-sm focus:border-ink outline-none transition-colors resize-none"
        placeholder="Ceritakan singkat kebutuhan ruang Anda..."
      />
    </div>

    <p v-if="status === 'error'" role="alert" class="text-sm text-red-600">{{ errorMsg }}</p>
    <p v-if="status === 'success'" role="status" class="text-sm text-ink">
      Terima kasih! Pesan terkirim. Kami akan membalas secepatnya.
    </p>

    <button
      type="submit"
      :disabled="status === 'sending'"
      class="inline-flex items-center justify-center bg-ink text-paper text-sm px-8 py-4 hover:bg-ink/85 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ status === 'sending' ? 'Mengirim...' : 'Kirim Pesan' }}
    </button>
  </form>
</template>
