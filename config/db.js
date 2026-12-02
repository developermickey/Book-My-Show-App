require("dotenv").config();

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL is missing");
    }

    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("Failed to connect DB:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
