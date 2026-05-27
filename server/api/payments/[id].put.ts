import { updatePayment } from '../../models/payment.model'

export default defineEventHandler(async (event) => {
  const paymentId = getRouterParam(event, 'id') as string
  const body = await readBody(event)
  const updated = await updatePayment(paymentId, body)
  if (!updated) throw createError({ statusCode: 404, message: 'Pago no encontrado' })
  return updated
})