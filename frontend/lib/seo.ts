/* ============================================================
   SEO helpers, canonical URLs, per-page OpenGraph/Twitter, and
   JSON-LD (structured data) builders. Keep page files thin: they
   call buildMetadata() for <head> tags and the *Schema() helpers
   for structured data rendered via <JsonLd>.
   ============================================================ */
import type { Metadata } from "next";
import { SITE_URL } from "./site";
import { SITE } from "./content";
import { stripHtml } from "./admin/html";

/** Absolute URL for a route path (leaves already-absolute URLs untouched). */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Trim to a clean, tag-free meta description of a sensible length. */
export function metaDescription(input: unknown, max = 160): string {
  const s = stripHtml(input);
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/\s+\S*$/, "").trimEnd() + "…";
}

type BuildMeta = {
  title?: string;
  description?: string;
  /** Route path, used for the canonical URL and og:url. */
  path: string;
  /** Social image (absolute or site-relative). Falls back to the site OG image. */
  image?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  /** Use the title as-is, without the layout's " · Creative Monk" suffix. */
  absoluteTitle?: boolean;
};

/** Must match the title template in app/layout.tsx. */
const BRAND_SUFFIX = " · Creative Monk";
/** Google shows roughly 60 characters of a title before truncating. */
const TITLE_MAX = 60;

/**
 * Metadata with canonical + OpenGraph + Twitter, all consistent. Titles/
 * descriptions are HTML-stripped so legacy WordPress markup never leaks into
 * <title> or social previews. Title flows through the layout's `%s · Creative
 * Monk` template; og/twitter titles are set explicitly so they're never empty.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex,
  absoluteTitle,
}: BuildMeta): Metadata {
  const url = absoluteUrl(path);
  // Imported WordPress titles sometimes end in a full stop; titles shouldn't.
  const cleanTitle = title ? stripHtml(title).trim().replace(/[.!]+$/, "") : undefined;
  // Drop the brand suffix when it would push the title past what Google shows,
  // so the keyword survives instead of being cut off mid-word.
  const pageTitle =
    cleanTitle && (absoluteTitle || cleanTitle.length + BRAND_SUFFIX.length > TITLE_MAX)
      ? { absolute: cleanTitle }
      : cleanTitle;
  const desc = description ? metaDescription(description) : undefined;
  const img = absoluteUrl(image || "/opengraph-image");

  return {
    ...(pageTitle ? { title: pageTitle } : {}),
    ...(desc ? { description: desc } : {}),
    alternates: { canonical: url },
    openGraph: {
      ...(cleanTitle ? { title: cleanTitle } : {}),
      ...(desc ? { description: desc } : {}),
      url,
      type: type === "profile" ? "website" : type,
      siteName: SITE.name,
      images: [{ url: img, width: 1200, height: 630 }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(cleanTitle ? { title: cleanTitle } : {}),
      ...(desc ? { description: desc } : {}),
      images: [img],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/* ───────────────────────── JSON-LD builders ───────────────────────── */

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** The brand entity, referenced by @id from other schemas. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    email: SITE.email,
    telephone: SITE.phoneHref,
    foundingDate: String(SITE.founded),
    description:
      "A full-service creative & digital growth studio from Chandigarh, India, brand, web, performance marketing and motion under one roof.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office 11–12, 9th Floor, Sushma Infinium",
      addressLocality: "Zirakpur",
      addressRegion: "Punjab",
      postalCode: "140603",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.phoneHref,
      email: SITE.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    sameAs: SITE.socials.map((s) => s.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: SITE_URL,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/** BreadcrumbList from ordered {name, path} crumbs. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: stripHtml(it.name),
      item: absoluteUrl(it.path),
    })),
  };
}

/** FAQPage from {q,a} pairs (drives FAQ rich results). */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: stripHtml(f.q),
      acceptedAnswer: { "@type": "Answer", text: stripHtml(f.a) },
    })),
  };
}

/** Article (blog post) schema. */
export function articleSchema(post: {
  slug: string;
  title: string;
  excerpt?: string;
  date: string;
  cover?: string;
  category?: string;
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: stripHtml(post.title).slice(0, 110),
    ...(post.excerpt ? { description: metaDescription(post.excerpt) } : {}),
    image: [absoluteUrl(post.cover || "/opengraph-image")],
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    ...(post.category ? { articleSection: post.category } : {}),
    author: { "@id": ORG_ID, name: SITE.name },
    publisher: { "@id": ORG_ID },
  };
}

