import { getPatientById } from '../../models/patient.model';
import { getMedicalRecordsByPatientId } from '../../models/medicalRecord.model';
import { getUserId } from '../../utils/getUserId';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });
  const id = getRouterParam(event, 'id') as string;
  const patient = await getPatientById(id, userId);
  if (!patient) throw createError({ statusCode: 404 });
  
  const records = await getMedicalRecordsByPatientId(id);
  
  const timeline = records.map((record) => ({
    id: record.id,
    type: record.type,
    title: record.title,
    description: record.description,
    status: 'Completado',
    timestamp: new Date(record.created_at).toLocaleDateString('es-MX', {
      year: 'numeric', month: 'long', day: 'numeric'
    }),
  }));

  return { patient, timeline };
});
