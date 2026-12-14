import type { SchoolProfile } from "@/data/schools";

export default function SchoolStructuredData({ school }: { school: SchoolProfile }) {
  const telephone = `+254${school.contact.phone.replace(/\D/g, "").replace(/^0/, "")}`;
  const email = school.contact.email.includes("@") ? school.contact.email : undefined;
  const organizationId = `${school.siteUrl}/#school`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": organizationId,
        name: school.name,
        alternateName: school.shortName,
        url: school.siteUrl,
        logo: `${school.siteUrl}${school.logo}`,
        image: `${school.siteUrl}${school.heroImage}`,
        description: school.seoDescription,
        ...(school.founded ? { foundingDate: school.founded } : {}),
        slogan: school.motto,
        telephone,
        ...(email ? { email } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: school.contact.address,
          addressLocality: school.location,
          addressCountry: "KE"
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone,
          contactType: "admissions",
          availableLanguage: ["English", "Swahili"],
          ...(email ? { email } : {})
        }
      },
      {
        "@type": "WebSite",
        "@id": `${school.siteUrl}/#website`,
        url: school.siteUrl,
        name: school.name,
        description: school.seoDescription,
        inLanguage: "en-KE",
        publisher: { "@id": organizationId }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
