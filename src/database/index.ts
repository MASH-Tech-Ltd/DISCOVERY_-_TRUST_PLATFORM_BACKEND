import mongoose from 'mongoose';
import config from '../config';

export const connectDatabase = async (): Promise<void> => {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(config.db.uri, {
      autoIndex: config.env !== 'production',
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB connected successfully: ${mongoose.connection.name}`);

    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB disconnected.');
    });
  } catch (error) {
    console.error('❌ Fatal: MongoDB connection error:', error);
    process.exit(1);
  }
};
