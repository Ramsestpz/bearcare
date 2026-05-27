<script setup lang="ts">
defineProps<{
  label: string;
  value?: string | number;
  trend?: string;
  trendColor?: string;
}>();
</script>

<template>
  <div class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
    <h3 class="text-sm font-medium text-[#737885]">{{ label }}</h3>
    <p class="text-bearcare-navy mt-2 text-3xl font-bold">
      {{ value }}
      <span v-if="trend" :class="trendColor" class="text-xs font-medium">{{ trend }}</span>
    </p>
  </div>
</template>
