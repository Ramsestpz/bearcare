import { pool } from '../db/postgres';

export const getMessagesByConversationId = async (conversationId: string) => {
  const { rows } = await pool.query(
    'SELECT id, sender_type, text, created_at FROM messages WHERE conversation_id = $1 ORDER BY created_at',
    [conversationId]
  );
  return rows;
};

export const createMessage = async (
  conversationId: string,
  senderType: 'doctor' | 'patient',
  text: string
) => {
  const { rows } = await pool.query(
    'INSERT INTO messages (conversation_id, sender_type, text) VALUES ($1, $2, $3) RETURNING id, sender_type, text, created_at',
    [conversationId, senderType, text]
  );
  return rows[0];
};
