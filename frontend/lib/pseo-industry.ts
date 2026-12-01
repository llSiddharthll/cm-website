/* ============================================================
   INDUSTRY LANDING CONTENT
   Per-industry depth (how buyers choose, what works, FAQs) and a
   unique intro for every service × industry page, so each page reads
   as written for that service in that industry, not a swapped name.
   Used by app/[slug]/page.tsx for /<service>-for-<industry> pages.
   ============================================================ */

export type IndustryDeep = {
  /** 2 paragraphs: how buyers in this industry find, compare and choose, and what that means for marketing. */
  market: string[];
  /** 4-5 channels or tactics that work best in this industry. */
  plays: { title: string; body: string }[];
  /** 3 industry-specific FAQs. */
  faqs: { q: string; a: string }[];
};

export const INDUSTRY_DEEP: Record<string, IndustryDeep> = {
  "real-estate": {
    market: [
      "Property is the biggest purchase most families make, so buyers research for weeks or months before they call. They compare projects on portals, check the builder's past deliveries, read reviews, look up the RERA registration and watch walkthrough videos long before they book a site visit. In the Tricity, buyers often weigh Mohali, Zirakpur, New Chandigarh and Panchkula against each other on price, connectivity and possession dates.",
      "That makes real estate marketing a trust problem as much as a reach problem. Ads can fill a form in a day, but a lead only turns into a site visit when the project looks credible everywhere the buyer checks: the website, the Google listing, Instagram and the sales call. The work is to generate enquiries at a sensible cost and then make every follow-up touchpoint support the decision.",
    ],
    plays: [
      { title: "Search ads on project and locality intent", body: "Google Ads on searches like project names, \"3 BHK in Mohali\" or \"commercial space in Zirakpur\" catch buyers who are already comparing options." },
      { title: "Meta lead campaigns with qualifying questions", body: "Instant forms bring volume; a budget, timeline or configuration question keeps the sales team from chasing casual browsers." },
      { title: "Project landing pages that answer objections", body: "Floor plans, price bands, RERA number, location map, amenities and possession timeline on one fast page, with call and WhatsApp buttons." },
      { title: "Walkthrough and site videos", body: "Sample flat walkthroughs, construction updates and neighbourhood reels give remote buyers enough confidence to visit." },
      { title: "Retargeting through the long decision cycle", body: "Buyers who visited the page or opened a form see construction progress, offers and testimonials until they are ready to book a visit." },
    ],
    faqs: [
      { q: "Do you add the RERA registration number to ads and landing pages?", a: "Yes. Every ad and project page we run carries the RERA registration number and the website shown in the registration, and we check claims like possession dates and amenities against what the project can actually show." },
      { q: "Can you work with leads from portals as well as our own ads?", a: "We focus on leads from your own channels, which you own and do not share with competitors, but we set up tracking so you can compare cost per site visit from ads against what portal leads cost you." },
      { q: "Do you handle commercial projects as well as residential?", a: "Yes. Commercial launches need a different pitch, built around rental yield, footfall and business visibility, and we have run prelaunch campaigns for commercial real estate in the Tricity." },
    ],
  },
  "d2c-ecommerce": {
    market: [
      "Online shoppers decide fast but compare a lot. They find a product on Instagram or Google Shopping, check reviews, look at the brand's page and price on a marketplace, and often leave and come back two or three times before buying. Indian buyers also weigh delivery time, return policy and cash on delivery before they commit.",
      "For D2C brands the numbers that matter are cost to acquire a customer, conversion rate, average order value and repeat purchase. Paid social can scale a brand quickly, but only when the creative is refreshed often, the store loads fast on mobile and retention brings customers back without paying for them again.",
    ],
    plays: [
      { title: "Creative-led Meta and Instagram ads", body: "New hooks, UGC-style videos and product demos every few weeks, tested against each other so spend follows what sells." },
      { title: "Google Shopping and Performance Max", body: "A clean product feed and shopping campaigns capture people already searching for your product type." },
      { title: "A store built to convert on mobile", body: "Fast product pages, clear pricing and delivery information, trust badges and a short checkout do more for ROAS than a bigger ad budget." },
      { title: "SEO for categories and products", body: "Category pages and buying guides earn traffic that does not stop when the ad budget does." },
      { title: "Retention through WhatsApp and email", body: "Abandoned-cart, post-purchase and replenishment flows lift repeat orders, which is where most D2C profit sits." },
    ],
    faqs: [
      { q: "Do you work with Shopify and WooCommerce stores?", a: "Yes. We build and optimise stores on Shopify and WooCommerce, and we set up product feeds, the Meta pixel and Conversions API, and GA4 ecommerce tracking so ad platforms see real purchases." },
      { q: "Can you help us sell on marketplaces too?", a: "Our focus is your own store and brand, where you keep the customer data and margin. We can align your marketplace listings with the same creative and messaging so the brand looks consistent everywhere." },
      { q: "Do you produce the ad creative in-house?", a: "Yes. Product shoots, reels, motion graphics and static ads are made by our own team, which is what lets us test new creative every few weeks." },
    ],
  },
  hospitality: {
    market: [
      "Guests choose hotels, restaurants and cafés on what they see first: Google Maps photos, star ratings, recent reviews and an Instagram feed that shows the place at its best. In the Tricity, a lot of discovery happens on phones minutes before a decision, through searches like \"cafe near me\" or \"best restaurant in Zirakpur\", and through reels shared by friends.",
      "For hotels the extra challenge is direct bookings versus online travel agencies, which take a commission on every room. For restaurants and banquets it is footfall on weekdays and filling event dates. Marketing here is about looking inviting, being easy to find and book, and turning one visit into a repeat one.",
    ],
    plays: [
      { title: "Google Business Profile and reviews", body: "Fresh photos, correct hours, menus and steady review replies decide who appears in the map pack for \"near me\" searches." },
      { title: "Reels and always-on social", body: "Food, rooms, events and the people behind them, posted consistently, give guests a reason to visit and to tag you." },
      { title: "Local ads for events and offers", body: "Meta and Google ads targeted around your location fill weekday tables, brunches, banquets and festive packages." },
      { title: "A direct booking website", body: "A fast site with a booking engine or reservation link, clear rates and offers, so guests can book without a commission going to an aggregator." },
      { title: "Menus, signage and collateral that match", body: "Printed menus, table tents and in-room collateral that carry the same identity as the feed make the brand feel deliberate." },
    ],
    faqs: [
      { q: "Can you shoot food and interiors at our property?", a: "Yes. Our in-house team plans and shoots food, rooms, interiors and events on location, and turns the footage into reels, ads and website imagery." },
      { q: "Do you design menus and in-house collateral?", a: "Yes. We have designed identities and full printed menu suites for cafés, kitchens and bars in the Tricity, along with signage and social templates." },
      { q: "Can you help us get more direct hotel bookings?", a: "We build or improve the hotel website, connect your booking engine, run Google and Meta campaigns that send people to it, and track bookings so you can compare the cost against aggregator commissions." },
    ],
  },
  fmcg: {
    market: [
      "FMCG purchases are low-involvement and repeated, so buyers rarely research. They pick what they recognise on the shelf, on a quick-commerce app or in a marketplace search, and they switch when a rival is cheaper or better placed. Recall and visibility at the moment of purchase matter more than a long sales pitch.",
      "That makes FMCG marketing a mix of brand building and distribution support: packaging that stands out, a consistent look across every SKU, social content that keeps the brand familiar, and campaigns that help retailers and distributors move stock. Regional brands from Punjab and the Tricity often compete with national names on recall rather than budget, so consistency counts.",
    ],
    plays: [
      { title: "Packaging and a SKU system", body: "Packaging that reads clearly from a shelf and a thumbnail, with a system that keeps every variant recognisably the same brand." },
      { title: "Always-on social for recall", body: "Recipes, uses, behind-the-scenes and seasonal content keep the brand familiar between purchases." },
      { title: "Reach and video campaigns", body: "Meta and YouTube reach campaigns in your distribution areas build awareness where the product is actually available." },
      { title: "Quick-commerce and marketplace listings", body: "Strong product images, titles and A+ style content help the product win the search on apps where buyers decide in seconds." },
      { title: "Trade and retailer support material", body: "Catalogues, shelf talkers and distributor decks that carry the same identity as the consumer brand." },
    ],
    faqs: [
      { q: "Can you design packaging for a range of products?", a: "Yes. We design packaging systems across multiple SKUs, with a structure that lets you add new variants later without redesigning the range." },
      { q: "Do you support regional launches?", a: "Yes. We plan launches around where your product is actually distributed, so ad spend and content target the cities and states where people can buy it." },
      { q: "Can you create trade and distributor material as well?", a: "Yes. Catalogues, product sheets, price lists and trade show material are designed alongside the consumer creative so the brand stays consistent." },
    ],
  },
  healthcare: {
    market: [
      "Patients choose doctors, clinics and wellness brands carefully. They search symptoms and treatments, read Google reviews, check a doctor's qualifications and experience, and often ask family before booking. In the Tricity, with large hospitals and many specialist clinics competing in Mohali, Chandigarh and Panchkula, a clear, credible online presence is what gets a smaller practice considered.",
      "Healthcare marketing also has firm limits. Google and Meta restrict how health services and products can be advertised, and Indian rules on medical advertising and professional conduct limit claims, testimonials and before-and-after content. Good work here builds trust with accurate information, visible credentials and an easy way to book, rather than promises.",
    ],
    plays: [
      { title: "Local SEO and Google Business Profile", body: "Accurate listings for each clinic and doctor, with services, timings and photos, so patients nearby find you first." },
      { title: "Treatment and condition pages", body: "Clear, medically reviewed pages that answer what patients search, written in plain language and linked to booking." },
      { title: "Policy-compliant search ads", body: "Google Ads for treatment and specialty searches, written within health advertising policies and without outcome promises." },
      { title: "Educational social content", body: "Doctor-led videos and awareness posts build familiarity and trust without crossing into claims." },
      { title: "Online booking and enquiry tracking", body: "Appointment forms, call tracking and WhatsApp booking, measured so you know which channels bring patients." },
    ],
    faqs: [
      { q: "How do you keep healthcare marketing compliant?", a: "We write ads and content within Google and Meta health policies and Indian rules on medical advertising: no guaranteed outcomes, no misleading before-and-after claims and no fake testimonials. The doctor or clinic reviews medical content before it goes live." },
      { q: "Can you promote individual doctors as well as the clinic?", a: "Yes. We build profiles and listings for each doctor alongside the clinic's own pages, because many patients search for a specialist by name before they choose a clinic." },
      { q: "Do you work with wellness and Ayurveda brands?", a: "Yes. We run social content for Ayurveda and wellness brands, with the same care about claims, and we also work with salons and beauty clinics on websites and social." },
    ],
  },
  saas: {
    market: [
      "Software buyers research quietly and in groups. A user finds the product through search, a comparison article, a review site or a recommendation, then a manager and often finance get involved before anyone pays. Most visitors will not book a demo on the first visit; they read pricing, documentation and case studies, and come back later.",
      "SaaS marketing therefore depends on clear positioning, content that ranks for problem and comparison searches, and a funnel that turns trials or demos into paying customers. Tech companies in Mohali's IT City and Chandigarh's IT Park often sell to clients overseas, so the marketing has to work for buyers who will never meet the team.",
    ],
    plays: [
      { title: "Positioning and messaging", body: "A sharp statement of who the product is for and what it replaces, used consistently across the site, ads and sales decks." },
      { title: "SEO and content for problems and comparisons", body: "Pages for the jobs your product does, alternatives and comparison pages, and integration pages that attract ready buyers." },
      { title: "Search ads on high-intent keywords", body: "Google Ads on category, competitor and solution searches, measured against trials and demos rather than clicks." },
      { title: "A website built for trials and demos", body: "Clear pricing, product screenshots, security information and short sign-up or demo flows." },
      { title: "Product-led lifecycle emails", body: "Onboarding and activation emails that move trial users to the moment the product proves its value." },
    ],
    faqs: [
      { q: "Can you market a SaaS product to buyers outside India?", a: "Yes. We plan positioning, content and campaigns for the markets you sell into, and we set up tracking for trials, demos and paid conversions wherever buyers are." },
      { q: "Do you write technical content?", a: "We write product, comparison and how-to content working from your product team's input and documentation, and we have someone from your side review anything technical before it is published." },
      { q: "Can you work with our in-house marketing team?", a: "Yes. Many tech companies keep product marketing in-house and use us for the website, design, content production and paid campaigns. We agree ownership up front so nothing falls between teams." },
    ],
  },
};

