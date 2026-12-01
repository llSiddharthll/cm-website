/* ============================================================
   PROGRAMMATIC SEO — Service × Location and Service × Industry
   landing pages (e.g. /digital-marketing-in-chandigarh,
   /seo-for-real-estate). Content is composed from real service,
   city and vertical data so every page is specific, not thin.
   ============================================================ */

export type PseoService = {
  slug: string;
  name: string; // "Digital Marketing"
  short: string; // "digital marketing" (lowercase, mid-sentence)
  provider: string; // "Digital Marketing Agency", the keyword-led heading noun
  providerShort: string; // "digital marketing agency" (mid-sentence)
  article: "a" | "an"; // for providerShort: "an SEO company"
  /** Search-title wording for city pages when it out-searches `provider`,
   *  e.g. "PPC Company" (210/mo in Chandigarh) vs "Google Ads Agency" (~0). */
  titleProvider?: string;
  /** Second keyword appended to the city-page title, e.g. " | SEO Services". */
  titleSuffix?: string;
  /** City pages only: no "<service> for <industry>" pages (they'd be thin). */
  locationsOnly?: boolean;
  /** National service page this local page belongs to. */
  nationalHref?: string;
  blurb: string; // one line
  deliverables: string[];
  outcomes: string[]; // what the client walks away with
};

export type PseoPlace = {
  slug: string;
  name: string; // "Chandigarh"
  region: string; // "the Tricity"
  angle: string; // local market flavour
  areas: string[]; // real localities, so each city page is genuinely local
};

export type PseoIndustry = {
  slug: string;
  name: string; // "Real Estate"
  noun: string; // "real estate businesses"
  angle: string; // what the vertical needs
  challenge: string; // the core problem
};

