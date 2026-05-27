import { pool } from '../db/postgres';

export const getConversationsByUserId = async (userId: string) => {
  const { rows } = await pool.query(
    `SELECT c.id, p.name AS patient_name, p.id AS patient_id,
            (SELECT text FROM messages m WHERE m.conversation_id = c.id ORDER BY m.created_at DESC LIMIT 1) AS last_message,
            (SELECT created_at FROM messages m WHERE m.conversation_id = c.id ORDER BY m.created_at DESC LIMIT 1) AS last_message_time
     FROM conversations c
     JOIN patients p ON c.patient_id = p.id
     WHERE c.user_id = $1
     ORDER BY last_message_time DESC NULLS LAST`,
    [userId]
  );
  return rows;
};

export const getOrCreateConversation = async (userId: string, patientId: string) => {
  const existing = await pool.query(
    'SELECT id FROM conversations WHERE user_id = $1 AND patient_id = $2',
    [userId, patientId]
  );
  if (existing.rows.length > 0) return existing.rows[0];
  const { rows } = await pool.query(
    'INSERT INTO conversations (user_id, patient_id) VALUES ($1, $2) RETURNING id',
    [userId, patientId]
  );
  return rows[0];
};
