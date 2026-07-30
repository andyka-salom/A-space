<script setup>
defineProps({
  number: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  isLast: { type: Boolean, default: false }
})
</script>

<template>
  <div class="relative flex gap-6 md:gap-10">
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 rounded-full border border-ink flex items-center justify-center font-mono text-sm shrink-0">
        {{ number }}
      </div>
      <div v-if="!isLast" class="w-px flex-1 bg-line mt-2" aria-hidden="true" />
    </div>
    <div class="pb-16">
      <h3 class="heading-lg text-2xl mb-2">{{ title }}</h3>
      <p class="text-muted leading-relaxed max-w-lg">{{ description }}</p>
    </div>
  </div>
</template>
