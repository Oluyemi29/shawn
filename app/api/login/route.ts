import ConnectDB from "@/connect/connectDB";
import User from "@/model/userSchema";
import { NextApiRequest } from "next";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  await ConnectDB();

  const user = await User.findOne({ email });

  if (!user) {
    return NextResponse.json({
      success: false,
      message: "User not found",
    });
  }

  const comparePassword = await bcrypt.compare(password, user.password);

  if (!comparePassword) {
    return NextResponse.json({
      success: false,
      message: "Incorrect password",
    });
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET_KEY as string,
    { expiresIn: "7D" },
  );

  const cookieStore = await cookies();

  cookieStore.set("token", token, {
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "lax",
    secure: false,
    path: "/",
    httpOnly: true,
  });

  const { _password, ...others } = user;

  return NextResponse.json({
    success: true,
    message: "Done",
    data: others,
    token: token,
  });
}
