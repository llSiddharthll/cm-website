import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MapPin, Phone, Star } from "lucide-react";
import {
  allPseoSlugs,
  getPseoPage,
  heroFor,
  nationalFor,
  fillCity,
  pseoTitle,
  pseoLabel,
  pseoMetaTitle,
  pseoMetaDescription,
  pseoLede,
  pseoOverview,
  pseoFaqs,
  PSEO_SERVICES,
  PSEO_PLACES,
  PSEO_INDUSTRIES,
  type PseoPage,
} from "@/lib/pseo";
import { SERVICE_DEEP, PLACE_DEEP, COMBO_INTRO } from "@/lib/pseo-content";
import { INDUSTRY_DEEP, INDUSTRY_INTRO } from "@/lib/pseo-industry";
import {
  buildMetadata,
  serviceSchema,
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
  STUDIO_MAP_URL,
} from "@/lib/seo";
import { getCases, getReviews, getReviewSummary, getSite } from "@/lib/cms";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/agency/Footer";
import { ContactForm } from "@/components/agency/ContactForm";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JsonLd } from "@/components/seo/JsonLd";
import { Aurora } from "@/components/fx/Aurora";
import { BookingButton } from "@/components/booking/BookingButton";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return allPseoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPseoPage(slug);
  if (!page) return {};
  return buildMetadata({
    title: pseoMetaTitle(page),
    description: pseoMetaDescription(page),
    path: `/${slug}`,
    image: heroFor(page.service),
  });
}

/** Generic process, used only when a service has no specific approach written. */
const PROCESS = [
  { title: "Listen", body: "We dig into your market, margins and the goals that actually matter." },
  { title: "Shape", body: "We build the strategy and the assets around your numbers, not vanity metrics." },
  { title: "Make", body: "We ship, in-house and fast, with one team owning the whole thing." },
  { title: "Compound", body: "We measure, learn and reinvest, so the work gets better month over month." },
];

function related(page: PseoPage) {
  const svc = page.service.slug;
  const links: { href: string; label: string }[] = [];
  if (page.kind === "location") {
    const p = page.place.slug;
    for (const s of PSEO_SERVICES)
      if (s.slug !== svc)
        links.push({ href: `/${s.slug}-in-${p}`, label: pseoLabel(s, { kind: "location", place: page.place }) });
    for (const pl of PSEO_PLACES)
      if (pl.slug !== p)
        links.push({ href: `/${svc}-in-${pl.slug}`, label: pseoLabel(page.service, { kind: "location", place: pl }) });
  } else {
    const i = page.industry.slug;
    for (const s of PSEO_SERVICES)
      if (s.slug !== svc && !s.locationsOnly)
        links.push({ href: `/${s.slug}-for-${i}`, label: pseoLabel(s, { kind: "industry", industry: page.industry }) });
    for (const ind of PSEO_INDUSTRIES)
      if (ind.slug !== i)
        links.push({ href: `/${svc}-for-${ind.slug}`, label: pseoLabel(page.service, { kind: "industry", industry: ind }) });
  }
  return links;
}

/** Case-study tags that also identify an industry page. */
const INDUSTRY_TAGS: Record<string, string[]> = {
  "real-estate": ["Real Estate"],
  hospitality: ["Hospitality", "F&B", "Menu"],
  healthcare: ["Healthcare"],
  "d2c-ecommerce": ["Packaging", "Product", "Retail"],
  fmcg: ["Packaging", "Product"],
};

