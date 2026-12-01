/* ============================================================
   PROGRAMMATIC SEO, DEEP CONTENT
   Hand-written copy that makes each Service × City page genuinely
   specific: per-service depth (approach, buyer checklist, pricing,
   FAQs), per-city market context, and a unique intro for every
   service × city combination. Read by app/[slug]/page.tsx.
   Rules: no em-dashes, no invented stats or clients, one studio
   (Zirakpur).
   ============================================================ */

export type Step = { title: string; body: string };
export type QA = { q: string; a: string };

export type ServiceDeep = {
  /** 2-3 sentences: what this service actually is at Creative Monk, concrete. */
  intro: string;
  /** 4 steps of how we deliver this specific service. */
  approach: Step[];
  /** 5 items for "How to choose the best {provider} in {city}". May contain {city}. */
  choose: Step[];
  /** One honest paragraph on cost, using only real plan prices. */
  pricing: string;
  /** Realistic timelines for this service. */
  timeline: string;
  /** 3 service-specific FAQs; may contain {city}. */
  faqs: QA[];
  /** Case-study category tags that match this service. */
  caseTags: string[];
};

export type PlaceDeep = {
  /** 2 paragraphs on the city's business landscape. */
  market: string[];
  /** Sectors genuinely prominent in the city. */
  sectors: string[];
  /** Distance / drive time from the Zirakpur studio. */
  fromStudio: string;
  /** 2 city-specific FAQs. */
  faqs: QA[];
};

