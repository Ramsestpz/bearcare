import { pool } from '../db/postgres';

export interface PatientRow {
  id: string;
  user_id: string;
  name: string;
  age: number | null;
  blood_type: string | null;
  phone: string | null;
  email: string | null;
  file_number: string;
  status: string;
  created_at: string;
}

export const getPatientsByUserId = async (userId: string): Promise<PatientRow[]> => {
  const { rows } = await pool.query(
    'SELECT id, name, age, blood_type, phone, email, file_number, status FROM patients WHERE user_id = $1 ORDER BY name',
    [userId]
  );
  return rows;
};

export const getPatientById = async (id: string, userId: string): Promise<any> => {
  const patient = await pool.query('SELECT * FROM patients WHERE id = $1 AND user_id = $2', [
    id,
    userId,
  ]);
  if (patient.rows.length === 0) return null;

  const allergies = await pool.query(
    'SELECT allergy FROM patient_allergies WHERE patient_id = $1',
    [id]
  );
  const files = await pool.query(
    'SELECT file_name, file_url FROM patient_files WHERE patient_id = $1',
    [id]
  );

  return {
    ...patient.rows[0],
    allergies: allergies.rows.map((r) => r.allergy),
    files: files.rows.map((r) => r.file_name),
  };
};

export const createPatient = async (
  userId: string,
  patientData: { name: string; age?: number; bloodType?: string; phone?: string; email?: string; fileNumber?: string; status?: string; allergies?: string[]; files?: { name: string; url: string }[] }
) => {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const { rows } = await client.query(
      `INSERT INTO patients (user_id, name, age, blood_type, phone, email, file_number, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [userId, patientData.name, patientData.age || null, patientData.bloodType || null, patientData.phone || null, patientData.email || null, patientData.fileNumber || null, patientData.status || 'stable']
    )
    const patientId = rows[0].id
    if (patientData.allergies) {
      for (const allergy of patientData.allergies) {
        await client.query('INSERT INTO patient_allergies (patient_id, allergy) VALUES ($1, $2) ON CONFLICT DO NOTHING', [patientId, allergy])
      }
    }
    if (patientData.files) {
      for (const file of patientData.files) {
        await client.query('INSERT INTO patient_files (patient_id, file_name, file_url) VALUES ($1, $2, $3)', [patientId, file.name, file.url])
      }
    }
    await client.query('COMMIT')
    return rows[0]
  } catch (e) {
    await client.query('ROLLBACK')
    throw e
  } finally {
    client.release()
  }
}

export const updatePatient = async (patientId: string, userId: string, updates: any) => {
  const fields: string[] = []
  const values: any[] = []
  let idx = 1
  for (const [key, value] of Object.entries(updates)) {
    if (['name', 'age', 'blood_type', 'phone', 'email', 'file_number', 'status'].includes(key) && value !== undefined) {
      fields.push(`${key} = $${idx++}`)
      values.push(value)
    }
  }
  if (fields.length === 0) return null
  values.push(patientId, userId)
  const { rows } = await pool.query(
    `UPDATE patients SET ${fields.join(', ')} WHERE id = $${idx} AND user_id = $${idx + 1} RETURNING *`,
    values
  )
  return rows[0] || null
}

export const deletePatient = async (patientId: string, userId: string) => {
  const { rowCount } = await pool.query('DELETE FROM patients WHERE id = $1 AND user_id = $2', [patientId, userId])
  return (rowCount ?? 0) > 0
}
