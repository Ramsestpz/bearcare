import { deletePayment } from '../../models/payment.model'

export default defineEventHandler(async (event) => {
  const paymentId = getRouterParam(event, 'id') as string
  const deleted = await deletePayment(paymentId)
  if (!deleted) throw createError({ statusCode: 404, message: 'Pago no encontrado' })
  return { success: true }
})