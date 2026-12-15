# Insights Marketers — PPC landing page

One static page for Google Ads traffic. Next.js 15 (static export) + Tailwind v4 + GSAP + Embla.
The build plan it follows is `../insights-landing-build-plan.md`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out — upload that folder to any host
```

## Before going live

1. **Lead form endpoint.** Create a Formspree form that forwards to dm@insightsmarketers.com,
   copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_LEAD_ENDPOINT`. Without it the form shows
   its error state (with a WhatsApp fallback) in production; in `npm run dev` it simulates success.
2. **GTM.** Set `NEXT_PUBLIC_GTM_ID`. The page pushes these `dataLayer` events: `form_submit`,
   `whatsapp_click`, `call_click`, `proposal_open` (with `location` / `form` / `from` params). Create one
   GTM trigger per event and attach the Google Ads conversion tags there.
3. **Instagram media.** Put the raw downloads in `media-raw/` and run `bash scripts/prepare-media.sh`
   (needs ffmpeg). Then set the matching `ready` flags in `lib/media.ts`, run
   `python scripts/make-image-variants.py` if you added stills, and rebuild.
4. **Facts marked TBC** in `lib/content.ts`: case-study years and project counts, the industries list,
   two more testimonials, a founder photo (`founders.webp` placeholders), and the Privacy page URL in the footer.

## Where things live

| | |
|---|---|
| All copy, A/B headlines | `lib/content.ts` |
| Tokens, type scale, lime mark, shine, panel CSS | `app/globals.css` |
| Motion constants, `withMotion`, `whenNear` | `lib/motion.ts` |
| Signature text motion | `components/motion/RevealText.tsx` |
| Lead validation, attribution (gclid/UTM), submit | `lib/lead.ts` |
| Message-match headline (`?s=web|brand|ads`, `utm_term`) | `components/sections/HeroHeadline.tsx` |
| Media availability flags | `lib/media.ts` |
| Responsive image sizes | `scripts/make-image-variants.py` + `lib/image-loader.ts` |

## Hosting

`out/` is plain static files. Netlify picks up `public/_headers`, Apache/cPanel picks up
`public/.htaccess` (gzip + caching), and Vercel needs nothing.
