# Sisdial website: build brief for Claude Code

> **How to use this file:** put it in an empty project folder as `BRIEF.md`, together with the two logo files (`sisdial-logo.jpg`, `sisdial-mark.png`), open Claude Code in that folder and say:
> *"Read BRIEF.md and build the website exactly as described. Work through the build steps in section 12 in order, and ask me before anything in section 11 (open items)."*

---

## 1. Project summary

- **Client:** Sisdial Group (Sisdial Private Limited), a marketing and advertising company in Andhra Pradesh and Telangana.
- **What the site sells:** advertising on branded vehicles (moving billboards). A static banner runs by day and an LED screen runs in the evening. Customers book by city, vehicle and date. Vehicles are run by franchisees.
- **Domain:** sisdial.com (registered at GoDaddy). This site replaces the current one.
- **Goal of the site:**
  1. Win advertisers (showrooms, dealers, small businesses, classifieds).
  2. Attract franchise investors (vehicle owners).
  3. Recruit influencers and freelancers as referral partners.
  4. Point everyone to the 3 Sisdial apps (coming soon).
- **Quality bar:** modern, animated, fast, fully responsive, and easy for non-developers to update (prices, logos, partners, cities, photos) from an admin panel.
- **Language:** English.
- **Design reference (approved draft):** https://claude.ai/artifact/5PVBYzV61jXvrD7pH3hv5Y. Match its layout, colours and copy, but rebuild it as a real production site.

---

## 2. Tech stack (use this unless told otherwise)

| Need | Choice |
| --- | --- |
| Framework | **Next.js (App Router, TypeScript)** |
| Styling | **Tailwind CSS** |
| Animation | **Framer Motion** (scroll reveals, counters, hover states); respect `prefers-reduced-motion` |
| Content management | **Sanity CMS** (free tier) with an embedded Studio at `/studio`, so the client edits content without code |
| Map | **Leaflet + OpenStreetMap** (no API key, free) |
| Forms | Next.js Route Handler → email via **Resend** (or SMTP) + optional WhatsApp click-to-chat |
| Hosting | Vercel, or any Node host; DNS from GoDaddy pointed to it |
| Analytics / SEO | Google Analytics 4, Google Search Console, `next-sitemap` |

Keep dependencies minimal. No paid UI kits. No stock-photo placeholders: use clearly labelled empty image slots until the client sends photos.

---

## 3. Brand

**Logo:** `sisdial-logo.jpg` (full logo with "SISDIAL Group"), `sisdial-mark.png` (icon only). Header uses the mark + wordmark: "SIS" in green, "DIAL" in grey, "Group" in green below, in a bold slab serif (**Arvo 700**).

**Colours**

| Token | Hex | Use |
| --- | --- | --- |
| `green` | `#99C353` | Brand accent: buttons, highlights, badges (text on it is `ink`) |
| `green-dark` | `#4A7A1E` | Small green text on light backgrounds (passes contrast) |
| `grey` | `#666666` | Logo grey, secondary marks |
| `ink` | `#14161A` | Main text, dark sections |
| `paper` | `#F6F5F0` | Page background |
| `card` | `#FFFFFF` | Cards |
| `line` | `#E2DFD4` | Borders |
| `muted` | `#5B5F66` | Secondary text on light |
| `muted-dark` | `#A9ADB4` | Secondary text on dark |

**Type:** headings **Space Grotesk** (600–700), body **Inter** (400–600), wordmark **Arvo** 700. All from Google Fonts via `next/font`.

**Style rules:** rounded cards (16–24 px radius), generous spacing, dark hero and dark feature cards against a warm light page. No gradients-for-decoration, no emoji. Text contrast ≥ 4.5:1. Touch targets ≥ 44 px.

---

## 4. Site map

| Route | Page |
| --- | --- |
| `/` | Home (long scrolling page, all key sections) |
| `/packages` | Packages and pricing (full detail + estimator + backpack rental) |
| `/franchise` | Franchise: 3 models, investor vision, partners, apply form |
| `/partners` | Influencers and freelancers: referral programme |
| `/clients` | Clients and work (logo wall, campaign photos) |
| `/about` | About Sisdial Group, offices, all services |
| `/contact` | Contact form, phones, emails, 3 offices with maps |
| `/apps` | The 3 apps, with store links (coming soon) |
| `/privacy`, `/terms`, `/refund-policy` | Legal pages (required by Razorpay and app stores) |
| `/studio` | Sanity Studio (admin login) |

