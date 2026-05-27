export interface PaymentSummary {
  totalCollected: number
  consultationsPaid: number
  pending: number
}

export interface Transaction {
  patient: string
  concept: string
  method: string
  amount: string
  status: string
  createdAt: string
}

export const usePayments = () => {
  const summaryFetch = useFetch<PaymentSummary>('/api/payments/summary', {
    transform: (res: any) => ({
      totalCollected: res.total_collected || 0,
      consultationsPaid: res.consultations_paid || 0,
      pending: res.pending || 0,
    }),
  })

  const transactionsFetch = useFetch<Transaction[]>('/api/payments/transactions', {
    transform: (txs: any[]) =>
      txs.map((t) => ({
        patient: t.patient,
        concept: t.concept,
        method: t.method,
        amount: `$${Number(t.amount).toLocaleString('es-MX', {
          minimumFractionDigits: 2,
        })}`,
        status: t.status,
        createdAt: t.created_at,
      })),
  })

  const summary = computed(() => summaryFetch.data.value ?? { totalCollected: 0, consultationsPaid: 0, pending: 0 })
  const transactions = computed(() => transactionsFetch.data.value ?? [])
  const pending = computed(() => summaryFetch.pending.value || transactionsFetch.pending.value)

  return { summary, transactions, pending }
}