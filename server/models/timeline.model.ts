import { getMongoDb } from '../db/mongo';

export interface TimelineEvent {
  patientId: string;
  userId: string;
  type: 'appointment' | 'note' | 'prescription';
  status: string;
  title: string;
  description?: string;
  timestamp: string;
  metadata?: any;
}

export const getTimelineByPatientId = async (patientId: string): Promise<TimelineEvent[]> => {
  const db = await getMongoDb();
  const collection = db.collection('timeline_events');
  return collection.find({ patientId }).sort({ timestamp: -1 }).toArray();
};
