import { pool } from '../db/postgres';

export const getPaymentsSummary = async (userId: string) => {
  const { rows } = await pool.query(
    `SELECT 
       COALESCE(SUM(CASE WHEN status = 'success' THEN amount ELSE 0 END), 0) AS total_collected,
       COUNT(*) FILTER (WHERE status = 'success') AS consultations_paid,
       COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) AS pending
     FROM payments
     WHERE patient_id IN (SELECT id FROM patients WHERE user_id = $1)`,
    [userId]
  );
  return rows[0];
};

export const getTransactions = async (userId: string) => {
  const { rows } = await pool.query(
    `SELECT p.name AS patient, pm.concept, pm.method, pm.amount, pm.status, pm.created_at
     FROM payments pm
     JOIN patients p ON pm.patient_id = p.id
     WHERE p.user_id = $1
     ORDER BY pm.created_at DESC`,
    [userId]
  );
  return rows;
};
export const createPayment = async (patientId: string, amount: number, method: string, concept: string, status = 'success') => {
  const { rows } = await pool.query(
    'INSERT INTO payments (patient_id, amount, method, concept, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [patientId, amount, method, concept, status]
  )
  return rows[0]
}

export const updatePayment = async (paymentId: string, updates: any) => {
  const fields: string[] = []
  const values: any[] = []
  let idx = 1
  for (const [key, value] of Object.entries(updates)) {
    if (['amount', 'method', 'concept', 'status'].includes(key) && value !== undefined) {
      fields.push(`${key} = $${idx++}`)
      values.push(value)
    }
  }
  if (fields.length === 0) return null
  values.push(paymentId)
  const { rows } = await pool.query(
    `UPDATE payments SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
    values
  )
  return rows[0] || null
}

export const deletePayment = async (paymentId: string) => {
  const { rowCount } = await pool.query('DELETE FROM payments WHERE id = $1', [paymentId])
  return (rowCount ?? 0) > 0
}