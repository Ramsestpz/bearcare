<script setup lang="ts">
interface Transaction {
  patient: string;
  concept: string;
  method: string;
  amount: string;
  status: 'success' | 'pending';
}
defineProps<{ transactions: Transaction[] }>();
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full border-collapse text-left">
      <thead>
        <tr
          class="border-b border-gray-100 bg-zinc-50/50 text-xs tracking-wider text-[#737885] uppercase"
        >
          <th class="px-4 py-3 font-semibold">Paciente</th>
          <th class="px-4 py-3 font-semibold">Concepto</th>
          <th class="px-4 py-3 font-semibold">Método</th>
          <th class="px-4 py-3 font-semibold">Monto</th>
          <th class="px-4 py-3 font-semibold">Estado</th>
        </tr>
      </thead>
      <tbody class="text-bearcare-slate divide-y divide-gray-50 text-sm">
        <tr v-for="(tx, i) in transactions" :key="i" class="transition-colors hover:bg-zinc-50/30">
          <td class="text-bearcare-navy px-4 py-4 font-bold">{{ tx.patient }}</td>
          <td class="px-4 py-4">{{ tx.concept }}</td>
          <td class="px-4 py-4">{{ tx.method }}</td>
          <td class="px-4 py-4 font-semibold">{{ tx.amount }}</td>
          <td class="px-4 py-4">
            <span
              :class="
                tx.status === 'success'
                  ? 'bg-green-50 text-green-600'
                  : 'bg-yellow-50 text-yellow-600'
              "
              class="rounded px-2 py-1 text-xs font-bold"
            >
              {{ tx.status === 'success' ? 'Exitoso' : 'Pendiente' }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
