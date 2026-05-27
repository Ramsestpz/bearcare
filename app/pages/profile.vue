<template>
  <div class="max-w-2xl mx-auto">
    <PageHeader title="Mi Perfil" description="Información personal y profesional" />
    
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div class="flex items-center gap-6 mb-8">
        <div class="w-24 h-24 rounded-full bg-bearcare-navy text-white flex items-center justify-center text-3xl font-bold shadow-inner">
          {{ user?.name?.charAt(0) || '?' }}
        </div>
        <div>
          <h2 class="text-2xl font-bold text-bearcare-navy">{{ user?.name || 'Sin nombre' }}</h2>
          <p class="text-[#737885]">{{ user?.specialization || 'Sin especialidad' }}</p>
          <p class="text-sm text-gray-400">{{ user?.email }}</p>
        </div>
      </div>

      <div class="space-y-4 border-t pt-6">
        <h3 class="text-lg font-bold text-bearcare-navy">Detalles</h3>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <span class="text-sm text-gray-400">ID de usuario</span>
            <p class="font-medium text-bearcare-navy text-sm truncate">{{ user?.id }}</p>
          </div>
          <div>
            <span class="text-sm text-gray-400">Especialidad</span>
            <p class="font-medium text-bearcare-navy text-sm">{{ user?.specialization || 'No definida' }}</p>
          </div>
        </div>
      </div>

      <div class="mt-6 flex justify-end">
        <button @click="showEdit = true" class="px-4 py-2 text-sm font-bold bg-bearcare-cyan text-bearcare-navy rounded-xl hover:shadow-md transition-shadow">
          Editar perfil
        </button>
      </div>

      <Teleport to="body">
        <div v-if="showEdit" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click.self="showEdit = false">
          <div class="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h3 class="text-xl font-bold text-bearcare-navy mb-4">Editar Perfil</h3>
            <FormField label="Nombre" required>
              <input v-model="editName" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
            </FormField>
            <FormField label="Especialidad">
              <input v-model="editSpecialization" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
            </FormField>
            <div class="flex justify-end gap-3 mt-4">
              <button @click="showEdit = false" class="px-4 py-2 text-sm font-bold text-gray-500">Cancelar</button>
              <button @click="saveProfile" :disabled="saving" class="px-6 py-2 bg-bearcare-cyan text-bearcare-navy font-bold rounded-xl">
                {{ saving ? 'Guardando...' : 'Guardar' }}
              </button>
            </div>
          </div>
        </div>
      </Teleport>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

import PageHeader from '~/components/shared/PageHeader.vue'
import FormField from '~/components/shared/FormField.vue'

const { user, fetchUser, updateProfile } = useAuth()

onMounted(async () => {
  if (!user.value) await fetchUser()
})

const showEdit = ref(false)
const saving = ref(false)
const editName = ref('')
const editSpecialization = ref('')

watch(user, (val) => {
  if (val) {
    editName.value = val.name || ''
    editSpecialization.value = val.specialization || ''
  }
}, { immediate: true })

const saveProfile = async () => {
  saving.value = true
  await updateProfile({
    name: editName.value,
    specialization: editSpecialization.value,
  })
  saving.value = false
  showEdit.value = false
}
</script>