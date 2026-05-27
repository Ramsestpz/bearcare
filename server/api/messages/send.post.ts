import { createMessage } from '../../models/message.model';
import { getUserId } from '../../utils/getUserId';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });
  const { conversationId, text } = await readBody(event);
  if (!conversationId || !text) {
    throw createError({ statusCode: 400, message: 'Conversación y texto son obligatorios' });
  }
  const message = await createMessage(conversationId, 'doctor', text);
  return message;
});
