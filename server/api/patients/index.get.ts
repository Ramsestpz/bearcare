import { getPatientsByUserId } from '../../models/patient.model';
import { getUserId } from '../../utils/getUserId';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });
  return await getPatientsByUserId(userId);
});
