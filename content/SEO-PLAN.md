# Sisdial · SEO and keyword plan

Prepared 18 Dec 2026, for the sisdial.com rebuild.

## Be realistic about "top of Google"

No one can promise the #1 spot. Google decides that. What wins local searches like "LED van advertising
Hyderabad" is:

1. a fast, well-structured site with one page per service and city,
2. verified Google Business Profiles with real reviews,
3. consistent listings and links from other sites.

The website covers point 1. Points 2 and 3 are ongoing work for the Sisdial team. Plan on 3 to 6 months
for city terms to rank and about 6 to 12 months for broad terms.

## Who ranks today

Searches for these terms (18 Dec 2026) are dominated by marketplaces, not by vehicle operators:

- **The Media Ant**: a separate page per city, e.g. "Advertising in Mobile Van Hyderabad", with prices
  (LED van about ₹9,500/van/day).
- **IndiaMART** seller listings.
- **SmartAds**: city pages such as "cab advertising in Visakhapatnam".

**The opening:** none of them is an operator with its own fleet, GPS proof and online booking. A real
operator page for each city, showing real prices, can compete with them. Sisdial should also list itself
*on* those marketplaces to get leads and links.

**Hologram backpacks** have almost no local competition. Results show only a 2026 election campaign in
Tamil Nadu and a few agency blogs. Sisdial can own "hologram backpack advertising Hyderabad / Vizag /
Vijayawada".

## Keyword clusters

Search volumes are **not verified**. Check them in Google Keyword Planner before launch. After launch,
use Google Search Console data to adjust.

| Cluster | Main keywords | Target page |
|---|---|---|
| Core service | vehicle advertising, LED van advertising, mobile billboard, truck advertising, mobile LED screen van, advertising vehicle on rent | Home `/` |
| City pages (one per city) | vehicle advertising in {city}, LED van advertising {city}, mobile van advertising {city}, truck branding {city} | `/vehicle-advertising/{city}` |
| Price intent | LED van advertising cost, mobile van advertising rates, vehicle advertising price per day | `/pricing` |
| Hologram backpacks | hologram backpack advertising, 3D hologram fan backpack, walking billboard, human billboard, LED backpack advertising | `/hologram-backpack-advertising` (+ city variants later) |
| Classifieds | advertise bike for sale, to-let advertisement, plot / venture advertising {city} | `/classifieds` |
| Franchise | advertising vehicle franchise, LED van business, mobile advertising franchise in Andhra Pradesh / Telangana, FOFO FOCO FICO franchise | `/franchise` (+ one section per model) |
| Influencers | earn by referring advertisers, influencer advertising combo | `/influencers` |
| Sector intent | advertising for car / bike dealers, shopping mall promotion, real estate promotion vehicle, election campaign vehicle | Blog / case studies |
| Brand | Sisdial, Sisdial Group, Sisdial Private Limited, Sisdial Tirupati | Home, Contact |

**Cities, in priority order:**

- Live: Hyderabad, Visakhapatnam, Tirupati, Kodad.
- Next: Vijayawada, Kadapa, Warangal, Nellore, Guntur, Rajahmundry, Kurnool.

Publish a city page only when the city has a vehicle live or a firm date. Thin "coming soon" pages hurt
rankings.

**Telugu searches** (to check with a native speaker): వాహన ప్రకటనలు ("vehicle advertisements"),
LED వ్యాన్ ప్రకటనలు ("LED van advertisements"), and phrases that mix Telugu and English, e.g.
"Hyderabad lo vehicle advertising". A Telugu version at `/te/` is optional, for phase 2. The demo already
declares it with hreflang.

## Already in the demo (the real build must keep all of it)

- **Title** of 64 characters: "LED Vehicle Advertising in Hyderabad, Vizag & Tirupati | Sisdial".
- **Meta description** of 144 characters, with the price and the proof promise.
- **Social sharing tags**: Open Graph and Twitter card. Needs a 1200×630 image at `/og.jpg`.
- **Address and language tags**: canonical URL, `en-IN` language, `te-IN` alternate, and geo tags for
  the Hyderabad office.
- **Structured data** (JSON-LD), checked in the browser:
  - `Organization` for the company;
  - one `ProfessionalService` per office, with address and map coordinates (Tirupati, Hyderabad, Kadapa);
  - two `Service` entries with prices: vehicle ads and hologram backpacks;
  - `FAQPage` and `WebSite`.
