import type { Client, Content } from "./types";

/**
 * Seed content: everything agreed in BRIEF.md and content/DECISIONS.md (18 Dec 2026).
 * The site uses this until a Sanity project is connected; `npm run seed:sanity` copies it into Sanity.
 */

type ClientSeed = [name: string, kind: Client["kind"], sector: string, file: string, w: number, h: number, screen?: [bg: string, glow: string, dark?: boolean]];

const CLIENTS: ClientSeed[] = [
  ["Honda Dealers", "dealer", "Two-wheelers", "honda.svg", 1783, 385],
  ["Hero Dealers", "dealer", "Two-wheelers", "hero.svg", 1543, 510],
  ["Bajaj Dealers", "dealer", "Two-wheelers", "bajaj.webp", 1066, 1350],
  ["TVS Dealers", "dealer", "Two-wheelers", "tvs.svg", 1539, 278],
  ["Suzuki Dealers", "dealer", "Two-wheelers and cars", "suzuki.svg", 1550, 297],
  ["Hyundai Dealers", "dealer", "Cars", "hyundai.svg", 1507, 208],
  ["Mahindra Dealers", "dealer", "Cars and tractors", "mahindra.svg", 1539, 226],
  ["Wonderla Amusement Park", "brand", "Amusement park", "wonderla.webp", 700, 239, ["radial-gradient(circle at 50% 40%,#2B2BC4,#10107A)", "#FFD400", true]],
  ["South India Shopping Mall", "brand", "Shopping mall", "south-india-shopping-mall.webp", 556, 425, ["#fff", "#2E7BD6"]],
  ["CMR Shopping Mall", "brand", "Shopping mall", "cmr.webp", 556, 258, ["#fff", "#8F5CFF"]],
  ["Chandana Shopping Mall", "brand", "Shopping mall", "chandana.webp", 566, 566, ["#fff", "#7A2BD6"]],
  ["RS Brothers", "brand", "Shopping mall", "rs-brothers.webp", 600, 159, ["#ED1B24", "#ED1B24", true]],
  ["KLM Fashion Mall", "brand", "Fashion mall", "klm-fashion-mall.webp", 235, 109, ["#050505", "#FF2D9B", true]],
  ["Value Zone Hyper Mart", "brand", "Hyper mart", "value-zone.webp", 700, 336, ["#fff", "#E30613"]],
  ["Tenali Double Horse Group", "brand", "Food products", "tenali-double-horse.webp", 438, 231, ["#fff", "#FF7A1A"]],
  ["Swathi Shopping Mall", "brand", "Shopping mall", "swathi.webp", 362, 341, ["#fff", "#C02D9C"]],
  ["Valli Silks", "brand", "Silk sarees", "valli-silks.webp", 333, 247],
  ["Kisan Fashion Mall", "brand", "Fashion mall", "kisan-fashion-mall.webp", 700, 232, ["#fff", "#E83E6C"]],
  ["Dress Circle Shopping Mall", "brand", "Shopping mall", "dress-circle.webp", 370, 207, ["#fff", "#B01F8E"]],
  ["GV Mall", "brand", "Shopping mall", "gv-mall.webp", 700, 170],
  ["Subham Grand Shopping Mall", "brand", "Shopping mall", "subham-grand.webp", 442, 179, ["#fff", "#E0168A"]],
  ["Sri Vaibhavam Shopping Mall", "brand", "Shopping mall", "sri-vaibhavam.webp", 459, 293, ["#fff", "#F2A33A"]],
  ["Subhapradam Shopping Mall", "brand", "Shopping mall", "subhapradam.webp", 180, 188],
  ["Raaga Mayuri Builders", "brand", "Real estate", "raaga-mayuri-builders.webp", 216, 121],
];

