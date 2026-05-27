<script setup lang="ts">
defineProps<{
  percentage: number;
  color?: string;
}>();
</script>

<template>
  <div class="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
    <div
      class="h-full rounded-full"
      :class="color || 'bg-bearcare-cyan'"
      :style="{ width: `${percentage}%` }"
    ></div>
  </div>
</template>