export const SERVICE_DEEP: Record<string, ServiceDeep> = {
  "digital-marketing": {
    intro:
      "At Creative Monk, digital marketing means one plan that runs SEO, Google Ads, Meta Ads, social media and your website together, owned by one in-house team. We start from your margins and sales cycle, decide which channels deserve the budget, and report on leads and revenue rather than likes and impressions.",
    approach: [
      { title: "Audit the funnel", body: "We review your website, ad accounts, Google Business Profile, tracking and past results to find where leads leak and where money is being wasted." },
      { title: "Pick the channels", body: "We choose two to four channels that suit your buyers and budget, set cost per lead targets, and agree what success looks like at one, three and six months." },
      { title: "Build and launch", body: "Landing pages, ad creative, content and tracking are produced in-house, and campaigns go live with GA4 conversion tracking from day one." },
      { title: "Optimise every month", body: "Each month we review leads, cost and lead quality with you, move budget toward what works and switch off what does not." },
    ],
    choose: [
      { title: "Meet the people who do the work", body: "Many agencies in {city} sell the pitch and outsource the execution. Ask to meet the team that will run your account, and check that design, ads and SEO are done in-house." },
      { title: "Insist on tracking before campaigns", body: "A good agency sets up conversion tracking first. If they cannot show you cost per lead by channel, they are guessing with your money." },
      { title: "Look at real work", body: "Ask for case studies and live examples from businesses like yours, and speak to one of their current clients if you can." },
      { title: "Read a sample report", body: "Monthly reports should talk about enquiries and sales, not only reach and followers. Ask to see one before you sign." },
      { title: "Avoid long lock-ins", body: "Be careful with year-long contracts and vague deliverables. A clear monthly scope and the freedom to leave keep any agency honest." },
    ],
    pricing:
      "Cost depends mainly on how many channels we manage, how much creative and content each month needs, and whether you need a new website. Our retainers start at ₹60k a month on the Launch plan, which covers a brand starter kit, a landing page, two managed channels and monthly reporting. Growth is ₹1.4L a month for four always-on channels, a full website with CMS and a content engine. Ad spend is paid separately to Google or Meta, and smaller single-service scopes are quoted after a strategy call.",
    timeline:
      "Paid campaigns usually start producing enquiries within two to four weeks; SEO and content take three to six months to build a steady flow of organic leads.",
    faqs: [
      { q: "Do you manage the ad budget, or do we pay Google and Meta directly?", a: "You pay the platforms directly from your own account, so you see every rupee spent. Our fee covers strategy, creative and management." },
      { q: "Will we own our ad accounts, website and data?", a: "Yes. Ad accounts, analytics, Google Business Profile and the website are set up in your name. If we ever part ways, everything stays with you." },
      { q: "Can you work alongside our in-house marketing person?", a: "Yes. Many clients have one person handling social or sales. We plug in around them, share the plan and give them the assets and reports they need." },
    ],
    caseTags: ["Social", "Social Media", "Advertising", "Website", "Branding"],
  },

  seo: {
    intro:
      "SEO at Creative Monk covers the technical health of your site, the pages and content that answer what buyers search, your Google Business Profile, and the links and mentions that build trust. The aim is enquiries from people already searching for what you sell, not rankings for words nobody types.",
    approach: [
      { title: "Technical audit", body: "We crawl the site, fix indexing, speed, mobile and structured data issues, and work through the errors Google already reports in Search Console." },
      { title: "Keyword and intent map", body: "We research what your buyers actually search, group it by intent and assign one page to each group, so your own pages stop competing with each other." },
      { title: "Pages and content", body: "We rewrite titles, headings and copy, build the service and location pages you are missing, and plan articles that answer real buyer questions." },
      { title: "Local and authority", body: "We optimise your Google Business Profile, clean up your listings across directories and earn links from relevant local and industry sites." },
    ],
    choose: [
      { title: "Ask what they will change on your site", body: "Real SEO touches your pages. If an SEO company in {city} only sends a monthly report and a list of backlinks, very little will move." },
      { title: "Walk away from guarantees", body: "Nobody can guarantee a first position on Google. Treat a ranking guarantee, or a price per keyword, as a warning sign." },
      { title: "Check they cover Google Business Profile", body: "For local searches the map pack often brings more calls than the website. A good SEO partner works on both together." },
      { title: "Ask where links will come from", body: "Cheap bulk links from unrelated sites can hurt you. Relevant local and industry mentions take longer to earn but they last." },
      { title: "Judge by enquiries, not traffic", body: "Ask how they will connect rankings to calls and forms using Search Console and GA4. Traffic that never enquires is not the goal." },
    ],
    pricing:
      "SEO cost depends on the size of your site, how competitive your keywords are, how much new content is needed each month and whether local SEO across several areas is included. A single-location business needs far less than an online store with thousands of pages. SEO is often one of the two channels in our Launch plan from ₹60k a month, or part of the four-channel Growth plan at ₹1.4L a month; standalone SEO scopes are quoted after we audit your site on a strategy call.",
    timeline:
      "Technical fixes and Google Business Profile work can show changes within weeks; competitive keywords usually take four to six months of steady work, sometimes longer.",
    faqs: [
      { q: "Do you write the content, or do we?", a: "We write it. Our team drafts service pages and articles, you check them for accuracy, and we publish. You share your expertise without having to write." },
      { q: "Will SEO work if our website is old?", a: "Often yes, once it is fixed. If the site is slow, not mobile friendly or hard to edit, we will tell you honestly whether repairing it or rebuilding is the better spend." },
      { q: "Do you handle the Google Maps listing for {city} searches?", a: "Yes. Google Business Profile optimisation, categories, photos, posts, a review routine and consistent listings are part of our SEO work for {city} businesses." },
    ],
    caseTags: ["Website", "Web Design"],
  },

  "google-ads": {
    intro:
      "Our Google Ads work covers search, Performance Max, shopping and YouTube campaigns, built around what a lead or sale is worth to you. We set up conversion tracking first, write the ads and landing pages in-house, and manage bids and budgets against your cost per lead or return on ad spend.",
    approach: [
      { title: "Tracking first", body: "We set up GA4, Google Tag Manager and conversion actions for calls, forms and WhatsApp, so every campaign is judged on real enquiries." },
      { title: "Build the account", body: "Campaigns are structured by service and intent, with tight keyword lists, negative keywords and location targeting that matches where you actually serve." },
      { title: "Ads and landing pages", body: "We write the ads and build or fix the landing pages, because a cheap click on a weak page is still wasted money." },
      { title: "Weekly optimisation", body: "Search terms, bids, budgets and ad copy are reviewed every week, and you get a monthly report on cost per lead and lead quality." },
    ],
    choose: [
      { title: "Make sure the account is yours", body: "The Google Ads account should be in your name with you as admin. A PPC company in {city} that keeps the account in its own name keeps your history too." },
      { title: "Ask how conversions are tracked", body: "If the plan is to report clicks and impressions only, walk away. Calls, forms and sales should be tracked from the start." },
      { title: "Understand the fee model", body: "Check whether the fee is fixed or a percentage of spend, and what it includes. Fees that only grow with spend can reward waste." },
      { title: "Ask to see search term reports", body: "A good manager shows you which searches triggered your ads and what was excluded. It is the clearest sign of real work." },
      { title: "Look for landing page help", body: "Ask whether they will improve the page your ads point to. Most cost per lead problems sit on the landing page, not in the account." },
    ],
    pricing:
      "Two things decide the cost: your ad spend, paid directly to Google, and our management fee, which depends on how many campaigns, locations and landing pages are involved. Google Ads can be one of the two channels in our Launch plan from ₹60k a month, or part of the Growth plan at ₹1.4L a month. We recommend a starting ad budget only after checking keyword costs in your category on a strategy call.",
    timeline:
      "Search campaigns can bring enquiries in the first week; it usually takes four to eight weeks of data before cost per lead settles and starts to improve.",
    faqs: [
      { q: "What is a sensible starting budget for Google Ads in {city}?", a: "It depends on your category. Clicks for real estate or healthcare cost far more than for a café or salon. We check keyword costs for {city} before recommending a number, and start with a test budget." },
      { q: "Do you run Performance Max or only search campaigns?", a: "Both, where they fit. Search captures people asking for you right now; Performance Max and YouTube help once you have strong creative and enough conversion data." },
      { q: "Can you fix our existing account instead of starting over?", a: "Yes. We audit the current account first. The fastest wins usually come from tracking fixes, negative keywords and better landing pages, not a rebuild." },
    ],
    caseTags: ["Advertising", "Real Estate", "Website"],
  },

  "meta-ads": {
    intro:
      "Meta Ads at Creative Monk means Facebook and Instagram campaigns where the creative is made in-house: reels, carousels and statics designed for the feed. We set up the Pixel and Conversions API, test audiences and angles, and scale what brings leads or sales at a cost you can live with.",
    approach: [
      { title: "Pixel and Conversions API", body: "We install the Meta Pixel and Conversions API and set up events for leads, calls, WhatsApp and purchases, so the algorithm learns from real outcomes." },
      { title: "Creative sprints", body: "Our designers and video team produce several angles and formats each month, from reels to lead-form creatives, built to win the first three seconds." },
      { title: "Audience testing", body: "We test broad targeting, interests, lookalikes and retargeting against each other, and keep what lowers cost per result." },
      { title: "Scale and refresh", body: "Winning ads get more budget, tired creative is replaced before costs climb, and lead quality is checked with your sales team." },
    ],
    choose: [
      { title: "Ask who makes the creative", body: "On Meta, the creative does most of the work. Check that an agency in {city} produces fresh ads every month, not a handful of stock images." },
      { title: "Ask about lead quality", body: "Instant forms can bring cheap but poor leads. Ask how they filter leads and whether they check with your team on what converted." },
      { title: "Check the tracking setup", body: "The Pixel alone loses data. Ask whether they set up the Conversions API and how they report cost per real lead." },
      { title: "See ads they have run", body: "Ask for examples from the Meta Ad Library or past campaigns in your industry." },
      { title: "Keep the ad account yours", body: "Your Business Manager and ad account should be owned by you, with the agency added as a partner." },
    ],
    pricing:
      "Cost is your ad spend, paid to Meta directly, plus our fee, which mostly depends on how much new creative is needed each month. A campaign that needs fresh reels every week costs more to run than one with a few static ads. Meta Ads can sit in our Launch plan from ₹60k a month alongside one other channel, or in the Growth plan at ₹1.4L a month with the reels and content engine included.",
    timeline:
      "Campaigns usually leave the learning phase in one to two weeks; expect four to six weeks of testing before you know which creative and audiences to scale.",
    faqs: [
      { q: "Should leads come through instant forms, WhatsApp or our website?", a: "It depends on your sales process. Instant forms bring volume, WhatsApp brings conversations, and website leads are usually more serious. We often test two side by side." },
      { q: "Do you shoot the reels used in the ads?", a: "Yes. Our in-house video team plans and shoots reels and product content, so your ads never depend on stock footage." },
      { q: "Can you target only people in {city}?", a: "Yes. We can target {city} and nearby areas by radius or pin code, and exclude places you do not serve." },
    ],
    caseTags: ["Social", "Social Media", "Advertising", "Real Estate"],
  },

  "social-media-marketing": {
    intro:
      "Social media marketing at Creative Monk is a monthly system: a content calendar, reels and carousels produced in-house, community replies, and paid boosts for the posts that work. We plan content around what your buyers need to see before they enquire, not around daily posting quotas.",
    approach: [
      { title: "Strategy and pillars", body: "We define the content pillars, tone and formats for your brand, and plan a monthly calendar you approve in advance." },
      { title: "Production", body: "Our designers, writers and video team create reels, carousels, stories and statics, with shoots planned on location when needed." },
      { title: "Community", body: "We handle comments and DMs within agreed hours, and pass genuine enquiries to your team quickly." },
      { title: "Amplify and report", body: "Posts that perform get a paid push, and monthly reports cover reach, saves, profile visits and enquiries." },
    ],
    choose: [
      { title: "Ask for a sample calendar", body: "A good social media marketing agency in {city} will show you how a month of content is planned, not only finished posts." },
      { title: "Check who shoots the video", body: "Reels need real footage of your business. Ask whether they shoot in-house or rely on stock clips and templates." },
      { title: "Ask about enquiries, not followers", body: "Followers can be bought. Ask how they will track profile visits, DMs and leads that come from social." },
      { title: "Study accounts they manage", body: "Consistency, quality and a recognisable look matter more than one viral post." },
      { title: "Agree on approvals and replies", body: "Find out how posts are approved, how fast comments are answered and who you call when something is urgent." },
    ],
    pricing:
      "Cost depends on how many posts and reels you need each month, how many shoot days are involved, how many platforms we run and whether paid boosts are included. Social media is often paired with Meta Ads in our Launch plan from ₹60k a month; the Growth plan at ₹1.4L a month adds a full reels and content engine across four channels.",
    timeline:
      "A consistent look and posting rhythm shows in the first month; meaningful growth in reach and enquiries usually takes three to six months.",
    faqs: [
      { q: "Which platforms should we be on?", a: "For most {city} businesses, Instagram and Facebook come first, with YouTube Shorts or LinkedIn depending on your buyers. We would rather run two platforms well than five badly." },
      { q: "Do you come to our location for shoots?", a: "Yes. Shoots are planned in advance and done on location in {city}, at your store, office, site or kitchen." },
      { q: "Will you reply to comments and messages?", a: "Yes, within agreed hours. Sales enquiries are forwarded to your team or WhatsApp so nothing gets lost." },
    ],
    caseTags: ["Social", "Social Media", "Hospitality", "F&B"],
  },

  "web-development": {
    intro:
      "We design and build fast, mobile-first websites and online stores on Next.js, Shopify, WordPress or WooCommerce, depending on what your team needs to manage. Every site launches with clean SEO structure, analytics, conversion tracking and a CMS your team can edit without calling us.",
    approach: [
      { title: "Plan the pages", body: "We map the pages your buyers need, the questions each one must answer and the action you want visitors to take, before any design starts." },
      { title: "Design", body: "Our designers create the look in your brand system, mobile first, and you review real page designs, not a template." },
      { title: "Build", body: "We develop on the right stack for your business, with speed, accessibility, structured data and redirects from your old site handled." },
      { title: "Launch and support", body: "We set up GA4, Search Console and form tracking, train your team on the CMS and stay on for fixes and improvements." },
    ],
    choose: [
      { title: "Test their sites on your phone", body: "Open a few sites a website designing company in {city} has built. Check speed, layout and whether the forms actually work." },
      { title: "Make sure you own it", body: "Domain, hosting and code should be in your name. Avoid setups where you cannot move the site without the agency." },
      { title: "Ask about SEO and redirects", body: "A redesign can wipe out rankings if old URLs are not redirected. Ask exactly how they handle the migration." },
      { title: "Ask what your team can edit", body: "Find out which changes your team can make itself, and which ones need a developer." },
      { title: "Compare the full yearly cost", body: "Hosting, plugins, licences and maintenance add up. Ask for the total cost per year, not only the build price." },
    ],
    pricing:
      "Website cost depends on the number of pages, custom design versus templates, e-commerce features, integrations like CRM or payments, and how much content we write. A landing page is included in our Launch plan from ₹60k a month, and a full website with CMS is part of the Growth plan at ₹1.4L a month. Standalone website projects are quoted once we have scoped the pages and features with you.",
    timeline:
      "A focused business website usually takes four to eight weeks from approved plan to launch; larger e-commerce builds take longer.",
    faqs: [
      { q: "Which platform will you build on?", a: "It depends on your needs. Shopify suits most online stores, WordPress suits content-heavy sites your team edits often, and Next.js suits sites where speed and custom features matter most." },
      { q: "Can you redesign our site without losing Google rankings?", a: "Yes. We keep URLs where possible, redirect the rest, carry over the titles and content that rank, and watch Search Console closely after launch." },
      { q: "Do you provide hosting and maintenance?", a: "We can set up hosting in your name and offer ongoing updates, backups and fixes, so the site stays fast and secure." },
    ],
    caseTags: ["Website", "Web Design", "Retail"],
  },

  branding: {
    intro:
      "Branding at Creative Monk covers positioning, naming support, logo and identity systems, packaging, collateral and the guidelines that keep it all consistent. We design brands for the real places they live: shop fronts, menus, social feeds, packaging and ads.",
    approach: [
      { title: "Discovery", body: "We study your market, competitors and customers, and agree what the brand must stand for and who it must appeal to." },
      { title: "Concepts", body: "We present a small number of distinct identity directions shown on real applications, so you can judge them in context." },
      { title: "Identity system", body: "The chosen direction becomes a full system: logo versions, colours, type, patterns, photography style and tone of voice." },
      { title: "Roll-out", body: "We apply it to packaging, stationery, signage, menus, social templates and the website, and hand over clear guidelines." },
    ],
    choose: [
      { title: "Look past the logo", body: "A branding agency in {city} should show complete identity systems, not just logos. Ask to see packaging, signage and social built from one system." },
      { title: "Ask about the strategy step", body: "If the first meeting jumps straight to logo sketches, the brand will end up as decoration. Good branding starts with positioning." },
      { title: "See work in the real world", body: "Ask for photos of printed menus, packaging and shop fronts, not only polished mockups." },
      { title: "Confirm file ownership", body: "You should receive every final file and full rights to the identity." },
      { title: "Agree on concepts and revisions", body: "Ask how many concepts and revision rounds are included, so the project does not drift." },
    ],
    pricing:
      "Branding cost depends on scope: a logo refresh is a small project, while a full identity with packaging, signage and guidelines is a much larger one. Naming, the number of packaging SKUs and the amount of printed collateral all change the effort. A brand starter kit is included in our Launch plan from ₹60k a month; complete identity projects are quoted after a discovery call.",
    timeline:
      "A focused identity usually takes four to six weeks; projects with packaging lines or signage roll out over a few months.",
    faqs: [
      { q: "Can you refresh our existing logo instead of replacing it?", a: "Yes. Often the right answer is to keep what customers already recognise and tighten the system around it." },
      { q: "Do you handle printing and packaging production?", a: "We prepare print-ready files and can coordinate with printers and packaging vendors around {city}, checking proofs before production." },
      { q: "What do we receive at the end?", a: "Logo files in every format, colour and type specifications, templates for social and stationery, and a brand guideline document your team and vendors can follow." },
    ],
    caseTags: ["Branding", "Logo", "Packaging", "Print", "Menu"],
  },

  "content-marketing": {
    intro:
      "Content marketing at Creative Monk means planned articles, landing page copy, social captions, emails and scripts, written around what your buyers search and ask before they buy. Every piece has a job: rank for a search, answer a sales objection, or move someone closer to an enquiry.",
    approach: [
      { title: "Research", body: "We collect the questions your sales team hears and the searches people make in your category, and turn them into a content plan." },
      { title: "Briefs", body: "Each piece gets a brief with its target search, audience, angle and the page it should link to." },
      { title: "Writing and editing", body: "Our writers draft, an editor checks facts, tone and clarity, and you approve before anything is published." },
      { title: "Distribute and update", body: "We publish, share across social and email, and refresh pieces that start to slip in search." },
    ],
    choose: [
      { title: "Read their writing", body: "Ask a content marketing agency in {city} for samples. If it reads like generic filler, your buyers will notice too." },
      { title: "Ask how they use your expertise", body: "Good content draws on what you know. Ask how they will interview you or your team for real detail." },
      { title: "See the plan before the first article", body: "Content without keyword research and a clear goal rarely brings leads." },
      { title: "Ask about AI and fact checking", body: "Ask how they use AI tools and who checks the facts. Content that is wrong or thin can damage your reputation." },
      { title: "Measure the right things", body: "Agree to track rankings, traffic and enquiries from content, not word counts." },
    ],
    pricing:
      "Cost depends on how many pieces you need each month, their length and depth, how much research and expert input is involved, and whether design or video is part of it. Content usually runs as one of the channels in our Launch plan from ₹60k a month, or inside the Growth plan's content engine at ₹1.4L a month.",
    timeline:
      "Articles can start ranking in two to four months; a content library that brings steady leads usually takes six months or more.",
    faqs: [
      { q: "Do you write in Hindi or Punjabi as well as English?", a: "Most web content is in English, which is how most people search for services. For social and ads we create Hindi or Punjabi copy where it suits your audience." },
      { q: "How do you make sure content is accurate?", a: "We interview you or your team, cite sources where needed, and you approve every piece before it goes live." },
      { q: "Can you update our old blog posts?", a: "Yes. Refreshing and merging old posts is often faster than writing new ones, and it stops pages competing with each other in search." },
    ],
    caseTags: ["Social", "Website", "PR"],
  },

  "graphic-design": {
    intro:
      "Our graphic design team creates the everyday visuals a business runs on: social creatives, ad creatives, brochures, menus, packaging, signage, standees and presentations. Everything is designed in your brand system, delivered print-ready or platform-ready, and turned around on a predictable schedule.",
    approach: [
      { title: "Brief", body: "You tell us what is needed and where it will be used; we confirm sizes, formats, print specifications and the deadline." },
      { title: "Design", body: "Designers create the first version in your brand style, with the copy checked before it reaches you." },
      { title: "Revise", body: "You review and share feedback in one place, and agreed revision rounds keep the work moving." },
      { title: "Deliver", body: "Final files arrive print-ready with bleed and colour profiles, or sized for each platform, with editable sources where agreed." },
    ],
    choose: [
      { title: "Ask for printed samples", body: "Screens hide mistakes. Ask a graphic designing company in {city} to show brochures, menus or packaging they have actually printed." },
      { title: "Check consistency", body: "Look at a set of work for a single client. It should look like one brand, not a dozen different templates." },
      { title: "Ask about turnaround", body: "Find out how quickly routine creatives are delivered and how urgent jobs are handled." },
      { title: "Check copy support", body: "A spelling mistake is expensive once it is printed. Ask whether someone checks the text before delivery." },
      { title: "Know which files you get", body: "Confirm you will receive final print files and, where agreed, the editable source files." },
    ],
    pricing:
      "Graphic design cost depends on volume and complexity: a monthly set of social creatives is priced very differently from a packaging range or a full menu suite. Ongoing design support can be part of our Launch plan from ₹60k a month or the Growth plan at ₹1.4L a month; one-off print or packaging projects are quoted on scope.",
    timeline:
      "Routine social and ad creatives are usually turned around in a few working days; packaging and multi-page print take one to three weeks including proofs.",
    faqs: [
      { q: "Do you design menus and packaging, or only social posts?", a: "All of these. Our work includes printed menus for cafés and restaurants, multi-SKU packaging and in-store signage, as well as social and ad creatives." },
      { q: "Can you coordinate printing in {city}?", a: "Yes. We prepare print-ready files and can coordinate with your printer or ours, checking proofs and colours before the full run." },
      { q: "Can we get designs on a monthly plan?", a: "Yes. Many clients take a monthly design allowance for social, ads and collateral, which is cheaper and faster than one-off briefs." },
    ],
    caseTags: ["Branding", "Print", "Packaging", "Menu", "Logo", "Social"],
  },

  "video-production": {
    intro:
      "Our video production team plans, shoots and edits brand films, reels, product videos, real estate walkthroughs and event coverage, with an in-house videographer and editors. Every shoot is planned for where the video will be used, so one shoot day produces a main film plus cut-downs for reels, ads and stories.",
    approach: [
      { title: "Pre-production", body: "We write the concept, script or shot list, plan locations, people and schedule, and share it all for approval before the shoot." },
      { title: "Shoot", body: "Our videographer and crew shoot on location, with lighting and audio planned for the space, whether that is a site, kitchen, store or event." },
      { title: "Edit", body: "Editors cut the main film and vertical versions for reels and ads, with music, captions, colour grading and motion graphics." },
      { title: "Deliver and reuse", body: "You get final files for every platform, and we plan how the footage feeds your social calendar and ad tests." },
    ],
    choose: [
      { title: "Watch full videos, not showreels", body: "A showreel hides weak work. Ask a video production company in {city} for complete videos made for businesses like yours." },
      { title: "Ask who is on the shoot", body: "Check whether the crew is in-house or hired per job, and who edits the footage." },
      { title: "Plan for vertical", body: "Most video is watched on phones. Ask whether they shoot with reels and shorts in mind, not only widescreen." },
      { title: "Check music rights", body: "Ask whether music is licensed for commercial use, especially if the video will run as a paid ad." },
      { title: "Agree raw footage terms", body: "Settle in advance whether you receive the raw footage and how long it is kept." },
    ],
    pricing:
      "Video cost depends on shoot days, crew size, locations, talent, scripting and how many edits and versions you need. A day of reels for social costs far less than a scripted brand film with actors. Regular reels production is part of the content engine in our Growth plan at ₹1.4L a month; standalone shoots and films are quoted after a short brief.",
    timeline:
      "Reels from a single shoot day are usually ready within a week; a scripted brand film takes two to four weeks from concept to final cut.",
    faqs: [
      { q: "Do you shoot real estate walkthroughs and site videos?", a: "Yes. We shoot project sites, sample flats and commercial spaces, and edit them into walkthroughs, reels and ad creatives for launches." },
      { q: "Can you shoot at our location in {city}?", a: "Yes. Most of our shoots happen on location, at your site, store, restaurant, clinic or event, anywhere in the Tricity." },
      { q: "Do you add captions and subtitles?", a: "Yes. Most social video is watched without sound, so captions are standard, in English or Hindi where needed." },
    ],
    caseTags: ["Social", "Social Media", "Real Estate", "Events", "Hospitality"],
  },
};

