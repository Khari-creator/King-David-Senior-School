import { NextResponse } from "next/server";

import { getAdminSessionCookieName } from "@/lib/custom-admin";
import { getRequestSchoolId } from "@/lib/custom-admin-request";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const schoolId = getRequestSchoolId(request);

  const response = NextResponse.json({
    ok: true
  });

  response.cookies.set({
    name: getAdminSessionCookieName(schoolId),
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0
  });

  return response;
}
