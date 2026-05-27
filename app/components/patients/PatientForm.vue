<script setup lang="ts">
const emit = defineEmits(['submit', 'cancel'])
const props = defineProps<{ initial?: any; loading?: boolean }>()

const name = ref(props.initial?.name || '')
const age = ref(props.initial?.age || '')
const bloodType = ref(props.initial?.bloodType || '')
const phone = ref(props.initial?.phone || '')
const email = ref(props.initial?.email || '')
const fileNumber = ref(props.initial?.fileNumber || '')

const allergies = ref<string[]>(props.initial?.allergies || [])
const allergyInput = ref('')

const addAllergy = () => {
  const val = allergyInput.value.trim().replace(/,$/, '')
  if (val && !allergies.value.includes(val)) {
    allergies.value.push(val)
  }
  allergyInput.value = ''
}

const removeAllergy = (index: number) => {
  allergies.value.splice(index, 1)
}

const onAllergyKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    addAllergy()
  } else if (e.key === 'Backspace' && allergyInput.value === '' && allergies.value.length) {
    allergies.value.pop()
  }
}

const uploadedFiles = ref<{ originalName: string; url: string }[]>([])

const errors = computed(() => {
  const e: Record<string, string> = {}
  if (!name.value.trim()) e.name = 'El nombre es obligatorio'
  if (age.value && isNaN(Number(age.value))) e.age = 'Edad inválida'
  return e
})

const isValid = computed(() => Object.keys(errors.value).length === 0)

const handleSubmit = () => {
  if (!isValid.value) return
  if (allergyInput.value.trim()) addAllergy()
  emit('submit', {
    name: name.value,
    age: Number(age.value) || null,
    bloodType: bloodType.value || null,
    phone: phone.value || null,
    email: email.value || null,
    fileNumber: fileNumber.value || null,
    allergies: allergies.value,
    files: uploadedFiles.value.map(f => ({
      name: f.originalName,
      url: f.url,
    })),
  })
}

const onFilesUploaded = (files: { originalName: string; url: string }[]) => {
  uploadedFiles.value.push(...files)
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
    <h3 class="text-xl font-bold text-bearcare-navy">{{ initial ? 'Editar Paciente' : 'Nuevo Paciente' }}</h3>
    
    <FormField label="Nombre" :error="errors.name" required>
      <input v-model="name" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-bearcare-cyan" />
    </FormField>
    
    <div class="grid grid-cols-2 gap-4">
      <FormField label="Edad" :error="errors.age">
        <input v-model="age" type="number" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
      </FormField>
      <FormField label="Tipo de Sangre">
        <input v-model="bloodType" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
      </FormField>
    </div>
    
    <FormField label="Teléfono">
      <input v-model="phone" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
    </FormField>
    
    <FormField label="Email">
      <input v-model="email" type="email" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
    </FormField>
    
    <FormField label="Número de Expediente">
      <input v-model="fileNumber" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
    </FormField>

    <div>
      <label class="mb-1 block text-sm font-bold text-bearcare-navy">Alergias</label>
      <div
        class="flex flex-wrap gap-2 min-h-10.5 w-full border border-gray-200 rounded-xl px-3 py-2 bg-white focus-within:ring-2 focus-within:ring-bearcare-cyan cursor-text"
        @click="($refs.allergyInputRef as HTMLInputElement)?.focus()"
      >
        <span
          v-for="(allergy, i) in allergies"
          :key="i"
          class="flex items-center gap-1 rounded-lg border border-red-100 bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600"
        >
          {{ allergy }}
          <button type="button" @click.stop="removeAllergy(i)" class="ml-0.5 text-red-400 hover:text-red-700 leading-none">&times;</button>
        </span>
        <input
          ref="allergyInputRef"
          v-model="allergyInput"
          type="text"
          placeholder="Ej: Penicilina, Polen..."
          class="flex-1 min-w-30 text-sm outline-none bg-transparent placeholder:text-gray-400"
          @keydown="onAllergyKeydown"
          @blur="addAllergy"
        />
      </div>
      <p class="mt-1 text-xs text-gray-400">Presiona Enter o coma para agregar cada alergia.</p>
    </div>

    <FormField label="Archivos adjuntos">
      <FileUpload @uploaded="onFilesUploaded" />
      <div v-if="uploadedFiles.length" class="mt-2 space-y-1">
        <div
          v-for="(file, index) in uploadedFiles"
          :key="index"
          class="text-sm text-bearcare-cyan flex items-center gap-1"
        >
          <IconPaperclip class="h-4 w-4" />
          {{ file.originalName }}
        </div>
      </div>
    </FormField>

    <div class="flex justify-end gap-3 pt-2">
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-700">
        Cancelar
      </button>
      <button
        type="submit"
        :disabled="!isValid || loading"
        class="px-6 py-2 bg-bearcare-cyan text-bearcare-navy font-bold rounded-xl shadow hover:shadow-cyan-500/30 transition-all disabled:opacity-50"
      >
        {{ loading ? 'Guardando...' : 'Guardar' }}
      </button>
    </div>
  </form>
</template>
