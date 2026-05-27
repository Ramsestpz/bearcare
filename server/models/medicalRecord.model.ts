import { pool } from '../db/postgres';

export const getMedicalRecordsByPatientId = async (patientId: string) => {
  const { rows } = await pool.query(
    `SELECT mr.id, mr.type, mr.title, mr.description, mr.created_at, u.name AS doctor_name
     FROM medical_records mr
     JOIN users u ON mr.user_id = u.id
     WHERE mr.patient_id = $1
     ORDER BY mr.created_at DESC`,
    [patientId]
  );
  return rows;
};

export const createMedicalRecord = async (
  patientId: string,
  userId: string,
  type: string,
  title: string,
  description?: string
) => {
  const { rows } = await pool.query(
    `INSERT INTO medical_records (patient_id, user_id, type, title, description)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [patientId, userId, type, title, description || null]
  );
  return rows[0];
};
export const updateMedicalRecord = async (recordId: string, updates: any) => {
  const fields: string[] = []
  const values: any[] = []
  let idx = 1
  for (const [key, value] of Object.entries(updates)) {
    if (['type', 'title', 'description'].includes(key) && value !== undefined) {
      fields.push(`${key} = $${idx++}`)
      values.push(value)
    }
  }
  if (fields.length === 0) return null
  values.push(recordId)
  const { rows } = await pool.query(
    `UPDATE medical_records SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
    values
  )
  return rows[0] || null
}

export const deleteMedicalRecord = async (recordId: string) => {
  const { rowCount } = await pool.query('DELETE FROM medical_records WHERE id = $1', [recordId])
  return (rowCount ?? 0) > 0
}