export const PSEO_SERVICES: PseoService[] = [
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "digital marketing",
    provider: "Digital Marketing Agency",
    providerShort: "digital marketing agency",
    article: "a",
    titleProvider: "Digital Marketing Company",
    blurb: "A full-funnel growth engine, run by one in-house team.",
    deliverables: [
      "Channel strategy mapped to your funnel and margins",
      "SEO, Google Ads and Meta Ads managed together",
      "Landing pages and creative built to convert",
      "Conversion tracking, dashboards and monthly reporting",
      "A single team, no hand-offs between agencies",
    ],
    outcomes: [
      "More qualified leads at a lower cost per acquisition",
      "Marketing that compounds into an asset you own",
      "Clear reporting you can actually act on",
    ],
  },
  {
    slug: "seo",
    name: "SEO",
    short: "SEO",
    provider: "SEO Company",
    providerShort: "SEO company",
    article: "an",
    titleSuffix: " | SEO Services",
    blurb: "Compounding organic visibility, technical to content.",
    deliverables: [
      "Technical audit and Core Web Vitals fixes",
      "Keyword and intent map for your market",
      "On-page optimisation and content plan",
      "Local SEO and Google Business Profile",
      "Authority building and clean reporting",
    ],
    outcomes: [
      "Rankings you own, not rented for a campaign",
      "Organic traffic that keeps working after the invoice",
      "A pipeline of high-intent visitors",
    ],
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    short: "Google Ads",
    provider: "Google Ads Agency",
    providerShort: "Google Ads agency",
    article: "a",
    titleProvider: "PPC Company",
    titleSuffix: " | Google Ads Agency",
    blurb: "Search and shopping that buys profit, not clicks.",
    deliverables: [
      "Account structure built around your economics",
      "Search, Performance Max and shopping campaigns",
      "Conversion tracking with GA4 and Google Tag Manager",
      "Landing pages and ad copy tuned for intent",
      "Weekly optimisation toward CPA and ROAS targets",
    ],
    outcomes: [
      "Spend that pays back, tracked to the rupee",
      "Lower cost per lead as the account learns",
      "Reporting that ties ad spend to revenue",
    ],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    short: "Meta Ads",
    provider: "Meta Ads Agency",
    providerShort: "Meta Ads agency",
    article: "a",
    blurb: "Feed-native creative that fills the top of the funnel.",
    deliverables: [
      "Full-funnel Meta and Instagram ad strategy",
      "Scroll-stopping creative and reels, in-house",
      "Audience testing, retargeting and lookalikes",
      "Pixel and Conversions API setup",
      "Creative iteration on the numbers",
    ],
    outcomes: [
      "Demand you can turn on and scale",
      "Creative that feeds your owned content library",
      "A predictable cost per result",
    ],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    short: "social media marketing",
    provider: "Social Media Marketing Agency",
    providerShort: "social media marketing agency",
    article: "a",
    blurb: "An always-on presence that compounds audience.",
    deliverables: [
      "Monthly content calendar and strategy",
      "Reels, carousels and creative production",
      "Community management and engagement",
      "Paid social to amplify what works",
      "Analytics and monthly growth reporting",
    ],
    outcomes: [
      "A presence that builds real audience, not a treadmill",
      "Content you own and reuse across channels",
      "Consistent, on-brand output every week",
    ],
  },
  {
    slug: "web-development",
    name: "Web Development",
    short: "web development",
    provider: "Web Design & Development Company",
    providerShort: "web design and development company",
    article: "a",
    titleProvider: "Website Designing & Development Company",
    blurb: "Fast, accessible, conversion-shaped sites and stores.",
    deliverables: [
      "Design and build on a modern, fast stack",
      "Core Web Vitals and mobile-first performance",
      "SEO-ready structure and clean markup",
      "CMS so your team can edit with ease",
      "Analytics, tracking and launch support",
    ],
    outcomes: [
      "A site that every campaign points back to",
      "Faster load, better rankings, more conversions",
      "An asset that improves with every cycle",
    ],
  },
  {
    slug: "branding",
    name: "Branding",
    short: "branding",
    provider: "Branding Agency",
    providerShort: "branding agency",
    article: "a",
    titleProvider: "Branding & Logo Design Agency",
    blurb: "Identity systems that turn trust into sales.",
    deliverables: [
      "Brand strategy and positioning",
      "Logo, identity system and guidelines",
      "Collateral, social and campaign templates",
      "Messaging and tone of voice",
      "A brand kit your whole team can run",
    ],
    outcomes: [
      "Recognition that compounds, not a one-off logo",
      "A look that makes you the obvious choice",
      "Consistency across every surface",
    ],
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    short: "content marketing",
    provider: "Content Marketing Agency",
    providerShort: "content marketing agency",
    article: "a",
    blurb: "Words built once into a system, reused everywhere.",
    deliverables: [
      "Content strategy mapped to search and buyer intent",
      "SEO articles, landing copy and social content",
      "Editorial calendar and briefs",
      "On-brand tone of voice",
      "Performance tracking and iteration",
    ],
    outcomes: [
      "Content that ranks and reads like a human wrote it",
      "A library that keeps pulling traffic and leads",
      "One voice across every channel",
    ],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    short: "graphic design",
    provider: "Graphic Designing Company",
    providerShort: "graphic designing company",
    article: "a",
    titleSuffix: " | Graphic Design Agency",
    locationsOnly: true,
    nationalHref: "/services/get-chosen/graphic-design",
    blurb: "Design that sells, from the social feed to the shop counter.",
    deliverables: [
      "Social media creatives, carousels and ad designs",
      "Brochures, catalogues, flyers and print collateral",
      "Packaging, labels and menu design",
      "Signage, hoardings and event branding",
      "Print-ready files and a reusable template kit",
    ],
    outcomes: [
      "A brand that looks consistent everywhere it shows up",
      "Creatives that stop the scroll and get the enquiry",
      "Templates your team can reuse without a designer",
    ],
  },
  {
    slug: "video-production",
    name: "Video Production",
    short: "video production",
    provider: "Video Production Company",
    providerShort: "video production company",
    article: "a",
    titleSuffix: " | Reels & Brand Films",
    locationsOnly: true,
    nationalHref: "/services/get-remembered/video-motion",
    blurb: "Reels, brand films and shoots, planned and produced in-house.",
    deliverables: [
      "Concept, script and shot list before the shoot",
      "On-location shoots with an in-house videographer",
      "Reels and short-form edits for Instagram and YouTube",
      "Brand films, walkthroughs and product videos",
      "Motion graphics, captions and platform-ready exports",
    ],
    outcomes: [
      "Video that people watch to the end",
      "A library of content for ads, social and your website",
      "One team from idea to final cut",
    ],
  },
];

