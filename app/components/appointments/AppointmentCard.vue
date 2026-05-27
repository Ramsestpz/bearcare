<script setup lang="ts">
const props = defineProps<{
  patientName: string;
  time: string;
  reason: string;
  initials: string;
  status?: 'pending' | 'completed' | 'cancelled';
  showProfileButton?: boolean;
  patientId?: string;
  loading?: boolean;
  showActions?: boolean;
}>();

defineEmits<{
  complete: [];
  cancel: [];
}>();

const STATUS_BADGE: Record<string, string> = {
  completed: 'border-green-100 bg-green-50 text-green-600',
  pending:   'border-yellow-100 bg-yellow-50 text-yellow-600',
  cancelled: 'border-red-100 bg-red-50 text-red-600',
};

const STATUS_LABEL: Record<string, string> = {
  completed: 'Completada',
  pending:   'Pendiente',
  cancelled: 'Cancelada',
};

const badgeClass = computed(() =>
  STATUS_BADGE[props.status ?? ''] ?? 'border-gray-100 bg-gray-50 text-gray-600'
);
const statusLabel = computed(() =>
  STATUS_LABEL[props.status ?? ''] ?? props.status ?? ''
);
</script>

<template>
  <div
    class="hover:border-bearcare-cyan/30 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-zinc-50 p-4 transition-all sm:flex-row sm:items-center sm:p-5"
  >
    <div class="bg-bearcare-navy flex min-w-20 items-center justify-center rounded-xl px-4 py-3 text-white">
      <div class="text-center">
        <p class="text-bearcare-cyan text-sm font-bold">{{ time }}</p>
        <p class="text-[10px] font-medium tracking-widest opacity-80">AM</p>
      </div>
    </div>

    <div class="flex-1">
      <h4 class="text-bearcare-navy text-lg font-bold">{{ patientName }}</h4>
      <p class="mt-0.5 text-sm text-[#737885]">{{ reason }}</p>
    </div>

    <span
      v-if="status"
      :class="badgeClass"
      class="self-start rounded-lg border px-3 py-1.5 text-xs font-bold sm:self-auto"
    >
      {{ statusLabel }}
    </span>

    <div class="flex flex-wrap items-center gap-2">
      <NuxtLink
        v-if="(showProfileButton || showActions) && patientId"
        :to="`/patients/${patientId}`"
        class="text-bearcare-navy rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-bold shadow-sm transition-colors hover:bg-zinc-50"
      >
        Ver perfil
      </NuxtLink>
      <button
        v-else-if="showProfileButton && !patientId"
        disabled
        class="text-bearcare-navy rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-bold shadow-sm opacity-50 cursor-not-allowed"
      >
        Ver perfil
      </button>

      <button
        v-if="showActions && status === 'pending'"
        :disabled="loading"
        @click="$emit('complete')"
        class="rounded-lg border border-green-100 bg-green-50 px-3 py-2 text-xs font-bold text-green-700 transition-colors hover:bg-green-100 disabled:opacity-50"
      >
        {{ loading ? '...' : '✓ Completada' }}
      </button>

      <button
        v-if="showActions && status === 'pending'"
        :disabled="loading"
        @click="$emit('cancel')"
        class="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
      >
        Cancelar
      </button>
    </div>
  </div>
</template>
