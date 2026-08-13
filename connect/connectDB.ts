import mongoose from "mongoose";

const ConnectDB = async () => {
  const conn = await mongoose.connect(process.env.DATABASE_URL as string);
  if (conn) {
    return console.log(conn.connection.host);
  }
};

export default ConnectDB;
