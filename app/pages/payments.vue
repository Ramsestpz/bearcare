<template>
  <div class="max-w-6xl mx-auto">
    <PageHeader
      title="Control de Ingresos"
      description="Seguimiento de consultas cobradas, facturas y flujo financiero."
    />

    <div v-if="pending" class="text-center py-12 text-bearcare-slate font-medium">
      Cargando datos de pagos...
    </div>

    <template v-else>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard
          label="Total Recaudado (Mes)"
          :value="`$${(summary?.totalCollected ?? 0).toLocaleString()}.00`"
          trend="MXN"
          trend-color="text-gray-400"
        />
        <StatsCard
          label="Consultas Liquidadas"
          :value="summary?.consultationsPaid ?? 0"
        />
        <StatsCard
          label="Por Cobrar"
          :value="`$${(summary?.pending ?? 0).toLocaleString()}.00`"
          trend="MXN"
          trend-color="text-gray-400"
        />
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 class="text-xl font-bold text-bearcare-navy mb-6">Historial Transaccional</h2>
        <TransactionsTable :transactions="transactions" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

const { summary, transactions, pending } = usePayments();
</script>