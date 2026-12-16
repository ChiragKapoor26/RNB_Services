# R&B Services Online

## What this is
Marketing + enquiry website for R&B Services, a local "all-in-one" services
marketplace in **Ghana and Canada**.
R&B connects users with local providers (supplies, professionals, repairs,
food, cars, rentals, rides...).
Customers pay **no booking fee**. **Sellers and drivers pay a commission**; other
service providers (repair workers, artisans, etc.) pay a **connection fee** to
sell their services. We are a connector/marketplace, not the provider itself.
There is NO login, NO accounts, NO payments. Visitors browse, then send an
enquiry by email or chat with RNB Bot.

## Stack
Frontend: React 18 + TypeScript + Vite, React Router, Tailwind CSS, three.js
(@react-three/fiber, drei),
GSAP + ScrollTrigger, Lenis, Framer Motion, react-helmet-async, zod.
Backend: small Node + Express server in /server (TypeScript) for email
(Resend email API, plain fetch - no SMTP/nodemailer) and the DeepSeek chatbot.
NOT Next.js. Do not introduce Next.js.

## Project layout
- /            React app (Vite): src/, public/
- /server      Express API (POST /api/enquiry, POST /api/chat, GET
/api/health)
- Vite dev server proxies /api to the Express server (default port 5174 for
the API).
- One `npm run dev` at the root runs both (use concurrently).

## Brand
- Logos in /public/brand: rnb-main (blue shopping cart, "e"), rnb-runner
(amber/black "R" mark with the word RUNNER, source `_assets/logos/rnb-runner.png`, a transparent PNG that
`process-logos.ts` flattens onto white), rnb-seller (green basket), rnb-user (green "RU" badge).
- Palette (tune after sampling the logos): royal blue #2F5BEA, taxi orange
#DF6D2E, amber #EFB231, forest green #3E7A45, ink #0B0F1A, off-white #F7F7F5.
- Typography: elegant serif display (e.g. Playfair Display, echoing the logo)
+ clean sans for UI (Inter or Plus Jakarta Sans).
- Feel: premium, calm, Apple-like: big type, generous whitespace, smooth
scroll-driven motion.

