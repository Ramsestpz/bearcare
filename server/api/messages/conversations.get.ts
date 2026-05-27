import { getConversationsByUserId } from '../../models/conversation.model';
import { getUserId } from '../../utils/getUserId';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });
  return await getConversationsByUserId(userId);
});
