# Rafly Ridho' Sukardi — Software & AI Engineer Portfolio

Editorial dark single-page portfolio engineered for **Vercel** production deployment with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scrolling.

## Key Features
- **Vercel-Native Optimization**: Patched Next.js 15, automatic AVIF/WebP image optimization, HTTP security headers, dynamic Open Graph social card (`app/opengraph-image.tsx`), JSON-LD `Person` structured data, `sitemap.xml`, and `robots.txt`.
- **Automatic Domain Resolution**: `lib/site-url.ts` resolves `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, or `VERCEL_URL` automatically—zero broken canonical or Open Graph URLs on deploy.
- **Interactive Case Studies & Verified Credentials**: Executive case study modal for all 7 builds (Challenge, Architecture, Contributions, Live URL, GitHub, and `.md` Technical Brief downloads) plus an in-page document viewer for verified certificates and HKI IP records.
- **ATS-Ready Resume PDF**: Clean 1-page printable A4 CV at `public/Rafly-Ridho-Sukardi-Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Editing Content
All copy, metrics, case studies, credentials, and links live in a single typed file:
- `data/content.ts`
- Local visuals: `public/images/` and `public/assets/`

## Deploying to Vercel
1. Commit and push this repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: editorial dark portfolio ready for Vercel"
   git push origin main
   ```
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Next.js** — auto-detected).
3. *(Optional)* If using a custom domain, set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel Environment Variables; otherwise Vercel's automatic `VERCEL_PROJECT_PRODUCTION_URL` is used seamlessly.
