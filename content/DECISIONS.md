# Decisions and new information (from the client, 18 Dec 2026)

- **Franchise models:** FOFO, FOCO and **FICO** (franchise invested, company operated). The client
  corrected this on 18 Dec 2026: it is FICO, not COFO. FICO revenue share and payout terms: still to confirm.
- **Backpack billboards:** the device is a **3D hologram fan in a 2 × 2 ft transparent
  (fibre/acrylic) case, worn like a backpack**. ₹2,000 per device per day + GST; minimum 10
  devices in Tier 1 (Hyderabad, Vijayawada), 6 in Tier 2.
- **Backpack photos/videos:** on instagram.com/sisdialprivatelimited. Instagram blocks
  automated access, so the client needs to download and send them.
- **Old-site "partner" logos** (Codesless IT, Orange Core Technology, TechHub Technology,
  Greenlab, Lepard, Keen IT, Global Software, Creative IT, Slab Technology): every one links to
  rstheme.com, the template seller. They are template sample logos, not real partners, so they
  are left out. Add only if the client confirms real companies with names/websites.
- **Design direction (demo):** dark cinematic style from the client's reference reels; Fraunces
  headings, Inter body, Arvo wordmark; GSAP + Lenis for animation. Approved by the client on 18 Dec 2026 ("Looks good"), including the hologram backpacks worn by people with the logo centred in the case.

- **Client logos (18 Dec 2026):** Sisdial supplied logos for 17 clients (Value Zone Hyper Mart, Kisan, RS Brothers,
  Subhapradam, Sri Vaibhavam, Tenali Double Horse Group, Wonderla, Valli Silks, South India Shopping Mall, CMR, KLM,
  Chandana, Swathi, Dress Circle, Subham Grand, GV Mall, Raaga Mayuri Builders). With the 7 vehicle-dealer logos,
  24 clients are shown, all as logos. CMR Family Mall and Allakas are left off the site (client's decision: no logo).
  Client logos also run as live ads on the truck LED screens, the Multi-Ads grid and the hologram backpacks.

- **Hosting (18 Dec 2026):** the site is hosted on **Vercel**, as the brief planned (the client's choice). The
  domain sisdial.com stays registered at GoDaddy. At go-live only the website records (`@` A record and `www`
  CNAME) change to Vercel's values. Do **not** move the nameservers or touch the MX records: GoDaddy email on
  sisdial.com and the other site on the same GoDaddy hosting account must keep working. Enable DKIM in GoDaddy so
  form emails are delivered.
- **Build stack, from the approved demo:** headings use **Fraunces** (the brief said Space Grotesk), and the
  animation uses **GSAP + ScrollTrigger + Lenis** (the brief said Framer Motion). The client approved the demo
  with these, so the production site keeps them. Body text stays Inter and the wordmark stays Arvo 700.
