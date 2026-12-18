# sisdial.com

The new website for Sisdial Group (Sisdial Private Limited): vehicle and hologram-backpack advertising across
Andhra Pradesh and Telangana.

**Status:** build in progress. This first commit holds the project scaffold and the approved material. The
site itself is built step by step from `BRIEF.md` section 12.

## What's in this repository

| Path | What it is |
| --- | --- |
| `BRIEF.md` | The build brief from MGRS Global (18 Dec 2026). |
| `content/DECISIONS.md` | Decisions made with the client since the brief (FICO franchise model, backpacks, design direction, client logos). These override the brief where they differ. |
| `content/SEO-PLAN.md` | Keyword and SEO plan. |
| `content/CURRENT-SITE-CONTENT.md` | Content collected from the current sisdial.com. |
| `content/clients.json`, `content/client-logos/` | Client list and logo files (supplied by Sisdial). |
| `demo/sisdial-demo.html` | The approved design demo, as one self-contained file. Open it in a browser. |
| `demo/src/`, `demo/build.py` | Source of the demo. |
| `src/`, `public/` | The Next.js app (App Router, TypeScript, Tailwind). |

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
