<script setup lang="ts">
defineProps<{
  name: string;
  lastMessage: string;
  initials: string;
  active?: boolean;
  online?: boolean;
}>();
</script>

<template>
  <div
    class="flex cursor-pointer items-center gap-3 p-4 transition-colors"
    :class="{
      'bg-bearcare-cyan/10 border-bearcare-cyan border-l-4': active,
      'hover:bg-gray-50': !active,
    }"
  >
    <div
      class="bg-bearcare-navy flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
    >
      {{ initials }}
    </div>
    <div class="min-w-0 flex-1">
      <h4 class="text-bearcare-navy truncate text-sm font-bold">{{ name }}</h4>
      <p class="truncate text-xs" :class="active ? 'text-bearcare-slate' : 'text-gray-400'">
        {{ lastMessage }}
      </p>
    </div>
  </div>
</template>
