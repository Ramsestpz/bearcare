import { pool } from '../../db/postgres'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })

  const body = await readBody(event)
  const fields: string[] = []
  const values: any[] = []
  let idx = 1
  if (body.name !== undefined) {
    fields.push(`name = $${idx++}`)
    values.push(body.name)
  }
  if (body.specialization !== undefined) {
    fields.push(`specialization = $${idx++}`)
    values.push(body.specialization)
  }
  if (fields.length === 0) throw createError({ statusCode: 400, message: 'Sin datos para actualizar' })

  values.push(userId)
  const { rows } = await pool.query(
    `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING id, email, name, specialization`,
    values
  )
  return rows[0]
})