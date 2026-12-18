/** Sanity connection settings. Leave NEXT_PUBLIC_SANITY_PROJECT_ID empty to run the site on the seed content. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";
export const sanityConfigured = /^[a-z0-9-]+$/.test(projectId);