/** Service offered by the studio. */
export function serviceSchema(opts: {
  name: string;
  description?: string;
  path: string;
  areaServed?: string;
  /** The generic service ("SEO") when `name` is a keyword heading. */
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: stripHtml(opts.name),
    ...(opts.description ? { description: metaDescription(opts.description, 300) } : {}),
    url: absoluteUrl(opts.path),
    provider: { "@id": opts.areaServed && opts.areaServed !== "IN" ? `${SITE_URL}/#studio` : ORG_ID },
    areaServed:
      opts.areaServed && opts.areaServed !== "IN"
        ? { "@type": "City", name: opts.areaServed }
        : { "@type": "Country", name: "India" },
    serviceType: stripHtml(opts.serviceType || opts.name),
  };
}

/** Google Maps link for the studio. */
export const STUDIO_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Creative+Monk+Sushma+Infinium+Zirakpur";

/** The studio itself as a local business, for the homepage, contact and city pages. */
export function studioSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#studio`,
    name: SITE.name,
    description:
      "Digital marketing agency in Chandigarh Tricity: SEO, Google and Meta Ads, social media, website design and branding.",
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    logo: `${SITE_URL}/icon.png`,
    telephone: SITE.phoneHref,
    email: SITE.email,
    priceRange: "₹₹",
    foundingDate: String(SITE.founded),
    parentOrganization: { "@id": ORG_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office 11–12, 9th Floor, Sushma Infinium, Chandigarh-Ambala Highway",
      addressLocality: "Zirakpur",
      addressRegion: "Punjab",
      postalCode: "140603",
      addressCountry: "IN",
    },
    // Sushma Infinium (OpenStreetMap way 704386280).
    geo: { "@type": "GeoCoordinates", latitude: 30.6384, longitude: 76.82459 },
    hasMap: STUDIO_MAP_URL,
    areaServed: [
      ...["Chandigarh", "Mohali", "Panchkula", "Zirakpur"].map((name) => ({ "@type": "City", name })),
      { "@type": "Country", name: "India" },
    ],
    knowsAbout: [
      "Digital marketing",
      "Search engine optimisation",
      "Google Ads",
      "Meta Ads",
      "Social media marketing",
      "Website design and development",
      "Branding",
    ],
    sameAs: SITE.socials.map((s) => s.href),
  };
}

/**
 * City landing pages. There is one studio (Zirakpur), so city pages describe
 * that same business, by the same @id, serving the city, rather than inventing
 * a "Creative Monk, Mohali" branch at the Zirakpur address, which reads as a
 * fake location to Google.
 */
export function localBusinessSchema(opts: { city: string; region?: string; path: string }) {
  const studio = studioSchema();
  return {
    ...studio,
    areaServed: [
      { "@type": "City", name: opts.city },
      ...studio.areaServed.filter((a) => a.name !== opts.city),
    ],
  };
}

/* ───────────── JobPosting (Google Jobs) ───────────── */

type SalaryUnit = "MONTH" | "YEAR" | "HOUR";

const PERIOD_UNIT: Record<string, SalaryUnit> = { Month: "MONTH", Year: "YEAR", Hour: "HOUR" };

const EMPLOYMENT_TYPE: Record<string, string> = {
  "Full-time": "FULL_TIME",
  "Part-time": "PART_TIME",
  Contract: "CONTRACTOR",
  Internship: "INTERN",
};

/**
 * Reads a pay range from display text such as "₹20,000–₹35,000/mo",
 * "₹60k–1.1L/mo" or "4–6 LPA". Returns null unless both an amount and a pay
 * period are stated, so nothing is guessed.
 */
