# EBHAGYAA V2 — production deployment checklist

**Current production domain:** https://ebhagyaa.com  
**Existing Cloudflare Worker:** EBHAGYAA  
**New independent Cloudflare Worker:** `ebhagyaa-website-v2`

This project uses Next.js 15 with OpenNext on Cloudflare Workers. Publishing V2 to its own worker does **not** change the existing domain route.

## 1. Build and test

Open a terminal inside the repository (Node.js 22 or later):

```bash
git pull origin main
npm install
npm run build:cloudflare
npm run preview:cloudflare
```

Test all pages, images, WhatsApp form, blog pages, service pages, and sitemap. Clients is hidden for now.

## 2. Deploy to a separate Cloudflare Worker

```bash
npx wrangler login
npx wrangler whoami
npm run deploy:cloudflare
```

Sign in to the Cloudflare account that manages `ebhagyaa.com`. Copy the **new V2 workers.dev URL** from the deployment output. Check that URL before switching your domain. Do not publish Cloudflare tokens into GitHub source.

## 3. Production cutover only after validation

In Cloudflare Workers & Pages, record the current `ebhagyaa.com` domain/route configuration and existing Worker name. Make sure the old Worker remains available for rollback. Move the domain binding from the existing Worker to `ebhagyaa-website-v2` only after the new worker is fully tested.

**Do not add the same custom domain to two Workers, do not change unrelated DNS records, and do not delete the existing Worker.** Cloudflare may require removal/reassignment of the prior domain binding.

## 4. Verify after production switch

- https://ebhagyaa.com and https://ebhagyaa.com/services work
- https://ebhagyaa.com/services/brand-identity displays its own image
- https://ebhagyaa.com/contact-us opens a correctly prefilled WhatsApp enquiry
- https://ebhagyaa.com/clients returns 404 (hidden until approval)
- https://ebhagyaa.com/sitemap.xml and https://ebhagyaa.com/robots.txt are served
- Canonical URLs are on ebhagyaa.com
- Mobile / tablet navigation, all service and location URLs work
- Google Search Console site ownership and sitemap submission after launch

## Rollback

If a critical problem appears, reassign the original domain binding to the previous Worker. Keep the previous Worker deployed until the V2 website has been stable and tested.

**No automatic deploy from GitHub.** The above Wrangler commands require authorized Cloudflare account access.
