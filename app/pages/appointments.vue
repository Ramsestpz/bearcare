<template>
  <div class="mx-auto max-w-6xl pb-12">
    <PageHeader
      title="Agenda Médica"
      description="Control de horarios, consultas y disponibilidad diaria."
    >
      <template #actions>
        <button
          @click="showForm = true"
          class="bg-bearcare-cyan text-bearcare-navy shrink-0 rounded-xl px-6 py-3 font-bold shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/30"
        >
          + Agendar Cita
        </button>
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-8">
      <div class="lg:col-span-8">
        <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 class="text-bearcare-navy mb-6 text-xl font-bold">Citas programadas</h2>

          <div v-if="pending" class="py-8 text-center text-sm text-[#737885]">
            Cargando citas...
          </div>
          <div v-else-if="appointments && appointments.length > 0" class="space-y-4">
            <AppointmentCard
              v-for="(appointment, i) in appointments"
              :key="appointment.id ?? i"
              :patient-name="appointment.patientName"
              :time="appointment.time"
              :reason="appointment.reason"
              :initials="appointment.initials ?? ''"
              :status="appointment.status as any"
              :patient-id="appointment.patientId"
              :loading="loadingId === appointment.id"
              show-actions
              @complete="handleComplete(appointment.id)"
              @cancel="handleCancel(appointment.id)"
            />
          </div>
          <div v-else class="py-12 text-center text-sm font-medium text-[#737885]">
            No hay citas programadas.
          </div>
        </div>
      </div>
    </div>

    <ClientOnly>
      <Teleport to="body">
        <Transition name="fade">
          <div
            v-if="showForm"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            @click.self="closeForm"
          >
            <div class="mx-4 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <h3 class="text-bearcare-navy mb-5 text-xl font-bold">Nueva Cita</h3>

              <p
                v-if="formError"
                class="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-2 text-sm font-medium text-red-600"
              >
                {{ formError }}
              </p>

              <div class="space-y-4">
                <div>
                  <label class="text-bearcare-navy mb-1 block text-sm font-bold">
                    Paciente
                    <span class="text-red-500">*</span>
                  </label>
                  <select
                    v-model="form.patientId"
                    class="focus:ring-bearcare-cyan w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:outline-none"
                  >
                    <option value="" disabled>Selecciona un paciente</option>
                    <option v-for="p in patients" :key="p.id" :value="p.id">{{ p.name }}</option>
                  </select>
                </div>

                <div>
                  <label class="text-bearcare-navy mb-1 block text-sm font-bold">
                    Fecha y hora
                    <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="form.scheduledAt"
                    type="datetime-local"
                    class="focus:ring-bearcare-cyan w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:outline-none"
                  />
                </div>

                <div>
                  <label class="text-bearcare-navy mb-1 block text-sm font-bold">Motivo</label>
                  <textarea
                    v-model="form.reason"
                    rows="3"
                    placeholder="Describe el motivo de la consulta..."
                    class="focus:ring-bearcare-cyan w-full resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:outline-none"
                  />
                </div>
              </div>

              <div class="mt-6 flex justify-end gap-3">
                <button
                  @click="closeForm"
                  class="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-700"
                >
                  Cancelar
                </button>
                <button
                  @click="handleCreate"
                  :disabled="formLoading"
                  class="bg-bearcare-cyan text-bearcare-navy rounded-xl px-6 py-2 text-sm font-bold shadow transition-all hover:shadow-cyan-500/30 disabled:opacity-50"
                >
                  {{ formLoading ? 'Guardando...' : 'Agendar' }}
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

const { appointments, pending, refresh, markAsCompleted, cancelAppointment } = useAppointments();
const { patients } = usePatients();

const showForm = ref(false);
const formLoading = ref(false);
const formError = ref('');
const loadingId = ref<string | null>(null);

const form = ref({
  patientId: '',
  scheduledAt: '',
  reason: '',
});

const handleComplete = async (id: string) => {
  loadingId.value = id;
  try {
    await markAsCompleted(id);
  } finally {
    loadingId.value = null;
  }
};

const handleCancel = async (id: string) => {
  loadingId.value = id;
  try {
    await cancelAppointment(id);
  } finally {
    loadingId.value = null;
  }
};

const closeForm = () => {
  showForm.value = false;
  formError.value = '';
  form.value = { patientId: '', scheduledAt: '', reason: '' };
};

const handleCreate = async () => {
  formError.value = '';
  if (!form.value.patientId || !form.value.scheduledAt) {
    formError.value = 'Paciente y fecha/hora son obligatorios.';
    return;
  }
  formLoading.value = true;
  try {
    await $fetch('/api/appointments/create', {
      method: 'POST',
      body: {
        patientId: form.value.patientId,
        scheduledAt: form.value.scheduledAt,
        reason: form.value.reason || null,
      },
    });
    await refresh();
    closeForm();
  } catch (e: any) {
    formError.value = e?.data?.message || e?.message || 'Error al agendar la cita.';
  } finally {
    formLoading.value = false;
  }
};
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
