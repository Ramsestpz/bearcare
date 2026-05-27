import { getUserId } from '../../utils/getUserId'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { randomUUID } from 'crypto'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })

  const formData = await readMultipartFormData(event)
  if (!formData || formData.length === 0) throw createError({ statusCode: 400, message: 'No se recibió archivo' })

  const uploadDir = path.join(process.cwd(), 'public', 'uploads')
  await mkdir(uploadDir, { recursive: true })

  const savedFiles = []
  for (const part of formData) {
    if (!part.filename) continue
    const ext = path.extname(part.filename)
    const newFilename = `${randomUUID()}${ext}`
    const filePath = path.join(uploadDir, newFilename)
    await writeFile(filePath, part.data)
    savedFiles.push({
      originalName: part.filename,
      filename: newFilename,
      url: `/uploads/${newFilename}`,
      size: part.data.length
    })
  }

  return { files: savedFiles }
})