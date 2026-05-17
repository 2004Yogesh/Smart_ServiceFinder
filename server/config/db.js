const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('❌ MONGODB_URI is not defined in .env file');
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000, // 10s timeout instead of 30s default
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);

    if (error.message.includes('whitelist')) {
      console.error('💡 FIX: Go to MongoDB Atlas → Network Access → Add your current IP or allow 0.0.0.0/0');
    } else if (error.message.includes('authentication')) {
      console.error('💡 FIX: Check your MONGODB_URI username and password in .env');
    }

    process.exit(1);
  }
};

module.exports = connectDB;
