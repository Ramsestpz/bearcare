<script setup lang="ts">
defineProps<{
  text: string;
  time: string;
  sent?: boolean;
}>();
</script>

<template>
  <div class="flex max-w-lg gap-3" :class="{ 'ml-auto justify-end': sent }">
    <div
      :class="
        sent
          ? 'bg-bearcare-navy rounded-2xl rounded-tr-none text-white'
          : 'rounded-2xl rounded-tl-none border border-gray-100 bg-white'
      "
      class="p-4 shadow-sm"
    >
      <p class="text-sm">{{ text }}</p>
      <span
        class="mt-1 block text-right text-[10px]"
        :class="sent ? 'text-bearcare-cyan' : 'text-gray-400'"
      >
        {{ time }}
      </span>
    </div>
  </div>
</template>
