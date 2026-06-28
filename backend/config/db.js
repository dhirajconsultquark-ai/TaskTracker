import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { seedDatabase } from './seed.js';

let mongod = null;

export const connectDB = async () => {
  try {
    let dbUrl = process.env.MONGODB_URI;

    if (!dbUrl) {
      console.log('⚠️ No MONGODB_URI found in environment variables.');
      console.log('🚀 Starting in-memory MongoDB Server for zero-setup execution...');
      
      // Spin up in-memory MongoDB server
      mongod = await MongoMemoryServer.create({
        spawn: {
          timeout: 60000 // 60 seconds spawn timeout
        }
      });
      dbUrl = mongod.getUri();
      
      console.log(`✅ In-memory MongoDB Server started at: ${dbUrl}`);
    }

    const conn = await mongoose.connect(dbUrl);
    console.log(`🎉 MongoDB Connected: ${conn.connection.host}`);
    await seedDatabase();
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export const closeDB = async () => {
  try {
    await mongoose.connection.close();
    if (mongod) {
      await mongod.stop();
      console.log('🔒 In-memory MongoDB Server stopped.');
    }
  } catch (error) {
    console.error(`❌ Error during database closing: ${error.message}`);
  }
};
