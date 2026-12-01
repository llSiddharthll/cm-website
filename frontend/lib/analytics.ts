/* ============================================================
   ANALYTICS HELPERS (client only)

   track()            sends a GA4 event (no-op until gtag loads).
   captureAttribution() remembers how a visitor first arrived and how
                      they arrived this time (UTM tags, Google Ads click
                      id, referrer, landing page).
   attributionNote()  a short human-readable line appended to lead
                      messages, so the team can see in the CMS and in
                      Sanctum which page and channel produced each lead.

   GA4 event names follow Google's recommended events where one exists
   (generate_lead, sign_up), so they can be marked as key events and
   imported into Google Ads as conversions.
   ============================================================ */

type Params = Record<string, string | number | boolean | undefined>;

export function track(event: string, params: Params = {}): void {
  if (typeof window === "undefined") return;
  const clean: Params = {};
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") clean[k] = v;
  try {
    window.gtag?.("event", event, clean);
  } catch {
    /* analytics must never break the page */
  }
}

export type Touch = {
  source: string; // google, facebook, instagram, (direct)…
  medium: string; // organic, cpc, referral, social, (none)…
  campaign?: string;
  term?: string;
  gclid?: boolean;
  landing: string; // first page path of the visit
  at: string; // ISO date
};

const FIRST = "cm_first_touch";
const LAST = "cm_last_touch";

const SEARCH_ENGINES = /(^|\.)(google|bing|yahoo|duckduckgo|yandex|ecosia|baidu)\./i;
const SOCIAL = /(^|\.)(facebook|instagram|linkedin|youtube|t\.co|twitter|x\.com|pinterest|reddit|whatsapp|threads)\b/i;

function read(key: string): Touch | null {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as Touch) : null;
  } catch {
    return null;
  }
}

function write(key: string, t: Touch) {
  try {
    localStorage.setItem(key, JSON.stringify(t));
  } catch {
    /* storage blocked (private mode): attribution is best-effort */
  }
}

/** Classify the current page load. Returns null for in-site navigations. */
function currentTouch(): Touch | null {
  const url = new URL(window.location.href);
  const q = url.searchParams;
  const ref = document.referrer ? new URL(document.referrer) : null;
  const internal = ref && ref.hostname === url.hostname;
  const gclid = q.has("gclid") || q.has("gbraid") || q.has("wbraid");
  const utmSource = q.get("utm_source");

  if (!utmSource && !gclid && internal) return null;

  let source = "(direct)";
  let medium = "(none)";
  if (utmSource) {
    source = utmSource;
    medium = q.get("utm_medium") || "(not set)";
  } else if (gclid) {
    source = "google";
    medium = "cpc";
  } else if (q.has("fbclid")) {
    source = "facebook";
    medium = "paid-or-social";
  } else if (ref) {
    const host = ref.hostname.replace(/^www\./, "");
    source = host;
    medium = SEARCH_ENGINES.test(ref.hostname) ? "organic" : SOCIAL.test(ref.hostname) ? "social" : "referral";
    // Google Business Profile visits arrive from google.com/maps or carry ?rwg_token.
    if (/google\./.test(host) && ref.pathname.startsWith("/maps")) medium = "maps";
  }
  if (q.has("rwg_token")) {
    source = "google";
    medium = "business-profile";
  }

  return {
    source,
    medium,
    campaign: q.get("utm_campaign") || undefined,
    term: q.get("utm_term") || undefined,
    gclid: gclid || undefined,
    landing: url.pathname,
    at: new Date().toISOString(),
  };
}

/** Call once per full page load. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  const t = currentTouch();
  if (!t) return;
  if (!read(FIRST)) write(FIRST, t);
  write(LAST, t);
}

export function getAttribution(): { first: Touch | null; last: Touch | null } {
  return { first: read(FIRST), last: read(LAST) };
}

const fmt = (t: Touch) =>
  `${t.source} / ${t.medium}${t.campaign ? ` (${t.campaign})` : ""}${t.term ? ` [${t.term}]` : ""}, landed on ${t.landing}`;

/**
 * "Sent from /seo-in-chandigarh. This visit: google / organic, landed on
 * /seo-in-chandigarh. First visit (12 Nov): instagram / social, landed on /."
 */
export function attributionNote(): string {
  if (typeof window === "undefined") return "";
  const { first, last } = getAttribution();
  const parts = [`Sent from ${window.location.pathname}.`];
  if (last) parts.push(`This visit: ${fmt(last)}.`);
  if (first && (!last || first.at !== last.at)) {
    const d = new Date(first.at);
    const day = Number.isNaN(d.getTime()) ? "" : ` (${d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })})`;
    parts.push(`First visit${day}: ${fmt(first)}.`);
  }
  return parts.join(" ");
}

/** Flat params for GA4 events, describing the visit that converted. */
export function attributionParams(): Params {
  const { first, last } = getAttribution();
  return {
    lead_source: last?.source,
    lead_medium: last?.medium,
    lead_campaign: last?.campaign,
    first_source: first?.source,
    first_medium: first?.medium,
    first_landing: first?.landing,
  };
}
