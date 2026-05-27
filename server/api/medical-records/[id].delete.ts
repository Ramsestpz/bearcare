import { deleteMedicalRecord } from '../../models/medicalRecord.model'

export default defineEventHandler(async (event) => {
  const recordId = getRouterParam(event, 'id') as string
  const deleted = await deleteMedicalRecord(recordId)
  if (!deleted) throw createError({ statusCode: 404, message: 'Nota no encontrada' })
  return { success: true }
})