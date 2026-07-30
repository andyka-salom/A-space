<script setup>
defineProps({
  variant: { type: String, default: 'dark' },
  showWordmark: { type: Boolean, default: true },
  size: { type: Number, default: 30 }
})
</script>

<template>
  <div class="flex items-center gap-3 select-none">
    <svg :width="size" :height="size" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M32 12 L50 46 H42.5 L32 26.5 L21.5 46 H14 Z"
        :fill="variant === 'dark' ? '#0A0A0A' : '#FFFFFF'"
      />
      <rect x="27.5" y="36" width="9" height="4" :fill="variant === 'dark' ? '#FFFFFF' : '#0A0A0A'" />
    </svg>
    <span
      v-if="showWordmark"
      class="font-display font-medium tracking-tight text-[1.1rem]"
      :class="variant === 'dark' ? 'text-ink' : 'text-paper'"
    >
      ASPACE <span class="font-normal italic">Studio</span>
    </span>
  </div>
</template>
