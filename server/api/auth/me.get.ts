import { pool } from '../../db/postgres';
import { getUserId } from '../../utils/getUserId';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });

  const { rows } = await pool.query(
    'SELECT id, email, name, specialization FROM users WHERE id = $1',
    [userId]
  );
  if (rows.length === 0) throw createError({ statusCode: 404 });
  return rows[0];
});