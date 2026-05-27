import { getUserId } from '../../utils/getUserId';
import { pool } from '../../db/postgres';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });

  const { rows } = await pool.query(
    `SELECT a.id, a.scheduled_at, a.reason, a.status, a.patient_id,
            p.name AS patient_name
     FROM appointments a
     JOIN patients p ON a.patient_id = p.id
     WHERE a.user_id = $1
     ORDER BY a.scheduled_at DESC`,
    [userId]
  );
  return rows;
});
