<template>
  <div class="max-w-6xl mx-auto">
    <PageHeader
      title="Directorio de Pacientes"
      description="Gestiona y busca a tus pacientes registrados."
    >
      <template #actions>
        <button
          @click="showForm = true"
          class="bg-bearcare-cyan text-bearcare-navy font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-0.5 transition-all shrink-0"
        >
          + Nuevo Paciente
        </button>
      </template>
    </PageHeader>

    <div class="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex gap-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Buscar por nombre..."
        class="flex-1 bg-zinc-50 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-bearcare-cyan text-bearcare-slate"
        @keyup.enter="doSearch"
      />
      <button
        @click="doSearch"
        class="px-6 py-2 bg-bearcare-navy text-white rounded-xl font-medium hover:bg-opacity-90"
      >
        Buscar
      </button>
    </div>

    <div v-if="pending" class="text-center py-12 text-bearcare-slate font-medium">
      Cargando directorio de pacientes...
    </div>

    <div v-else-if="filteredPatients.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <PatientCard v-for="patient in filteredPatients" :key="patient.id" :patient="patient" />
    </div>

    <div v-else-if="searchQuery.trim()" class="text-center py-12 text-bearcare-slate font-medium">
      No se encontraron pacientes con el nombre "<strong>{{ searchQuery }}</strong>".
    </div>

    <div v-else class="text-center py-12 text-bearcare-slate font-medium">
      No hay pacientes registrados en el sistema.
    </div>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showForm" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click.self="showForm = false">
          <div class="w-full max-w-lg mx-4">
            <p v-if="errorMessage" class="mb-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 border border-red-100">
              {{ errorMessage }}
            </p>
            <PatientForm
              @submit="onSubmit"
              @cancel="cancelForm"
              :loading="formLoading"
            />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

import PageHeader from '~/components/shared/PageHeader.vue'
import PatientForm from '~/components/patients/PatientForm.vue'
import PatientCard from '~/components/patients/PatientCard.vue'

const { patients, pending, createPatient } = usePatients()

const showForm = ref(false)
const formLoading = ref(false)
const errorMessage = ref('')
const searchQuery = ref('')

const filteredPatients = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return patients.value ?? []
  return (patients.value ?? []).filter((p) =>
    p.name.toLowerCase().includes(q)
  )
})

const doSearch = () => {
}

const cancelForm = () => {
  showForm.value = false
  errorMessage.value = ''
}

const onSubmit = async (data: any) => {
  formLoading.value = true
  errorMessage.value = ''
  
  const res = await createPatient(data)
  formLoading.value = false
  
  if (res.success) {
    showForm.value = false
    errorMessage.value = ''
  } else {
    errorMessage.value = res.message || 'Error al crear paciente'
  }
}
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
