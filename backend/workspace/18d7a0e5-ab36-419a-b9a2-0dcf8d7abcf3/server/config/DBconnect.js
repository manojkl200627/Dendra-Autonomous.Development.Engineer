const connectDB = async () => {
  const mongoURI = process.env.mongoURI;

  if (!mongoURI) {
    console.error("Database connection error: process.env.mongoURI is not defined.");
    return;
  }

  if (mongoose.connection?.readyState >= 1) {
    return;
  }

  try {
    await mongoose.connect(mongoURI);
    console.log("DB CONNECTED SUCCESSFULLY");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
  }
};