import { createUser, getUserByEmail } from '../../models/user.model';
import { hashPassword, generateToken } from '../../utils/auth';
import { setCookie } from 'h3';

export default defineEventHandler(async (event) => {
  const { email, password, name, specialization } = await readBody(event);
  if (!email || !password || !name) {
    throw createError({ statusCode: 400, message: 'Faltan campos obligatorios' });
  }
  const existing = await getUserByEmail(email);
  if (existing) {
    throw createError({ statusCode: 409, message: 'El email ya está registrado' });
  }
  const passwordHash = await hashPassword(password);
  const user = await createUser(email, passwordHash, name, specialization);
  const token = generateToken(user.id);
  setCookie(event, 'auth_token', token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return { id: user.id, name: user.name, email: user.email, specialization: user.specialization };
});
