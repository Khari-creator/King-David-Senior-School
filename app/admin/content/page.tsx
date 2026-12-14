import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import SiteContentAdmin from "@/components/admin/SiteContentAdmin";
import PageHero from "@/components/PageHero";
import { isCustomAdminEnabledForSchool } from "@/lib/custom-admin";
import { getCurrentAdminSession } from "@/lib/custom-admin-server";
import { getSchoolContext } from "@/lib/getSchool";
import { buildMetadata } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { school, origin } = await getSchoolContext();

  return {
    ...buildMetadata({
      school,
      origin,
      pathname: "/admin/content",
      title: "Site Content Admin",
      description: `Edit ${school.shortName} website wording and images.`
    }),
    robots: {
      index: false,
      follow: false
    }
  };
}

export default async function AdminContentPage() {
  const { school } = await getSchoolContext();

  if (!isCustomAdminEnabledForSchool(school.id)) {
    notFound();
  }

  const session = await getCurrentAdminSession(school.id);

  if (!session) {
    redirect("/admin");
  }

  return (
    <>
      <PageHero
        school={school}
        eyebrow="Admin"
        title={`Edit the ${school.shortName} website content.`}
        description="Change wording, contact details, programs and replace images used across the site."
      />
      <SiteContentAdmin />
    </>
  );
}
