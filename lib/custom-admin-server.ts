import { cookies } from "next/headers";

import {
  ADMIN_SESSION_COOKIE_NAME,
  verifyAdminSessionToken
} from "@/lib/custom-admin";

export async function getCurrentAdminSession() {
  const cookieStore = await cookies();

  return verifyAdminSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value);
}
