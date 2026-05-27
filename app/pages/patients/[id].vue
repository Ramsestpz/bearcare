<template>
  <div class="mx-auto max-w-5xl pb-12">
    <NuxtLink
      to="/patients"
      class="hover:text-bearcare-cyan mb-6 inline-flex items-center text-sm font-semibold text-[#737885] transition-colors"
    >
      <span class="mr-2">&larr;</span>
      Volver al directorio
    </NuxtLink>

    <div v-if="pending" class="text-bearcare-slate py-12 text-center font-medium">
      Cargando expediente clínico...
    </div>

    <div v-else-if="profile" class="space-y-8">
      <PatientBanner
        :patient="profile.patient"
        @add-note="showNoteForm = true"
        @add-appointment="showAppointmentForm = true"
      />

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="space-y-6 lg:col-span-4">
          <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 class="text-bearcare-navy mb-4 flex items-center gap-2 font-bold">
              <span class="h-2 w-2 rounded-full bg-red-400"></span>
              Alergias
            </h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="allergy in profile.patient.allergies"
                :key="allergy"
                class="rounded-lg border border-red-100 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600"
              >
                {{ allergy }}
              </span>
              <span v-if="!profile.patient.allergies.length" class="text-sm text-[#737885]">Sin alergias registradas</span>
            </div>
          </div>

          <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 class="text-bearcare-navy mb-4 flex items-center gap-2 font-bold">
              <span class="bg-bearcare-cyan h-2 w-2 rounded-full"></span>
              Archivos
            </h3>
            <ul class="space-y-3 text-sm font-medium">
              <li
                v-for="file in profile.patient.files"
                :key="file"
                class="text-bearcare-slate hover:text-bearcare-cyan flex cursor-pointer items-center gap-3 rounded-xl p-2 transition-colors hover:bg-zinc-50"
              >
                <span class="text-xl">📄</span>
                {{ file }}
              </li>
              <li v-if="!profile.patient.files.length" class="text-sm text-[#737885]">Sin archivos adjuntos</li>
            </ul>
          </div>
        </div>

        <div class="lg:col-span-8">
          <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div class="mb-8 flex items-center justify-between border-b border-gray-50 pb-4">
              <h2 class="text-bearcare-navy text-xl font-bold">Historial Clínico</h2>
              <button
                @click="showNoteForm = true"
                class="text-bearcare-cyan hover:bg-bearcare-cyan/10 rounded-lg px-4 py-2 text-sm font-bold transition-colors"
              >
                + Agregar Nota
              </button>
            </div>

            <div v-if="profile.timeline.length > 0" class="border-bearcare-cyan/30 relative ml-3 space-y-8 border-l-2 pb-4 sm:ml-4">
              <TimelineEvent v-for="event in profile.timeline" :key="event.id" :event="event" />
            </div>
            <p v-else class="py-8 text-center text-sm text-[#737885]">No hay notas en el historial clínico.</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-bearcare-slate py-12 text-center font-medium">
      No se pudo cargar la información del expediente clínico.
    </div>

    <ClientOnly>
      <Teleport to="body">
        <Transition name="fade">
          <div
            v-if="showNoteForm"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            @click.self="closeNoteForm"
          >
            <div class="w-full max-w-md mx-4 rounded-2xl bg-white p-6 shadow-xl">
              <h3 class="text-bearcare-navy mb-5 text-xl font-bold">Agregar Nota Clínica</h3>

              <p v-if="noteError" class="mb-4 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-600 border border-red-100">
                {{ noteError }}
              </p>

              <div class="space-y-4">
                <div>
                  <label class="mb-1 block text-sm font-bold text-bearcare-navy">
                    Título <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="noteForm.title"
                    type="text"
                    placeholder="Ej: Consulta de seguimiento"
                    class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-bearcare-cyan"
                  />
                </div>
                <div>
                  <label class="mb-1 block text-sm font-bold text-bearcare-navy">Tipo</label>
                  <select
                    v-model="noteForm.type"
                    class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-bearcare-cyan"
                  >
                    <option value="note">Nota</option>
                    <option value="consultation">Consulta</option>
                    <option value="prescription">Prescripción</option>
                    <option value="lab">Laboratorio</option>
                  </select>
                </div>
                <div>
                  <label class="mb-1 block text-sm font-bold text-bearcare-navy">Descripción</label>
                  <textarea
                    v-model="noteForm.description"
                    rows="4"
                    placeholder="Describe los hallazgos, diagnóstico o indicaciones..."
                    class="w-full resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-bearcare-cyan"
                  />
                </div>
              </div>

              <div class="mt-6 flex justify-end gap-3">
                <button @click="closeNoteForm" class="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-700">
                  Cancelar
                </button>
                <button
                  @click="handleSaveNote"
                  :disabled="noteLoading"
                  class="bg-bearcare-cyan text-bearcare-navy rounded-xl px-6 py-2 text-sm font-bold shadow transition-all hover:shadow-cyan-500/30 disabled:opacity-50"
                >
                  {{ noteLoading ? 'Guardando...' : 'Guardar Nota' }}
                </button>
              </div>
            </div>
          </div>
        </Transition>

        <Transition name="fade">
          <div
            v-if="showAppointmentForm"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            @click.self="closeAppointmentForm"
          >
            <div class="w-full max-w-md mx-4 rounded-2xl bg-white p-6 shadow-xl">
              <h3 class="text-bearcare-navy mb-5 text-xl font-bold">Nueva Cita</h3>

              <p v-if="apptError" class="mb-4 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-600 border border-red-100">
                {{ apptError }}
              </p>

              <div class="space-y-4">
                <div>
                  <label class="mb-1 block text-sm font-bold text-bearcare-navy">Paciente</label>
                  <p v-if="profile" class="rounded-xl border border-gray-100 bg-zinc-50 px-3 py-2 text-sm font-medium text-bearcare-navy">
                    {{ profile.patient.name }}
                  </p>
                </div>
                <div>
                  <label class="mb-1 block text-sm font-bold text-bearcare-navy">
                    Fecha y hora <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="apptForm.scheduledAt"
                    type="datetime-local"
                    class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-bearcare-cyan"
                  />
                </div>
                <div>
                  <label class="mb-1 block text-sm font-bold text-bearcare-navy">Motivo</label>
                  <textarea
                    v-model="apptForm.reason"
                    rows="3"
                    placeholder="Motivo de la consulta..."
                    class="w-full resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-bearcare-cyan"
                  />
                </div>
              </div>

              <div class="mt-6 flex justify-end gap-3">
                <button @click="closeAppointmentForm" class="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-700">
                  Cancelar
                </button>
                <button
                  @click="handleSaveAppointment"
                  :disabled="apptLoading"
                  class="bg-bearcare-cyan text-bearcare-navy rounded-xl px-6 py-2 text-sm font-bold shadow transition-all hover:shadow-cyan-500/30 disabled:opacity-50"
                >
                  {{ apptLoading ? 'Agendando...' : 'Agendar' }}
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

