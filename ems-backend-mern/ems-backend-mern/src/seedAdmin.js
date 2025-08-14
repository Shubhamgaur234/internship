import dotenv from 'dotenv';
dotenv.config();
import { connectDB } from './config/db.js';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js'; // adjust path if needed
import Employee from './models/Employee.js'; // adjust path if needed

const seedAdmin = async () => {
  try {

    await connectDB();

    console.log('Connected to MongoDB');

    const existingAdmin = await User.findOne({ email: 'admin@ems.com' });
    if (existingAdmin) {
      console.log('Admin already exists:', existingAdmin.email);
      process.exit();
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      email: 'admin@ems.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'admin',
      enabled: true
    });

    await Employee.create({
      _empid: 'EMP001',
      user: adminUser._id,
      address: 'HQ Office',
      addressType: 'office',
      mobile: '9999999999',
      remainingLeave: 20
    });

    console.log('✅ Admin created: admin@ems.com / admin123');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedAdmin();
