import mongoose from "mongoose";

const connectDb = async () => {
  await mongoose.connect("mongodb://0.0.0.0/whatsapp-lite");
  console.log("mongodb connected");
};

export default connectDb;
