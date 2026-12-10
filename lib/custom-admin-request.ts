import { NextRequest, NextResponse } from "next/server";

import { schools, type SchoolId } from "@/data/schools";
import {
  getAdminSessionCookieName,
  isCustomAdminEnabledForSchool,
  verifyAdminSessionToken
} from "@/lib/custom-admin";
import { resolveSchoolIdFromHost } from "@/lib/getSchool";

export function getRequestSchoolId(request: Request): SchoolId {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";

  return resolveSchoolIdFromHost(host);
}

export function requireAdminSession(request: NextRequest) {
  const schoolId = getRequestSchoolId(request);
  const session = isCustomAdminEnabledForSchool(schoolId)
    ? verifyAdminSessionToken(schoolId, request.cookies.get(getAdminSessionCookieName(schoolId))?.value)
    : null;

  if (!session) {
    return {
      schoolId,
      school: schools[schoolId],
      session: null,
      response: NextResponse.json(
        {
          error: "Unauthorized."
        },
        { status: 401 }
      )
    };
  }

  return {
    schoolId,
    school: schools[schoolId],
    session,
    response: null
  };
}
