const mongoose = require('mongoose');

const MONG_URI = 'mongodb://localhost:27017/Alib';

async function connectDB() {
  try {
    await mongoose.connect(MONG_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
