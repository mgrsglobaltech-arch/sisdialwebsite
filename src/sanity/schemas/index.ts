/* Sanity Studio content model. Field names match src/content/types.ts and the GROQ query in src/content/index.ts. */
import { defineArrayMember, defineField, defineType } from "sanity";

const req = <R extends { required: () => R }>(r: R) => r.required();
const order = defineField({ name: "order", title: "Order", type: "number", description: "Lower numbers show first." });
const placeholderNote = "Leave empty to show a yellow [placeholder] on the site.";

const siteSettings = defineType({
  name: "siteSettings", title: "Site settings", type: "document",
  groups: [{ name: "contact", title: "Contact", default: true }, { name: "numbers", title: "Numbers & notes" }, { name: "backpack", title: "Backpack billboards" }, { name: "apps", title: "Apps" }],
  fields: [
    defineField({ name: "stats", title: "Hero numbers", type: "object", group: "numbers", fields: [
      defineField({ name: "vehicles", type: "number", validation: req }), defineField({ name: "cities", type: "number", validation: req }),
      defineField({ name: "arriving", title: "Vehicles arriving", type: "number" }), defineField({ name: "arrivingLabel", title: "Arriving label", type: "string" })] }),
    defineField({ name: "phone", type: "object", group: "contact", fields: [defineField({ name: "display", type: "string" }), defineField({ name: "tel", title: "Dial format (+91...)", type: "string" })] }),
    defineField({ name: "emails", type: "object", group: "contact", fields: [defineField({ name: "sales", type: "string" }), defineField({ name: "support", type: "string" })] }),
    defineField({ name: "whatsapp", title: "WhatsApp", type: "object", group: "contact", fields: [defineField({ name: "display", type: "string" }), defineField({ name: "number", title: "Number for wa.me (digits only)", type: "string" })] }),
    defineField({ name: "offices", type: "array", group: "contact", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "label", type: "string" }), defineField({ name: "city", type: "string" }), defineField({ name: "address", type: "string" }),
      defineField({ name: "pincode", type: "string" }), defineField({ name: "state", type: "string" }), defineField({ name: "phones", type: "array", of: [{ type: "string" }] }),
      defineField({ name: "lat", type: "number" }), defineField({ name: "lng", type: "number" }),
      defineField({ name: "soon", title: "Coming soon (hide address)", type: "boolean", initialValue: false })], preview: { select: { title: "label", subtitle: "city" } } })] }),
    defineField({ name: "social", type: "object", group: "contact", fields: ["facebook", "instagram", "youtube"].map(n => defineField({ name: n, type: "url" })) }),
    defineField({ name: "apps", type: "array", group: "apps", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "key", type: "string", options: { list: ["sisdial", "franchise", "driver"] } }), defineField({ name: "name", type: "string" }),
      defineField({ name: "audience", type: "text", rows: 2 }), defineField({ name: "android", title: "Google Play link", type: "url" }), defineField({ name: "ios", title: "App Store link", type: "url" })] })] }),
    defineField({ name: "gstNote", title: "GST note", type: "string", group: "numbers" }),
    defineField({ name: "walletNote", title: "Wallet note", type: "string", group: "numbers" }),
    defineField({ name: "networkNote", title: "Network note", type: "string", group: "numbers" }),
    defineField({ name: "visionStatement", title: "Vision statement", type: "text", rows: 3, group: "numbers", description: placeholderNote }),
    defineField({ name: "eveningHours", title: "Evening hours by tier", type: "array", group: "numbers", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "tiers", type: "string" }), defineField({ name: "hours", type: "string" })] })] }),
    defineField({ name: "backpack", title: "Backpack offer", type: "object", group: "backpack", fields: [
      defineField({ name: "pricePerDevicePerDay", title: "Price per device per day (₹)", type: "number" }),
      defineField({ name: "leadDays", title: "Book at least (days ahead)", type: "number", initialValue: 3 }),
      defineField({ name: "onRequest", title: "Other cities on request", type: "string" }),
      defineField({ name: "tiers", type: "array", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "name", type: "string" }), defineField({ name: "cities", type: "string" }), defineField({ name: "minimum", title: "Minimum devices", type: "number" })] })] })] }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

const city = defineType({
  name: "city", title: "City", type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: req }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: req }),
    defineField({ name: "state", type: "string", options: { list: ["Andhra Pradesh", "Telangana"] } }),
    defineField({ name: "tier", type: "number", options: { list: [1, 2, 3, 4] } }),
    defineField({ name: "live", title: "Live now", type: "boolean", initialValue: false }),
    defineField({ name: "vehicles", type: "number", initialValue: 0 }),
    defineField({ name: "routes", type: "array", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "name", type: "string" }), defineField({ name: "areas", type: "string", description: placeholderNote }),
      defineField({ name: "model", title: "Franchise model", type: "string", options: { list: ["FOFO", "FOCO", "FICO"] } }),
      defineField({ name: "booked", title: "Booked dates (shown in the website calendar)", type: "array", of: [defineArrayMember({ type: "object", fields: [
        defineField({ name: "from", type: "date" }), defineField({ name: "to", type: "date" }),
        defineField({ name: "type", type: "string", options: { list: [{ title: "Shared (Multi-Ads / Classifieds)", value: "shared" }, { title: "Solo (Dedicated)", value: "solo" }] }, initialValue: "shared" }),
        defineField({ name: "slots", title: "Shared slots used (of 10)", type: "number" })] })] }),
      defineField({ name: "stops", type: "array", description: "Areas on this route, placed on the map when the city is zoomed in.", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "name", type: "string" }), defineField({ name: "lat", type: "number" }), defineField({ name: "lng", type: "number" })] })] })] })] }),
    defineField({ name: "lat", type: "number" }), defineField({ name: "lng", type: "number" }), order,
  ],
  preview: { select: { title: "name", live: "live", v: "vehicles" }, prepare: ({ title, live, v }) => ({ title, subtitle: live ? `Live · ${v} vehicles` : "Coming soon" }) },
});

