import { updateAppointment } from '../../models/appointment.model'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })
  const appointmentId = getRouterParam(event, 'id') as string
  const body = await readBody(event)
  const updated = await updateAppointment(appointmentId, userId, body)
  if (!updated) throw createError({ statusCode: 404, message: 'Cita no encontrada' })
  return updated
})