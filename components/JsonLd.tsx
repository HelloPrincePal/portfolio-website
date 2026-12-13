import { site, siteUrl } from "@/lib/site";

/** schema.org structured data, rendered server-side so crawlers and AI agents read it without running JS. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${site.name} | Portfolio`,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: site.name,
        url: siteUrl,
        jobTitle: site.jobTitle,
        description: site.description,
        knowsAbout: site.knowsAbout,
        worksFor: { "@type": "Organization", name: site.employer.name, url: site.employer.url },
        ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
        mainEntityOfPage: { "@id": `${siteUrl}/#website` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
