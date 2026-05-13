import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/userModel.js';

mongoose.connect('mongodb://127.0.0.1:27017/ecommerce');

const seed = async () => {
  await User.deleteMany();

  await User.insertMany([
    {
      name: 'Admin',
      email: 'admin@example.com',
      password: bcrypt.hashSync('123456'),
      isAdmin: true,
    },
  ]);

  console.log('Admin Created');
  process.exit();
};

seed();