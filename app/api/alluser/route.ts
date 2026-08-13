import ConnectDB from "@/connect/connectDB";
import User from "@/model/userSchema";
import { NextApiRequest } from "next";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

interface Decode {
  id: string;
}
export async function GET() {
  await ConnectDB();

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return NextResponse.json({
      success: false,
      message: "Kindly login first",
      redirect: "/login",
    });
  }
  const decode = jwt.verify(token, process.env.JWT_SECRET_KEY as string);

  const { id } = decode as Decode;
  if (!id) {
    return NextResponse.json({
      success: false,
      message: "token expiry",
      redirect: "/login",
    });
  }
  const user = await User.findById(id);

  if (!user) {
    return NextResponse.json({
      success: false,
      message: "invalid token",
      redirect: "/login",
    });
  }
  const users = await User.find();

  return NextResponse.json({
    success: true,
    message: "Done",
    data: users,
  });
}
