import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import User from '../src/models/User.js';
import bcrypt from 'bcryptjs';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`Failed to connect to local MongoDB (${error.message}).`);
    console.log(`Starting in-memory MongoDB fallback...`);

    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();

    const conn = await mongoose.connect(uri);
    console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);

    // Auto-seed for development ease
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Seeding in-memory database...');
      const salt = await bcrypt.genSalt(10);
      const adminPassword = await bcrypt.hash('admin123', salt);
      const driverPassword = await bcrypt.hash('driver123', salt);

      await User.create({
        name: 'Admin User',
        email: 'admin@ecotrack.com',
        password: adminPassword,
        role: 'admin'
      });

      await User.create({
        name: 'Driver One',
        email: 'driver1@ecotrack.com',
        password: driverPassword,
        role: 'driver'
      });
      console.log('In-memory database seeded with default users.');
    }

    console.log(`\n======================================================`);
    console.log(`⚠️  NOTE: Using volatile in-memory database.`);
    console.log(`To seed data, kill this server, run your local Mongo service,`);
    console.log(`and run "npm run seed". Or use the app with empty data.`);
    console.log(`======================================================\n`);
  }
};

export default connectDB;
