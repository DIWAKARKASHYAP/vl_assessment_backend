import mongoose from "mongoose";

const MONGO_URL = "mongodb://127.0.0.1:27017/myapp"; // NO ENV USED

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB Error:", err);
    process.exit(1);
  }
};
