# Roobal Waghmare Portfolio (Next.js + Tailwind)

Single-page portfolio for strategy/data roles. Built with Next.js App Router, TypeScript, Tailwind, and Vercel Analytics.

## Quick start
1. Install deps: `npm install`
2. Run dev server: `npm run dev`
3. Replace assets:
   - `/public/headshot/headshot.jpeg` for the hero photo
   - `/public/cv.pdf` with latest resume
4. Update content in `src/app/data/content.ts`.

## Sections
Hero, About, Projects (with modals), Skills, Education/Certs, Interests, Contact footer.

## Performance & accessibility
- Image lazy-loading except hero (priority)
- Semantic sections, keyboard-close on modals, focus handling
- Color palette: primary #2563EB, accent #F59E0B, secondary #64748B, surface #F8FAFC

## Deployment
- Designed for Vercel; static-friendly. Configure custom domain later.