## Rules
- Content/data lives in /src/data/*.ts. Components never hardcode copy.
- Secrets only in server/.env (DEEPSEEK_API_KEY, RESEND_API_KEY, MAIL_FROM, CLIENT_EMAIL).
Frontend .env may only hold VITE_GOOGLE_MAPS_API_KEY
  (public, referrer-restricted). Never commit .env files. Keep .env.example
files updated.
- DeepSeek and Resend are called ONLY from the Express server. Never from the
browser.
- Lazy-load routes and the 3D scenes (React.lazy / dynamic import) to keep
the first load light.
- Respect prefers-reduced-motion. Provide non-3D fallbacks. Keep Lighthouse
performance >= 85 on mobile.
- Accessibility: semantic HTML, alt text, keyboard nav, AA contrast.
- Currency display: GH₵ for Ghana content, CA$ for Canada content (toggle by
country).
- Listings (cars, properties, products, providers) are SAMPLE/illustrative;
label them "Sample listing" and never invent real people's names, phone
numbers or reviews.
- Health & wellness content must include a short "not medical advice" note.
- Run `npm run lint` and `npm run build` before declaring any phase done.

## Implementation notes (added while building)
- Shared zod schemas live in /shared and are imported by both client (`@shared/*`) and server.
- Shared brand/company facts live in /src/data/company.ts; the server's bot prompt imports them, so keep that file free of Vite-only imports (no asset imports, no `import.meta.env`).
- Photos: drop files in /_assets/photos/<slug>/ then run `npm run photos` (converts to WebP, writes src/data/imageManifest.json). `npm run image-todo` regenerates IMAGE_TODO.md.
- Logos: `npx tsx scripts/process-logos.ts` regenerates /public/brand from /_assets/logos.
- Stack versions: React 18 -> @react-three/fiber 8 + drei 9 (v9/v10 of those need React 19). Tailwind v4 (CSS-first config in src/styles/index.css).
- Env files: `.env` (VITE_GOOGLE_MAPS_API_KEY) and `server/.env` (DeepSeek, Resend, MAIL_FROM, CLIENT_EMAIL, ALLOWED_ORIGINS...) exist with EMPTY values on purpose; the app degrades gracefully without them. `EMAIL_DRY_RUN=true` logs enquiries instead of emailing.
- GSAP gotchas: `gsap.matchMedia` only runs its callback when AT LEAST ONE condition matches, so `useScrollAnimation` includes an always-true `always` query. GSAP/ScrollTrigger/Lenis are loaded lazily (`src/lib/loadGsap.ts`) - never import `@/lib/gsap` statically from layout/entry code.
- Framer Motion: use the lightweight `m` component (not `motion`); features load lazily via `<LazyMotion strict>` in App.tsx.
- Tailwind gotcha: a component that sets its own `display` (e.g. Button `inline-flex`) is NOT hidden by a `hidden` class passed in - wrap it in a `<div className="hidden md:block">` instead.
- Home page: only the Hero renders eagerly; everything below is `HomeBelowFold` (code-split, mounted after first paint or immediately when the URL has a #hash).
- Hero layout rule: the `wide` Tailwind variant (aspect-ratio >= 5:4) is also what `HeroScene` uses to choose side-by-side vs stacked 3D layout - keep them in sync.
- Server: SSE chat route must stay OUTSIDE the `compression()` middleware (compression is mounted only for static files).
- Never skip the legal placeholders review: /privacy and /terms are drafts flagged for client/counsel.
- Mobile UX (phones = below `md`, 768px; desktop is the unchanged baseline). The Home page was ~25 phone screens; it is now ~10. Keep it short:
  - `HomeBelowFold` renders a different order on phones (Services first, then How it works, Locations, Why, Apps, FAQ, CTA) and does NOT render `SpotlightCarousel` or `PhoneShowcase` there (they duplicate Services/Apps; the pinned phone ring alone added ~2.5 screens of scroll-jacking).
  - Compact phone variants are done with `md:` utilities on the SAME markup (ServiceCard = photo + short title tile in a 2-col grid, ItemCard = thumbnail row via `display: contents`, AppsSection = logo/name row + one "Coming soon" badge, Footer = 2-col links). Sections use `py-12 md:py-32` and `SectionHeading` steps down to `text-3xl`; don't reintroduce `py-24`+ on phones.
  - `ThemeRoot`'s scroll colour-morph is skipped on phones (it washed out text in the short sections); `TiltCard3D` doesn't float on phones.
  - Hero fits one screen on phones (`pb-[44svh]` reserve) so the 3D/app-logo scene is not cut off by the fold. `MobileEnquireButton` is a Home-only floating CTA (<640px); the header Enquire button is hidden below 640px.
  - Data flag `desktopOnly` on a `home.why.pillars` entry hides it on phones (it repeats the fee box). Re-measure with a 390x844 viewport after layout changes - target Home <= ~10 screens.
- Brand intro (the "R&B" splash on first load): `IntroSplash` (src/components/layout/IntroSplash.tsx, mounted in Layout, portals to <body>); copy + switches in src/data/intro.ts; the ~2.9s timeline is pure CSS in src/styles/index.css (`.intro-*`). It is deliberately a coded animation, NOT a .gif (a GIF is MBs, 256 colours, can't be skipped or reduced-motion'd, and would threaten the Lighthouse budget). Rules it follows - keep them if you edit it:
  - Home only, once per session (`oncePerSession` in data/intro.ts; `/?intro` replays it). Never for deep links (/#faq, /services/...), never when `prefers-reduced-motion`.
  - Skippable by tap/click anywhere or Esc - there is deliberately NO visible Skip button (removed on request). It is purely decorative: `aria-hidden`, nothing focusable inside, no dialog semantics and no focus trap, so assistive-tech and keyboard users are never held up. Do NOT mark `#root` inert - toggling it on the mounted page cost ~60ms per toggle on a throttled phone and showed up in Lighthouse TBT. `<html data-intro="playing">` pauses the Hero's CSS entrance (`.animate-rise`) and is released the moment the splash starts to fade. A failsafe timer removes it ~6s after mount whatever happens, so the page can never stay covered.
  - The logic only decides whether to play, waits for logos/fonts (max `maxAssetWaitMs`) and cleans up; JS unmounts it on the root's `animationend` (`intro-exit` / `intro-skip`), so keep those two animations on `.intro-root`. Keep the total timeline <= 3s and all sizes in `em` (one font-size on `.intro-root` scales it).
  - Keep it CHEAP (verified with a Lighthouse A/B: intro on = intro off, score ~85.6 both, TBT 162ms both). The first version cost ~2 points and a visible TBT hit; what fixed it: transform/opacity only (no clip-path/masks); elements rest in their FINAL state and animate in with `backwards` fill, never `forwards`, so finished animations are discarded (only the exit animations use `forwards`); the Hero's glows are one static `background` on `.intro-root` (no animated layers - this also made Speed Index match the page it hands over to); animation events are handled with NATIVE listeners on the root that swallow the ~34 child events (React was dispatching every one). Re-run an interleaved Lighthouse A/B (enabled true vs false, WebGL disabled in the test Chrome, 5+ runs each) after changing the timeline.
  - Set `enabled: false` in data/intro.ts to remove it entirely.
