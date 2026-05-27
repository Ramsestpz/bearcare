interface UpcomingAppointment {
  id?: string
  patientId?: string
  name: string
  reason: string
  time: string
  status: 'pending' | 'completed' | 'cancelled'
  initials: string
}

interface DashboardStatsResponse {
  patientsToday: number
  pendingAppointments: number
  upcomingAppointments: UpcomingAppointment[]
}

export const useDashboardStats = () => {
  const { data, pending, error } = useFetch<DashboardStatsResponse>('/api/dashboard/stats', {
    transform: (response: any) => ({
      patientsToday: response.patientsToday,
      pendingAppointments: response.pendingAppointments,
      upcomingAppointments: response.upcomingAppointments.map((a: any) => ({
        id: a.id,
        patientId: a.patientId,
        name: a.name,
        reason: a.reason,
        time: a.time,
        status: a.status,
        initials: a.name
          ? a.name
              .split(' ')
              .slice(0, 2)
              .map((w: string) => w[0]?.toUpperCase() ?? '')
              .join('')
          : '?',
      })),
    }),
  })

  const stats = computed(() => ({
    patientsToday: data.value?.patientsToday ?? 0,
    addedToday: 2,
    pendingAppointments: data.value?.pendingAppointments ?? 0,
    nextIn: '20 min',
  }))

  const upcomingAppointments = computed(() => data.value?.upcomingAppointments ?? [])

  return { stats, upcomingAppointments, pending, error }
}