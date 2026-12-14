import { cache } from "react";

import { academicPageContentBySchool, type AcademicPageContent } from "@/data/academics";
import { schools, type SchoolId, type SchoolProfile } from "@/data/schools";
import { getSiteContentPath, readPrivateJson, writePrivateJson } from "@/lib/blob-content";
import {
  applyOverrides,
  describeFields,
  flattenContent,
  type SiteContentField,
  type SiteContentOverrides
} from "@/lib/site-content-shared";

export const readSiteOverrides = cache(async (schoolId: SchoolId): Promise<SiteContentOverrides> => {
  try {
    const stored = await readPrivateJson<SiteContentOverrides>(getSiteContentPath(schoolId), {});
    return stored && typeof stored === "object" ? stored : {};
  } catch {
    return {};
  }
});

export function getBaseFlatContent(schoolId: SchoolId) {
  return {
    ...flattenContent(schools[schoolId], "school"),
    ...flattenContent(academicPageContentBySchool[schoolId], "academics")
  };
}

export function getSiteContentFields(schoolId: SchoolId): SiteContentField[] {
  return describeFields(getBaseFlatContent(schoolId));
}

export async function saveSiteOverrides(schoolId: SchoolId, submitted: SiteContentOverrides) {
  const base = getBaseFlatContent(schoolId);
  const cleaned: SiteContentOverrides = {};

  for (const [path, value] of Object.entries(submitted)) {
    if (typeof value === "string" && path in base && value !== base[path]) {
      cleaned[path] = value;
    }
  }

  await writePrivateJson(getSiteContentPath(schoolId), cleaned);
  return cleaned;
}

export async function getSchoolWithOverrides(schoolId: SchoolId): Promise<SchoolProfile> {
  const overrides = await readSiteOverrides(schoolId);
  return applyOverrides(schools[schoolId], overrides, "school");
}

export async function getAcademicContent(schoolId: SchoolId): Promise<AcademicPageContent> {
  const overrides = await readSiteOverrides(schoolId);
  return applyOverrides(academicPageContentBySchool[schoolId], overrides, "academics");
}
