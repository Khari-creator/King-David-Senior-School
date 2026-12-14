import { NextRequest, NextResponse } from "next/server";

import { requireAdminSession } from "@/lib/custom-admin-request";
import { getSiteContentFields, readSiteOverrides, saveSiteOverrides } from "@/lib/site-content";
import type { SiteContentOverrides } from "@/lib/site-content-shared";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const { response, schoolId } = requireAdminSession(request);

  if (response) {
    return response;
  }

  try {
    const overrides = await readSiteOverrides(schoolId);
    const fields = getSiteContentFields(schoolId).map((field) => ({
      ...field,
      value: overrides[field.path] ?? field.base
    }));

    return NextResponse.json({ fields });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not load site content." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const { response, schoolId } = requireAdminSession(request);

  if (response) {
    return response;
  }

  try {
    const body = (await request.json()) as { overrides?: SiteContentOverrides };

    if (!body.overrides || typeof body.overrides !== "object") {
      return NextResponse.json({ error: "Overrides are required." }, { status: 400 });
    }

    const saved = await saveSiteOverrides(schoolId, body.overrides);
    return NextResponse.json({ ok: true, count: Object.keys(saved).length });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save site content." },
      { status: 500 }
    );
  }
}
