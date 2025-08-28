import mongoose from "mongoose";

let isConnected = false; // 🔑 Track connection state

const connectDB = async () => {
  try {
    if (isConnected) {
      console.log("Using existing database connection");
      return;
    }

    mongoose.connection.on("connected", () =>
      console.log("Database connected")
    );

    await mongoose.connect(`${process.env.MONGODB_URL}/pingup`);
    isConnected = true;
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDB;
