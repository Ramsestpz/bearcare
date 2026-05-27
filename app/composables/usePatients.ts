export interface Patient {
  id: string
  name: string
  fileNumber: string
  age: number
  bloodType: string
  status: string
  phone?: string
  email?: string
}

export const usePatients = () => {
  const { data, pending, error, refresh } = useFetch<Patient[]>('/api/patients', {
    transform: (patients: any[]) =>
      patients.map((p) => ({
        id: p.id,
        name: p.name,
        fileNumber: p.file_number,
        age: p.age,
        bloodType: p.blood_type,
        status: p.status,
        phone: p.phone,
        email: p.email,
      })),
  })

  const patients = data

  const createPatient = async (formData: any) => {
    try {
      const result = await $fetch('/api/patients', {
        method: 'POST',
        body: {
          name: formData.name,
          age: formData.age,
          blood_type: formData.bloodType,
          phone: formData.phone,
          email: formData.email,
          file_number: formData.fileNumber,
          status: 'active',
          allergies: formData.allergies ?? [],
          files: formData.files ?? [],
        },
      })
      
      await refresh()
      return { success: true, data: result }
    } catch (e: any) {
      console.error('Error en createPatient:', e)
      return {
        success: false,
        message: e.data?.message || e.message || 'Error al crear paciente',
      }
    }
  }

  const updatePatient = async (id: string, formData: any) => {
    try {
      await $fetch(`/api/patients/${id}`, {
        method: 'PUT',
        body: {
          name: formData.name,
          age: formData.age,
          blood_type: formData.bloodType,
          phone: formData.phone,
          email: formData.email,
          file_number: formData.fileNumber,
          status: formData.status,
        },
      })
      await refresh()
      return { success: true }
    } catch (e: any) {
      return {
        success: false,
        message: e.data?.message || 'Error al actualizar paciente',
      }
    }
  }

  const deletePatient = async (id: string) => {
    try {
      await $fetch(`/api/patients/${id}`, {
        method: 'DELETE',
      })
      await refresh()
      return { success: true }
    } catch (e: any) {
      return {
        success: false,
        message: e.data?.message || 'Error al eliminar paciente',
      }
    }
  }

  return {
    patients,
    pending,
    error,
    createPatient,
    updatePatient,
    deletePatient,
  }
}