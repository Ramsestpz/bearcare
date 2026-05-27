import { pool } from '../../db/postgres';
import { getUserId } from '../../utils/getUserId';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });
  const { patientId, scheduledAt, reason } = await readBody(event);
  if (!patientId || !scheduledAt) {
    throw createError({ statusCode: 400, message: 'Paciente y fecha son obligatorios' });
  }
  const { rows } = await pool.query(
    'INSERT INTO appointments (patient_id, user_id, scheduled_at, reason) VALUES ($1, $2, $3, $4) RETURNING *',
    [patientId, userId, scheduledAt, reason || null]
  );
  return rows[0];
});