const pkg = defineType({
  name: "package", title: "Package", type: "document",
  fields: [
    defineField({ name: "key", type: "string", options: { list: ["static", "multi", "dedicated", "classifieds"] }, validation: req }),
    defineField({ name: "name", type: "string", validation: req }),
    defineField({ name: "word", title: "Big background word", type: "string" }),
    defineField({ name: "slot", title: "When it runs", type: "string" }),
    defineField({ name: "description", type: "text", rows: 2 }),
    defineField({ name: "durations", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "pricingKind", title: "Pricing", type: "string", options: { list: [{ title: "Per vehicle per day", value: "perDay" }, { title: "Fixed price", value: "fixed" }], layout: "radio" }, initialValue: "perDay" }),
    defineField({ name: "amount", title: "Price (₹)", type: "number", description: placeholderNote }),
    defineField({ name: "fixedLabel", title: "Fixed price label", type: "string", description: "For example: for 25 days", hidden: ({ parent }) => parent?.pricingKind !== "fixed" }),
    defineField({ name: "examples", title: "Price examples", type: "array", hidden: ({ parent }) => parent?.pricingKind === "fixed",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "days", type: "number" }), defineField({ name: "total", type: "number" })], preview: { select: { d: "days", t: "total" }, prepare: ({ d, t }) => ({ title: `${d} days · ₹${t}` }) } })] }),
    defineField({ name: "extras", type: "string" }),
    defineField({ name: "note", title: "Note under the price", type: "string" }),
    defineField({ name: "accent", title: "Accent colour", type: "string" }), defineField({ name: "background", title: "Background colour", type: "string" }), order,
  ],
});

const franchiseModel = defineType({
  name: "franchiseModel", title: "Franchise model", type: "document",
  fields: [
    defineField({ name: "code", type: "string", validation: req }), defineField({ name: "fullName", type: "string" }),
    defineField({ name: "rows", type: "array", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "label", type: "string" }), defineField({ name: "value", type: "string", description: placeholderNote })], preview: { select: { title: "label", subtitle: "value" } } })] }),
    defineField({ name: "highlight", type: "boolean", initialValue: false }), order,
  ],
  preview: { select: { title: "code", subtitle: "fullName" } },
});

const franchisePartner = defineType({
  name: "franchisePartner", title: "Franchise partner", type: "document",
  fields: [defineField({ name: "name", type: "string", validation: req }), defineField({ name: "city", type: "string" }), defineField({ name: "model", type: "string", options: { list: ["FOFO", "FOCO", "FICO"] } }), defineField({ name: "photo", type: "image", options: { hotspot: true } })],
});

const client = defineType({
  name: "client", title: "Client", type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: req }),
    defineField({ name: "kind", type: "string", options: { list: [{ title: "Brand", value: "brand" }, { title: "Dealer", value: "dealer" }] }, initialValue: "brand" }),
    defineField({ name: "sector", type: "string" }),
    defineField({ name: "logo", type: "image", validation: req }),
    defineField({ name: "link", type: "url" }),
    defineField({ name: "onScreens", title: "Show on truck screens and backpacks", type: "boolean", initialValue: false }),
    defineField({ name: "screenBackground", title: "Screen background (CSS colour)", type: "string", initialValue: "#fff" }),
    defineField({ name: "glow", title: "Glow colour", type: "string", initialValue: "#99C353" }),
    defineField({ name: "darkScreen", title: "Light text on screen", type: "boolean", initialValue: false }), order,
  ],
  preview: { select: { title: "name", subtitle: "sector", media: "logo" } },
});

const service = defineType({ name: "service", title: "Group service", type: "document", fields: [defineField({ name: "name", type: "string", validation: req }), defineField({ name: "description", type: "text", rows: 2 }), order] });

const galleryItem = defineType({
  name: "galleryItem", title: "Campaign photo or video", type: "document",
  fields: [
    defineField({ name: "kind", type: "string", options: { list: ["image", "video"], layout: "radio" }, initialValue: "image" }),
    defineField({ name: "image", type: "image", hidden: ({ parent }) => parent?.kind === "video" }),
    defineField({ name: "video", type: "file", options: { accept: "video/mp4,video/webm" }, hidden: ({ parent }) => parent?.kind !== "video" }),
    defineField({ name: "poster", type: "image", description: "Still frame shown before the video plays.", hidden: ({ parent }) => parent?.kind !== "video" }),
    defineField({ name: "caption", type: "string", validation: req }), defineField({ name: "city", type: "string" }), order,
  ],
});

const faq = defineType({ name: "faq", title: "FAQ", type: "document", fields: [defineField({ name: "question", type: "string", validation: req }), defineField({ name: "answer", type: "text", rows: 3, validation: req }), order], preview: { select: { title: "question" } } });

const legalPage = defineType({
  name: "legalPage", title: "Legal page", type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: req }),
    defineField({ name: "slug", type: "slug", options: { list: ["privacy", "terms", "refund-policy"] } as never, validation: req }),
    defineField({ name: "updated", title: "Last updated (as shown)", type: "string" }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({ name: "sections", type: "array", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "heading", type: "string" }), defineField({ name: "body", title: "Paragraphs / bullet points", type: "array", of: [{ type: "text", rows: 2 }] })], preview: { select: { title: "heading" } } })] }),
  ],
});

export const schemaTypes = [siteSettings, city, pkg, franchiseModel, franchisePartner, client, service, galleryItem, faq, legalPage];
