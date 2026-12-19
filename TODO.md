# Open items

Content Sisdial still has to supply. Each shows on the site as a yellow [PLACEHOLDER] until it is filled in (in Sanity once connected, or in `src/content/seed.ts`).

## Prices and terms
- [ ] Static Banner price (25 days)
- [ ] Classifieds price (5 + 1 days)
- [ ] Influencer commission %
- [ ] FICO revenue share and payout terms

## Words and pictures
- [ ] Vision statement (franchise page, about page)
- [ ] Vision posters, if any
- [ ] Franchise partners: photo, name, city, model
- [ ] Campaign photos and videos for the gallery (vehicles and backpacks)
- [ ] Route areas for Tirupati and Hyderabad, with a map position for each area (they appear on the zoomed map)
- [ ] Confirm the map positions of the Visakhapatnam route stops (approximate locality centres for now)
- [ ] Enter booked dates per vehicle in Sanity (city → route → booked) so the website calendar shows real availability, until the app takes over
- [ ] Prices for Dedicated (website shows ₹10,000/day for now) and Classifieds (5 + 1 days), and the 10/15/25-day Multi-Ads packages
- [ ] Vijayawada and Visakhapatnam zone office addresses and phones when they open (untick "Coming soon" in Sanity)
- [x] Real backpack campaign footage (Wonderla and CMR, Hyderabad) on the home page and in the campaigns gallery; more campaigns welcome
- [ ] Hyderabad office address wording (confirm "Saraswathi Plaza, Srinagar Colony Main Road")
- [ ] App store links when the three apps launch

## Legal
- [ ] Review the draft privacy policy, terms and refund policy (lawyer or company secretary)

## Accounts and setup
- [ ] GoDaddy Delegate Access for the developer (never share the password)
- [x] Vercel project `sisdial-website` created; production deployed; www.sisdial.com and sisdial.com added
- [ ] GoDaddy DNS: point `www` and `@` at Vercel (records in README), keeping email (MX/TXT) records as they are
- [ ] Vercel environment variables (Resend, Sanity, GA)
- [ ] Connect the Vercel project to the GitHub repo (needs Vercel's GitHub app on the repo's account)
- [ ] Resend: verify sisdial.com and set the contact form variables
- [ ] Sanity project, CORS, webhook and content import (see README)
- [ ] Google Analytics 4 property and `NEXT_PUBLIC_GA_ID`
- [ ] Google Search Console: verify the domain and submit `/sitemap.xml`
- [ ] Google Business Profile for each office
