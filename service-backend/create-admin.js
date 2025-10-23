import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/user.model.js';
import connectDB from './src/services/db.service.js';

dotenv.config();
connectDB();

const createAdmin = async () => {
    try {
        const adminExists = await User.findOne({ role: 'admin' });
        if (adminExists) {
            console.log('An admin user already exists.');
            process.exit();
        }

        const admin = await User.create({
            name: 'Admin',
            email: 'admin@gmail.com', // Change this
            username: 'adminuser', // ✅ Add a username
            mobile: '1234567890',   // ✅ Add a mobile number
            password: '000000', // CHANGE THIS
            role: 'admin',
            isApproved: true,
        });

        console.log('Admin user created successfully!');
        console.log(`Email: ${admin.email}`);
        process.exit();

    } catch (error) {
        console.error('Error creating admin user:', error);
        process.exit(1);
    }
};

createAdmin();