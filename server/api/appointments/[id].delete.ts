import { deleteAppointment } from '../../models/appointment.model'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })
  const appointmentId = getRouterParam(event, 'id') as string
  const deleted = await deleteAppointment(appointmentId, userId)
  if (!deleted) throw createError({ statusCode: 404, message: 'Cita no encontrada' })
  return { success: true }
})