/* ============================================================
   BLOG → LANDING PAGE LINKS

   Many legacy posts were written around money keywords ("best PPC
   company in Chandigarh") and now compete with the landing pages built
   for those searches. Each article links to the page that should rank,
   with that page's keyword as the anchor, so Google consolidates the
   signal there and readers have an obvious next step.
   ============================================================ */
import { PSEO_PLACES, PSEO_SERVICES, PSEO_INDUSTRIES, pseoLabel } from "./pseo";

type Link = { href: string; label: string };

const SERVICE_RULES: [RegExp, string][] = [
  [/\b(ppc|google[- ]ads|adwords|call[- ]ads|display[- ]ads|paid[- ]search|paid[- ]advertising|online[- ]ads|bidding)\b/, "google-ads"],
  [/\b(facebook|meta[- ]ads|instagram[- ]ads)\b/, "meta-ads"],
  [/\b(social|instagram|influencer|smo)\b/, "social-media-marketing"],
  [/\b(graphic[- ]design|designing[- ]tips|capturing[- ]the[- ]attention)\b/, "graphic-design"],
  [/\b(logo|brand[- ]identity|branding|brand[- ]development|brand[- ]awareness|reputation)\b/, "branding"],
  [/\b(web[- ]design|website|landing[- ]page|elementor|wordpress|amp|accelerated[- ]mobile)\b/, "web-development"],
  [/\b(seo|search[- ]engine|keyword|ranking|indexing|google[- ]my[- ]business|business[- ]profile|map[- ]pack|organic|aeo|heading[- ]tags)\b/, "seo"],
  [/\b(content)\b/, "content-marketing"],
];

const INDUSTRY_RULES: [RegExp, string][] = [
  [/\breal[- ]estates?\b/, "real-estate"],
  [/\b(shopify|e-?commerce|online[- ]store)\b/, "d2c-ecommerce"],
  [/\b(beauty|cosmetics|luxury)\b/, "d2c-ecommerce"],
];

/**
 * The landing pages an article should point to: its service in its city
 * (Chandigarh when no city is named, the largest market), plus the
 * matching industry page when the post is about one.
 */
export function blogTargets(post: { slug: string; title?: string }): {
  primary: Link & { article: string; phrase: string };
  more: Link[];
} {
  const text = `${post.slug.replace(/-/g, " ")} ${post.title || ""}`.toLowerCase();

  const svcSlug = SERVICE_RULES.find(([re]) => re.test(text))?.[1] ?? "digital-marketing";
  const service = PSEO_SERVICES.find((s) => s.slug === svcSlug) ?? PSEO_SERVICES[0];
  const place = PSEO_PLACES.find((p) => text.includes(p.slug)) ?? PSEO_PLACES[0];

  const primary = {
    href: `/${service.slug}-in-${place.slug}`,
    label: pseoLabel(service, { kind: "location", place }),
    article: service.article,
    phrase: `${service.providerShort} in ${place.name}`,
  };

  const more: Link[] = [];
  const indSlug = INDUSTRY_RULES.find(([re]) => re.test(text))?.[1];
  const industry = PSEO_INDUSTRIES.find((i) => i.slug === indSlug);
  if (industry) {
    const s = service.locationsOnly ? PSEO_SERVICES[0] : service;
    more.push({ href: `/${s.slug}-for-${industry.slug}`, label: pseoLabel(s, { kind: "industry", industry }) });
  }
  // The same service in the other Tricity cities.
  for (const p of PSEO_PLACES)
    if (p.slug !== place.slug)
      more.push({ href: `/${service.slug}-in-${p.slug}`, label: pseoLabel(service, { kind: "location", place: p }) });

  return { primary, more };
}
