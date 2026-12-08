import { site } from "@/content/site";
import { absoluteUrl, almaMater, jsonLdString, knowsAbout } from "@/lib/seo";

/**
 * schema.org Person for the home page. Facts come from src/content only.
 * The email is already public via the contact mailto link, so it's included.
 */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: site.name,
    url: absoluteUrl("/"),
    jobTitle: site.role,
    worksFor: { "@type": "Organization", name: site.employer, url: "https://www.intel.com" },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.split(",")[0].trim(),
      addressCountry: "IN",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: almaMater },
    email: `mailto:${site.email}`,
    sameAs: [site.links.linkedin, site.links.github],
    knowsAbout,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
