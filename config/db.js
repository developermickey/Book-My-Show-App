require("dotenv").config();

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log(`Database Conneceted Successfully`);
  } catch (error) {
    console.log(`Failed to connect DB`, error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
