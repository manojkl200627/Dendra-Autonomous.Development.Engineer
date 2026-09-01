import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  const mongoURI = process.env.mongoURI;

  if (!mongoURI) {
    console.error("MongoDB connection error: process.env.mongoURI is not defined.");
    return;
  }

  try {
    await mongoose.connect(mongoURI);
    console.log("DB CONNECTED SUCCESSFULLY");
  } catch (error) {
    console.error("Database connection error:", error);
  }
};

export default connectDB;

