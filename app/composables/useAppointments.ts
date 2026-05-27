export interface Appointment {
  id: string
  patientId?: string
  patientName: string
  reason: string
  time: string
  status: string
  initials?: string
}

export const useAppointments = () => {
  const { data, pending, error, refresh } = useFetch<Appointment[]>('/api/appointments', {
    transform: (appointments: any[]) =>
      appointments.map((a) => ({
        id: a.id,
        patientId: a.patient_id,
        patientName: a.patient_name,
        reason: a.reason,
        time: new Date(a.scheduled_at).toLocaleTimeString('es-MX', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: a.status,
        initials: a.patient_name
          .split(' ')
          .map((s: string) => s[0])
          .join('')
          .toUpperCase()
          .slice(0, 2),
      })),
  })

  const occupancyPercentage = computed(() => {
    if (!data.value) return 0
    return Math.min(100, data.value.length * 25)
  })

  const markAsCompleted = async (id: string) => {
    await $fetch(`/api/appointments/${id}`, {
      method: 'PUT',
      body: { status: 'completed' },
    })
    await refresh()
  }

  const cancelAppointment = async (id: string) => {
    await $fetch(`/api/appointments/${id}`, {
      method: 'PUT',
      body: { status: 'cancelled' },
    })
    await refresh()
  }

  return { appointments: data, occupancyPercentage, pending, error, refresh, markAsCompleted, cancelAppointment }
}