import { pool } from '../db/postgres';

export const getUserByEmail = async (email: string) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return rows[0] || null;
};

export const createUser = async (
  email: string,
  passwordHash: string,
  name: string,
  specialization?: string
) => {
  const { rows } = await pool.query(
    `INSERT INTO users (email, password_hash, name, specialization) 
     VALUES ($1, $2, $3, $4) 
     RETURNING id, email, name, specialization, created_at`,
    [email, passwordHash, name, specialization || null]
  );
  return rows[0];
};