Header nav: Locations · Packages · How it works · Franchise · Influencers · Contact, plus a green **Book an ad** button (links to `/packages#estimate` until the app is live). Sticky header, collapses to a menu on mobile.

Footer: wordmark + tagline "Moving billboards across Andhra Pradesh & Telangana", page links, Facebook, Instagram, YouTube, WhatsApp, © year Sisdial Private Limited, legal links.

---

## 5. Home page sections (in order, with copy)

### 5.1 Hero (dark)
- Badge: **Vehicle advertising · Andhra Pradesh & Telangana**
- H1: **Your ad, on the move.**
- Sub: *Book branded ad vehicles by city and zone. Pick your dates, pay online, and get daily video proof that your ad ran.*
- Buttons: **Plan a campaign** (green) → `/packages#estimate`; **Own a vehicle franchise** (outline) → `/franchise`
- Stats (animated count-up, from CMS): **5** vehicles on the road · **4** cities live · **+15** vehicles arriving in January
- Right side: a sample booking card (illustration built in code, not an image): Visakhapatnam · 2 vehicles live; Route 1 Jagadamba (Jagadamba Jn · Dwaraka Nagar · RTC Complex) ✓; Route 2 RK Beach (RK Beach · Siripuram · MVP Colony) ✓; Package Multi-Ads · Starts 25 Dec · Ends 8 Jan; 2 vehicles × 15 days **₹30,000**; button **Pay with Razorpay** (decorative).

### 5.2 Live network
- Eyebrow **Live network**, H2 **Where our vehicles run today**
- Sub: *Tap a city in the app to see every vehicle and the areas each route covers. Book one vehicle, a few, or select all.*
- Left: Leaflet map of AP and Telangana with pulsing pins per city (from CMS `city` docs); clicking a pin shows the city, vehicle count and areas.
- Right: list of city cards. Current data:

| City | State | Vehicles | Areas |
| --- | --- | --- | --- |
| Visakhapatnam | AP | 2 | Jagadamba, RK Beach |
| Tirupati | AP | 1 | (to confirm) |
| Kodad | Telangana | 1 | Suryapet district |
| Hyderabad | Telangana | 1 | (to confirm) |

- Note card: *15 more vehicles join the network by end of January 2027. New cities are added to the map as they go live.*

### 5.3 Packages (summary; full page in section 6)
Four cards: Static Banner, Multi-Ads (highlighted dark card), Dedicated, Classifieds. Then a green banner: *Plans changed? Cancelled bookings go to your wallet, valid 3 months on any ad, in any city.* Small print: *Prices vary by city and exclude 18% GST.*

### 5.4 Our clients
Eyebrow **Our clients**, H2 **Brands that ride with Sisdial**. Logo wall from CMS (greyscale, colour on hover), auto-scrolling marquee on mobile. Until logos arrive, show labelled empty slots.

### 5.5 How it works
H2 **Booked in minutes. Proven every day.** Five step cards:
1. **Pick a city:** tap a city on the map to see its vehicles.
2. **Choose vehicles:** each vehicle lists the zone or areas it covers. Pick one or select all.
3. **Pick a package:** Static Banner, Multi-Ads, Dedicated or Classifieds. Upload your ad or ask us to design it.
4. **Choose dates:** shared ads and classifieds pick from ready slots; Dedicated and Static Banner use a calendar.
5. **Pay & go live:** pay online or from your wallet. Your ad hits the road.

Then a dark card **Daily proof of play**: *Every day the driver records your ad running, inside the app. The video is stamped with date, time, GPS location and vehicle ID, and sent straight to you on the app and WhatsApp.* Chips: Date & time stamp · GPS location · Campaign report.

### 5.6 Franchise teaser
H2 **Run a Sisdial vehicle in your city**. Short intro + 3 model cards (see section 7) + **Explore franchise models** → `/franchise`.

### 5.7 Influencers teaser (green band)
H2 **Bring a brand. Earn on every booking.** *Creators with 50K+ followers can offer clients a combo: one day on your page plus one day on a Sisdial vehicle, from ₹1,000. Share your referral code or link and track earnings in the Sisdial app.* Dark side card: Combo from **₹1,000** · Instagram post + vehicle ad, 1 day · Commission: **[X]%** per booking. Button → `/partners`.

### 5.8 Three apps
H2 **Three apps, one network**
- **Sisdial:** for advertisers and influencers. Book vehicles on the map, upload ads, get daily proof, and earn through referrals.
- **Sisdial Franchise:** for vehicle owners. Availability, city prices, offers, bookings, earnings and payouts.
- **Sisdial Driver:** for drivers. Go on duty, share live location, load approved ads and record proof videos.
Each with "Coming soon · Android & iOS" and store badges that turn into links when URLs are set in the CMS.