export const PSEO_PLACES: PseoPlace[] = [
  {
    slug: "chandigarh",
    name: "Chandigarh",
    region: "the Tricity",
    angle:
      "Chandigarh's market spans established retail, real estate and a fast-growing base of D2C and service brands, all competing for the same attention.",
    areas: ["Sector 17", "Sector 22", "Sectors 34 & 35", "Sector 43", "Industrial Area Phase I & II", "Chandigarh IT Park", "Manimajra"],
  },
  {
    slug: "mohali",
    name: "Mohali",
    region: "the Tricity",
    angle:
      "Mohali blends a booming IT and startup scene with real estate and hospitality, so buyers here research online before they ever call.",
    areas: ["Phase 3B2", "Phase 7", "Sector 70", "Sector 82 (JLPL)", "Industrial Area Phase 8", "Aerocity", "Airport Road"],
  },
  {
    slug: "panchkula",
    name: "Panchkula",
    region: "the Tricity",
    angle:
      "Panchkula's mix of local businesses, healthcare and premium retail rewards brands that show up first and look the part.",
    areas: ["Sector 5", "Sector 8", "Sector 11", "Sector 20", "MDC Sector 4", "Industrial Area Phase I & II", "Pinjore and Kalka"],
  },
  {
    slug: "zirakpur",
    name: "Zirakpur",
    region: "the Tricity",
    angle:
      "Zirakpur is one of the fastest-growing belts in the region, with real estate, F&B and retail all fighting for local search visibility.",
    areas: ["VIP Road", "Patiala Road", "PR-7 Airport Road", "Dhakoli", "Lohgarh", "Baltana", "Peer Muchalla"],
  },
];

export const PSEO_INDUSTRIES: PseoIndustry[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    noun: "real estate businesses",
    angle: "high-intent local buyers, long decision cycles and trust that has to be earned before a site visit",
    challenge: "expensive leads and long sales cycles where trust decides the deal",
  },
  {
    slug: "d2c-ecommerce",
    name: "D2C & E-commerce",
    noun: "D2C and e-commerce brands",
    angle: "profitable acquisition, repeat purchase and creative that scales on paid",
    challenge: "rising ad costs and the need for creative that actually converts",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    noun: "hospitality and F&B brands",
    angle: "footfall, bookings and a feed that makes people want to come in",
    challenge: "turning attention into reservations and repeat visits",
  },
  {
    slug: "fmcg",
    name: "FMCG",
    noun: "FMCG brands",
    angle: "reach, shelf-to-screen recall and demand that shows up at the point of sale",
    challenge: "building recall and demand across a crowded, price-led category",
  },
  {
    slug: "healthcare",
    name: "Healthcare & Wellness",
    noun: "healthcare and wellness brands",
    angle: "trust, credibility and compliant marketing that still converts",
    challenge: "earning trust and enquiries in a category where credibility is everything",
  },
  {
    slug: "saas",
    name: "SaaS & Tech",
    noun: "SaaS and tech companies",
    angle: "qualified demand, clear positioning and a funnel that turns trials into revenue",
    challenge: "explaining a complex product and generating demand that converts to pipeline",
  },
];

const bySlug = <T extends { slug: string }>(arr: T[], s: string) => arr.find((x) => x.slug === s);

export type PseoPage =
  | { kind: "location"; slug: string; service: PseoService; place: PseoPlace }
  | { kind: "industry"; slug: string; service: PseoService; industry: PseoIndustry };

/** Every generated slug, for generateStaticParams + sitemap. */
export function allPseoSlugs(): string[] {
  const out: string[] = [];
  for (const s of PSEO_SERVICES) {
    for (const p of PSEO_PLACES) out.push(`${s.slug}-in-${p.slug}`);
    if (!s.locationsOnly) for (const i of PSEO_INDUSTRIES) out.push(`${s.slug}-for-${i.slug}`);
  }
  return out;
}

