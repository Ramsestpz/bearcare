import { createPayment } from '../../models/payment.model'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })
  const { patientId, amount, method, concept } = await readBody(event)
  if (!patientId || !amount) throw createError({ statusCode: 400, message: 'Paciente y monto son obligatorios' })
  const payment = await createPayment(patientId, amount, method || 'Efectivo', concept || '', 'success')
  return payment
})