export const PLACE_DEEP: Record<string, PlaceDeep> = {
  chandigarh: {
    market: [
      "Chandigarh is the commercial centre of the Tricity. Sector 17 and Sector 22 still anchor retail, Madhya Marg and Sector 35 carry restaurants and showrooms, Elante and the Industrial Area draw shoppers from across the region, and IT Park houses tech and service companies. With high incomes and a planned layout, it is one of the most competitive local markets in North India for attention.",
      "Buyers here compare before they commit. They read Google reviews, check Instagram and look at your website before they call, and they expect a business to look established. For marketing, that means local search and a credible online presence matter as much as reach, and premium positioning often works better than discounting.",
    ],
    sectors: ["Retail and showrooms", "Restaurants and cafés", "Education and coaching", "Healthcare and clinics", "IT and professional services", "Real estate"],
    fromStudio:
      "Our studio at Sushma Infinium, Zirakpur is on the Chandigarh-Ambala Expressway, usually 20 to 30 minutes from the southern sectors and the Industrial Area, and a little longer to the northern sectors depending on traffic.",
    faqs: [
      { q: "Do you have an office in Chandigarh?", a: "Our only studio is at Sushma Infinium in Zirakpur, right on the edge of Chandigarh. We meet Chandigarh clients there, at their office, or online, whichever is easiest." },
      { q: "Can you help us rank in a particular part of Chandigarh?", a: "Yes. Local results depend heavily on proximity, so we build your Google Business Profile and pages around the sectors and landmarks your customers actually search, such as Sector 17, Sector 35 or IT Park." },
    ],
  },
  mohali: {
    market: [
      "Mohali, officially SAS Nagar, has grown into the Tricity's IT and startup base, with IT City, Phase 8B and the Industrial Area housing software, services and manufacturing companies. Large hospitals such as Fortis and Max, a steady flow of residential and commercial projects along Airport Road and Aerocity, and a growing hotel and restaurant scene make it a market where many sectors compete at once.",
      "Many of Mohali's buyers are professionals and families who moved here recently, so they rely on Google, Maps and Instagram to find businesses rather than long-standing word of mouth. Real estate and healthcare searches are especially competitive, which rewards clear landing pages, strong reviews and tracking that shows what each lead really costs.",
    ],
    sectors: ["IT and startups", "Real estate developers", "Hospitals and healthcare", "Hotels and hospitality", "Education", "Manufacturing"],
    fromStudio:
      "Mohali is usually 25 to 40 minutes from our Zirakpur studio via Airport Road, depending on which phase or sector you are in.",
    faqs: [
      { q: "Do you work with Mohali real estate and IT companies?", a: "Yes. Real estate is one of our most active categories, from prelaunch campaigns to site content, and we work with tech and service businesses on websites and lead generation." },
      { q: "Is there a Creative Monk office in Mohali?", a: "No, our studio is in Zirakpur, close to Airport Road. We regularly meet Mohali clients at their offices and shoot on location across Mohali." },
    ],
  },
  panchkula: {
    market: [
      "Panchkula is the planned Haryana side of the Tricity, quieter than Chandigarh but with strong buying power. Sector 5 and the Mansa Devi Complex are busy commercial areas, Industrial Area Phase 1 and 2 supports small manufacturers, and many Haryana government departments and hospitals are based here. Pinjore Gardens and Morni Hills also bring weekend visitors to nearby hotels, resorts and restaurants.",
      "A lot of Panchkula business still comes from local reputation, so customers often search for a name they have heard and then check its reviews before calling. Online competition is lighter than in Chandigarh, which means a well-run Google Business Profile, a clear website and steady local content can move a Panchkula business up the results sooner.",
    ],
    sectors: ["Healthcare and clinics", "Schools and education", "Retail and local services", "Small manufacturing", "Hospitality and tourism", "Real estate"],
    fromStudio:
      "Panchkula is usually 20 to 30 minutes from our Zirakpur studio, and the route through Dhakoli and Peer Muchalla makes it one of the closest parts of the Tricity for us.",
    faqs: [
      { q: "Do you have an office in Panchkula?", a: "Our studio is in Zirakpur, a short drive from Panchkula through Dhakoli and Peer Muchalla. We meet Panchkula clients at our studio or at theirs." },
      { q: "Is digital marketing worth it for a smaller Panchkula business?", a: "Often yes, because competition for Panchkula searches is lighter than in Chandigarh. A strong Google Business Profile, genuine reviews and a simple, fast website can bring results on a modest budget." },
    ],
  },
  zirakpur: {
    market: [
      "Zirakpur has grown from a highway junction into one of the fastest-growing towns around Chandigarh. Housing societies along VIP Road, PR-7 Airport Road, Dhakoli, Baltana and Lohgarh have brought in a large wave of new residents, while the Chandigarh-Ambala, Zirakpur-Patiala and Zirakpur-Shimla highways keep restaurants, hotels, banquet halls and showrooms busy with passing traffic.",
      "Because so many residents are new to the area, they search Google Maps for almost everything: clinics, salons, gyms, schools, restaurants and property. That makes map rankings, reviews and mobile-friendly pages especially valuable here. Real estate is fiercely competitive, and highway F&B and retail businesses compete for travellers as well as locals.",
    ],
    sectors: ["Real estate and builders", "Restaurants, cafés and banquets", "Hotels and highway hospitality", "Retail and showrooms", "Clinics, salons and gyms", "Schools and coaching"],
    fromStudio:
      "Our studio is in Zirakpur itself, at Sushma Infinium on the Chandigarh-Ambala Expressway, so most Zirakpur clients are only a few minutes away.",
    faqs: [
      { q: "Where exactly is your office in Zirakpur?", a: "We are at Office 11-12, 9th Floor, Sushma Infinium, on the Chandigarh-Ambala Expressway in Zirakpur. You are welcome to visit; please call ahead so the right people are in." },
      { q: "Do you work with small local businesses in Zirakpur?", a: "Yes. Alongside larger brands we work with local cafés, salons, clinics and real estate businesses, and can start with focused work like Google Business Profile, social media or a single landing page." },
    ],
  },
};

