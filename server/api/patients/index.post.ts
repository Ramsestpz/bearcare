import { createPatient } from '../../models/patient.model'
import { getUserId } from '../../utils/getUserId'

export default defineEventHandler(async (event) => {
  const userId = getUserId(event)
  if (!userId) throw createError({ statusCode: 401 })
  
  const body = await readBody(event)
  if (!body.name) throw createError({ statusCode: 400, message: 'Nombre es obligatorio' })
  
  try {
    const patient = await createPatient(userId, {
      name: body.name,
      age: body.age,
      bloodType: body.bloodType ?? body.blood_type,
      phone: body.phone,
      email: body.email,
      fileNumber: body.fileNumber ?? body.file_number,
      status: body.status ?? 'active',
      allergies: body.allergies ?? [],
      files: body.files,
    })
    
    return {
      id: patient.id,
      name: patient.name,
      age: patient.age,
      bloodType: patient.blood_type,
      phone: patient.phone,
      email: patient.email,
      fileNumber: patient.file_number,
      status: patient.status,
    }
  } catch (e: any) {
    console.error('Error creando paciente:', e)
    throw createError({ 
      statusCode: 400, 
      message: e.message || 'Error al crear paciente' 
    })
  }
})