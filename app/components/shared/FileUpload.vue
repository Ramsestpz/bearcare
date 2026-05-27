<script setup lang="ts">
import { useFileUpload } from '~/composables/useFileUpload'

const emit = defineEmits(['uploaded'])
const { uploadMultiple } = useFileUpload()
const uploading = ref(false)
const previewFiles = ref<File[]>([])
const inputRef = ref<HTMLInputElement>()

const handleFileChange = (event: Event) => {
  const files = (event.target as HTMLInputElement).files
  if (!files) return
  previewFiles.value = Array.from(files)
}

const upload = async () => {
  if (previewFiles.value.length === 0) return
  uploading.value = true
  try {
    const result = await uploadMultiple(previewFiles.value)
    emit('uploaded', result.files)
    previewFiles.value = []
    if (inputRef.value) inputRef.value.value = ''
  } catch (e) {
    console.error('Error al subir archivos', e)
  } finally {
    uploading.value = false
  }
}
</script>

<template>
  <div class="rounded-2xl border border-dashed border-gray-300 bg-zinc-50 p-6 text-center">
    <input ref="inputRef" type="file" multiple class="hidden" @change="handleFileChange" />
    <div v-if="previewFiles.length === 0" class="text-gray-400">
      <p>Arrastra archivos aquí o</p>
      <button type="button" @click="inputRef?.click()" class="text-bearcare-cyan font-bold">Selecciona archivos</button>
    </div>
    <div v-else>
      <ul class="text-sm text-left mb-3">
        <li v-for="file in previewFiles" :key="file.name" class="text-bearcare-navy">{{ file.name }}</li>
      </ul>
      <button type="button" @click="upload" :disabled="uploading" class="px-4 py-2 bg-bearcare-cyan text-bearcare-navy font-bold rounded-xl">
        {{ uploading ? 'Subiendo...' : 'Subir archivos' }}
      </button>
      <button type="button" @click="previewFiles = []" class="ml-2 px-4 py-2 text-sm text-gray-500">Cancelar</button>
    </div>
  </div>
</template>