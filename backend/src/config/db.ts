import mongoose from "mongoose";

async function connectDB() {
  await mongoose.connect("mongodb://localhost:27017/micro_banking");
  console.log("MongoDB connected");
}
export default connectDB;
