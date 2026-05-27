import { createMedicalRecord } from '../../models/medicalRecord.model'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })
  const { patientId, type, title, description } = await readBody(event)
  if (!patientId || !title) throw createError({ statusCode: 400, message: 'Paciente y título son obligatorios' })
  const record = await createMedicalRecord(patientId, userId, type || 'note', title, description)
  return record
})