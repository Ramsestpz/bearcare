import { getUserId } from '../../utils/getUserId';
import { pool } from '../../db/postgres';

export default defineEventHandler(async (event) => {
  const userId = getUserId(event);
  if (!userId) throw createError({ statusCode: 401 });

  const [patientsCount, appointments] = await Promise.all([
    pool
      .query('SELECT COUNT(*)::int FROM patients WHERE user_id = $1', [userId])
      .then((r) => r.rows[0].count),
    pool
      .query(
        `SELECT a.id, a.scheduled_at, a.reason, a.status, a.patient_id,
                p.name AS patient_name
         FROM appointments a
         JOIN patients p ON a.patient_id = p.id
         WHERE a.user_id = $1 AND a.scheduled_at > NOW()
         ORDER BY a.scheduled_at
         LIMIT 5`,
        [userId]
      )
      .then((r) => r.rows),
  ]);

  return {
    patientsToday: patientsCount,
    pendingAppointments: appointments.length,
    upcomingAppointments: appointments.map((a) => ({
      id: a.id,
      patientId: a.patient_id,
      name: a.patient_name,
      reason: a.reason,
      time: new Date(a.scheduled_at).toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: a.status,
    })),
  };
});
