import { pool } from '../db/postgres';

export const getUpcomingAppointments = async (userId: string, limit = 5) => {
  const { rows } = await pool.query(
    `SELECT a.id, a.scheduled_at, a.reason, a.status, p.name AS patient_name
     FROM appointments a
     JOIN patients p ON a.patient_id = p.id
     WHERE a.user_id = $1 AND a.scheduled_at > NOW()
     ORDER BY a.scheduled_at
     LIMIT $2`,
    [userId, limit]
  );
  return rows;
};

export const createAppointment = async (patientId: string, userId: string, scheduledAt: string, reason?: string) => {
  const { rows } = await pool.query(
    'INSERT INTO appointments (patient_id, user_id, scheduled_at, reason) VALUES ($1, $2, $3, $4) RETURNING *',
    [patientId, userId, scheduledAt, reason || null]
  )
  return rows[0]
}

export const updateAppointment = async (appointmentId: string, userId: string, updates: any) => {
  const fields: string[] = []
  const values: any[] = []
  let idx = 1
  for (const [key, value] of Object.entries(updates)) {
    if (['scheduled_at', 'reason', 'status'].includes(key) && value !== undefined) {
      fields.push(`${key} = $${idx++}`)
      values.push(value)
    }
  }
  if (fields.length === 0) return null
  values.push(appointmentId, userId)
  const { rows } = await pool.query(
    `UPDATE appointments SET ${fields.join(', ')} WHERE id = $${idx} AND user_id = $${idx + 1} RETURNING *`,
    values
  )
  return rows[0] || null
}

export const deleteAppointment = async (appointmentId: string, userId: string) => {
  const { rowCount } = await pool.query('DELETE FROM appointments WHERE id = $1 AND user_id = $2', [appointmentId, userId])
  return (rowCount ?? 0) > 0
}
