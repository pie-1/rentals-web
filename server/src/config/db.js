import mongoose from 'mongoose';
import { env } from './env.js';

export default async function connectDB() {
  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(env.MONGO_URI);
  console.log(`[db] connected: ${conn.connection.host}/${conn.connection.name}`);
}