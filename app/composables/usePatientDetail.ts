export interface PatientData {
  id: string
  name: string
  age: number
  bloodType: string
  phone: string
  email?: string
  allergies: string[]
  files: string[]
}

export interface TimelineEvent {
  id?: string
  type: string
  status: string
  title: string
  description?: string
  timestamp: string
  metadata?: {
    dose?: string
    duration?: string
  }
}

interface PatientDetailResponse {
  patient: PatientData
  timeline: TimelineEvent[]
}

export const usePatientDetail = (id?: string | string[]) => {
  const route = useRoute()
  const patientId = id || route.params.id

  const { data, pending, error, refresh } = useFetch<PatientDetailResponse>(
    () => `/api/patients/${patientId}`,
    {
      transform: (response: any) => ({
        patient: {
          id: response.patient.id,
          name: response.patient.name,
          age: response.patient.age,
          bloodType: response.patient.blood_type,
          phone: response.patient.phone,
          email: response.patient.email,
          allergies: response.patient.allergies || [],
          files: response.patient.files || [],
        },
        timeline: response.timeline || [],
      }),
    }
  )

  const profile = computed(() => data.value ?? null)
  return { profile, pending, error, refresh }
}