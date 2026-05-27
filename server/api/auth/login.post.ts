import { getUserByEmail } from '../../models/user.model';
import { comparePassword, generateToken } from '../../utils/auth';
import { setCookie } from 'h3';

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event);
  const user = await getUserByEmail(email);
  if (!user || !(await comparePassword(password, user.password_hash))) {
    throw createError({ statusCode: 401, message: 'Credenciales inválidas' });
  }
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
