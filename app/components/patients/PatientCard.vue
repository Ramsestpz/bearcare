<script setup lang="ts">
import type { Patient } from '~/composables/usePatients';

defineProps<{
  patient: Patient;
}>();

const { getInitials } = useUtils();
</script>

<template>
  <NuxtLink
    :to="`/patients/${patient.id}`"
    class="hover:border-bearcare-cyan/50 relative block rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-colors"
  >
    <div
      class="absolute top-4 right-4 h-3 w-3 rounded-full"
      :class="patient.status === 'stable' ? 'bg-green-400' : 'bg-orange-400'"
    ></div>

    <div class="mb-4 flex items-center gap-4">
      <div
        class="flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold"
        :class="
          patient.status === 'stable'
            ? 'bg-bearcare-cyan/20 text-bearcare-cyan'
            : 'bg-bearcare-navy/10 text-bearcare-navy'
        "
      >
        {{ getInitials(patient.name) }}
      </div>
      <div>
        <h3 class="text-bearcare-navy text-lg font-bold">{{ patient.name }}</h3>
        <p class="text-sm text-[#737885]">Exp: {{ patient.fileNumber }}</p>
      </div>
    </div>

    <div class="flex items-center justify-between border-t border-gray-50 pt-4">
      <span class="text-bearcare-slate rounded bg-zinc-100 px-2 py-1 text-xs font-semibold">
        {{ patient.age }} años • {{ patient.bloodType }}
      </span>
      <span class="text-bearcare-cyan text-sm font-bold transition-colors">
        Ver expediente &rarr;
      </span>
    </div>
  </NuxtLink>
</template>
‰