export default async function PseoPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPseoPage(slug);
  if (!page) notFound();

  const [cases, reviews, summary, site] = await Promise.all([
    getCases(),
    getReviews(),
    getReviewSummary(),
    getSite(),
  ]);

  const local = page.kind === "location";
  const where = local ? page.place.name : page.industry.name;
  const svc = page.service;
  const deep = SERVICE_DEEP[svc.slug];
  const place = local ? PLACE_DEEP[page.place.slug] : undefined;
  const industry = !local ? INDUSTRY_DEEP[page.industry.slug] : undefined;
  const fill = (t: string) => fillCity(t, local ? page.place.name : "your city");

  const title = pseoTitle(page);
  const lede = pseoLede(page);
  const overview = (local ? COMBO_INTRO[slug] : INDUSTRY_INTRO[slug]) || pseoOverview(page);
  const approach = deep?.approach?.length ? deep.approach : PROCESS;

  // FAQs: specific ones first; on industry pages drop any that only make sense for a city.
  const specific = [
    ...(deep?.faqs ?? []).filter((f) => local || !/\{city\}/.test(f.q + f.a)),
    ...(place?.faqs ?? []),
    ...(industry?.faqs ?? []),
  ].map((f) => ({ q: fill(f.q), a: fill(f.a) }));
  const seen = new Set(specific.map((f) => f.q.toLowerCase()));
  const faqs = [...specific, ...pseoFaqs(page).filter((f) => !seen.has(f.q.toLowerCase()))];

  // Proof: case studies tagged with this service (and industry), best match first.
  const want = new Set([...(deep?.caseTags ?? []), ...(!local ? INDUSTRY_TAGS[page.industry.slug] ?? [] : [])]);
  const work = [...cases]
    .map((c) => ({ c, score: (c.category ?? []).filter((t) => want.has(t)).length }))
    .filter((x) => x.score > 0 && x.c.cover)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.c);
  const quotes = reviews.slice(0, 3);

  const rel = related(page);
  const national = nationalFor(svc);
  const n = (i: number) => String(i).padStart(2, "0");
  let sec = 0;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: title,
            description: lede,
            path: `/${slug}`,
            areaServed: local ? page.place.name : "IN",
            serviceType: svc.name,
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            ...(local
              ? [{ name: page.place.name, path: `/locations/${page.place.slug}` }]
              : [{ name: "Industries", path: "/industries" }]),
            { name: title, path: `/${slug}` },
          ]),
          ...(local ? [localBusinessSchema({ city: page.place.name, path: `/${slug}` })] : []),
        ]}
      />
      <span id="top" className="absolute top-0" aria-hidden />
      <Header dark />
      <main className="bg-dark text-on-ink">
        {/* ── Hero ── */}
        <section className="relative isolate overflow-hidden bg-dark section pt-[clamp(8rem,18vh,12rem)]">
          <Aurora className="opacity-70" />
          <div className="shell relative">
            <div className="grid12 items-center gap-y-12">
              <div className="col-span-12 lg:col-span-7">
                <Reveal>
                  <Eyebrow index={svc.name}>{where}</Eyebrow>
                </Reveal>
                <h1 className="display-tight mt-7 max-w-[20ch] text-[clamp(2.3rem,1.1rem+3.4vw,4.25rem)] leading-[1] text-on-ink">
                  <RevealLines
                    lines={[title]}
                    trailing={<span aria-hidden className="ml-[0.1em] inline-block aspect-square w-[0.4em] bg-orange align-baseline" />}
                  />
                </h1>
                {/* Not animated: this paragraph is the page's largest paint (LCP), and a
                    JS fade-in held it back ~7s on mobile. */}
                <p className="mt-8 max-w-xl text-[length:var(--text-lead)] leading-snug text-on-ink-2">{lede}</p>
                <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center gap-4">
                  <BookingButton
                    data-cta="hero-booking"
                    className="label inline-flex h-13 cursor-pointer items-center gap-2 bg-orange px-7 text-on-orange transition-colors hover:bg-orange-press"
                  >
                    Book a free strategy call
                  </BookingButton>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="label group inline-flex h-13 items-center gap-2 border border-line-invert px-6 text-on-ink transition-colors hover:border-orange/60"
                  >
                    <Phone className="size-4 text-orange" />
                    {site.phone}
                  </a>
                </Reveal>
                <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-on-ink-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="size-4 fill-orange text-orange" aria-hidden />
                    <span className="text-on-ink">{summary.rating}</span> on Google, {summary.count} reviews
                  </span>
                  <span>Since {site.founded ?? 2017}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-4 text-orange" aria-hidden />
                    Studio in Zirakpur
                  </span>
                </Reveal>
              </div>
              <div className="col-span-12 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-line-invert-2 bg-dark-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroFor(svc)}
                    alt={title}
                    className="aspect-[16/11] w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Overview ── */}
        <section className="bg-dark section">
          <div className="shell grid12 gap-y-8">
            <Reveal className="col-span-12 md:col-span-4">
              <Eyebrow index={n(++sec)} invert>
                Overview
              </Eyebrow>
              <h2 className="display mt-6 text-[length:var(--text-h3)] leading-tight text-on-ink">
                {local
                  ? `Why ${page.place.name} businesses choose Creative Monk for ${svc.short}`
                  : `${svc.provider} built for ${page.industry.noun}`}
              </h2>
            </Reveal>
            <div className="col-span-12 space-y-6 md:col-span-7 md:col-start-6">
              {overview.map((p, i) => (
                <p key={i} className="text-[length:var(--text-lead)] leading-relaxed text-on-ink-2">
                  {p}
                </p>
              ))}
              {deep?.intro && <p className="leading-relaxed text-on-ink-2">{deep.intro}</p>}
            </div>
          </div>
        </section>

        {/* ── The local market (city pages) ── */}
        {local && (
          <section className="border-t border-line-invert bg-dark section">
            <div className="shell grid12 gap-y-10">
              <Reveal className="col-span-12 md:col-span-5">
                <Eyebrow index={n(++sec)} invert>
                  {page.place.name}
                </Eyebrow>
                <h2 className="display mt-6 text-[length:var(--text-h3)] leading-tight text-on-ink">
                  {svc.short === "SEO" ? "SEO" : svc.name} for {page.place.name}&rsquo;s market
                </h2>
                {place?.market.map((p, i) => (
                  <p key={i} className="mt-5 max-w-md leading-relaxed text-on-ink-2">
                    {p}
                  </p>
                ))}
              </Reveal>
              <Reveal delay={0.08} className="col-span-12 space-y-8 md:col-span-6 md:col-start-7">
                {place?.sectors?.length ? (
                  <div>
                    <span className="label text-on-ink-3">Sectors we work with here</span>
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {place.sectors.map((s) => (
                        <li key={s} className="rounded-full border border-line-invert px-4 py-2 text-sm text-on-ink-2">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div>
                  <span className="label text-on-ink-3">Areas of {page.place.name} we serve</span>
                  <ul className="mt-4 flex flex-wrap gap-2.5" aria-label={`Areas of ${page.place.name} we serve`}>
                    {page.place.areas.map((a) => (
                      <li key={a} className="rounded-full border border-line-invert px-4 py-2 text-sm text-on-ink-2">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-line-invert pt-6">
                  <p className="flex items-start gap-3 text-on-ink-2">
                    <MapPin className="mt-1 size-4 shrink-0 text-orange" aria-hidden />
                    <span>
                      {place?.fromStudio ??
                        `Our studio is at Sushma Infinium in Zirakpur, close to every part of ${page.place.name}.`}{" "}
                      <a
                        href={STUDIO_MAP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-on-ink underline decoration-orange/50 underline-offset-4 hover:text-orange"
                      >
                        Get directions
                      </a>
                    </span>
                  </p>
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* ── The industry (industry pages) ── */}
        {!local && industry && (
          <section className="border-t border-line-invert bg-dark section">
            <div className="shell grid12 gap-y-10">
              <Reveal className="col-span-12 md:col-span-5">
                <Eyebrow index={n(++sec)} invert>
                  {page.industry.name}
                </Eyebrow>
                <h2 className="display mt-6 text-[length:var(--text-h3)] leading-tight text-on-ink">
                  How {page.industry.noun} win customers online
                </h2>
                {industry.market.map((p, i) => (
                  <p key={i} className="mt-5 max-w-md leading-relaxed text-on-ink-2">
                    {p}
                  </p>
                ))}
              </Reveal>
              <ol className="col-span-12 divide-y divide-line-invert border-y border-line-invert md:col-span-6 md:col-start-7">
                {industry.plays.map((pl, i) => (
                  <li key={pl.title} className="flex gap-5 py-5">
                    <span className="mono mt-1 shrink-0 text-orange">{n(i + 1)}</span>
                    <div>
                      <h3 className="font-medium text-on-ink">{pl.title}</h3>
                      <p className="mt-1.5 text-on-ink-2">{pl.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ── What's included ── */}
        <section className="bg-dark-2 section">
          <div className="shell">
            <Reveal>
              <Eyebrow index={n(++sec)} invert>
                What&rsquo;s included
              </Eyebrow>
              <h2 className="display mt-7 max-w-2xl text-[length:var(--text-h2)] leading-[1.05] text-on-ink">
                Everything you need for {svc.short}, under one roof.
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line-invert bg-line-invert sm:grid-cols-2">
              {svc.deliverables.map((d, i) => (
                <div key={d} className="flex items-start gap-4 bg-dark-2 p-7 transition-colors duration-300 hover:bg-dark">
                  <span className="mono mt-1 shrink-0 text-orange">{n(i + 1)}</span>
                  <span className="text-on-ink">{d}</span>
                </div>
              ))}
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {svc.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-on-ink-2">
                  <Check className="mt-0.5 size-5 shrink-0 text-orange" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── How we deliver this service ── */}
        <section className="bg-dark section">
          <div className="shell">
            <Reveal>
              <Eyebrow index={n(++sec)} invert>
                How we work
              </Eyebrow>
              <h2 className="display mt-7 max-w-2xl text-[length:var(--text-h2)] leading-[1.05] text-on-ink">
                How we run {svc.short} {local ? `for ${page.place.name} businesses` : `for ${page.industry.noun}`}
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {approach.map((s, i) => (
                <div key={s.title} className="border-t border-line-invert pt-5">
                  <span className="mono text-orange">{n(i + 1)}</span>
                  <h3 className="display mt-3 text-[length:var(--text-h3)] leading-tight text-on-ink">{s.title}</h3>
                  <p className="mt-3 text-on-ink-2">{fill(s.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Buyer's checklist (city pages) ── */}
        {local && deep?.choose?.length ? (
          <section className="bg-dark-2 section">
            <div className="shell grid12 gap-y-10">
              <Reveal className="col-span-12 md:col-span-4">
                <Eyebrow index={n(++sec)} invert>
                  Choosing well
                </Eyebrow>
                <h2 className="display mt-6 text-[length:var(--text-h3)] leading-tight text-on-ink">
                  How to choose the best {svc.providerShort} in {page.place.name}
                </h2>
                <p className="mt-5 max-w-sm text-on-ink-2">
                  Whoever you hire, check these first. They separate the partners who move your numbers from the
                  ones who send reports.
                </p>
              </Reveal>
              <ol className="col-span-12 divide-y divide-line-invert border-y border-line-invert md:col-span-7 md:col-start-6">
                {deep.choose.map((c, i) => (
                  <li key={c.title} className="flex gap-5 py-6">
                    <span className="mono mt-1 shrink-0 text-orange">{n(i + 1)}</span>
                    <div>
                      <h3 className="text-[length:var(--text-lead)] font-medium text-on-ink">{fill(c.title)}</h3>
                      <p className="mt-2 text-on-ink-2">{fill(c.body)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {/* ── Proof: related work and real Google reviews ── */}
        {(work.length > 0 || quotes.length > 0) && (
          <section className="bg-dark section">
            <div className="shell">
              <Reveal className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Eyebrow index={n(++sec)} invert>
                    Proof
                  </Eyebrow>
                  <h2 className="display mt-7 max-w-2xl text-[length:var(--text-h2)] leading-[1.05] text-on-ink">
                    Work and words from our clients
                  </h2>
                </div>
                <Link href="/work" className="label inline-flex items-center gap-2 text-on-ink-2 hover:text-orange">
                  All case studies <ArrowUpRight className="size-4" />
                </Link>
              </Reveal>
              {work.length > 0 && (
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {work.map((c) => (
                    <Link key={c.id} href={`/work/${c.id}`} className="group block border border-line-invert-2 bg-dark-2 p-3 transition-colors hover:border-orange/50">
                      <div className="relative aspect-[3/2] overflow-hidden bg-dark-3">
                        <Image
                          src={c.cover!}
                          alt={`${c.client}, ${c.title}`}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                          className="object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="px-2 pb-2 pt-4">
                        <span className="mono text-xs text-orange">{(c.category ?? []).slice(0, 3).join(" · ")}</span>
                        <h3 className="mt-2 text-on-ink">{c.client}</h3>
                        <p className="mt-1 text-sm text-on-ink-3">{c.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
              {quotes.length > 0 && (
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {quotes.map((r) => (
                    <figure key={r.name} className="border-t border-line-invert pt-5">
                      <div className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="size-4 fill-orange text-orange" aria-hidden />
                        ))}
                      </div>
                      <blockquote className="mt-3 text-on-ink-2">&ldquo;{r.quote}&rdquo;</blockquote>
                      <figcaption className="mono mt-3 text-xs text-on-ink-3">
                        {r.name}, {r.role}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Cost and timelines ── */}
        {deep?.pricing && (
          <section className="bg-dark-2 section">
            <div className="shell grid12 gap-y-8">
              <Reveal className="col-span-12 md:col-span-4">
                <Eyebrow index={n(++sec)} invert>
                  Cost & timelines
                </Eyebrow>
                <h2 className="display mt-6 text-[length:var(--text-h3)] leading-tight text-on-ink">
                  What {svc.short} {local ? `in ${page.place.name}` : `for ${page.industry.name}`} costs, and how long it takes
                </h2>
              </Reveal>
              <div className="col-span-12 space-y-5 md:col-span-7 md:col-start-6">
                <p className="text-[length:var(--text-lead)] leading-relaxed text-on-ink-2">{fill(deep.pricing)}</p>
                {deep.timeline && <p className="leading-relaxed text-on-ink-2">{fill(deep.timeline)}</p>}
                <BookingButton
                  data-cta="pricing-booking"
                  className="label mt-2 inline-flex h-12 cursor-pointer items-center gap-2 bg-orange px-6 text-on-orange transition-colors hover:bg-orange-press"
                >
                  Get a quote on a free call
                </BookingButton>
              </div>
            </div>
          </section>
        )}

        {/* ── FAQ ── */}
        <section className="bg-dark section">
          <div className="shell grid12 gap-y-8">
            <Reveal className="col-span-12 md:col-span-4">
              <Eyebrow index={n(++sec)} invert>
                FAQs
              </Eyebrow>
              <h2 className="display mt-6 text-[length:var(--text-h3)] leading-tight text-on-ink">
                {title}: questions we get asked
              </h2>
            </Reveal>
            <div className="col-span-12 md:col-span-8 md:col-start-5">
              <div className="divide-y divide-line-invert border-y border-line-invert">
                {faqs.map((f) => (
                  <details key={f.q} className="group/faq py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <h3 className="display text-[length:var(--text-h3)] leading-snug text-on-ink transition-colors group-open/faq:text-orange">
                        {f.q}
                      </h3>
                      <span className="mono shrink-0 text-on-ink-3 transition-transform duration-200 group-open/faq:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 max-w-2xl text-on-ink-2">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Related ── */}
        <section className="bg-dark-2 section">
          <div className="shell">
            <Reveal>
              <Eyebrow index={n(++sec)} invert>
                Keep exploring
              </Eyebrow>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <Link
                href={national}
                className="mono rounded-full border border-orange/60 px-4 py-2 text-sm text-on-ink transition-colors hover:bg-orange hover:text-on-orange"
              >
                {svc.name} services across India
              </Link>
              {local && (
                <Link
                  href={`/locations/${page.place.slug}`}
                  className="mono rounded-full border border-orange/60 px-4 py-2 text-sm text-on-ink transition-colors hover:bg-orange hover:text-on-orange"
                >
                  Advertising & marketing agency in {page.place.name}
                </Link>
              )}
              {rel.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="mono rounded-full border border-line-invert px-4 py-2 text-sm text-on-ink-2 transition-colors hover:border-orange hover:text-on-ink"
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactForm site={site} />
      </main>
      <Footer />
    </>
  );
}
