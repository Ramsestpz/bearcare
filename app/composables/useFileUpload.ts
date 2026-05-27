interface UploadResponse {
  files?: { name: string; url: string }[]
  file?: { name: string; url: string }
}

export const useFileUpload = () => {
  const uploadFile = async (file: File): Promise<UploadResponse> => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await $fetch<UploadResponse>('/api/files/upload', {
      method: 'POST',
      body: formData
    })
    return response
  }

  const uploadMultiple = async (files: File[] | FileList): Promise<UploadResponse> => {
    const formData = new FormData()
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      if (file) {
        formData.append('files', file)
      }
    }
    const response = await $fetch<UploadResponse>('/api/files/upload', {
      method: 'POST',
      body: formData
    })
    return response
  }

  return { uploadFile, uploadMultiple }
}