export const seed: Content = {
  settings: {
    stats: { vehicles: 5, cities: 4, arriving: 15, arrivingLabel: "vehicles arriving in January" },
    phone: { display: "+91 799 5333 291", tel: "+917995333291" },
    emails: { sales: "sales@sisdial.com", support: "support@sisdial.com" },
    whatsapp: { display: "+91 99893 89470", number: "919989389470" },
    offices: [
      { label: "Head Office", city: "Tirupati", address: "Hathiramji Colony", pincode: "517501", state: "Andhra Pradesh", phones: ["+91 79953 33281", "+91 79953 33282"], lat: 13.620913, lng: 79.419578 },
      { label: "Corporate Office", city: "Hyderabad", address: "Saraswathi Plaza, Srinagar Colony Main Road", pincode: "500073", state: "Telangana", phones: ["+91 79953 33291", "+91 79953 33292"], lat: 17.420368, lng: 78.443569 },
      { label: "Registered Office", city: "Kadapa", address: "1/1167 Yerramukka Palli", pincode: "516004", state: "Andhra Pradesh", phones: ["+91 79953 33283", "+91 79953 33284"], lat: 14.45772, lng: 78.817328 },
      { label: "Zone Office", city: "Vijayawada", address: "", pincode: "", state: "Andhra Pradesh", phones: [], lat: 16.5062, lng: 80.648, soon: true },
      { label: "Zone Office", city: "Visakhapatnam", address: "", pincode: "", state: "Andhra Pradesh", phones: [], lat: 17.6868, lng: 83.2185, soon: true },
    ],
    social: {
      facebook: "https://www.facebook.com/sisdialprivatelimited",
      instagram: "https://www.instagram.com/sisdialprivatelimited",
      youtube: "https://www.youtube.com/@sisdial",
    },
    apps: [
      { key: "sisdial", name: "Sisdial", audience: "For advertisers and influencers. Book vehicles on the map, upload ads, get daily proof, and earn through referrals.", android: null, ios: null },
      { key: "franchise", name: "Sisdial Franchise", audience: "For vehicle owners. Availability, city prices, offers, bookings, earnings and payouts.", android: null, ios: null },
      { key: "driver", name: "Sisdial Driver", audience: "For drivers. Go on duty, share live location, load approved ads and record proof videos.", android: null, ios: null },
    ],
    gstNote: "Prices vary by city and exclude 18% GST.",
    walletNote: "Plans changed? Cancelled bookings go to your wallet, valid 3 months on any ad, in any city.",
    networkNote: "15 more vehicles join the network by end of January 2027. New cities are added to the map as they go live.",
    visionStatement: null,
    eveningHours: [{ tiers: "Tier 1 & 2 cities", hours: "5 PM – 10 PM" }, { tiers: "Tier 3 & 4 cities", hours: "4:30 PM – 9:30 PM" }],
  },

  cities: [
    { slug: "visakhapatnam", name: "Visakhapatnam", state: "Andhra Pradesh", tier: 2, lat: 17.6868, lng: 83.2185, vehicles: 2, live: true,
      // Stop positions are approximate locality centres; confirm them with the operations team.
      routes: [
        { name: "Route 1 · Jagadamba", model: null, areas: "Jagadamba Jn · Dwaraka Nagar · RTC Complex",
          stops: [{ name: "Jagadamba Jn", lat: 17.7109, lng: 83.2999 }, { name: "Dwaraka Nagar", lat: 17.7287, lng: 83.3082 }, { name: "RTC Complex", lat: 17.7256, lng: 83.3046 }] },
        { name: "Route 2 · RK Beach", model: null, areas: "RK Beach · Siripuram · MVP Colony",
          stops: [{ name: "RK Beach", lat: 17.7142, lng: 83.3229 }, { name: "Siripuram", lat: 17.7206, lng: 83.3168 }, { name: "MVP Colony", lat: 17.7417, lng: 83.3338 }] },
      ] },
    { slug: "tirupati", name: "Tirupati", state: "Andhra Pradesh", tier: 2, lat: 13.6288, lng: 79.4192, vehicles: 1, live: true, routes: [{ name: "Route 1", model: null, areas: null }] },
    { slug: "kodad", name: "Kodad", state: "Telangana", tier: 2, lat: 16.9978, lng: 79.9653, vehicles: 1, live: true, routes: [{ name: "Route 1", model: null, areas: "Suryapet district" }] },
    { slug: "hyderabad", name: "Hyderabad", state: "Telangana", tier: 1, lat: 17.385, lng: 78.4867, vehicles: 1, live: true, routes: [{ name: "Route 1", model: null, areas: null }] },
    { slug: "vijayawada", name: "Vijayawada", state: "Andhra Pradesh", tier: 1, lat: 16.5062, lng: 80.648, vehicles: 0, live: false, routes: [] },
    { slug: "kadapa", name: "Kadapa", state: "Andhra Pradesh", tier: 2, lat: 14.4673, lng: 78.8242, vehicles: 0, live: false, routes: [] },
    { slug: "warangal", name: "Warangal", state: "Telangana", tier: 2, lat: 17.9689, lng: 79.5941, vehicles: 0, live: false, routes: [] },
    { slug: "nellore", name: "Nellore", state: "Andhra Pradesh", tier: 2, lat: 14.4426, lng: 79.9865, vehicles: 0, live: false, routes: [] },
    { slug: "guntur", name: "Guntur", state: "Andhra Pradesh", tier: 2, lat: 16.3067, lng: 80.4365, vehicles: 0, live: false, routes: [] },
    { slug: "rajahmundry", name: "Rajahmundry", state: "Andhra Pradesh", tier: 2, lat: 17.0005, lng: 81.804, vehicles: 0, live: false, routes: [] },
    { slug: "kurnool", name: "Kurnool", state: "Andhra Pradesh", tier: 2, lat: 15.8281, lng: 78.0373, vehicles: 0, live: false, routes: [] },
  ],

  packages: [
    { key: "static", order: 1, name: "Static Banner", word: "DAYTIME", slot: "Daytime · 3 hours",
      description: "One client's printed banner on the vehicle for 3 hours a day, at times you choose (for example 9 AM–12 PM or 10 AM–1 PM). Removable 3 ft × 5 ft banners on three sides of the vehicle's frame.", durations: ["25 days only", "3 hours a day"],
      pricing: { kind: "fixed", amount: null, label: "for 25 days" }, extras: null, accent: "#F2C14E", background: "#16120A" },
    { key: "multi", order: 2, name: "Multi-Ads", word: "SHARED", slot: "Evening · 3D display",
      description: "Up to 10 brands share the 3D display. Each 30-second ad plays 60 times an evening. Book a 10, 15 or 25-day package, or by the day.", durations: ["10 days", "15 days", "25 days"],
      // Package totals to be confirmed by Sisdial; null shows a placeholder.
      pricing: { kind: "perDay", amount: 1000, examples: [{ days: 10, total: null }, { days: 15, total: null }, { days: 25, total: null }] },
      extras: null, note: "₹1,000 a day for shorter bookings. Packages cost less per day.", accent: "#99C353", background: "#0E1409" },
    { key: "dedicated", order: 3, name: "Dedicated", word: "SOLO", slot: "Evening · 3D display",
      description: "Only your ad on the 3D display, all evening. Book a run of days, or a single day for a birthday, anniversary or promotion on dates the vehicle is free. City prices may vary.", durations: ["Any number of days", "1 day for occasions"],
      pricing: { kind: "perDay", amount: 10000, examples: [] }, extras: null, accent: "#FF6FA3", background: "#16080F" },
    { key: "classifieds", order: 4, name: "Classifieds", word: "CLASSIFIEDS", slot: "Evening · shared rotation",
      description: "Bike or car for sale, to-let, rentals, plots and ventures. Plays in the shared rotation.", durations: ["5 + 1 days", "6th day free"],
      pricing: { kind: "fixed", amount: null, label: "for 5 + 1 days" }, extras: "6th day free", accent: "#3FC1C9", background: "#05141A" },
  ],

  backpack: {
    pricePerDevicePerDay: 2000,
    leadDays: 3,
    onRequest: "Nellore, Ongole, Kakinada and any other city in Andhra Pradesh & Telangana",
    tiers: [
      { name: "Tier 1", cities: "Hyderabad, Vijayawada", minimum: 10 },
      { name: "Tier 2", cities: "Other cities", minimum: 6 },
    ],
  },

  franchiseModels: [
    { code: "FOFO", fullName: "Franchise owned, franchise operated", highlight: false, order: 1,
      rows: [{ label: "Who sets prices", value: "You, above Sisdial's city floor price" }, { label: "Revenue share", value: "70% of the business Sisdial brings" }, { label: "Payouts", value: "Weekly" }, { label: "Driver and vehicle", value: "Franchisee" }] },
    { code: "FOCO", fullName: "Franchise owned, company operated", highlight: true, order: 2,
      rows: [{ label: "Who sets prices", value: "Sisdial" }, { label: "Revenue share", value: "Monthly payout" }, { label: "Payouts", value: "Monthly" }, { label: "Driver and vehicle", value: "Franchisee" }] },
    { code: "FICO", fullName: "Franchise invested, company operated", highlight: false, order: 3,
      rows: [{ label: "Investment", value: "Franchisee" }, { label: "Operation", value: "Sisdial" }, { label: "Revenue share", value: null }, { label: "Payouts", value: null }] },
  ],

  franchisePartners: [],

  clients: CLIENTS.map(([name, kind, sector, file, width, height, screen], i) => ({
    name, kind, sector, order: i + 1, link: null,
    logo: { src: `/clients/${file}`, width, height, alt: name },
    onScreens: !!screen,
    screenBackground: screen?.[0] ?? "#fff",
    glow: screen?.[1] ?? "#99C353",
    darkScreen: !!screen?.[2],
  })),

  services: [
    { name: "RCS SMS", description: "Rich messages with images, buttons and real-time replies." },
    { name: "Voice calls", description: "Outbound and inbound calling for campaigns, alerts and support." },
    { name: "WhatsApp marketing", description: "Personal, real-time updates, offers and support on WhatsApp." },
    { name: "Database solutions", description: "Data storage, integration and clean-up, kept accurate and secure." },
    { name: "3D street marketing", description: "Immersive visuals that turn public spaces into brand moments." },
    { name: "Backpack billboards", description: "3D backpacks worn by promoters in crowded places." },
  ],

  // Real campaigns filmed by the Sisdial team (audio removed). Valli Silks city to confirm.
  gallery: [
    { kind: "video", src: "/campaigns/wonderla-campaign.mp4", poster: "/campaigns/wonderla-campaign-poster.webp", caption: "Wonderla Amusement Park", city: "Hyderabad" },
    { kind: "video", src: "/campaigns/cmr-campaign.mp4", poster: "/campaigns/cmr-campaign-poster.webp", caption: "CMR Shopping Mall", city: "Hyderabad" },
    { kind: "video", src: "/campaigns/valli-silks-campaign.mp4", poster: "/campaigns/valli-silks-campaign-poster.webp", caption: "Valli Silks", city: null },
  ],

  faqs: [
    { question: "How much does vehicle advertising cost in Hyderabad and Andhra Pradesh?", answer: "Multi-Ads on our 3D branding vehicles cost ₹1,000 per vehicle per day, and the 10, 15 and 25-day packages cost less per day. A Dedicated (solo) evening starts at ₹10,000 per vehicle per day, and you can book a single day for a birthday, anniversary or promotion. Prices exclude 18% GST and can vary by city." },
    { question: "What time do the vehicles run?", answer: "By day, the Static Banner runs for 3 hours at times you choose, for example 9 AM to 12 PM or 10 AM to 1 PM: a removable 3 ft × 5 ft printed banner on three sides of the vehicle's frame. In the evening the banner comes off and the 3D display runs: 5 PM to 10 PM in Tier 1 and Tier 2 cities, and 4:30 PM to 9:30 PM in Tier 3 and Tier 4 cities." },
    { question: "Which cities do Sisdial ad vehicles cover?", answer: "Today we run in Visakhapatnam, Tirupati, Kodad and Hyderabad. Vijayawada, Kadapa, Warangal, Nellore, Guntur, Rajahmundry and Kurnool are coming next." },
    { question: "How do I know my ad actually ran?", answer: "Every day the driver records a video of each ad on the vehicle, stamped with the date, time and GPS location, and you get yours in the Sisdial app and on WhatsApp. Videos stay in the app for 30 days and are then deleted automatically, so save any you want to keep." },
    { question: "What is 3D backpack advertising?", answer: "A promoter walks through crowded areas wearing a 2 × 2 ft transparent case with a 3D hologram fan that shows your logo or offer floating in the air. It costs ₹2,000 per device per day. Book at least 3 days before your campaign: we arrange trained promoters and equipment in any city in Andhra Pradesh and Telangana, including Nellore, Ongole and Kakinada." },
    { question: "Can I own a Sisdial vehicle as a franchise?", answer: "Yes. We offer three models: FOFO (franchise owned, franchise operated), FOCO (franchise owned, company operated) and FICO (franchise invested, company operated)." },
    { question: "What happens if I cancel or a vehicle breaks down?", answer: "There are no cash refunds. Cancelled amounts go to your Sisdial wallet, valid for 3 months on any ad in any city. If a vehicle breaks down, that day is not counted: you pick a replacement day or take a wallet credit." },
  ],

  legal: [
    {
      slug: "privacy", title: "Privacy policy", updated: "18 December 2026",
      intro: "This policy explains what personal information Sisdial Private Limited (\"Sisdial\", \"we\") collects through sisdial.com and the Sisdial apps, and how we use it. Draft for Sisdial to review before launch.",
      sections: [
        { heading: "What we collect", body: ["Details you give us: your name, phone number, email, city, business name and the message you send through our forms.", "Booking details: the city, vehicles, package, dates and ad files you choose.", "For franchise partners and influencers: the details needed to pay you, such as PAN and bank account (collected in the app, not on this website).", "Basic usage data from your browser, such as pages visited, through Google Analytics."] },
        { heading: "How we use it", body: ["To reply to you, prepare quotes and run the campaigns you book.", "To send daily proof-of-play videos and campaign reports.", "To process payments, wallet credits and partner payouts.", "To improve the website and our services."] },
        { heading: "Who we share it with", body: ["Our drivers and franchise partners, only as needed to run your campaign.", "Service providers who help us run the business, such as payment (Razorpay), email delivery and hosting. They may use your data only to provide their service to us.", "Authorities, when the law requires it.", "We do not sell your personal information."] },
        { heading: "How long we keep it", body: ["We keep your information while you are a customer or partner and for as long as the law requires for tax and accounting records.", "Proof-of-play videos and campaign reports are kept for 30 days and then deleted automatically."] },
        { heading: "Your choices", body: ["You can ask us to see, correct or delete your information by writing to support@sisdial.com.", "You can turn off analytics cookies in your browser settings."] },
        { heading: "Contact", body: ["Sisdial Private Limited, 1/1167 Yerramukka Palli, Kadapa, Andhra Pradesh 516004. Email support@sisdial.com."] },
      ],
    },
    {
      slug: "terms", title: "Terms and conditions", updated: "18 December 2026",
      intro: "These terms apply when you book advertising with Sisdial Private Limited through sisdial.com, the Sisdial apps or our team. Draft for Sisdial to review before launch.",
      sections: [
        { heading: "Bookings", body: ["A booking is confirmed when payment is received, from your payment method or your Sisdial wallet.", "Prices shown exclude 18% GST and can vary by city. The price on your confirmation is the price you pay."] },
        { heading: "Your ads", body: ["You are responsible for the content of your ad and must hold the rights to every logo, image, video and claim in it.", "We may refuse or remove ads that are unlawful, misleading, offensive or against local rules, and will tell you why.", "Ads must follow the screen sizes and formats shown in the app. We can design your ad for you on request."] },
        { heading: "Running your campaign", body: ["Vehicles follow the routes and areas listed for them. Exact paths can change with traffic, police instructions or road conditions.", "Multi-Ads plays each 30-second ad 60 times a day in a shared rotation of up to 10 brands. Dedicated shows only your ad.", "Evening ads run from 5 PM to 10 PM in Tier 1 and Tier 2 cities and from 4:30 PM to 9:30 PM in Tier 3 and Tier 4 cities. Static Banners run for 3 hours a day, at times agreed when you book.", "We send a daily proof-of-play video for each ad, stamped with date, time, GPS location and vehicle ID. Videos and reports are kept for 30 days.", "Hologram backpack campaigns must be booked at least 3 days before they start."] },
        { heading: "Breakdowns and cancellations", body: ["If a vehicle breaks down, that day is not counted. You choose a replacement day or a wallet credit.", "Cancellations are handled as set out in our refund policy."] },
        { heading: "Liability", body: ["Our liability for any booking is limited to the amount you paid for it."] },
        { heading: "Law", body: ["These terms are governed by the laws of India. Courts in Kadapa, Andhra Pradesh have jurisdiction."] },
      ],
    },
    {
      slug: "refund-policy", title: "Refund policy", updated: "18 December 2026",
      intro: "How cancellations, breakdowns and wallet credits work at Sisdial. Draft for Sisdial to review before launch.",
      sections: [
        { heading: "No cash refunds", body: ["Payments for bookings are not refunded to your bank or card.", "If you cancel, the unused amount goes to your Sisdial wallet."] },
        { heading: "Wallet credit", body: ["Wallet credit is valid for 3 months from the date it is added.", "You can use it for any ad, in any city, on any package."] },
        { heading: "Vehicle breakdowns", body: ["If a vehicle cannot run on a booked day, that day is not counted.", "You choose a replacement day or take a wallet credit for that day."] },
        { heading: "Questions", body: ["Write to support@sisdial.com or call +91 799 5333 291."] },
      ],
    },
  ],
};
