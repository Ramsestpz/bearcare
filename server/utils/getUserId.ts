import { getCookie } from 'h3';
import jwt from 'jsonwebtoken';

export const getUserId = (event: any): string | null => {
  const token = getCookie(event, 'auth_token');
  if (!token) return null;
  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
    return decoded.userId;
  } catch {
    return null;
  }
};
