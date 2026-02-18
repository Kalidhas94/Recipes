const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/recipes_db');

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    console.log('Make sure MongoDB is running. You can:');
    console.log('1. Start local MongoDB: mongod');
    console.log('2. Or use MongoDB Atlas: Update MONGODB_URI in .env');
    process.exit(1);
  }
};

module.exports = connectDB;
