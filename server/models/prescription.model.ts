import { pool } from '../db/postgres';

export const getPrescriptionsByRecordId = async (medicalRecordId: string) => {
  const { rows } = await pool.query('SELECT * FROM prescriptions WHERE medical_record_id = $1', [
    medicalRecordId,
  ]);
  return rows;
};

export const createPrescription = async (
  medicalRecordId: string,
  patientId: string,
  medication: string,
  dose?: string,
  duration?: string,
  instructions?: string
) => {
  const { rows } = await pool.query(
    `INSERT INTO prescriptions (medical_record_id, patient_id, medication, dose, duration, instructions)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [medicalRecordId, patientId, medication, dose || null, duration || null, instructions || null]
  );
  return rows[0];
};