/** Parse a slug into a page model, or null if it isn't a valid combo. */
export function getPseoPage(slug: string): PseoPage | null {
  for (const p of PSEO_PLACES) {
    const suffix = `-in-${p.slug}`;
    if (slug.endsWith(suffix)) {
      const service = bySlug(PSEO_SERVICES, slug.slice(0, -suffix.length));
      if (service) return { kind: "location", slug, service, place: p };
    }
  }
  for (const i of PSEO_INDUSTRIES) {
    const suffix = `-for-${i.slug}`;
    if (slug.endsWith(suffix)) {
      const service = bySlug(PSEO_SERVICES, slug.slice(0, -suffix.length));
      if (service && !service.locationsOnly) return { kind: "industry", slug, service, industry: i };
    }
  }
  return null;
}

export const heroFor = (service: PseoService) => `/pseo/${service.slug}.webp`;

/** The national service page each local page belongs to. */
const NATIONAL: Record<string, string> = {
  "digital-marketing": "/services/get-it-all/growth-system-360",
  seo: "/services/get-found/seo",
  "google-ads": "/services/get-found/google-ads",
  "meta-ads": "/services/get-found/meta-ads",
  "social-media-marketing": "/services/get-found/social-media-marketing",
  "web-development": "/services/get-leads/web-development",
  branding: "/services/get-chosen/branding",
  "content-marketing": "/services/get-remembered/content",
};
export const nationalFor = (service: PseoService) => service.nationalHref ?? NATIONAL[service.slug] ?? "/services";

/** Fill the {city} token used in shared copy. */
export const fillCity = (text: string, city: string) => text.replace(/\{city\}/g, city);

/* ── Composed, human copy (no em-dashes) ── */

/** Keyword-led label, e.g. "SEO Company in Chandigarh", "Digital Marketing Agency for Real Estate". */
export function pseoLabel(
  service: PseoService,
  where: { kind: "location"; place: PseoPlace } | { kind: "industry"; industry: PseoIndustry },
): string {
  return where.kind === "location"
    ? `${service.provider} in ${where.place.name}`
    : `${service.provider} for ${where.industry.name}`;
}

export function pseoTitle(page: PseoPage): string {
  return pseoLabel(page.service, page);
}

/** Industry pages whose searchers phrase it differently from "<X> Agency for <Y>". */
const INDUSTRY_TITLES: Record<string, string> = {
  "digital-marketing-for-d2c-ecommerce": "Digital Marketing Agency for Ecommerce & D2C Brands", // 1,900/mo
  "digital-marketing-for-healthcare": "Healthcare Digital Marketing Agency for Doctors & Clinics", // 720 + 720
  "digital-marketing-for-hospitality": "Digital Marketing for Hotels, Restaurants & Hospitality",
  "digital-marketing-for-saas": "SaaS Marketing Agency: Digital Marketing for Tech Companies", // 480
};

/** <title>. The layout's template appends the brand, so this must not. */
export function pseoMetaTitle(page: PseoPage): string {
  if (INDUSTRY_TITLES[page.slug]) return INDUSTRY_TITLES[page.slug];
  if (page.kind === "location") {
    const s = page.service;
    return `${s.titleProvider ?? s.provider} in ${page.place.name}${s.titleSuffix ?? ""}`;
  }
  return pseoTitle(page);
}

/** Meta description: keyword first, what we do, where, then a call to action.
 *  Steps down to shorter phrasing so the CTA always fits in ~155 characters. */
