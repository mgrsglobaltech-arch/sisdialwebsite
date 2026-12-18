# Sisdial website

The website for Sisdial Group (Sisdial Private Limited): LED vehicle advertising and 3D hologram backpack billboards across Andhra Pradesh and Telangana.

- **Framework:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4
- **Motion:** GSAP + ScrollTrigger, Lenis smooth scroll. Everything respects "reduce motion".
- **Content:** Sanity Studio at `/studio`. Until Sanity is connected, the site uses `src/content/seed.ts`.
- **Hosting:** Vercel. The domain stays at GoDaddy (DNS records only; see below).

The approved design demo is in `demo/`; the brief is `BRIEF.md`; decisions are in `content/DECISIONS.md`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Copy `.env.example` to `.env.local` for local settings. Nothing is required to run the site.

## Where things are

| Path | What |
| --- | --- |
| `src/app/(site)/` | All public pages, the layout, `site.css` (the demo's styles), the contact and revalidate APIs |
| `src/app/(studio)/studio` | Sanity Studio |
| `src/components/home/` | Home page sections (also reused on inner pages) |
| `src/lib/scene/` | Drawing code for the truck, skyline, street lamps and backpack walkers |
| `src/content/` | Content types, seed content, and the cached Sanity loader |
| `src/sanity/` | Sanity schemas and settings |
| `public/clients/` | Client logos |

Values that the client has not supplied yet are `null` in the content and show on the site as a yellow **[PLACEHOLDER]**. See `TODO.md`.

## Connect Sanity

1. Create a project at sanity.io (free plan is enough), dataset `production`.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local` and in Vercel.
3. In the Sanity project's API settings, add CORS origins for `http://localhost:3000` and `https://www.sisdial.com` (allow credentials).
4. Load the current content: `npm run seed:sanity`, then `npx sanity dataset import sanity-seed.ndjson production --replace`.
5. Add a webhook in Sanity (API → Webhooks): URL `https://www.sisdial.com/api/revalidate`, trigger on create/update/delete, with a secret. Put the same secret in Vercel as `SANITY_REVALIDATE_SECRET`. Published changes then show on the site within seconds.

## Contact form

The form posts to `/api/contact`, which sends an email through [Resend](https://resend.com). Set `RESEND_API_KEY`, `CONTACT_FROM` (a sender on a domain verified in Resend, for example `Sisdial website <website@sisdial.com>`) and `CONTACT_TO` in Vercel. Until then the form tells visitors to call or email instead. It has a hidden honeypot field and a per-visitor rate limit.

## Deploy (Vercel + GoDaddy domain)

1. Import the GitHub repository in Vercel. No build settings are needed.
2. Add the environment variables from `.env.example`.
3. In Vercel → Project → Domains, add `sisdial.com` and `www.sisdial.com` (make `www` the primary).
4. In GoDaddy → DNS for sisdial.com, change only these two records to the values Vercel shows:
   - `A` record for `@`
   - `CNAME` record for `www`
5. Do **not** change the nameservers or the MX / email records: GoDaddy email keeps working. Give access with GoDaddy **Delegate Access**, never by sharing a password.

## Checks before launch

- `npm run build` passes with no errors.
- Lighthouse (mobile) on `/`, `/packages`, `/franchise`.
- Test at 360, 768 and 1280 px wide; keyboard only; with "reduce motion" on.
- Estimator: 2 vehicles × 15 days = ₹30,000. Backpacks: 15 devices × 10 days = ₹3,00,000.
