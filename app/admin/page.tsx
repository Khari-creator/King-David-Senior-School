import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Images, PenSquare, ShieldCheck } from "lucide-react";

import AdminSignInPanel from "@/components/admin/AdminSignInPanel";
import PageHero from "@/components/PageHero";
import { isBlogEnabledForSchool } from "@/lib/blog-shared";
import { getBlobStoreMissingConfigKeys, hasBlobContentStoreConfig, hasBlobImageStoreConfig } from "@/lib/blob-content";
import { isCustomAdminEnabledForSchool, getCustomAdminMissingConfigKeys, hasCustomAdminConfig } from "@/lib/custom-admin";
import { getCurrentAdminSession } from "@/lib/custom-admin-server";
import { getSchoolContext } from "@/lib/getSchool";
import { buildMetadata } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { school, origin } = await getSchoolContext();

  return {
    ...buildMetadata({
      school,
      origin,
      pathname: "/admin",
      title: "Admin",
      description: `Manage ${school.shortName} content and media.`
    }),
    robots: {
      index: false,
      follow: false
    }
  };
}

export default async function AdminPage() {
  const { school } = await getSchoolContext();

  if (!isCustomAdminEnabledForSchool(school.id)) {
    notFound();
  }

  const session = await getCurrentAdminSession(school.id);
  const isReady = hasCustomAdminConfig(school.id) && hasBlobContentStoreConfig() && hasBlobImageStoreConfig();
  const missingConfigKeys = [...getCustomAdminMissingConfigKeys(school.id), ...getBlobStoreMissingConfigKeys()];

  if (!session) {
    return (
      <>
        <PageHero
          school={school}
          eyebrow="Admin"
          title={`Sign in to the ${school.shortName} admin panel.`}
          description="Admin access is protected. Enter the configured admin credentials to open blog and gallery management."
        />

        {isReady ? (
          <AdminSignInPanel school={school} />
        ) : (
          <section className="shell section-space">
            <article className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--school-tint)] text-[var(--school-primary)]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-slate-950">
                Custom admin setup is not complete yet.
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
                Add the required admin and Blob environment variables before this secure admin panel can be used.
              </p>
              {missingConfigKeys.length > 0 ? (
                <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Missing keys</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {missingConfigKeys.map((key) => (
                      <code
                        key={key}
                        className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-[var(--school-primary)]"
                      >
                        {key}
                      </code>
                    ))}
                  </div>
                </div>
              ) : null}
            </article>
          </section>
        )}
      </>
    );
  }

  const tools = [
    ...(isBlogEnabledForSchool(school.id)
      ? [
          {
            title: "Blog Manager",
            description: "Write posts, upload cover images, save drafts, and publish school updates.",
            href: "/admin/blog",
            icon: PenSquare
          }
        ]
      : []),
    {
      title: "Gallery Manager",
      description: "Add, edit, feature, and remove gallery images used on the gallery page and homepage highlights.",
      href: "/admin/gallery",
      icon: Images
    },
    {
      title: "Site Content",
      description: "Edit page wording, programs, contact details and replace the images used across the website.",
      href: "/admin/content",
      icon: PenSquare
    }
  ];

  return (
    <>
      <PageHero
        school={school}
        eyebrow="Admin"
        title={`${school.shortName} content workspace.`}
        description="Choose a content area to manage. The admin workspace is designed for school updates, gallery media, and homepage visual highlights."
      />

      <section className="shell section-space">
        <div className="grid gap-5 xl:grid-cols-2">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group block rounded-[1.9rem] border border-slate-200 bg-white p-6 shadow-panel transition hover:-translate-y-1 hover:shadow-[0_28px_70px_-40px_rgba(15,23,42,0.22)] sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-[var(--school-tint)] text-[var(--school-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-slate-950">
                  {tool.title}
                </h2>
                <p className="mt-3 text-base leading-8 text-slate-600">{tool.description}</p>
              </Link>
            );
          })}
        </div>

        <article className="mt-6 rounded-[1.9rem] border border-slate-200 bg-white p-6 shadow-panel sm:p-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-[var(--school-tint)] text-[var(--school-primary)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-slate-950">
            Secure school-only access
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">
            Each admin area checks the custom admin login session before it allows editing, publishing, image uploads,
            or deletion.
          </p>
        </article>
      </section>
    </>
  );
}
