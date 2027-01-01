'use client'

import { useState } from 'react'
import { site } from '@/lib/site'

const projectTypes = ['Residensial', 'Komersial', 'Interior', 'Renovasi', 'Lainnya']
const emptyForm = { name: '', email: '', projectType: projectTypes[0], location: '', message: '' }

const fieldClass =
  'w-full border-0 border-b border-line px-0 py-2.5 text-sm focus:border-ink outline-none transition-colors bg-transparent'

function buildWaMessage(form) {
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

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorMsg('')
    if (!form.name || !form.email || !form.message) {
      setStatus('error')
      setErrorMsg('Nama, email, dan pesan wajib diisi.')
      return
    }

    // Tanpa tujuan pengiriman, jangan mengaku pesan terkirim.
    if (!site.contactEndpoint && !site.whatsapp) {
      setStatus('error')
      setErrorMsg(`Form belum bisa mengirim pesan. Silakan hubungi kami lewat ${site.email}.`)
      return
    }

    setStatus('sending')

    try {
      if (site.contactEndpoint) {
        const res = await fetch(site.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        })
        if (!res.ok) throw new Error('Gagal mengirim, coba lagi.')
      }
      setStatus('success')

      if (site.whatsapp) {
        window.open(`https://wa.me/${site.whatsapp}?text=${buildWaMessage(form)}`, '_blank')
      }

      setForm(emptyForm)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Terjadi kesalahan. Silakan coba lagi.')
    }
  }

  return (
    <form className="space-y-7" noValidate onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-7">
        <div>
          <label htmlFor="name" className="block text-sm mb-2">
            Nama
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            autoComplete="name"
            required
            className={fieldClass}
            placeholder="Nama lengkap"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            autoComplete="email"
            required
            className={fieldClass}
            placeholder="nama@email.com"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-7">
        <div>
          <label htmlFor="projectType" className="block text-sm mb-2">
            Jenis Proyek
          </label>
          <select
            id="projectType"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            className={fieldClass}
          >
            {projectTypes.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="location" className="block text-sm mb-2">
            Lokasi Proyek
          </label>
          <input
            id="location"
            name="location"
            value={form.location}
            onChange={handleChange}
            type="text"
            className={fieldClass}
            placeholder="Kota / Kabupaten"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm mb-2">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full border border-line px-4 py-3 text-sm focus:border-ink outline-none transition-colors resize-none"
          placeholder="Ceritakan singkat kebutuhan ruang Anda..."
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-600">
          {errorMsg}
        </p>
      )}
      {status === 'success' && (
        <p role="status" className="text-sm text-ink">
          Terima kasih! Pesan terkirim. Kami akan membalas secepatnya.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center bg-ink text-paper text-sm px-8 py-4 hover:bg-ink/85 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}
      </button>
    </form>
  )
}