### 5.9 More from Sisdial Group
Pills: RCS SMS · Voice calls · WhatsApp marketing · Database solutions · 3D street marketing · Backpack billboards. (**Do not include Bulk SMS.**)

### 5.10 Talk to us (contact form + details), then footer
See section 9.

---

## 6. Packages page (`/packages`)

All prices come from the CMS so the client can change them. Show "+ 18% GST" wherever a price appears.

| Package | When | How it works | Durations | Price (current) |
| --- | --- | --- | --- | --- |
| **Static Banner** | Daytime | One client's banner on the vehicle | 25 days only | **[PRICE]** |
| **Multi-Ads (Shared)** | Evening, LED screen | Up to 10 brands share the screen; each 30-second ad plays 60 times a day | 15 or 25 days | **₹1,000/day**: 15 days ₹15,000; 25 days ₹25,000 **+ a free ad video** |
| **Dedicated (Solo)** | Evening, LED screen | Only your ad on the screen | Any number of days | **₹10,000/day** (city prices may vary; local offers shown) |
| **Classifieds** | Evening, LED screen | Bike or car for sale, to-let, rentals, plots, ventures. Plays in the shared rotation | 5 + 1 days (6th day free) | **[PRICE]** |

**Estimator (interactive, client-side)**
- Title **Multi-Ads estimate**
- Inputs: vehicles in the city (1, 2, 3, 4, Select all = 4), days (15 or 25)
- Output: `vehicles × days × ₹1,000`, formatted in Indian style (₹30,000). Summary line "2 vehicles × 15 days". With 25 days show "+ a complimentary ad video from Sisdial", else "Choose 25 days for a free ad video".
- Note: *Excludes 18% GST. City prices may vary.* Button **Request this campaign** → contact form with the selection pre-filled.

**Backpack billboards (section on this page)**
- ₹2,000 per device per day + GST.
- Minimum order: **10 devices** in Tier 1 cities (Hyderabad, Vijayawada), **6 devices** in Tier 2 cities. Above the minimum, any number.
- Small calculator: city tier, devices, days → total. Button **Request backpacks** → contact form.

**Policies box:** No cash refunds; cancelled amounts go to the wallet, valid 3 months for any ad in any city. If a vehicle breaks down, the day is not counted and the customer picks a replacement day or takes a wallet credit.

---

## 7. Franchise page (`/franchise`): make this the most persuasive page

Audience: investors and vehicle owners. Tone: confident, clear numbers, no hype.

1. **Hero:** "Own a moving billboard business" + 1-line vision (client will supply; placeholder **[VISION STATEMENT]**) + button **Apply for a franchise**.
2. **Investor vision:** network goal across AP and Telangana, why vehicle advertising, how Sisdial brings bookings. Client will send posters and copy; build the layout with placeholders.
3. **3 franchise models** (cards with a comparison table under them):

| | FOFO | FOCO | [THIRD MODEL, to confirm] |
| --- | --- | --- | --- |
| Full name | Franchise owned, franchise operated | Franchise owned, company operated | [TO CONFIRM] |
| Who sets prices | Franchisee, above Sisdial's city floor price | Sisdial | [TO CONFIRM] |
| Revenue share | Franchisee keeps **70%** of business Sisdial brings | Monthly payout | [TO CONFIRM] |
| Payouts | Weekly | Monthly | [TO CONFIRM] |
| Driver and vehicle | Franchisee | Franchisee | [TO CONFIRM] |