const route = useRoute();
const { profile, pending, refresh } = usePatientDetail(route.params.id as string);

const showNoteForm = ref(false);
const noteLoading = ref(false);
const noteError = ref('');
const noteForm = ref({ title: '', type: 'note', description: '' });

const closeNoteForm = () => {
  showNoteForm.value = false;
  noteError.value = '';
  noteForm.value = { title: '', type: 'note', description: '' };
};

const handleSaveNote = async () => {
  noteError.value = '';
  if (!noteForm.value.title.trim()) {
    noteError.value = 'El título es obligatorio.';
    return;
  }
  noteLoading.value = true;
  try {
    await $fetch('/api/medical-records', {
      method: 'POST',
      body: {
        patientId: profile.value?.patient.id,
        type: noteForm.value.type,
        title: noteForm.value.title,
        description: noteForm.value.description || null,
      },
    });
    await refresh();
    closeNoteForm();
  } catch (e: any) {
    noteError.value = e?.data?.message || e?.message || 'Error al guardar la nota.';
  } finally {
    noteLoading.value = false;
  }
};

const showAppointmentForm = ref(false);
const apptLoading = ref(false);
const apptError = ref('');
const apptForm = ref({ scheduledAt: '', reason: '' });

const closeAppointmentForm = () => {
  showAppointmentForm.value = false;
  apptError.value = '';
  apptForm.value = { scheduledAt: '', reason: '' };
};

const handleSaveAppointment = async () => {
  apptError.value = '';
  if (!apptForm.value.scheduledAt) {
    apptError.value = 'La fecha y hora son obligatorias.';
    return;
  }
  apptLoading.value = true;
  try {
    await $fetch('/api/appointments/create', {
      method: 'POST',
      body: {
        patientId: profile.value?.patient.id,
        scheduledAt: apptForm.value.scheduledAt,
        reason: apptForm.value.reason || null,
      },
    });
    closeAppointmentForm();
  } catch (e: any) {
    apptError.value = e?.data?.message || e?.message || 'Error al agendar la cita.';
  } finally {
    apptLoading.value = false;
  }
};
</script>

<style>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
