import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AcademicSectionPage from "@/components/AcademicSectionPage";
import {
  academicPageContentBySchool
} from "@/data/academics";
import { getAcademicContent } from "@/lib/site-content";
import { getSchoolContext } from "@/lib/getSchool";
import { buildMetadata } from "@/lib/utils";

type AcademicSectionRouteProps = {
  params: Promise<{
    section: string;
  }>;
};

export function generateStaticParams() {
  const sectionIds = new Set<string>();

  Object.values(academicPageContentBySchool).forEach((pageContent) => {
    pageContent.sections.forEach((section) => {
      sectionIds.add(section.id);
    });
  });

  return Array.from(sectionIds).map((section) => ({ section }));
}

export async function generateMetadata({
  params
}: AcademicSectionRouteProps): Promise<Metadata> {
  const { school, origin } = await getSchoolContext();
  const { section: sectionId } = await params;
  const academicSection = (await getAcademicContent(school.id)).sections.find((item) => item.id === sectionId);

  return buildMetadata({
    school,
    origin,
    pathname: `/academics/${sectionId}`,
    title: academicSection ? `${academicSection.label} Academics` : "Academics",
    description: academicSection
      ? `Explore the ${academicSection.label.toLowerCase()} pathway at ${school.name}, including the learning focus, student support, and next academic steps.`
      : `Explore the academic pathways at ${school.name}.`
  });
}

export default async function AcademicSectionRoute({
  params
}: AcademicSectionRouteProps) {
  const { school } = await getSchoolContext();
  const { section: sectionId } = await params;
  const pageContent = await getAcademicContent(school.id);
  const academicSection = pageContent.sections.find((item) => item.id === sectionId);

  if (!academicSection) {
    notFound();
  }

  return (
    <AcademicSectionPage
      school={school}
      pageContent={pageContent}
      section={academicSection}
    />
  );
}
