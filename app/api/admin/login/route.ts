import { NextResponse } from "next/server";

import {
  createAdminSessionToken,
  getAdminSessionCookieName,
  getAdminSessionMaxAge,
  hasCustomAdminConfig,
  validateCustomAdminCredentials
} from "@/lib/custom-admin";
import { getRequestSchoolId } from "@/lib/custom-admin-request";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const schoolId = getRequestSchoolId(request);

  if (!hasCustomAdminConfig(schoolId)) {
    return NextResponse.json(
      {
        error: "Custom admin credentials are not configured."
      },
      { status: 500 }
    );
  }

  const body = (await request.json()) as {
    username?: string;
    password?: string;
  };

  const username = body.username?.trim() ?? "";
  const password = body.password ?? "";

  if (!validateCustomAdminCredentials(schoolId, username, password)) {
    return NextResponse.json(
      {
        error: "Invalid login details."
      },
      { status: 401 }
    );
  }

  const response = NextResponse.json({
    ok: true
  });

  response.cookies.set({
    name: getAdminSessionCookieName(schoolId),
    value: createAdminSessionToken(schoolId),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: getAdminSessionMaxAge()
  });

  return response;
}
