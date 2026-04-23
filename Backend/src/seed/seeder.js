import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../../config/db.js';
import User from '../models/User.js';
import Driver from '../models/Driver.js';
import Trip from '../models/Trip.js';
import TrainingModule from '../models/TrainingModule.js';
import Insight from '../models/Insight.js';
import Notification from '../models/Notification.js';

// Import Mock Data (Make sure this path is correct if we copy the file or read it directly)
import { drivers, trips, trainingModules, insights, dashboardStats } from '../../../Frontend/src/data/mockData.js';

dotenv.config({ path: '../../.env' }); // Adjusted for nested path
if (!process.env.MONGO_URI) {
  // try one level up if run from root
  dotenv.config({ path: './.env' });
}

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Driver.deleteMany();
    await Trip.deleteMany();
    await TrainingModule.deleteMany();
    await Insight.deleteMany();
    await Notification.deleteMany();

    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', salt);
    const driverPassword = await bcrypt.hash('driver123', salt);

    const createdAdmin = await User.create({
      name: 'Admin User',
      email: 'admin@ecotrack.com',
      password: adminPassword,
      role: 'admin'
    });

    console.log('Admin User Created');

    // Create Drivers and their User accounts
    const dbDrivers = [];
    for (const d of drivers) {
      const user = await User.create({
        name: d.name,
        email: `driver${d.id}@ecotrack.com`,
        password: driverPassword,
        role: 'driver'
      });

      const driver = await Driver.create({
        user: user._id,
        name: d.name,
        avatar: d.avatar,
        phone: d.phone,
        vehicle: d.vehicle,
        status: d.status,
        trips: d.trips,
        rating: d.rating,
        fuelSaved: d.fuelSaved,
        co2Reduced: d.co2Reduced,
        joinDate: new Date(d.joinDate)
      });
      dbDrivers.push({ originalId: d.id, _id: driver._id });
    }
    console.log('Drivers Created');

    // Create Trips
    const dbTrips = trips.map(t => {
      // Find the corresponding DB driver ID
      const driverDoc = dbDrivers.find(d => d.originalId === t.driverId);
      return {
        tripId: t.id,
        driver: driverDoc._id,
        from: t.from,
        to: t.to,
        distance: t.distance,
        duration: t.duration,
        fuel: t.fuel,
        co2: t.co2,
        cost: t.cost,
        status: t.status,
        date: new Date(t.date),
        rating: t.rating,
        route: t.route
      };
    });
    await Trip.insertMany(dbTrips);
    console.log('Trips Created');

    // Create Training Modules
    const dbTraining = trainingModules.map(t => ({
      title: t.title,
      description: t.description,
      duration: t.duration,
      level: t.level,
      lessons: t.lessons,
      icon: t.icon
    }));
    await TrainingModule.insertMany(dbTraining);
    console.log('Training Modules Created');

    // Create Insights
    const dbInsights = insights.map(i => ({
      text: i.text,
      type: i.type,
      icon: i.icon
    }));
    await Insight.insertMany(dbInsights);
    console.log('Insights Created');

    // Create sample Notification
    await Notification.create({
      title: 'System Initialized',
      message: 'Database seeded with mock data successfully.',
      type: 'success',
      time: 'Just now'
    });
    console.log('Notifications Created');

    console.log('Data Imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
