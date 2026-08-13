import mongoose from "mongoose";

const ConnectDB = async () => {
  await mongoose.connect(process.env.DATABASE_URL as string);
};

export default ConnectDB;
