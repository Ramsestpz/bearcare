<script setup lang="ts">
import type { PatientData } from '~/composables/usePatientDetail';

defineProps<{
  patient: PatientData;
}>();

defineEmits(['add-note', 'add-appointment']);

const { getInitials } = useUtils();
</script>

<template>
  <div
    class="bg-bearcare-navy flex flex-col items-start justify-between gap-6 rounded-3xl p-6 text-white shadow-xl sm:flex-row sm:items-center sm:p-8"
  >
    <div class="flex items-center gap-5 sm:gap-6">
      <div
        class="border-bearcare-cyan flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[3px] bg-white/10 text-3xl font-bold shadow-inner sm:h-24 sm:w-24 sm:text-4xl"
      >
        {{ getInitials(patient.name) }}
      </div>
      <div>
        <h1 class="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">
          {{ patient.name }}
        </h1>
        <div class="flex flex-wrap gap-3 text-xs font-medium text-white/80 sm:gap-4 sm:text-sm">
          <span class="rounded-full bg-white/10 px-3 py-1">Edad: {{ patient.age }} años</span>
          <span class="rounded-full bg-white/10 px-3 py-1">Sangre: {{ patient.bloodType }}</span>
          <span class="rounded-full bg-white/10 px-3 py-1">Tel: {{ patient.phone }}</span>
        </div>
      </div>
    </div>
    <div class="flex w-full gap-3 sm:w-auto">
      <button
        @click="$emit('add-note')"
        class="flex-1 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/20 sm:flex-none"
      >
        + Nota
      </button>
      <button
        @click="$emit('add-appointment')"
        class="bg-bearcare-cyan text-bearcare-navy flex-1 rounded-xl px-5 py-2.5 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/30 sm:flex-none"
      >
        + Cita
      </button>
    </div>
  </div>
</template>