export const COMBO_INTRO: Record<string, string[]> = {
  /* ── Chandigarh ── */
  "digital-marketing-in-chandigarh": [
    "Looking for a digital marketing company in Chandigarh usually means you have outgrown boosting posts and hoping for the best. The competition here is real: Sector 17 and Sector 35 showrooms, Industrial Area brands and IT Park firms all bid for the same searches and the same feeds. Creative Monk runs SEO, Google Ads, Meta Ads, social and your website as one plan, so every channel pushes toward enquiries you can count.",
    "Chandigarh customers check before they call. They read your Google reviews, scroll your Instagram and judge your website in seconds. We build all three to the standard this city expects, track every form, call and WhatsApp message, and report cost per lead by channel each month. Our studio is just across the border in Zirakpur, so planning sessions and shoots in Chandigarh are easy to arrange.",
  ],
  "seo-in-chandigarh": [
    "If you are comparing SEO companies in Chandigarh, start with what you want from search: calls and enquiries from people in the Tricity looking for exactly what you sell. That means appearing in the Google map pack for searches made around Sector 17, Sector 22 or IT Park, and having service pages that answer buyers better than the competitors listed beside you.",
    "Chandigarh is one of the most contested local search markets in the region, so shortcuts do not last. Our SEO work starts with a technical audit and a keyword map built from real Chandigarh search demand, then moves to page rewrites, new service and location pages, Google Business Profile work and local links. Monthly reporting from Search Console and GA4 ties rankings to the enquiries they bring.",
  ],
  "google-ads-in-chandigarh": [
    "Choosing a PPC company in Chandigarh is mostly about trusting someone with your money. Clicks here are not cheap: coaching institutes, clinics, real estate projects and showrooms across the city bid on the same high-intent searches. We build Google Ads accounts around what a lead is worth to you, with conversion tracking for calls, forms and WhatsApp in place before a rupee is spent.",
    "For Chandigarh campaigns we target by radius and sector, separate brand searches from generic ones, and keep a long negative keyword list so you stop paying for job seekers and bargain hunters. Ads lead to landing pages built for the offer, not your homepage. Every week we review search terms and bids; every month you see cost per lead and which campaigns produced real customers.",
  ],
  "meta-ads-in-chandigarh": [
    "Instagram is where many Chandigarh buyers discover a new café on Madhya Marg, a boutique in Sector 17 or a clinic in the southern sectors. Meta Ads let you reach them by area, age and interest, but in a city with this much polished content, average creative gets scrolled past. As a Meta Ads agency in Chandigarh, our edge is that reels and statics are made in-house by the same team that runs the ads.",
    "We set up the Pixel and Conversions API, test lead forms against WhatsApp and website journeys, and refresh creative before costs climb. For Chandigarh launches and events we run tight radius campaigns around a venue or store, then retarget everyone who engaged. Monthly reports focus on cost per real lead and walk-ins, not likes.",
  ],
  "social-media-marketing-in-chandigarh": [
    "Chandigarh brands are judged on Instagram before anyone walks in. Cafés in Sector 7 and Sector 26, salons, boutiques and clinics all compete for the same local feeds, and followers notice when a page looks tired. As a social media marketing agency in Chandigarh, we plan a monthly calendar, shoot on location in the city and keep your page looking as good as the business does in person.",
    "Our team writes, designs and edits the content, handles comments and DMs within agreed hours, and puts paid budget behind the posts that work so they reach people in the right sectors. Each month you get a report on reach, saves, profile visits and enquiries, with a clear plan for what to change. One team makes the content and runs the page, so nothing gets lost in hand-offs.",
  ],
  "web-development-in-chandigarh": [
    "A website designing company in Chandigarh has a clear brief: visitors here are used to fast, polished sites from national brands, and they leave if yours is slow or awkward on a phone. We design and build mobile-first websites and stores for Chandigarh businesses on Next.js, Shopify or WordPress, with clean SEO structure and tracking built in from the first day.",
    "Most Chandigarh sites we are asked to fix share the same problems: slow pages, no clear call to action, forms that reach nobody, and redesigns that lost their Google rankings. We plan every page around what your buyer needs to decide, keep or redirect your old URLs, and hand over a CMS your team can edit. Our studio is a short drive away in Zirakpur for workshops and training.",
  ],
  "branding-in-chandigarh": [
    "Chandigarh is a city with a strong design identity of its own, and its buyers notice good branding. For a branding and logo design agency in Chandigarh, that means building identities that hold up on a Sector 17 shop front, a restaurant menu, a product box and an Instagram grid. We start from positioning, then create the logo, colour, type and visual system around it.",
    "Our branding work spans jewellery, café, beauty, grooming and food brands, with identities rolled out across packaging, printed menus, signage and social templates. For Chandigarh businesses moving upmarket or opening a new outlet, we keep what customers already recognise where it makes sense and modernise the rest, then hand over guidelines your team and printers can follow.",
  ],
  "content-marketing-in-chandigarh": [
    "Most Chandigarh businesses have a website and an Instagram page, but few have content that answers the questions buyers type into Google. As a content marketing agency in Chandigarh, we write service pages, articles, landing page copy and social captions around real local searches, from which coaching institute or clinic to choose to detailed product and pricing questions in your category.",
    "We interview you and your team so the content carries real expertise, not generic filler, and edit every piece for clarity and accuracy before you approve it. Each article links to the page that should win the enquiry and is shared through social and email. We track rankings and leads from content in Search Console and GA4, and refresh pieces that start to slip.",
  ],
  "graphic-design-in-chandigarh": [
    "Chandigarh businesses need a steady flow of design: social posts, sale creatives for store promotions, brochures for property launches, menus for cafés and standees for events at Elante or in Sector 17. As a graphic designing company in Chandigarh, we turn all of this around in your brand style, so every piece looks like it came from the same business.",
    "Our designers handle social and ad creatives, brochures, menus, packaging, signage and presentations, with print-ready files prepared to your printer's specifications. Many Chandigarh clients take a monthly design allowance instead of briefing freelancers job by job, which keeps quality consistent and turnaround predictable. Copy is checked before it reaches you, because a typo on a print run is expensive.",
  ],
  "video-production-in-chandigarh": [
    "Reels and short films now do much of the selling for Chandigarh restaurants, clinics, showrooms and real estate projects. As a video production company in Chandigarh, we plan, shoot and edit brand films, reels, product videos and event coverage with our in-house videographer, on location across the city from Sector 17 and Madhya Marg to the Industrial Area.",
    "Every shoot is planned for where the video will run. One day of filming usually gives you a main film plus vertical cut-downs for reels, stories and ads, with captions, music and colour grading done by our editors. Because the same team runs social and ads, we know which hooks and formats hold attention in Chandigarh feeds, and we test them on your audience.",
  ],

  /* ── Mohali ── */
  "digital-marketing-in-mohali": [
    "A digital marketing company in Mohali has to serve very different businesses: IT firms in IT City and Phase 8B selling across India, real estate projects along Airport Road and Aerocity, and the hospitals, schools and new restaurants serving families who have moved into the newer sectors. We plan each engagement around how your particular buyer searches and decides.",
    "For Mohali real estate and healthcare, where leads are expensive, we focus on Google Ads and landing pages with strict tracking. For local services we lead with Google Business Profile, reviews and SEO. For B2B tech companies we build content and a credible LinkedIn presence. In every case one in-house team handles strategy, creative and campaigns, and you see cost per lead every month.",
  ],
  "seo-in-mohali": [
    "As an SEO company in Mohali, the first thing we look at is which part of Mohali your customers search from. A clinic in Phase 7, a café near Sector 70 and a builder in Sector 82 compete in different local results, and Google's map pack leans heavily on proximity. We build your Google Business Profile, location pages and content around those real search areas.",
    "Mohali is also home to IT and service companies that sell far beyond the Tricity, and their SEO needs are different: technical health, strong service pages and content that ranks nationally. Whichever you are, we start with an audit of your site and Search Console, map keywords to pages so nothing competes with itself, and report rankings alongside the enquiries they bring.",
  ],
  "google-ads-in-mohali": [
    "Google Ads in Mohali is dominated by a few expensive categories. Real estate projects on Airport Road and in Aerocity, hospitals and specialist clinics, and immigration and coaching services all bid hard on the same searches. As a Google Ads agency in Mohali, our job is to make sure your budget buys enquiries from the right people, not clicks from students and competitors.",
    "We set up conversion tracking for calls, forms and WhatsApp, structure campaigns by project or service, and target the Mohali sectors and nearby areas where your buyers actually live. Each offer gets its own landing page with clear trust signals. We review search terms weekly and send a monthly report showing cost per lead and which campaigns produced site visits or appointments.",
  ],
  "meta-ads-in-mohali": [
    "Many Mohali businesses depend on Meta Ads for demand: real estate launches, restaurants opening in the newer sectors, salons, gyms and events at hotels. Instagram and Facebook let you target the residential sectors and the Airport Road corridor precisely, which suits a market growing as fast as Mohali. We run these campaigns as a Meta Ads agency in Mohali with all creative made in-house.",
    "For real estate we pair reels and walkthrough videos with lead forms and fast follow-up; for hospitality and F&B we build offers, event promotions and retargeting. The Pixel and Conversions API are set up properly so Meta optimises for real leads. Each month we check lead quality with your team and refresh creative before results fade.",
  ],
  "social-media-marketing-in-mohali": [
    "Hotels, cafés, clinics and schools in Mohali compete for attention from a young, mobile-first population. We have run always-on social content for hospitality brands including Best Western Plus Mohali, so we know how to keep a feed active, on-brand and useful week after week. As a social media marketing agency in Mohali, we handle the planning, shoots, posting and replies.",
    "Each month starts with a calendar you approve: reels shot on location, carousels, offers and stories that fit your brand. We reply to comments and messages within agreed hours and pass real enquiries to your team. Posts that perform get a paid push to the Mohali sectors you serve, and monthly reports cover reach, saves, profile visits and enquiries, not vanity numbers.",
  ],
  "web-development-in-mohali": [
    "Mohali's IT companies know what a good website looks like, and so do their customers. Whether you are a tech firm in IT City, a hospital, a school or a real estate developer on Airport Road, your site is often the first serious check a buyer makes. As a website designing company in Mohali, we build fast, mobile-first sites with clear structure, strong SEO foundations and lead capture that works.",
    "For real estate projects we build microsites with floor plans, galleries, location maps and enquiry forms wired to your CRM. For service and B2B businesses we focus on clear service pages, case studies and simple contact paths. Every site launches with GA4, Search Console and form tracking, and a CMS your team can update, on Next.js, Shopify or WordPress depending on what you need.",
  ],
  "branding-in-mohali": [
    "Mohali is full of new businesses: startups in IT City, restaurants and cafés in the newer sectors, clinics, salons and real estate projects that all need a name and a look that stands out. As a branding agency in Mohali, we help new and growing businesses define what they stand for, then build a logo and identity system that works on every surface.",
    "Our branding work covers positioning, logo and identity, packaging, menus, signage, social templates and website design, delivered with guidelines your team and vendors can follow. For hospitality clients like Best Western Plus Mohali we have produced print-ready collateral that keeps the brand consistent. For launches, we can take a new brand from naming support all the way to opening day.",
  ],
  "content-marketing-in-mohali": [
    "Content creation in Mohali often means two very different jobs. Local businesses need content that wins searches and social attention in the Tricity, while IT and SaaS companies in IT City and Phase 8B need articles, case studies and landing copy that persuade buyers across India and abroad. As a content marketing agency in Mohali, we plan and write for both.",
    "We start by collecting the questions your customers ask and the searches they make, then build an editorial plan with a clear goal for each piece. Our writers interview your team for real expertise, an editor checks every draft, and you approve before anything is published. We track which pieces bring rankings and enquiries, and update content that starts to slip.",
  ],
  "graphic-design-in-mohali": [
    "Mohali businesses run on a constant flow of visuals: property brochures and hoardings for Airport Road projects, menus and social posts for restaurants, hospital and clinic leaflets, and pitch decks for tech companies. As a graphic designing company in Mohali, we deliver all of it in one consistent style, ready for print or sized for each platform.",
    "Our designers have produced social creatives and print collateral for hospitality and real estate clients, along with menus, packaging and signage for food and retail brands. Many clients take a monthly design allowance, which is faster and more consistent than briefing different freelancers. Print files are prepared to your printer's specifications, and copy is checked before it reaches you.",
  ],
  "video-production-in-mohali": [
    "Real estate launches, hospital and clinic explainers, hotel promotions and startup product videos all need professional video, and Mohali has plenty of each. As a video production company in Mohali, we plan, shoot and edit brand films, reels, site walkthroughs and event coverage with our in-house videographer, on location from Aerocity and Airport Road to the industrial phases.",
    "For real estate we shoot sample flats, amenities and the neighbourhood, then cut walkthroughs and ad-ready reels for the launch. For hotels and restaurants we create short, sensory content for social and ads. Every shoot is planned around where the video will run, so one day of filming gives you a main film and vertical versions with captions and music.",
  ],

  /* ── Panchkula ── */
  "digital-marketing-in-panchkula": [
    "If you are looking for the best digital marketing company in Panchkula, the good news is that online competition here is lighter than in Chandigarh. Clinics, schools, coaching centres, showrooms in Sector 5 and the Mansa Devi Complex, and manufacturers in the Industrial Area can win local searches with focused, consistent work rather than huge budgets.",
    "We usually start Panchkula engagements with the basics that bring calls fastest: a fully optimised Google Business Profile, a steady flow of genuine reviews, a fast website with clear service pages, and local search ads where they pay back. Social media and SEO then build on that base. One in-house team runs it all, and you get a monthly report showing enquiries by channel.",
  ],
  "seo-in-panchkula": [
    "Many Panchkula businesses still grow on word of mouth, but their customers now confirm that word of mouth on Google. As an SEO company in Panchkula, we make sure that when someone searches for your service in Sector 5, Sector 11, Sector 20 or the Mansa Devi Complex, they find you in the map pack and on page one, with reviews and a website that make calling easy.",
    "Because fewer Panchkula businesses invest in SEO properly, steady work here tends to pay back sooner than in Chandigarh. We fix technical issues, build pages for each service and the areas you cover, including Pinjore and Kalka where relevant, and keep your Google Business Profile active with posts and photos. Reporting ties rankings to calls and enquiries.",
  ],
  "google-ads-in-panchkula": [
    "Google Ads in Panchkula works well for businesses whose customers search with urgency: clinics and hospitals, schools during admission season, coaching centres, home services and showrooms. As a Google Ads agency in Panchkula, we target the sectors you actually serve, so your budget is not spent on clicks from across the region that will never turn into visits.",
    "Panchkula has fewer advertisers than Chandigarh in many categories, so a well-built account can often win strong positions without overpaying. We set up call, form and WhatsApp tracking, write ads for local intent, and send traffic to landing pages that answer the obvious questions up front. You get weekly optimisation and a monthly report on cost per lead.",
  ],
  "meta-ads-in-panchkula": [
    "For Panchkula businesses, Meta Ads are a fast way to reach nearby families on Instagram and Facebook: a new clinic in Sector 20, a salon in Sector 11, a school admissions drive, or a resort near Morni Hills or Pinjore looking for weekend visitors from across the Tricity. As a Meta Ads agency in Panchkula, we create the ads in-house and target them by area.",
    "We set up the Pixel and Conversions API so Meta learns from real enquiries, test lead forms against WhatsApp chats, and retarget people who engaged with your page or visited your site. Creative is refreshed regularly so costs stay stable. Each month we review lead quality with your team and move budget to the ads and audiences that bring customers through the door.",
  ],
  "social-media-marketing-in-panchkula": [
    "Panchkula has a close community feel, and social media is where much of its local news and word of mouth travels. Clinics, schools, cafés, boutiques and resorts near Pinjore and Morni all benefit from a page that looks active and trustworthy. As a social media marketing agency in Panchkula, we plan, shoot and manage that presence so you can focus on running the business.",
    "Each month we agree a calendar with you, shoot reels and photos on location in Panchkula, design carousels and offers, and post consistently. We handle comments and messages within agreed hours and pass enquiries to you quickly. Posts that perform get a paid push to the Panchkula sectors you serve, and a monthly report shows reach, engagement and enquiries.",
  ],
  "web-development-in-panchkula": [
    "When people search for the best web designing company in Panchkula, they are usually a school, clinic, manufacturer or local service business whose current site is slow, outdated or impossible to update. We design and build mobile-first websites that load fast, explain clearly what you do and turn visits into calls, forms and WhatsApp chats.",
    "For Panchkula's Industrial Area manufacturers we build product catalogues and enquiry flows that work for buyers outside the region. For schools and clinics we focus on admissions, appointments and trust. Every site comes with SEO foundations, GA4 and Search Console set up, and a CMS your team can manage. Our Zirakpur studio is a short drive away for planning workshops.",
  ],
  "branding-in-panchkula": [
    "Many Panchkula businesses have grown on reputation and now need a brand that matches it, whether that is a clinic opening a second centre, a family business passing to the next generation, or a resort near Morni Hills trying to stand out online. As a branding agency in Panchkula, we build identities that look established and still feel personal.",
    "We start with positioning: who you serve, why they choose you and what should never change. From there we design the logo and identity system and roll it out across signage, stationery, brochures, packaging, social templates and your website. You receive full guidelines and print-ready files, so every vendor in Panchkula produces your brand the same way.",
  ],
  "content-marketing-in-panchkula": [
    "Panchkula's clinics, schools, consultants and manufacturers often know far more than their websites show. As a content marketing agency in Panchkula, we turn that expertise into service pages, articles, FAQs and social content that answer what local buyers search, and earn trust before the first call.",
    "Because fewer local competitors publish genuinely useful content, well-planned articles and pages can rank for Panchkula searches without years of effort. We research real questions, interview you or your team, write and edit every piece, and link it to the page that should win the enquiry. Monthly reporting shows which content brings visitors and leads.",
  ],
  "graphic-design-in-panchkula": [
    "Schools need admission brochures and banners, clinics need leaflets and signage, showrooms need festive offers and manufacturers need catalogues. As a graphic designing company in Panchkula, we design all of it in one consistent style, so your business looks the same on a Sector 5 hoarding as it does on Instagram.",
    "Our designers prepare print-ready files to your printer's specifications and platform-ready sizes for social and ads, with copy checked before anything reaches you. Many Panchkula clients take a monthly design allowance, which works out faster and more consistent than briefing freelancers job by job, especially around festival and admission seasons.",
  ],
  "video-production-in-panchkula": [
    "Video lets Panchkula businesses show what a page of text cannot: a walk through a clinic, a day at a school, a resort near Pinjore or Morni Hills, or a manufacturing process in the Industrial Area. As a video production company in Panchkula, we plan, shoot and edit brand films, reels, testimonials and event coverage with our in-house team.",
    "Shoots are planned around where the video will be used, so one day on location gives you a main film plus vertical cuts for reels, stories and ads. Our editors add captions, music and colour grading, and the same team that runs social and ads helps decide which hooks to lead with. Panchkula is a short drive from our Zirakpur studio.",
  ],

  /* ── Zirakpur (home of the studio) ── */
  "digital-marketing-in-zirakpur": [
    "Our studio is in Zirakpur, at Sushma Infinium on the Chandigarh-Ambala Expressway, so for us this is not a target market but home. As a digital marketing company in Zirakpur, we see every day how fast the town is changing: new housing societies on VIP Road and PR-7, new restaurants and banquet halls along the highways, and new clinics, gyms and schools opening for the families moving in.",
    "Most of these residents find businesses on Google Maps and Instagram, so we focus first on what brings calls quickly: Google Business Profile, reviews, local search ads and social content shot nearby. For real estate and hospitality we add performance campaigns and landing pages. You can walk into our office for planning, and we report enquiries by channel every month.",
  ],
  "seo-in-zirakpur": [
    "Zirakpur searches are mostly local and mobile: a family in a society on VIP Road, Dhakoli or Baltana searching for a clinic, salon, gym, restaurant or property dealer near them. As an SEO company in Zirakpur, we know these results depend on your Google Business Profile, reviews and proximity as much as on your website, so we work on all three together.",
    "We fix your listing categories, photos and services, set up a review routine, and create pages for the services and localities you cover, from Patiala Road to PR-7 Airport Road. For businesses that also serve Chandigarh and Mohali, we plan a page structure that ranks across the Tricity without your pages competing with each other. Our office is right here in Zirakpur.",
  ],
  "google-ads-in-zirakpur": [
    "Zirakpur's real estate projects, banquet halls, restaurants, clinics and showrooms often compete for the same searches as Chandigarh businesses, but serve a more local customer. As a Google Ads agency in Zirakpur, we target the localities your customers live in and travel through, such as VIP Road, PR-7, Patiala Road, Dhakoli and Baltana, so you do not pay for clicks from people who will never visit.",
    "Calls matter more than forms for many Zirakpur businesses, so we set up call tracking alongside form and WhatsApp conversions from day one. Ads lead to landing pages built for the offer, with location, directions and timings made clear. We review search terms every week, cut wasted spend, and report cost per lead each month. Our team is a few minutes away if you want to meet.",
  ],
  "meta-ads-in-zirakpur": [
    "With so many new housing societies, Zirakpur suits location-targeted Meta Ads well. A restaurant on VIP Road, a gym in Dhakoli, a school in Baltana or a builder on PR-7 can reach residents within a few kilometres on Instagram and Facebook. As a Meta Ads agency in Zirakpur, we create the reels and creatives in-house and run the campaigns from our office in town.",
    "For real estate we combine walkthrough videos with lead forms and fast follow-up. For restaurants, cafés and banquet halls we run offers, event promotions and retargeting for people who engaged before. The Pixel and Conversions API are set up so Meta optimises for real enquiries, and each month we check lead quality with you and refresh whatever has gone stale.",
  ],
  "social-media-marketing-in-zirakpur": [
    "Zirakpur residents discover cafés, salons, gyms and new projects on Instagram, often from accounts posting nearby. As a social media marketing agency in Zirakpur, we create content that feels local, shot in and around your premises on VIP Road, Patiala Road or PR-7, and we post consistently so your page looks alive to people deciding where to go this weekend.",
    "Because our studio is in Zirakpur, shoots can be planned quickly and fitted around your opening hours. We plan a monthly calendar with you, produce reels and carousels in-house, reply to comments and messages within agreed hours, and boost the posts that work to nearby societies. Monthly reports show reach, saves, profile visits and enquiries.",
  ],
  "web-development-in-zirakpur": [
    "Many Zirakpur businesses opened in the last few years with only a social page or a basic template site. As a website designing company in Zirakpur, we build proper websites that load fast on a phone, show your location and timings clearly, and turn visitors into calls, WhatsApp chats and bookings. Real estate projects get microsites with floor plans, galleries and enquiry forms.",
    "We build on Next.js, Shopify or WordPress depending on what you need to manage, with SEO structure, GA4 and Search Console set up at launch. For restaurants and banquet halls we add menus, booking enquiries and maps; for clinics, appointment requests; for retailers, catalogues or online stores. You can visit our Zirakpur office for planning sessions and CMS training.",
  ],
  "branding-in-zirakpur": [
    "Zirakpur's growth has brought a wave of new cafés, restaurants, salons, clinics and real estate projects, and many of them look alike. As a branding agency in Zirakpur, we help new businesses stand apart from day one, with a clear position, a distinctive logo and an identity that works on a highway hoarding as well as on Instagram.",
    "Our branding work includes café, restaurant and bar identities with full printed menus, beauty and grooming brands, and real estate projects. For Zirakpur launches we can deliver the identity, signage, menus or brochures, social templates and launch creatives together, so opening day looks finished. Our studio is in Zirakpur, so reviews and print proofs can happen in person.",
  ],
  "content-marketing-in-zirakpur": [
    "Very few Zirakpur businesses publish content that answers what new residents search for: which school to choose, what a particular society or project really offers, how to pick a clinic or a banquet hall. As a content marketing agency in Zirakpur, we write that content for your business, so you rank for those questions and earn trust before the first call.",
    "We research local searches, interview your team for real detail, write and edit service pages, articles, FAQs and social captions, and link each piece to the page that should win the enquiry. For real estate we write project pages and neighbourhood guides; for hospitality, menu and event pages. Monthly reporting shows which content brings visitors and leads.",
  ],
  "graphic-design-in-zirakpur": [
    "If you are searching for the best graphic designing company in Zirakpur, you probably need more than one design: social posts, offer creatives, menus, brochures, standees and signage, all looking like one brand. Our design team works from our studio at Sushma Infinium and delivers this work in your brand style, print-ready or sized for every platform.",
    "We have designed menus, packaging, signage and social content for cafés, restaurants, beauty and retail brands, along with property launch creatives. Many Zirakpur clients take a monthly design allowance so creatives arrive on time for festivals, offers and events. Because we are local, print proofs can be checked in person before a full run, which saves costly mistakes.",
  ],
  "video-production-in-zirakpur": [
    "Zirakpur has a lot worth filming: new residential and commercial projects, restaurants and banquet halls on the highways, gyms, salons and clinics. As a video production company in Zirakpur, we plan, shoot and edit reels, brand films, property walkthroughs and event coverage with our in-house videographer, usually just minutes from your location.",
    "For real estate we shoot sample flats, amenities and the surrounding area for launch reels and ads. For F&B and banquets we capture food, ambience and events in short vertical formats. Every shoot gives you a main edit plus cut-downs for reels, stories and ads, with captions and music. Being local, we can reshoot or add footage quickly when needed.",
  ],
};
