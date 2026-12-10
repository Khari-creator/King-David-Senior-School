import { cookies } from "next/headers";

import type { SchoolId } from "@/data/schools";
import { getAdminSessionCookieName, verifyAdminSessionToken } from "@/lib/custom-admin";

export async function getCurrentAdminSession(schoolId: SchoolId) {
  const cookieStore = await cookies();

  return verifyAdminSessionToken(schoolId, cookieStore.get(getAdminSessionCookieName(schoolId))?.value);
}
