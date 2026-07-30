<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  imageAlt: { type: String, default: '' },
  compact: { type: Boolean, default: false },
  dark: { type: Boolean, default: false }
})
</script>

<template>
  <section class="relative overflow-hidden" :class="dark ? 'bg-ink text-paper' : 'border-b border-line'">
    <img
      v-if="image"
      :src="image"
      :alt="imageAlt"
      class="absolute inset-0 w-full h-full object-cover"
      :class="dark ? 'opacity-40' : ''"
      loading="eager"
      fetchpriority="high"
    />
    <div v-if="image" class="absolute inset-0 bg-ink/55" aria-hidden="true" />

    <div
      class="relative max-w-content mx-auto container-px"
      :class="[compact ? 'py-20 md:py-28' : 'py-28 md:py-44', image ? 'text-paper' : '']"
    >
      <p v-if="eyebrow" class="eyebrow mb-6 animate-fadeUp" :class="image ? '!text-paper/70' : ''">{{ eyebrow }}</p>
      <h1
        class="heading-xl animate-fadeUp"
        :class="compact ? 'text-4xl md:text-5xl' : 'text-5xl md:text-7xl'"
        style="animation-delay:.08s"
      >
        <slot name="title">{{ title }}</slot>
      </h1>
      <p
        v-if="description"
        class="mt-7 text-lg max-w-2xl leading-relaxed animate-fadeUp"
        :class="image ? 'text-paper/80' : 'text-muted'"
        style="animation-delay:.16s"
      >
        {{ description }}
      </p>
      <div class="mt-10 flex flex-wrap gap-4 animate-fadeUp" style="animation-delay:.24s">
        <slot name="actions" />
      </div>
    </div>
  </section>
</template>