- **Visible FAQ** of 6 questions that answer real searches (cost, cities, proof, backpacks, franchise,
  timing). The FAQ structured data copies this text, as Google requires.
- **Headings**: one H1 and 11 H2s. The badge and intro paragraph carry the main keywords, because the H1
  is a slogan.
- **Footer service-area links**: every city, for vehicles and backpacks. In the real build these become
  links to the city pages.
- **Images**: all have alt text.

## Technical SEO for the real build (Next.js)

- **Rendering:** pages are generated ahead of time (static generation with ISR), so Google sees all
  content without running JavaScript. Animations are an extra layer on top. Text never depends on
  animation to appear, and the site respects `prefers-reduced-motion`.
- **Page metadata:** the Next.js metadata API on every page. Each page gets its own title (no more than
  60 characters), description (no more than 155) and canonical URL.
- **Crawling files:** `app/sitemap.ts` and `app/robots.ts`. Submit the sitemap in Google Search Console
  and Bing Webmaster Tools.
- **Speed targets:**
  - LCP under 2.5 s on 4G, with the hero heading as the LCP element and no image in the way;
  - INP under 200 ms;
  - CLS under 0.1.
- **Keeping the site fast:**
  - load GSAP and Lenis after first paint;
  - load the map (Leaflet) only when its section comes into view;
  - fonts through `next/font`, limited to the weights in use;
  - images in AVIF/WebP via `next/image`;
  - stock video only with a poster image, served from a CDN, muted, `playsinline`, and only on fast
    connections.
- **Clean URLs:** lowercase and hyphenated, e.g. `/vehicle-advertising/hyderabad`. Keep 301 redirects
  from the old site's URLs (`/about`, `/contact`, `/franchise`, etc.) so existing links don't break.
- **Content from Sanity (the CMS):**
  - city pages, FAQs, case studies and blog posts are edited there;
  - each document has its own SEO title, description and OG image fields;
  - structured data is built from the same fields.
- **Tracking:** GA4 and Search Console from day one. Track form submissions, WhatsApp clicks, calls and
  Razorpay payments as conversions.

## Local SEO (the Sisdial team)

1. **Google Business Profile** for each office: Tirupati, Hyderabad and Kadapa.
   - Category: "Advertising agency". Add "Outdoor advertising" or a similar secondary category if Google
     offers one.
   - Add real photos of the vehicles and backpacks, and post weekly.
2. **One address everywhere (NAP: name, address, phone).**
   - The old site gives the Hyderabad office as "Saraswathi Plaza, Ground Floor, **Kotak Mahindra Bank
     Building**, Srinagar Colony Main Road". The demo leaves out the bank building.
   - Choose one version and use it on the site, Google and every directory.
3. **Reviews:** ask the 26 clients (Honda/Hero/TVS dealers, malls, Wonderla and the others) for Google
   reviews. Reviews are the biggest single factor in the local map pack.
4. **Directory listings:**
   - IndiaMART, Justdial and Sulekha;
   - The Media Ant as a vendor;
   - local business directories for Andhra Pradesh and Telangana.
5. **Links from other sites:**
   - dealer partners linking to a case study;
   - local news coverage of the hologram backpacks;
   - Sisdial's own Instagram and YouTube linking to the city pages.

## Content plan, first 3 months

- One **case study** per major client, with permission: brand, city, days, plays, a photo and a proof
  video. Real numbers rank, and they also persuade buyers.
- **Blog topics:**
  - "LED van advertising cost in Hyderabad (2027 rates)";
  - "Vehicle ads vs hoardings: which works for dealers?";
  - "How hologram backpack advertising works";
  - "Festival campaign ideas for shopping malls in Andhra Pradesh";
  - "FOFO vs FOCO vs FICO: which vehicle franchise fits you?".
- **Video:** short proof clips on YouTube with city keywords in the titles, embedded on the city pages.

## How to measure it

Monthly in Search Console:

- impressions and average position for each city cluster;
- clicks from "near me" searches and brand searches;
- Google Business Profile calls and direction requests;
- booking form starts and completed bookings.

Review every month. Expand the city pages that are getting impressions, and rewrite titles where the
click-through rate is under 2%.

---
Sources checked on 18 Dec 2026: themediaant.com mobile-van pages (Hyderabad, Visakhapatnam), IndiaMART
mobile-van listings, smartads.in Visakhapatnam pages, media4growth.com and exchange4media.com coverage of
hologram backpack campaigns.
