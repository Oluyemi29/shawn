import ConnectDB from "@/connect/connectDB";
import User from "@/model/userSchema";
import { NextApiRequest } from "next";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const { username, email, password } = await req.json();
  await ConnectDB();

  const existUser = await User.findOne({ email });

  if (existUser) {
    return NextResponse.json({
      success: false,
      message: "User Already exist",
    });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await User.create({ email, username, password: hashPassword });
  return NextResponse.json({
    success: true,
    message: "Done",
  });
}
