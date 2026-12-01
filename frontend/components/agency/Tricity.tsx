import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PSEO_PLACES, PSEO_SERVICES, pseoLabel } from "@/lib/pseo";
import { STUDIO_MAP_URL } from "@/lib/seo";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Services listed under each city on the homepage (highest local demand first). */
const TOP = ["digital-marketing", "seo", "google-ads", "web-development", "social-media-marketing", "branding"];

/**
 * Homepage block linking every Tricity city hub and its main service pages.
 * Searches like "best digital marketing agency in Zirakpur" land on the
 * homepage; this hands that relevance (and the visitor) to the right page.
 */
export function Tricity() {
  const services = TOP.map((slug) => PSEO_SERVICES.find((s) => s.slug === slug)!).filter(Boolean);

  return (
    <section className="bg-dark-2 section text-on-ink" data-track-area="tricity">
      <div className="shell">
        <div className="grid12 items-end gap-y-6">
          <Reveal className="col-span-12 md:col-span-7">
            <Eyebrow invert>Across the Tricity</Eyebrow>
            <h2 className="display-tight mt-6 max-w-[24ch] text-[clamp(1.75rem,1.1rem+2vw,2.9rem)] leading-[1.05] text-on-ink">
              Digital marketing agency in Chandigarh, Mohali, Panchkula and Zirakpur
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="col-span-12 md:col-span-4 md:col-start-9">
            <p className="text-on-ink-2">
              Our studio is at Sushma Infinium in Zirakpur, a short drive from every part of the Tricity, so
              strategy sessions and shoots happen in person.
            </p>
            <a
              href={STUDIO_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-4 inline-flex items-center gap-2 text-on-ink transition-colors hover:text-orange"
            >
              <MapPin className="size-4 text-orange" aria-hidden />
              Get directions
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line-invert bg-line-invert sm:grid-cols-2 lg:grid-cols-4">
          {PSEO_PLACES.map((place) => (
            <div key={place.slug} className="flex flex-col bg-dark-2 p-7">
              <Link
                href={`/locations/${place.slug}`}
                className="group flex items-center justify-between gap-3"
              >
                <h3 className="display text-[length:var(--text-h3)] text-on-ink transition-colors group-hover:text-orange">
                  {place.name}
                </h3>
                <ArrowUpRight className="size-5 text-on-ink-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange" />
              </Link>
              <ul className="mt-5 space-y-2.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/${s.slug}-in-${place.slug}`}
                      className="text-sm text-on-ink-2 transition-colors hover:text-orange"
                    >
                      {pseoLabel(s, { kind: "location", place })}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
