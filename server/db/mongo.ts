import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URL as string;
const client = new MongoClient(uri);

let db: any = null;

export const getMongoDb = async () => {
  if (db) return db;
  await client.connect();
  db = client.db('bearcare');
  return db;
};