export function parseSalary(text?: string): { min: number; max?: number; unit: SalaryUnit } | null {
  if (!text) return null;
  const t = text.toLowerCase().replace(/,/g, "");
  const unit: SalaryUnit | null = /lpa|\/\s*(yr|year|annum)|per (year|annum)|p\.?a\b/.test(t)
    ? "YEAR"
    : /\/\s*(hr|hour)|per hour/.test(t)
      ? "HOUR"
      : /\/\s*(mo|month)|per month/.test(t)
        ? "MONTH"
        : null;
  if (!unit) return null;

  const MULT: Record<string, number> = { k: 1e3, l: 1e5, lakh: 1e5, lac: 1e5, lpa: 1e5, cr: 1e7 };
  const tokens = [...t.matchAll(/(\d+(?:\.\d+)?)\s*(lakh|lac|lpa|cr|k|l)?(?![a-z])/g)].map((m) => ({
    n: parseFloat(m[1]),
    suffix: m[2],
  }));
  // "4–6 LPA": a bare number takes the suffix of the one after it.
  for (let i = tokens.length - 2; i >= 0; i--) tokens[i].suffix ??= tokens[i + 1].suffix;
  const amounts = tokens.map((x) => Math.round(x.n * (x.suffix ? MULT[x.suffix] : 1))).filter((n) => n >= 100);
  if (!amounts.length) return null;
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  return max > min ? { min, max, unit } : { min, unit };
}

/** "2–4 years" → 24 (the lower bound, in months). */
function experienceMonths(text?: string): number | null {
  if (!text || !/year|yr/i.test(text)) return null;
  const m = text.match(/(\d+(?:\.\d+)?)/);
  return m ? Math.round(parseFloat(m[1]) * 12) : null;
}

const isoDate = (v?: string) => {
  if (!v) return undefined;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
};

export function jobPostingSchema(role: {
  title: string;
  slug: string;
  summary?: string;
  description?: string;
  type?: string;
  experience?: string;
  salary?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryPeriod?: string;
  workplace?: string;
  datePosted?: string;
  validThrough?: string;
  applyUrl?: string;
  _createdAt?: string;
}) {
  const posted = isoDate(role.datePosted) || isoDate(role._createdAt);
  const closes = isoDate(role.validThrough);
  const remote = role.workplace === "Remote";

  const salary =
    role.salaryMin && role.salaryPeriod
      ? { min: role.salaryMin, max: role.salaryMax, unit: PERIOD_UNIT[role.salaryPeriod] ?? "MONTH" }
      : parseSalary(role.salary);
  const months = experienceMonths(role.experience);

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: role.description || `<p>${role.summary || role.title}</p>`,
    identifier: { "@type": "PropertyValue", name: SITE.name, value: role.slug },
    ...(posted ? { datePosted: posted } : {}),
    ...(closes ? { validThrough: `${closes}T23:59:59+05:30` } : {}),
    employmentType: EMPLOYMENT_TYPE[role.type || "Full-time"] ?? "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: SITE.name,
      sameAs: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
    },
    ...(remote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: "India" },
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Office 11–12, 9th Floor, Sushma Infinium",
              addressLocality: "Zirakpur",
              addressRegion: "Punjab",
              postalCode: "140603",
              addressCountry: "IN",
            },
          },
        }),
    ...(salary
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "INR",
            value: {
              "@type": "QuantitativeValue",
              ...(salary.max ? { minValue: salary.min, maxValue: salary.max } : { value: salary.min }),
              unitText: salary.unit,
            },
          },
        }
      : {}),
    ...(months
      ? {
          experienceRequirements: {
            "@type": "OccupationalExperienceRequirements",
            monthsOfExperience: months,
          },
        }
      : {}),
    industry: "Marketing and Advertising",
    directApply: !role.applyUrl,
    url: absoluteUrl(`/careers/${role.slug}`),
  };
}

/* ───────────── Blog helpers ───────────── */

/** Body HTML for a post (rich text, or a legacy array of paragraphs). */
export function postBodyHtml(body: unknown): string {
  return Array.isArray(body) ? (body as string[]).map((p) => `<p>${p}</p>`).join("") : String(body ?? "");
}

/** The excerpt, or the article's opening when an imported post has none. */
export function postDescription(post: { excerpt?: string; body?: unknown }): string {
  return post.excerpt?.trim() || stripHtml(postBodyHtml(post.body));
}

/**
 * Gives every in-article <img> without alt text a descriptive one. Imported
 * WordPress posts often have none, which costs image search and accessibility.
 */
export function withImageAlts(html: string, title: string): string {
  let n = 0;
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\balt="[^"]+"/i.test(tag)) return tag;
    n += 1;
    const alt = `${title.replace(/"/g, "&quot;")}${n > 1 ? `, image ${n}` : ""}`;
    return /\balt=""/i.test(tag) ? tag.replace(/\balt=""/i, `alt="${alt}"`) : tag.replace(/<img\b/i, `<img alt="${alt}"`);
  });
}