export const INDUSTRY_INTRO: Record<string, string[]> = {
  /* ── Digital marketing ── */
  "digital-marketing-for-real-estate": [
    "As a digital marketing agency for real estate, we start with the number your sales team cares about: site visits that turn into bookings. Leads are easy to buy and hard to convert, so every campaign we run for builders and channel partners is judged on visit quality and cost per visit, not form fills.",
    "We combine Google search ads on project and locality searches, Meta lead campaigns with qualifying questions, project landing pages that carry the RERA number, floor plans and price bands, and walkthrough content that answers buyer doubts. We have run prelaunch ad campaigns for commercial real estate in the Tricity and manage social for residential and office projects.",
  ],
  "digital-marketing-for-d2c-ecommerce": [
    "D2C and ecommerce brands live or die on the gap between what a customer costs to acquire and what they spend over time. As a digital marketing agency for ecommerce brands, we manage that gap as one system: ads that find buyers, a store that converts them and retention that brings them back.",
    "That means creative-led Meta campaigns refreshed every few weeks, Google Shopping and Performance Max on a clean product feed, store pages tuned for mobile, and WhatsApp and email flows for repeat orders. Tracking runs through GA4, the Meta pixel and Conversions API, so every rupee is measured against purchases, not clicks.",
  ],
  "digital-marketing-for-hospitality": [
    "Hotels, restaurants and cafés are chosen on looks, ratings and convenience, often within minutes. Our digital marketing for hospitality brands covers the moments that decide a visit: the Google Maps listing, the reviews, the Instagram feed and the booking or reservation link.",
    "We run always-on social with in-house food and interior shoots, local ads for weekday offers, events and banquets, and websites that make direct booking easy. For Best Western Plus Mohali we produce always-on social content and print collateral, and we have built identities and menus for cafés and kitchens across the Tricity.",
  ],
  "digital-marketing-for-fmcg": [
    "FMCG buyers rarely research, so the brand has to be remembered at the shelf, on the quick-commerce app and in the marketplace search. Our digital marketing for FMCG brands focuses on recall and availability: packaging and content that look the same everywhere, and campaigns aimed at the areas where the product is actually sold.",
    "We plan reach and video campaigns by distribution region, keep social active between purchases, sharpen marketplace and quick-commerce listings, and design trade material for distributors. Packaging systems we have designed for multi-SKU product ranges show how a consistent look carries from the box to the feed.",
  ],
  "digital-marketing-for-healthcare": [
    "As a healthcare digital marketing agency for doctors, clinics and wellness brands, we work in a category where trust is earned slowly and lost quickly. Patients check reviews, credentials and clarity before they book, and advertising platforms and Indian rules limit what can be claimed.",
    "So we build visibility the careful way: accurate Google Business Profiles for every clinic and doctor, treatment pages written in plain language and reviewed by your doctors, search ads within health advertising policies, and educational social content. Online booking and call tracking show which channels bring real appointments, not just website visits.",
  ],
  "digital-marketing-for-saas": [
    "A SaaS marketing agency has to work with long, quiet buying journeys: a user finds the product, reads the pricing, involves a manager and comes back weeks later. We plan digital marketing for SaaS and tech companies around that journey, from the first search to the first paid invoice.",
    "We sharpen positioning so the product is easy to explain, build content for problem, comparison and alternative searches, run search ads measured against trials and demos, and tighten the website's sign-up and demo flows. For Tricity tech companies selling overseas, the plan targets the markets where your buyers actually are.",
  ],

  /* ── SEO ── */
  "seo-for-real-estate": [
    "Property buyers search for months before they enquire, which makes SEO for real estate one of the cheapest sources of serious leads over time. Searches like \"flats in Mohali under 80 lakh\", project names and locality comparisons are typed by people already deciding where to live or invest.",
    "We build project, locality and configuration pages that answer those searches with floor plans, price bands, RERA details and maps, set up Google Business Profiles for sales offices and site offices, and fix the technical issues that keep property sites slow. Rankings are tracked against enquiries and site visits, not traffic alone.",
  ],
  "seo-for-d2c-ecommerce": [
    "SEO for ecommerce is about category and product pages, because that is where buyers land when they search for what you sell. Unlike paid ads, those rankings keep bringing orders when the budget is paused, which matters for D2C brands watching acquisition costs.",
    "We fix crawl and speed issues common to Shopify and WooCommerce stores, structure categories around real search demand, write product and category copy that ranks and sells, add product schema for rich results, and build buying guides that earn links. Results are measured in organic revenue in GA4, not just keyword positions.",
  ],
  "seo-for-hospitality": [
    "For hotels, restaurants and cafés, SEO mostly happens on the map. Guests search \"hotel near airport\", \"best cafe in Sector 35\" or \"banquet hall in Zirakpur\", and the businesses in the map pack get the calls. SEO for hospitality therefore starts with your Google Business Profile, reviews and photos.",
    "We optimise listings for every outlet, set up a steady review and reply routine, and build website pages for rooms, menus, events and occasions that can rank on their own. For hotels we also target the searches that lead to direct bookings, so fewer rooms go through commission-charging travel sites.",
  ],
  "seo-for-fmcg": [
    "FMCG buyers do not research a packet of snacks, but they do search for recipes, uses, ingredients and where to buy. SEO for FMCG brands captures that intent and builds recall: a buyer who finds your recipe or ingredient guide today is more likely to pick your pack tomorrow.",
    "We create content around product uses and occasions, optimise product and where-to-buy pages, add structured data, and make sure your brand owns its own name in search results rather than resellers. We also improve marketplace and quick-commerce listings, which behave like search engines of their own.",
  ],
  "seo-for-healthcare": [
    "Patients search symptoms, treatments and doctors before they book, and healthcare SEO puts accurate answers from your clinic in front of them. It also has to be careful: Google holds health content to a higher standard, so expertise, author credentials and medical review matter more here than in most categories.",
    "We build treatment and condition pages reviewed by your doctors, doctor profile pages with qualifications, and Google Business Profiles for each clinic and practitioner. Local SEO brings patients from nearby sectors and towns, and we track rankings against appointment requests, not page views.",
  ],
  "seo-for-saas": [
    "SaaS buyers search for problems, alternatives and comparisons long before they search for your brand. SEO for SaaS companies targets those searches with pages that explain the job your product does, how it compares and how it fits into tools they already use.",
    "We map keywords by funnel stage, build use-case, comparison, alternative and integration pages, fix the technical issues common to app and documentation sites, and measure organic sign-ups and demo requests in GA4. For companies selling abroad, we research demand in the countries you sell into, not just India.",
  ],

  /* ── Google Ads ── */
  "google-ads-for-real-estate": [
    "Google Ads for real estate works because people type exactly what they want: a project name, \"2 BHK in Zirakpur\" or \"commercial shops on Airport Road\". We build campaigns around those searches so your budget goes to buyers comparing options, not to people browsing for fun.",
    "Every ad carries the RERA registration number, landing pages show floor plans, price bands and location, and call, form and WhatsApp enquiries are tracked separately. We optimise toward qualified leads and site visits reported by your sales team, and keep a long negative keyword list so you stop paying for rental, job and loan searches.",
  ],
  "google-ads-for-d2c-ecommerce": [
    "For online stores, Google Ads means Shopping, Performance Max and search campaigns fed by a clean product feed. Google Ads for ecommerce brands should be judged on return on ad spend and new customers, so we set up purchase tracking with real order values before we scale anything.",
    "We structure campaigns by margin and best-sellers, fix feed titles and images, separate brand from generic searches, and add remarketing for visitors who did not buy. Weekly optimisation moves budget toward the products and searches that actually return profit, and reporting ties spend directly to orders and revenue.",
  ],
  "google-ads-for-hospitality": [
    "Google Ads for hotels and restaurants catches guests at the moment of decision: \"hotel in Mohali near airport\", \"brunch in Chandigarh\" or \"banquet hall for wedding in Zirakpur\". These searches often come from phones nearby, so call buttons, location extensions and quick booking matter as much as the ad text.",
    "We run search and Performance Max campaigns with location targeting around each property, push direct bookings to your own website instead of travel aggregators, and promote events, packages and banquets by season. Calls, reservations and booking-engine sales are tracked so you can see the cost of each booking.",
  ],
  "google-ads-for-fmcg": [
    "Google Ads for FMCG brands is mostly about reach and availability rather than direct leads. YouTube and video campaigns build recall in your distribution areas, while search and Shopping capture people looking for your product type or your brand on your own store and marketplaces.",
    "We plan campaigns by region so spend follows distribution, use YouTube for launches and seasonal pushes, protect brand searches from competitors and resellers, and run Shopping on your D2C store where you sell direct. Reporting shows reach, brand search growth and store revenue, so the budget is judged on what it actually does.",
  ],
  "google-ads-for-healthcare": [
    "Google Ads for healthcare brings patients searching for a treatment or specialist right now, but it comes with rules. Google restricts how health services, medicines and some treatments can be advertised, and claims have to stay within Indian medical advertising norms.",
    "We write ads for specialties and treatments without outcome promises, use location targeting around each clinic, send traffic to clear treatment pages with booking, and track calls and appointment requests separately. Accounts are built to pass policy review first time, which avoids disapprovals that stall campaigns.",
  ],
  "google-ads-for-saas": [
    "Google Ads for SaaS is expensive per click, so it only works when campaigns are measured against trials, demos and paid conversions. We target category, solution and competitor searches from buyers who are already looking for a tool like yours.",
    "We separate campaigns by intent and market, write ads that state who the product is for, build focused landing pages for each use case, and import trial-to-paid data so bidding learns from customers rather than sign-ups. For companies selling overseas we target by country and time zone and report cost per qualified pipeline, not cost per click.",
  ],

  /* ── Meta Ads ── */
  "meta-ads-for-real-estate": [
    "Meta Ads for real estate reach buyers before they start searching: families planning an upgrade, investors scrolling Instagram, NRIs following property back home. The challenge is quality, because instant forms make it easy to submit a lead without real intent.",
    "We use qualifying questions on budget, timeline and configuration, walkthrough and construction-update videos as creative, and landing pages for higher-intent audiences. Every ad carries the RERA number. Leads flow into your CRM within minutes, and we optimise toward the leads your sales team marks as qualified, as we did for a commercial prelaunch campaign in the Tricity.",
  ],
  "meta-ads-for-d2c-ecommerce": [
    "For most D2C brands, Meta and Instagram ads are the main growth engine, and creative is the main lever. Meta Ads for ecommerce work when new hooks, product demos and UGC-style videos are tested constantly, so spend moves to whatever is selling this month.",
    "We produce creative in-house, set up the pixel and Conversions API with real purchase values, structure campaigns for prospecting and retargeting, and read results in terms of cost per purchase and new customer revenue. Packaging and identity work we have done for product brands feeds straight into ads that look like the brand.",
  ],
  "meta-ads-for-hospitality": [
    "Meta Ads for restaurants, cafés and hotels put your food, rooms and events in front of people who live or travel nearby. Because the decision is visual and often spontaneous, a well-shot reel promoted within a few kilometres can fill tables faster than any discount.",
    "We shoot food, interiors and events on location, run local reach campaigns for new launches, menus and festive offers, and use message and call ads for reservations and banquet enquiries. Results are measured in bookings and enquiries, and the same footage feeds your organic feed so nothing is shot only once.",
  ],
  "meta-ads-for-fmcg": [
    "Meta Ads for FMCG brands build recall at scale in the regions where your product is sold. Short videos about uses, recipes and occasions keep the brand familiar, and Instagram is often where buyers first notice a new regional brand next to national ones.",
    "We plan reach and video view campaigns by distribution area, test creative for thumb-stopping hooks, retarget engaged viewers with offers or where-to-buy messages, and drive traffic to your store or quick-commerce listings. Packaging-led creative keeps the pack recognisable on the shelf after people have seen it on their phone.",
  ],
  "meta-ads-for-healthcare": [
    "Meta Ads for healthcare can build awareness for clinics, specialists and wellness brands, but Meta restricts health targeting and claims, and Indian norms on medical advertising apply. The safest and most effective approach is education and trust, not offers.",
    "We run doctor-led video, awareness and event campaigns targeted around each clinic, use lead forms for consultations with clear consent, and avoid before-and-after or outcome claims. We also run social content for Ayurveda and wellness brands, keeping the same care on what is said about products.",
  ],
  "meta-ads-for-saas": [
    "Meta Ads for SaaS work best for products with a broad or clearly defined user base, and for retargeting people who have already visited your site. Cold audiences rarely sign up on the first ad, so the plan has to warm them up with useful content first.",
    "We use short product demos and problem-led videos for prospecting, retarget site visitors and trial users with case studies and features, and track sign-ups through the Conversions API. For B2B products we often pair Meta retargeting with search and LinkedIn, and judge Meta on how it shortens the path to a trial.",
  ],

  /* ── Social media marketing ── */
  "social-media-marketing-for-real-estate": [
    "Social media marketing for real estate builds the trust that ads alone cannot: construction progress, sample flat walkthroughs, neighbourhood guides and the people behind the project. Buyers who follow a project for months arrive at the site visit already half convinced.",
    "We plan monthly calendars around launch, construction and possession milestones, shoot walkthroughs and reels on site, and keep every post consistent with the project's brand. We manage social for residential and commercial projects in the Tricity, including office and retail developments, and boost the posts that bring enquiries.",
  ],
  "social-media-marketing-for-d2c-ecommerce": [
    "For D2C brands, social media marketing is where customers meet the brand, decide whether to trust it and come back for the next launch. A feed that looks premium and posts consistently makes paid ads cheaper, because people recognise the brand when the ad appears.",
    "We plan content around launches, product uses and customer stories, produce reels and carousels in-house, manage comments and DMs that are often pre-purchase questions, and repurpose the best organic posts into ads. We have built identities and social systems for jewellery, beauty and grooming brands.",
  ],
  "social-media-marketing-for-hospitality": [
    "Social media marketing for restaurants, cafés and hotels is the menu, the window and the word of mouth in one place. Guests check Instagram before they visit, and they post their own photos after, so a strong feed keeps feeding itself.",
    "We shoot food, interiors and events on location, plan always-on calendars around menus, seasons and occasions, and manage comments and reservation messages. Our team runs always-on social for Best Western Plus Mohali and has created social, menus and identities for cafés, kitchens and bars across the Tricity.",
  ],
  "social-media-marketing-for-fmcg": [
    "Social media marketing for FMCG brands keeps a low-involvement product top of mind between purchases. Recipes, uses, festivals and light-hearted content give people a reason to follow a brand they would otherwise only notice on the shelf.",
    "We build a content calendar around occasions and product uses, design templates that match your packaging, run contests and creator collaborations where they fit, and track growth in reach, engagement and brand searches. Consistency across every SKU and post is what turns a regional product into a recognised brand.",
  ],
  "social-media-marketing-for-healthcare": [
    "Social media marketing for healthcare is about showing expertise and care without making promises. Doctor-led explainers, awareness days, patient education and a look inside the clinic help patients feel comfortable before they book.",
    "We plan content with your doctors, keep every post within platform health policies and Indian medical advertising norms, avoid before-and-after and outcome claims, and respond to messages with care for patient privacy. We run social for an Ayurveda brand and work with beauty and wellness businesses in the Tricity.",
  ],
  "social-media-marketing-for-saas": [
    "Social media marketing for SaaS companies works when it is useful: product tips, customer stories, founder perspective and short demos that show the product doing its job. LinkedIn usually leads for B2B, with Instagram and YouTube supporting product education.",
    "We set a clear voice for the brand and the founders, turn product updates and documentation into short posts and videos, and build a library your sales team can share. Results are tracked through traffic to pricing and demo pages, not likes alone.",
  ],

  /* ── Web development ── */
  "web-development-for-real-estate": [
    "A real estate website is often the second thing a buyer checks after seeing an ad, and it has to answer their questions faster than a phone call. Web development for real estate means fast project pages with floor plans, price bands, location maps, amenities, RERA details and a clear way to book a site visit.",
    "We design and build project microsites and developer websites with call, WhatsApp and enquiry tracking, CMS access so your team can update inventory and offers, and the speed that paid campaigns need. We built the website for Felicity Adobe and design landing pages for real estate campaigns across the Tricity.",
  ],
  "web-development-for-d2c-ecommerce": [
    "An online store is the place where every rupee of ad spend either converts or leaks. Web development for ecommerce brands should focus on speed on mobile, clear product pages, trust and a short checkout, before any visual flourish.",
    "We build and optimise Shopify and WooCommerce stores, set up product structures that scale, integrate payments, shipping and WhatsApp, and install GA4 ecommerce and Meta tracking correctly. We designed and manage the website for Chatha Foods, a frozen food brand, across desktop, tablet and mobile.",
  ],
  "web-development-for-hospitality": [
    "A hotel or restaurant website has two jobs: make guests want to come, and let them book without friction. Web development for hospitality brands means big imagery, menus that load on phones, and booking or reservation that works in two taps.",
    "We design websites for hotels, cafés, restaurants and banquets with booking engine or reservation integration, menus that staff can update, event and offer pages, and Google Maps and review integration. Direct bookings through your own site avoid aggregator commission, so we track them as conversions from day one.",
  ],
  "web-development-for-fmcg": [
    "For FMCG brands, the website is the official home of the product: the range, the ingredients, where to buy and the story behind the brand. Web development for FMCG companies should make every SKU easy to find and link cleanly to stores, marketplaces and quick-commerce apps.",
    "We build product catalogues with filters, ingredient and nutrition details, recipe or usage sections, distributor and dealer enquiry forms, and optional D2C ordering. The site carries the same identity as the packaging, so a buyer who scans a pack lands somewhere that clearly belongs to the same brand.",
  ],
  "web-development-for-healthcare": [
    "Patients judge a clinic's competence partly by its website. Web development for healthcare means clear treatment pages, doctor profiles with qualifications, accessible design, fast mobile loading and an appointment flow that does not make a worried patient think.",
    "We build clinic and hospital department websites with online appointment requests, WhatsApp and call tracking, location pages for multiple centres, and a CMS your team can update. Forms collect only what is needed, with clear consent, and medical content is reviewed by your doctors before launch.",
  ],
  "web-development-for-saas": [
    "A SaaS website has to explain the product in seconds, prove it with screenshots and customers, and turn interest into a trial or demo. Web development for SaaS companies covers the marketing site, pricing, documentation hub and the sign-up flow that connects them.",
    "We design and build fast marketing sites on modern stacks like Next.js, with clear pricing pages, product tours, security and integration pages, and analytics that track sign-ups and demo requests. Your team gets a CMS for blog and landing pages so marketing does not wait on engineering.",
  ],

  /* ── Branding ── */
  "branding-for-real-estate": [
    "In real estate, the brand is what buyers trust with the biggest purchase of their lives. Branding for real estate covers the developer's identity and each project's identity, and both have to signal quality, reliability and the lifestyle the project promises.",
    "We create naming support for projects, logos, colour and typography systems, brochures, site hoardings, sales office material and digital templates that carry one consistent look from the first ad to the possession letter. Our real estate work in the Tricity spans commercial and residential projects, including prelaunch campaign creative.",
  ],
  "branding-for-d2c-ecommerce": [
    "For D2C brands, the brand is often the only reason someone pays full price instead of buying a cheaper look-alike. Branding for ecommerce brands has to work at thumbnail size, on a box arriving at the door and in a crowded Instagram feed.",
    "We build identity systems, packaging, unboxing details, product photography direction and social templates that make the brand recognisable everywhere. We have created identities and packaging for a men's grooming brand, a beauty label and a jewellery house, from logo through to packaging lines and social grids.",
  ],
  "branding-for-hospitality": [
    "In hospitality the brand is something guests experience: the name on the sign, the menu in their hands, the cups, the napkins and the feed they share afterwards. Branding for restaurants, cafés and hotels has to feel like the place, not just look good on a screen.",
    "We design identities, menus, signage, packaging for takeaway and delivery, and social templates as one system. Our hospitality work includes a script-led identity and full menu suite for a café, kitchen and bar, identities for cafés and restaurants in the Tricity, and print collateral for a hotel in Mohali.",
  ],
  "branding-for-fmcg": [
    "FMCG brands win on recognition at the point of sale, so branding for FMCG starts with the pack. Colour, logo placement, typography and variant coding have to work on a crowded shelf, on a quick-commerce thumbnail and across a growing range.",
    "We create identity and packaging systems that let you add SKUs without losing consistency, along with catalogues, trade material and social templates. Our packaging work includes a multi-SKU system for a lighting brand and packaging and branding for an Ayurveda herbs range.",
  ],
  "branding-for-healthcare": [
    "Branding for healthcare has to feel calm, competent and approachable at the same time. Patients look for signs of quality in everything from the logo to the reception signage, and a dated or careless identity makes a good clinic look like a risky choice.",
    "We create identities for clinics, hospitals, diagnostic centres and wellness brands, with signage, stationery, patient information material, website design and social templates. Messaging stays clear and factual, which suits both patients and the rules around medical advertising.",
  ],
  "branding-for-saas": [
    "In SaaS, the brand has to make a complex product feel simple and trustworthy to buyers who will never meet your team. Branding for SaaS companies covers positioning, naming support, visual identity and the product UI's look and feel, so marketing and product feel like the same company.",
    "We define positioning and messaging, design identity systems that work in the app, on the website and in sales decks, and build illustration and icon styles for product explanation. The result is a brand kit your marketing and product teams can use without asking a designer for every screen.",
  ],

  /* ── Content marketing ── */
  "content-marketing-for-real-estate": [
    "Content marketing for real estate answers the questions buyers ask before they call: which locality suits a family, how possession timelines work, what to check in a builder's track record and how home loan eligibility is worked out. Helpful answers bring buyers to your site months before they are ready to visit.",
    "We write locality guides, project pages, buying guides and newsletters, and plan video scripts for walkthroughs and construction updates. All content is checked against RERA disclosures and what the project can actually show, and each piece links to the right project page so readers have a next step.",
  ],
  "content-marketing-for-d2c-ecommerce": [
    "Content marketing for ecommerce brands turns product knowledge into traffic and trust: buying guides, comparisons, how-to articles and product descriptions that answer what shoppers ask. Good content also feeds ads, emails and social, so it is written once and used many times.",
    "We plan content around search demand and customer questions, write category and product copy, buying guides and email flows, and script short videos for social and ads. Every piece links to the products it supports, and performance is measured in organic revenue and assisted conversions.",
  ],
  "content-marketing-for-hospitality": [
    "Content marketing for hotels and restaurants gives guests reasons to visit beyond the menu: local guides, event calendars, chef stories, wedding and celebration ideas, and stories about the place. It also helps search, because many guests look for experiences, not brand names.",
    "We write website copy, menus and descriptions, blog and guide content for occasions and nearby attractions, and scripts and captions for reels. For hotels, content that answers \"things to do near\" and event searches brings direct bookings that would otherwise go through travel sites.",
  ],
  "content-marketing-for-fmcg": [
    "Content marketing for FMCG brands builds a reason to choose you when products look alike: recipes, uses, ingredient stories, sourcing and occasions. It gives social, packaging back panels, marketplace listings and the website one consistent voice.",
    "We write recipe and usage content, product descriptions for marketplaces and quick-commerce, brand stories and social captions, and plan seasonal content around festivals and buying moments. Each piece is designed to be reused across channels, so the brand sounds the same on the pack and on the phone.",
  ],
  "content-marketing-for-healthcare": [
    "Content marketing for healthcare has a simple goal: give patients accurate, readable answers and make your doctors the trusted source. Google holds health content to a high standard, so expertise, review by qualified doctors and plain language matter more than volume.",
    "We write condition and treatment guides, doctor profiles, patient FAQs and awareness content with your doctors' input and review, and keep claims within platform policies and Indian medical advertising norms. Each piece links to booking, so useful information turns into appointments.",
  ],
  "content-marketing-for-saas": [
    "Content marketing for SaaS companies brings in buyers who are researching a problem, comparing tools or looking for a better way to do a job. Done well, it becomes the cheapest source of trials and demos the company has, and it keeps working after it is published.",
    "We plan content by funnel stage, write use-case, comparison and how-to articles, product pages, case studies and onboarding emails, and work from your product team's input so technical details are right. Performance is measured in organic sign-ups and demo requests, not just page views.",
  ],
};
