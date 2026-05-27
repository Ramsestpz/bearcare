import { getMessagesByConversationId } from '../../models/message.model'
import { getUserId } from '../../utils/getUserId'
import { pool } from '../../db/postgres'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })

  const conversationId = getRouterParam(event, 'id') as string

  if (conversationId === 'none') {
    return []
  }

  const conv = await pool.query(
    'SELECT id FROM conversations WHERE id = $1 AND user_id = $2',
    [conversationId, userId]
  )

  if (conv.rows.length === 0) {
    return []
  }

  return await getMessagesByConversationId(conversationId)
})