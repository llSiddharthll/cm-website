import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, MapPin, Star } from "lucide-react";
import {
  getLocationPages,
  getLocationPage,
  getServicesGrid,
  getSite,
  getCases,
  getReviews,
  getReviewSummary,
} from "@/lib/cms";
import {
  buildMetadata,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
  STUDIO_MAP_URL,
} from "@/lib/seo";
import { PSEO_PLACES, PSEO_SERVICES, pseoLabel } from "@/lib/pseo";
import { PLACE_DEEP } from "@/lib/pseo-content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/agency/Footer";
import { ContactForm } from "@/components/agency/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Magnetic } from "@/components/fx/Magnetic";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getLocationPages()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getLocationPage(slug);
  if (!page) return { title: "Locations" };
  return buildMetadata({
    title: `Advertising & Marketing Agency in ${page.city}`,
    description: page.intro,
    path: `/locations/${page.slug}`,
  });
}

export default async function LocationPageView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [page, all, servicesGrid, site, cases, reviews, summary] = await Promise.all([
    getLocationPage(slug),
    getLocationPages(),
    getServicesGrid(),
    getSite(),
    getCases(),
    getReviews(),
    getReviewSummary(),
  ]);
  if (!page) notFound();

  const others = all.filter((p) => p.slug !== page.slug);
  // Tricity cities have a full set of "<service> in <city>" pages; this hub links them all.
  const place = PSEO_PLACES.find((p) => p.slug === page.slug);
  const deep = place ? PLACE_DEEP[place.slug] : undefined;
  const cityServices = place
    ? PSEO_SERVICES.map((s) => ({
        href: `/${s.slug}-in-${place.slug}`,
        label: pseoLabel(s, { kind: "location", place }),
        blurb: s.blurb,
      }))
    : [];
  const seenQ = new Set<string>();
  const faqs = [...(page.faqs ?? []), ...(deep?.faqs ?? [])].filter((f) => {
    const k = f.q.toLowerCase();
    if (seenQ.has(k)) return false;
    seenQ.add(k);
    return true;
  });
  const work = cases.filter((c) => c.cover).slice(0, 3);
  const quotes = reviews.slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema({
            city: page.city,
            region: page.region,
            path: `/locations/${page.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: page.city, path: `/locations/${page.slug}` },
          ]),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ]}
      />
      <span id="top" className="absolute top-0" aria-hidden />
      <Header dark />
      <main className="bg-dark text-on-ink">
        {/* ── Hero ── */}
        <section className="bg-dark section pt-[clamp(7.5rem,16vh,11rem)]">
          <div className="shell">
            <nav
              aria-label="Breadcrumb"
              className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-on-ink-3"
            >
              <Link href="/locations" className="transition-colors hover:text-on-ink">
                Locations
              </Link>
              <span aria-hidden className="text-on-ink-3/50">
                /
              </span>
              <span className="text-orange">{page.city}</span>
            </nav>

            <div className="mt-8 grid12 items-end gap-y-8">
              <div className="col-span-12 lg:col-span-9">
                <span className="mono flex items-center gap-2 text-on-ink-3">
                  <MapPin className="size-4 text-orange" />
                  {page.region}
                </span>
                <h1 className="display-tight mt-4 text-[clamp(2.5rem,1.1rem+4.2vw,5.25rem)] leading-[0.98] text-on-ink">
                  <RevealLines
                    lines={["Advertising & Marketing", `Agency in ${page.city}`]}
                    trailing={<span aria-hidden className="ml-[0.1em] inline-block aspect-square w-[0.5em] bg-orange align-baseline" />}
                  />
                </h1>
              </div>
            </div>

            {/* Static, not faded in: the largest paint (LCP) on mobile. */}
            <p className="mt-8 max-w-2xl text-[length:var(--text-lead)] leading-snug text-on-ink-2">{page.intro}</p>

            <Reveal delay={0.24} className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  href="/contact"
                  className="group label inline-flex h-12 items-center gap-2 bg-orange px-6 text-on-orange transition-colors hover:bg-orange-press"
                >
                  Book a strategy call
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/work"
                  className="group label inline-flex h-12 items-center gap-2 border border-line-invert px-6 text-on-ink transition-colors hover:border-orange/60"
                >
                  See the work
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
            </Reveal>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="bg-dark pb-[var(--section-pad)]">
          <div className="shell">
            <div className="grid12 gap-y-8 border-t border-line-invert pt-10">
              {page.stats.map((s, i) => (
                <Reveal key={i} delay={i * 0.08} className="col-span-12 md:col-span-4">
                  <span className="display block text-[length:var(--text-h1)] leading-none text-orange">
                    {s.value}
                  </span>
                  <span className="mt-3 block max-w-[24ch] text-on-ink-2">
                    {s.label}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Overview + what we do ── */}
        <section className="bg-dark-2 section">
          <div className="shell grid12 gap-y-14">
            <div className="col-span-12 lg:col-span-7">
              <Reveal>
                <Eyebrow invert>Why work with a local studio</Eyebrow>
              </Reveal>
              <div className="mt-8 space-y-6">
                {page.overview.map((p, i) => (
                  <Reveal
                    as="span"
                    key={i}
                    delay={i * 0.06}
                    className="block text-[length:var(--text-lead)] leading-relaxed text-on-ink-2"
                  >
                    {p}
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <Reveal>
                <Eyebrow index="" invert>
                  What we do here
                </Eyebrow>
              </Reveal>
              <ul className="mt-8">
                {(cityServices.length ? cityServices : page.services).map((s, i) => (
                  <Reveal as="li" key={s.href + i} delay={i * 0.05}>
                    <Link
                      href={s.href}
                      className="group flex items-center justify-between gap-4 border-b border-line-invert py-4 text-on-ink transition-colors hover:text-orange"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-on-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange" />
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Local market ── */}
        {deep && (
          <section className="bg-dark section">
            <div className="shell grid12 gap-y-10">
              <Reveal className="col-span-12 md:col-span-5">
                <Eyebrow invert>{page.city}&rsquo;s market</Eyebrow>
                <h2 className="display mt-6 text-[length:var(--text-h3)] leading-tight text-on-ink">
                  Marketing that fits how {page.city} buys
                </h2>
              </Reveal>
              <div className="col-span-12 space-y-5 md:col-span-6 md:col-start-7">
                {deep.market.map((p, i) => (
                  <p key={i} className="leading-relaxed text-on-ink-2">
                    {p}
                  </p>
                ))}
                <ul className="flex flex-wrap gap-2.5 pt-2" aria-label={`Sectors we work with in ${page.city}`}>
                  {deep.sectors.map((s) => (
                    <li key={s} className="rounded-full border border-line-invert px-4 py-2 text-sm text-on-ink-2">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="flex items-start gap-3 border-t border-line-invert pt-5 text-on-ink-2">
                  <MapPin className="mt-1 size-4 shrink-0 text-orange" aria-hidden />
                  <span>
                    {deep.fromStudio}{" "}
                    <a href={STUDIO_MAP_URL} target="_blank" rel="noopener noreferrer" className="text-on-ink underline decoration-orange/50 underline-offset-4 hover:text-orange">
                      Get directions
                    </a>
                  </span>
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ── Every service in this city ── */}
        {cityServices.length > 0 && (
          <section className="bg-dark-2 section">
            <div className="shell">
              <Reveal>
                <Eyebrow invert>Services in {page.city}</Eyebrow>
                <h2 className="display mt-6 max-w-3xl text-[length:var(--text-h2)] leading-[1.05] text-on-ink">
                  Digital marketing, design and video for {page.city} businesses
                </h2>
              </Reveal>
              <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line-invert bg-line-invert sm:grid-cols-2 lg:grid-cols-3">
                {cityServices.map((s) => (
                  <Link key={s.href} href={s.href} className="group flex flex-col justify-between gap-6 bg-dark-2 p-7 transition-colors hover:bg-dark">
                    <div>
                      <h3 className="text-[length:var(--text-lead)] text-on-ink transition-colors group-hover:text-orange">{s.label}</h3>
                      <p className="mt-2 text-sm text-on-ink-3">{s.blurb}</p>
                    </div>
                    <ArrowUpRight className="size-4 text-on-ink-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Proof ── */}
        {(work.length > 0 || quotes.length > 0) && (
          <section className="bg-dark section">
            <div className="shell">
              <Reveal className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Eyebrow invert>Proof</Eyebrow>
                  <h2 className="display mt-6 text-[length:var(--text-h2)] leading-[1.05] text-on-ink">
                    Rated {summary.rating} on Google by {summary.count} clients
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
                        <Image src={c.cover!} alt={`${c.client}, ${c.title}`} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                      </div>
                      <div className="px-2 pb-2 pt-4">
                        <h3 className="text-on-ink">{c.client}</h3>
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

        {/* ── Areas served ── */}
        <section className="bg-dark section">
          <div className="shell">
            <Reveal>
              <Eyebrow invert>Areas we serve around {page.city}</Eyebrow>
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              {page.areas.map((a, i) => (
                <Reveal
                  as="span"
                  key={a}
                  delay={(i % 5) * 0.04}
                  className="mono inline-flex items-center gap-2 border border-line-invert-2 px-4 py-2.5 text-on-ink-2"
                >
                  <span aria-hidden className="size-1.5 shrink-0 bg-orange" />
                  {a}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        {faqs.length ? (
          <section className="bg-dark-2 section">
            <div className="shell grid12 gap-y-10">
              <div className="col-span-12 md:col-span-4">
                <Reveal>
                  <Eyebrow invert>FAQ</Eyebrow>
                  <h2 className="display mt-6 text-[length:var(--text-h2)] text-on-ink">
                    Good questions.
                  </h2>
                </Reveal>
              </div>
              <div className="col-span-12 md:col-span-7 md:col-start-6">
                <ul className="border-t border-line-invert">
                  {faqs.map((f, i) => (
                    <Reveal as="li" key={i} delay={i * 0.05}>
                      <details className="group border-b border-line-invert py-5">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                          <span className="display text-[length:var(--text-h3)] text-on-ink">
                            {f.q}
                          </span>
                          <span className="mono mt-1 shrink-0 text-orange transition-transform duration-300 group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="mt-4 max-w-2xl text-on-ink-2">{f.a}</p>
                      </details>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : null}

        {/* ── Other locations ── */}
        {others.length > 0 && (
          <section className="bg-dark section">
            <div className="shell">
              <Reveal>
                <Eyebrow invert>Other locations</Eyebrow>
              </Reveal>
              <div className="grid12 mt-10 gap-5">
                {others.map((o, i) => (
                  <Reveal key={o.slug} delay={i * 0.06} className="col-span-6 md:col-span-3">
                    <Link
                      href={`/locations/${o.slug}`}
                      className="group flex h-full flex-col justify-between gap-8 border border-line-invert-2 bg-dark-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange/50"
                    >
                      <div className="flex items-start justify-between">
                        <span className="mono text-on-ink-3 group-hover:text-orange">
                          {o.index}
                        </span>
                        <ArrowUpRight className="size-5 text-on-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange" />
                      </div>
                      <h3 className="display text-[length:var(--text-h3)] text-on-ink">
                        {o.city}
                      </h3>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <ContactForm site={site} services={servicesGrid} />
      </main>
      <Footer />
    </>
  );
}
