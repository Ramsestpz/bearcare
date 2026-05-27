import { deletePatient } from '../../models/patient.model'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })
  const patientId = getRouterParam(event, 'id') as string
  const deleted = await deletePatient(patientId, userId)
  if (!deleted) throw createError({ statusCode: 404, message: 'Paciente no encontrado' })
  return { success: true }
})