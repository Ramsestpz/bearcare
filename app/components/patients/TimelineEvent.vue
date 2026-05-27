<script setup lang="ts">
import type { TimelineEvent } from '~/composables/usePatientDetail';

defineProps<{
  event: TimelineEvent;
}>();
</script>

<template>
  <div class="relative pl-6 sm:pl-8">
    <div
      class="absolute top-1.5 -left-2.25 h-4 w-4 rounded-full shadow-sm ring-4 ring-white"
      :class="event.type === 'appointment' ? 'bg-bearcare-cyan' : 'bg-blue-500'"
    ></div>

    <div
      class="rounded-2xl border p-5 transition-all"
      :class="
        event.type === 'appointment'
          ? 'hover:border-bearcare-cyan/30 border-gray-100 bg-zinc-50'
          : 'border-blue-100/50 bg-blue-50/50'
      "
    >
      <div class="mb-2 flex items-start justify-between">
        <span
          class="rounded-md px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase"
          :class="
            event.type === 'appointment'
              ? 'text-bearcare-cyan bg-bearcare-cyan/10'
              : 'bg-blue-100 text-blue-600'
          "
        >
          {{ event.status }}
        </span>
        <span class="text-xs font-medium text-gray-400">{{ event.timestamp }}</span>
      </div>

      <h4 class="text-bearcare-navy mb-2 text-lg font-bold">{{ event.title }}</h4>

      <p v-if="event.description" class="text-sm leading-relaxed text-[#737885]">
        {{ event.description }}
      </p>

      <div
        v-if="event.metadata"
        class="mt-3 grid grid-cols-2 gap-4 rounded-xl border border-blue-50 bg-white p-4 text-sm text-[#737885]"
      >
        <div v-if="event.metadata.dose">
          <span class="mb-1 block text-xs font-semibold text-gray-400">Dosis</span>
          {{ event.metadata.dose }}
        </div>
        <div v-if="event.metadata.duration">
          <span class="mb-1 block text-xs font-semibold text-gray-400">Duración</span>
          {{ event.metadata.duration }}
        </div>
      </div>
    </div>
  </div>
</template>
