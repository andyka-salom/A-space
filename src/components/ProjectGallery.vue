<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  projects: { type: Array, required: true }
})

const categories = computed(() => {
  const unique = [...new Set(props.projects.map((p) => p.category))]
  return ['Semua', ...unique]
})

const active = ref('Semua')

const filtered = computed(() =>
  active.value === 'Semua' ? props.projects : props.projects.filter((p) => p.category === active.value)
)
</script>

<template>
  <div>
    <div class="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter kategori proyek">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        role="tab"
        :aria-selected="active === cat"
        class="text-sm px-5 py-2.5 border transition-colors"
        :class="active === cat ? 'bg-ink text-paper border-ink' : 'border-line text-muted hover:border-ink hover:text-ink'"
        @click="active = cat"
      >
        {{ cat }}
      </button>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
      <figure v-for="p in filtered" :key="p.title + p.category" class="group">
        <div class="overflow-hidden bg-stone aspect-[4/5]">
          <img
            :src="p.image"
            :alt="p.alt"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </div>
        <figcaption class="mt-4">
          <p class="eyebrow mb-1">{{ p.category }}</p>
          <h3 class="heading-lg text-lg">{{ p.title }}</h3>
          <p class="text-sm text-muted mt-1">{{ p.location }}</p>
        </figcaption>
      </figure>
    </div>
  </div>
</template>