export function pseoMetaDescription(page: PseoPage): string {
  const s = page.service;
  const what = s.blurb.replace(/\.$/, "").toLowerCase();
  const variants =
    page.kind === "location"
      ? [
          `${s.provider} in ${page.place.name}: ${what}. Rated 4.4★ on Google, studio in Zirakpur. Free strategy call.`,
          `${s.provider} in ${page.place.name}: ${what}. Studio in Zirakpur, serving all of the Tricity. Free strategy call.`,
          `${s.provider} in ${page.place.name}: ${what}. Free strategy call with our Zirakpur team.`,
          `${s.provider} in ${page.place.name}: ${what}. Free strategy call.`,
        ]
      : [
          `${pseoTitle(page)}: ${what}. Built for ${page.industry.noun}. Free strategy call.`,
          `${pseoTitle(page)}: ${what}. Free strategy call.`,
        ];
  return variants.find((v) => v.length <= 155) ?? variants[variants.length - 1];
}

export function pseoLede(page: PseoPage): string {
  const s = page.service;
  if (page.kind === "location") {
    return `Creative Monk is ${s.article} ${s.providerShort} working with ambitious brands across ${page.place.name} and ${page.place.region}. ${s.blurb} Everything in-house, engineered to compound into growth you own.`;
  }
  return `Creative Monk is ${s.article} ${s.providerShort} for ${page.industry.noun}, built around ${page.industry.angle}. ${s.blurb} One in-house team, with no hand-offs.`;
}

export function pseoOverview(page: PseoPage): string[] {
  const s = page.service;
  if (page.kind === "location") {
    return [
      `${page.place.angle} Winning here is less about doing more and more about doing ${s.short} that is actually tied to your numbers. That is where a focused, in-house team beats a scattered set of freelancers or a big agency that treats you as an account number.`,
      `We handle ${s.short} end to end for ${page.place.name} businesses, from strategy to the last pixel. Brand, web, content and performance sit under one roof, so nothing gets lost between hand-offs and every rupee of spend builds an asset you keep.`,
    ];
  }
  return [
    `For ${page.industry.noun}, the hard part is ${page.industry.challenge}. Generic ${s.short} does not move the needle here. What works is ${s.short} shaped around how buyers in your category actually research, decide and buy.`,
    `We have run ${s.short} across verticals like yours and build every engagement around your unit economics, not vanity metrics. One in-house team owns strategy, creative and performance, so the work pulls in the same direction.`,
  ];
}

export function pseoFaqs(page: PseoPage): { q: string; a: string }[] {
  const s = page.service;
  const where = page.kind === "location" ? page.place.name : page.industry.name;
  const common: { q: string; a: string }[] = [
    {
      q:
        page.kind === "location"
          ? `How much does ${s.short} cost in ${where}?`
          : `How much does ${s.short} for ${where} cost?`,
      a: `It depends on scope and goals. Most engagements run on a monthly retainer sized to your stage, and we scope it transparently after a short strategy call, with no lock-in games.`,
    },
    {
      q: `How soon will we see results?`,
      a: `Paid channels can move in weeks; ${s.short} that compounds, like SEO and brand, builds over months. We set honest milestones up front and report against them, not vanity metrics.`,
    },
    {
      q:
        page.kind === "location"
          ? `Do you only work with brands in ${where}?`
          : `Do you only work with ${page.industry.noun}?`,
      a:
        page.kind === "location"
          ? `We are based in the Tricity and love working with ${where} brands, but our system travels. We ship work for clients across India and beyond.`
          : `No. We work across categories, and the fundamentals of ${s.short} for ${where} apply whether you are local or national.`,
    },
    ...(page.kind === "location"
      ? [
          {
            q: `Can we meet your team in person in ${where}?`,
            a:
              page.place.slug === "zirakpur"
                ? `Yes. Our studio is in Zirakpur itself, at Sushma Infinium, so strategy sessions can happen at our office or yours, and shoots are planned on location anywhere from ${page.place.areas[0]} to ${page.place.areas[page.place.areas.length - 1]}.`
                : `Yes. Our studio is at Sushma Infinium in Zirakpur, a short drive from ${page.place.areas[0]} and the rest of ${where}. We hold strategy sessions at our office or yours, and plan shoots on location across ${page.place.region}.`,
          },
        ]
      : []),
    {
      q: `What makes Creative Monk different?`,
      a: `Everything is in-house, brand, web, content and performance. Nothing gets lost between agencies, and your spend builds an asset instead of renting attention.`,
    },
  ];
  return common;
}
