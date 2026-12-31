import mongoose from 'mongoose';

export const dbAddress = process.env.MONGO_URI || 'mongodb://127.0.0.1:27028';

export async function openDatabase(dbName) {
  return mongoose.connect(dbAddress, { dbName, serverSelectionTimeoutMS: 6000 });
}
