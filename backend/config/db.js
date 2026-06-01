import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/food-del");
    console.log("DB Connected");
  } catch (err) {
    console.error("Error connecting to database:", err);
  }
};