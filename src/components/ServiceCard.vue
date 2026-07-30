<script setup>
defineProps({
  index: { type: String, default: '01' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  description: { type: String, required: true },
  points: { type: Array, default: () => [] }
})
</script>

<template>
  <article class="group border-t border-ink pt-8">
    <div class="flex items-baseline justify-between gap-4 mb-4">
      <span class="eyebrow">{{ index }}</span>
      <span v-if="subtitle" class="font-mono text-xs uppercase tracking-[0.18em] text-muted">{{ subtitle }}</span>
    </div>
    <h3 class="heading-lg text-2xl mb-3">{{ title }}</h3>
    <p class="text-muted leading-relaxed">{{ description }}</p>
    <ul v-if="points.length" class="mt-5 space-y-2 text-sm text-ink/70">
      <li v-for="p in points" :key="p" class="flex items-start gap-2">
        <span class="mt-2 w-1 h-1 bg-ink shrink-0" />
        <span>{{ p }}</span>
      </li>
    </ul>
  </article>
</template>
