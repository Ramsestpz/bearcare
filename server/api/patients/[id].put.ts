import { updatePatient } from '../../models/patient.model'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })
  const patientId = getRouterParam(event, 'id') as string
  const body = await readBody(event)
  const updated = await updatePatient(patientId, userId, body)
  if (!updated) throw createError({ statusCode: 404, message: 'Paciente no encontrado' })
  return updated
})