4. **What you get:** vehicle ID with live GPS tracking; switch Shared and Dedicated on or off each day; run your own offers and discounts; driver app with live tracking and proof videos; earnings and payout history; backpack billboards at ₹2,000 per device per day.
5. **Our franchise partners:** cards (name, city, model, photo) from CMS.
6. **Gallery:** campaign photos and videos (from client's previous shoot).
7. **Apply form:** name, phone, email, city, model interested in, number of vehicles, investment range, message → email to sales.

---

## 8. Partners page (`/partners`)
Referral programme for influencers and freelancers: who it's for (50K+ followers, marketing freelancers), the ₹1,000 combo, commission **[X]%** (admin-set, may vary 5–25%), referral code + share link, payouts with PAN and bank KYC, sign-up form (name, phone, Instagram/YouTube handle, followers, city).

---

## 9. Contact details (use exactly)

- Phone: **+91 799 5333 291**
- Sales: **sales@sisdial.com** · Support: **support@sisdial.com**
- WhatsApp: **+91 99893 89470** (click-to-chat link `https://wa.me/919989389470`)
- **Head Office · Tirupati:** Hathiramji Colony, Tirupati 517501 · +91 79953 33281, +91 79953 33282
- **Corporate Office · Hyderabad:** Saraswathi Plaza, Srinagar Colony Main Road, Hyderabad 500073 · +91 79953 33291, +91 79953 33292
- **Registered Office · Kadapa:** 1/1167 Yerramukka Palli, Kadapa 516004 · +91 79953 33283, +91 79953 33284
- Facebook: facebook.com/sisdialprivatelimited · Instagram: instagram.com/sisdialprivatelimited · YouTube: youtube.com/@sisdial

Contact form fields: name, phone, city, interest (Advertising / Franchise / Influencer partner / Backpack rental), message. Validate, rate-limit, send to sales@sisdial.com, show a success state. Add a floating WhatsApp button on all pages.

---

## 10. CMS content model (Sanity)

Create these document types so the client can update everything without code:

- `siteSettings`: hero stats, contact details, social links, app store URLs, GST note, wallet note
- `city`: name, state, tier (1 or 2), lat/lng, vehicle count, areas (list), live (bool)
- `package`: name, slot (Daytime / Evening), description, durations, price per day or fixed price, extras (e.g. free video), order
- `franchiseModel`: code, full name, pricing rule, revenue share, payout cycle, highlights
- `franchisePartner`: name, city, model, photo
- `client`: name, logo, link (optional), order
- `service`: name, description (for "More from Sisdial Group")
- `galleryItem`: image or video, caption, city
- `legalPage`: title, slug, rich text

Seed the CMS with all data in this brief. Pages must render statically (ISR, revalidate on publish) so the site stays fast.

---

## 11. Open items: ask the client, use placeholders until then

Show placeholders in square brackets, styled so they are easy to spot, and list them in a `TODO.md`.

1. Static Banner price (25 days)
2. Classifieds price (5 + 1 days)
3. Influencer commission %
4. Third franchise model: name and terms
5. Investor vision copy and franchise posters
6. Client list and logos (e.g. Honda dealers, Hero dealers, CMR)
7. Franchise partners list (name, city, model, photo)
8. Campaign photos and videos from the earlier shoot
9. Areas for Tirupati, Kodad and Hyderabad vehicles
10. Legal page text (draft standard Privacy, Terms and Refund pages from section 6's policies; client to review)
11. GoDaddy access: ask the client to add the developer through **GoDaddy Delegate Access**, never by sharing a password

---

## 12. Build steps (do these in order)

1. Scaffold Next.js + TypeScript + Tailwind + Framer Motion; set up fonts, colour tokens and a base layout (header, footer, WhatsApp button).
2. Build all home page sections with static data first; match the design reference.
3. Build `/packages` (with both calculators), `/franchise`, `/partners`, `/clients`, `/about`, `/contact`, `/apps`, legal pages.
4. Add Sanity, the schemas in section 10, seed data, and switch pages to CMS data. Embed Studio at `/studio`.
5. Contact and apply forms with email delivery, validation, spam protection (honeypot + rate limit).
6. SEO: titles, descriptions, Open Graph images, sitemap, robots.txt, `LocalBusiness` structured data for the 3 offices, GA4.
7. Quality pass: Lighthouse ≥ 90 on Performance, Accessibility, Best Practices and SEO (mobile); test at 360 px, 768 px, 1280 px; keyboard navigation; reduced motion.
8. Write `README.md` (how to run, deploy, edit content) and `TODO.md` (open items).
9. Deploy to staging, then connect sisdial.com DNS at GoDaddy and enable HTTPS.

---

## 13. Acceptance checklist

- [ ] All pages in section 4 exist and work on mobile and desktop
- [ ] Every price, city, client, partner and contact detail is editable in Studio
- [ ] Estimators calculate correctly (e.g. 2 vehicles × 15 days = ₹30,000; 15 backpacks × 10 days = ₹3,00,000)
- [ ] Bulk SMS appears nowhere on the site
- [ ] Forms deliver to sales@sisdial.com
- [ ] Legal pages linked in the footer
- [ ] Lighthouse mobile ≥ 90 across the board
- [ ] sisdial.com live on HTTPS

---

*Prepared for Sisdial Group by MGRS Global · 18 December 2026*
