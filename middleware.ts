import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "./model/userSchema";
import ConnectDB from "./connect/connectDB";

interface Decode {
  id: string;
}

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ["/alluser/:path*"],
};
