/**
 * SEO helpers. Every string here is derived from src/content; nothing new is
 * claimed. Owner: SEO.
 */
import { site, hero, about } from "@/content/site";
import { skillGroups } from "@/content/skills";

/** "Software Application Developer at Intel" */
export const roleLine = `${site.role} at ${site.employer}`;

export const siteTitle = `${site.name}, ${roleLine}`;

/** Taken from the hero intro, trimmed to the end-to-end sentence. */
export const siteDescription = `${roleLine}. I build software end to end, from cloud infrastructure and backend services to the screen people use.`;

export const headline = hero.headline;

/** Absolute URL for a path on this site. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}

/** Skill names as listed in content/skills.ts, for schema.org knowsAbout. */
export const knowsAbout: string[] = skillGroups.flatMap((g) => g.skills.map((s) => s.name));

/** "BNM Institute of Technology, Bengaluru" -> "BNM Institute of Technology" */
export const almaMater = about.education.school.split(",")[0].trim();

/**
 * Serialise JSON-LD for a <script> tag. Escapes `<` so a string in the data can
 * never close the script element (per the Next.js JSON-LD guide).
 */
export function jsonLdString(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** The root Open Graph card (src/app/opengraph-image.tsx), for pages that set their own openGraph. */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteTitle,
} as const;

/**
 * Open Graph fields every page shares. Child segments replace `openGraph`
 * wholesale (shallow merge), so pages spread this rather than redefine it.
 */
export const baseOpenGraph = {
  siteName: site.name,
  locale: "en_IN",
} as const;

/** First sentence of a paragraph, for meta descriptions. */
export function firstSentence(text: string): string {
  const m = text.match(/^.+?[.!?](?=\s|$)/);
  return m ? m[0] : text;
}
