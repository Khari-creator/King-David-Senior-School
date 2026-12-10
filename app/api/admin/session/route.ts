import { NextRequest, NextResponse } from "next/server";

import {
  getBlobStoreMissingConfigKeys,
  hasBlobContentStoreConfig,
  hasBlobImageStoreConfig
} from "@/lib/blob-content";
import {
  getAdminSessionCookieName,
  getCustomAdminMissingConfigKeys,
  hasCustomAdminConfig,
  verifyAdminSessionToken
} from "@/lib/custom-admin";
import { getRequestSchoolId } from "@/lib/custom-admin-request";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const schoolId = getRequestSchoolId(request);
  const missingConfigKeys = [...getCustomAdminMissingConfigKeys(schoolId), ...getBlobStoreMissingConfigKeys()];
  const ready = hasCustomAdminConfig(schoolId) && hasBlobContentStoreConfig() && hasBlobImageStoreConfig();

  if (!ready) {
    return NextResponse.json({
      authenticated: false,
      ready: false,
      username: null,
      missingConfigKeys
    });
  }

  const session = verifyAdminSessionToken(
    schoolId,
    request.cookies.get(getAdminSessionCookieName(schoolId))?.value
  );

  return NextResponse.json({
    authenticated: Boolean(session),
    ready,
    username: session?.username ?? null,
    missingConfigKeys
  });
}
