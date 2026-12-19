import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { profile } from "@/data/profile";

export async function verifiedEmail(req: NextRequest) {
  if (!process.env.NEXTAUTH_SECRET) return null;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  return token?.verifiedGoogle === true ? token.email?.toLowerCase() : null;
}
export async function ownerOnly(req: NextRequest) {
  if ((await verifiedEmail(req)) !== profile.email.toLowerCase()) {
    return NextResponse.json(
      { success: false, error: "Owner sign-in required." },
      { status: 403 },
    );
  }
}
