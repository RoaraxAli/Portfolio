# Muhammad Ali Jamal — Portfolio

Personal portfolio for a full-stack engineer based in Karachi. Built with Next.js 14 (App Router) and the **Tom Modern** design system: neutral canvas, one vermillion accent, sharp corners, hard-offset shadows, Geist typography.

## Stack

- Next.js 14.2 · React 18 · TypeScript
- Tailwind CSS 3.4 · custom design tokens in `app/globals.css`
- Framer Motion for scroll reveals and the sticky nav state
- Nodemailer server action for the contact form
- Vercel Analytics + Speed Insights

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type + lint checked)
npm start
```

## Contact form

The form posts to a server action in `app/actions.ts`. Credentials are read from environment variables — nothing is hardcoded.

Create `.env.local`:

```bash
SMTP_HOST=smtp.zoho.com
SMTP_PORT=465
SMTP_USER=ali@theali.app
SMTP_PASS=your-app-password
CONTACT_TO=ali@theali.app
```

Set the same variables in **Vercel → Project → Settings → Environment Variables** before deploying.

## Structure

```
app/
  layout.tsx           metadata, fonts, skip link, analytics
  page.tsx             section composition + Person JSON-LD
  globals.css          Tom Modern tokens, utilities, reduced-motion rules
  actions.ts           contact form server action (escaped HTML, validation)
  opengraph-image.tsx  generated 1200×630 share card
  not-found.tsx        404
components/site/
  nav · hero · ticker · work · approach · capabilities
  background · contact · footer · reveal · clock · scroll-progress
lib/content.ts         single source of truth for all copy, projects, dates
public/work/           WebP project covers (2.8 MB PNGs → 217 KB)
```

## Design decisions

- **Sharp 0px corners, 1px structural rules, 30px background grid.** No gradients, glows, blobs or rounded cards.
- **Accent budget:** vermillion is reserved for status, active state, and one highlighted word per section.
- **Motion:** 150–450 ms, transform/opacity only, capped by `prefers-reduced-motion`. The marquees have a pause control.
- **Accessibility:** skip link, visible focus rings, `aria-live` form status, 44px touch targets, AA contrast on body copy.
- **No 3D.** Removed Three.js / react-three-fiber entirely.

## Before going live

1. **Rotate the SMTP password** that was previously hardcoded in `app/actions.ts` (it is in git history of the first commit).
2. Set the SMTP variables in Vercel.
3. Point `theali.app` at the deployment and confirm `sitemap.xml` / `robots.txt`.
4. Replace `/public/image.png` (favicon) and the logo files with final brand assets if available.
