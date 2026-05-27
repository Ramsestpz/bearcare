import { updateMedicalRecord } from '../../models/medicalRecord.model'

export default defineEventHandler(async (event) => {
  const recordId = getRouterParam(event, 'id') as string
  const body = await readBody(event)
  const updated = await updateMedicalRecord(recordId, body)
  if (!updated) throw createError({ statusCode: 404, message: 'Nota no encontrada' })
  return updated
})