"use client";

import Script from "next/script";
import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { GA_ID, GTM_ID, CLARITY_ID } from "@/lib/site";
import { attributionParams, captureAttribution, track } from "@/lib/analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Nearest landmark for a clicked element, e.g. "contact", "footer", "header". */
function placeOf(el: Element): string {
  const host = el.closest("section[id], footer, header, nav, [data-track-area]");
  if (!host) return "page";
  return (
    host.getAttribute("data-track-area") ||
    host.id ||
    host.tagName.toLowerCase()
  );
}

const BOOKING_ORIGIN = /(^|\.)creativemonkstudio\.com$/;

/**
 * Site-wide conversion tracking, by event delegation so no individual
 * button or link needs wiring:
 *   click_to_call   any tel: link
 *   whatsapp_click  any wa.me / WhatsApp chat link (not share links)
 *   email_click     any mailto: link
 *   cta_click       links/buttons to /contact, booking buttons, [data-cta]
 *   generate_lead   booking widget submitted (contact forms fire their own)
 */
function useConversionTracking() {
  useEffect(() => {
    captureAttribution();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a, button");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      const text = (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 80);
      const base = { link_location: placeOf(el), page_path: window.location.pathname, link_text: text };

      if (href.startsWith("tel:")) {
        track("click_to_call", { ...base, ...attributionParams() });
      } else if (/^https?:\/\/(wa\.me|(api|web)\.whatsapp\.com)\/\d/i.test(href)) {
        // Only chat links carry the studio's number; share links are wa.me/?text=…
        track("whatsapp_click", { ...base, ...attributionParams() });
      } else if (href.startsWith("mailto:")) {
        track("email_click", base);
      } else if (
        el.hasAttribute("data-cta") ||
        el.hasAttribute("data-booking") ||
        /^\/contact\/?(#.*)?$/.test(href) ||
        href === "#contact"
      ) {
        track("cta_click", { ...base, cta: el.getAttribute("data-cta") || (el.hasAttribute("data-booking") ? "booking" : "contact") });
      }
    };

    // The GoHighLevel booking widget posts "set-sticky-contacts" to the page
    // once the visitor submits their details in the booking form.
    let lastBooking = 0;
    const onMessage = (e: MessageEvent) => {
      let host = "";
      try {
        host = new URL(e.origin).hostname;
      } catch {
        return;
      }
      if (!BOOKING_ORIGIN.test(host)) return;
      const kind = Array.isArray(e.data) ? e.data[0] : undefined;
      if (kind !== "set-sticky-contacts") return;
      const now = Date.now();
      if (now - lastBooking < 15_000) return;
      lastBooking = now;
      track("generate_lead", {
        form_name: "booking",
        page_path: window.location.pathname,
        ...attributionParams(),
      });
    };

    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("message", onMessage);
    };
  }, []);
}

/** Core Web Vitals from real visitors, reported to GA4 (Google's recommended shape). */
function WebVitals() {
  useReportWebVitals((metric) => {
    if (!["LCP", "INP", "CLS", "FCP", "TTFB"].includes(metric.name)) return;
    track(metric.name, {
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      metric_id: metric.id,
      metric_value: metric.value,
      metric_rating: metric.rating,
      page_path: window.location.pathname,
      non_interaction: true,
    });
  });
  return null;
}

/**
 * Google Analytics 4 (+ optional Tag Manager and Microsoft Clarity).
 *
 * Page views: GA4's enhanced measurement ("page changes based on browser
 * history events") already records App Router navigations, so the site sends
 * no page_view of its own. Sending both counted every page twice.
 *
 * gtag.js is loaded in the document head, which is what Search Console's
 * "Google Analytics" ownership verification requires. Everything is inert
 * unless the corresponding ID is configured.
 */
export function Analytics() {
  useConversionTracking();

  return (
    <>
      {GA_ID && (
        <>
          <Script
            id="ga4-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
          <WebVitals />
        </>
      )}

      {GTM_ID && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}

      {CLARITY_ID && (
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
    </>
  );
}
