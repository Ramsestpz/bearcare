<template>
  <div class="mx-auto max-w-6xl">
    <PageHeader
      :title="`Hola, ${user?.name ?? 'Doctor'} 👋`"
      description="Aquí tienes el resumen de tu actividad para hoy."
    />

    <div class="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
      <StatsCard
        label="Pacientes Registrados"
        :value="stats.patientsToday"
      />
      <StatsCard
        label="Citas Pendientes"
        :value="stats.pendingAppointments"
      />
    </div>

    <div class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div class="mb-6 flex items-center justify-between">
        <h2 class="text-bearcare-navy text-xl font-bold">Próximas Citas</h2>
        <NuxtLink
          to="/appointments"
          class="text-bearcare-cyan text-sm font-semibold hover:underline"
        >
          Ver todas
        </NuxtLink>
      </div>

      <div class="space-y-3">
        <AppointmentCard
          v-for="(appointment, index) in upcomingAppointments"
          :key="appointment.id ?? appointment.name + index"
          :patient-name="appointment.name"
          :time="appointment.time"
          :reason="appointment.reason"
          :initials="appointment.initials"
          :status="appointment.status"
          :patient-id="appointment.patientId"
          show-profile-button
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

const { user } = useAuth();
const { stats, upcomingAppointments } = useDashboardStats();
</script>
