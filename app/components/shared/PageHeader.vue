<template>
  <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div class="flex-1">
      <h1 class="text-3xl font-bold text-bearcare-navy">{{ title }}</h1>
      <p v-if="description" class="mt-2 text-[#737885]">{{ description }}</p>
    </div>
    <div v-if="$slots.actions" class="flex items-center gap-2">
      <slot name="actions" />
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>