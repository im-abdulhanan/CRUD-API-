import mongoose from "mongoose";
export const conn = async (req, res) => {
  try {
    await mongoose.connect(process.env.DB_URL)
    console.log("MongoDB connected");
  } catch (error) {
    console.log("MongoDB connection error: ", error.message);
    process.exit(1);
  }
};
