# CLAUDE.md - AI Assistant Guide for Opscel Landing Page

## Project Overview

This is the marketing and documentation site for **Opscel** - an AI-native operations management platform for fire safety and electrical contractors. The site is deployed at `www.opscel.com` via Vercel (auto-deploy from GitHub), while the main application lives at `app.opscel.com`.

## Tech Stack

- **Framework**: Next.js 14.2.13 with App Router
- **Language**: TypeScript 5.x (strict mode)
- **Styling**: Tailwind CSS 3.4.1 with CSS custom properties for theming
- **Animations**: Framer Motion 11.x (scroll-triggered) + CSS keyframes (simple transitions)
- **UI Components**: Headless UI 2.x for accessible components (Disclosure, Transition)
- **Icons**: react-icons 5.x (Fi*, Fa*, Bi*, Bs* icon sets) + SVG sprite (`/icons/features-sprite.svg`)
- **Analytics**: Google Analytics via @next/third-parties
- **Utilities**: clsx for conditional className management

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (Header/Footer, fonts, metadata, GA)
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Global styles, CSS variables, animations
│   ├── sitemap.ts                # SEO sitemap generator
│   ├── favicon.ico
│   ├── about/page.tsx            # About company
│   ├── contact/page.tsx          # Contact page
│   ├── support/page.tsx          # Support/help
│   ├── features/
│   │   ├── page.tsx              # Features index (category grid)
│   │   └── [slug]/page.tsx       # Dynamic feature detail pages
│   ├── docs/
│   │   ├── page.tsx              # Documentation index
│   │   ├── certificates/page.tsx
│   │   ├── customer-portal/page.tsx
│   │   ├── defects-to-quotation/page.tsx
│   │   ├── invoicing/page.tsx
│   │   └── accounting-integration/page.tsx
│   ├── privacy/page.tsx          # Privacy policy
│   ├── terms/page.tsx            # Terms of service
│   └── cookies/page.tsx          # Cookie policy
├── components/                   # React components
│   ├── Header.tsx                # Navigation with mobile drawer (Headless UI)
│   ├── Footer.tsx                # Footer with links, socials, ICO badge
│   ├── Hero.tsx                  # Hero section with CTA
│   ├── Container.tsx             # Max-width layout wrapper (7xl/80rem)
│   ├── Section.tsx               # Generic section wrapper with title
│   ├── SectionTitle.tsx          # Responsive section headings
│   ├── PageHeader.tsx            # Blue-background page header for subpages
│   ├── CTA.tsx                   # Call-to-action section
│   ├── FAQ.tsx                   # FAQ with Headless UI Disclosure
│   ├── FAQAccordion.tsx          # Reusable FAQ accordion component
│   ├── Logos.tsx                 # Partner/client logos (inline SVGs)
│   ├── Stats.tsx                 # Statistics display grid
│   ├── Testimonials.tsx          # Customer testimonials
│   ├── FeatureShowcase.tsx       # Feature cards with gradient backgrounds
│   ├── ProblemStrip.tsx          # Problem statement section
│   ├── AnimatedGradientBackground.tsx  # CSS gradient animation
│   ├── ParticlesBackground.tsx   # Canvas particle system (respects reduced motion)
│   ├── LegalPage.tsx             # Wrapper for legal pages (privacy, terms, cookies)
│   ├── DocSidebar.tsx            # Sticky sidebar for docs with mobile toggle
│   ├── Benefits/
│   │   ├── Benefits.tsx          # Benefits section container
│   │   ├── BenefitSection.tsx    # Individual benefit (Framer Motion animated)
│   │   └── BenefitBullet.tsx     # Bullet items with motion
│   └── Pricing/
│       ├── Pricing.tsx           # Pricing section container
│       └── PricingColumn.tsx     # Individual pricing tier card
├── data/                         # Content data (the "CMS" - edit here for copy changes)
│   ├── siteDetails.ts            # Site metadata, name, URLs, GA ID
│   ├── companyDetails.ts         # Company info (legal, compliance, about, values)
│   ├── hero.ts                   # Hero section content
│   ├── benefits.tsx              # Feature benefits with icons (JSX)
│   ├── pricing.ts                # Pricing tiers
│   ├── faq.ts                    # FAQ questions/answers
│   ├── testimonials.ts           # Customer testimonials
│   ├── stats.tsx                 # Statistics with icons (JSX)
│   ├── cta.ts                    # CTA section content
│   ├── menuItems.ts              # Navigation menu with submenu support
│   ├── footer.ts                 # Footer content & social links
│   ├── featuresPage.tsx          # Features index page categories
│   ├── featureDetails/           # Individual feature detail data
│   │   ├── index.ts              # Re-exports all feature details
│   │   ├── certificates.ts
│   │   ├── dashboard.ts
│   │   ├── field-service.ts
│   │   ├── invoicing.ts
│   │   ├── job-sheets.ts
│   │   ├── jobs.ts
│   │   ├── quotations.ts
│   │   ├── customers.ts
│   │   ├── customer-portal.ts
│   │   ├── assets.ts
│   │   ├── team.ts
│   │   ├── templates.ts
│   │   ├── data-import.ts
│   │   └── accounting-integration.ts
│   └── docs/
│       └── certificates-guide.ts  # Structured doc guide content
├── types.ts                      # TypeScript interfaces (I-prefixed)
└── utils.tsx                     # Utility functions (social icon mapper)

public/
├── images/                       # Static images (.webp format)
│   ├── hero-*.webp               # Hero section images
│   ├── mockup-*.webp             # Feature mockups
│   ├── testimonial-*.webp        # Testimonial avatars
│   ├── opscel-logo.{png,svg,webp}
│   ├── opscel-favicon.{png,webp}
│   ├── ico-logo.svg              # ICO compliance logo
│   └── ico-badge.svg
├── icons/
│   └── features-sprite.svg       # SVG sprite for feature icons
└── robots.txt                    # SEO robots file
```

## Design System

### Color System (CSS custom properties in `globals.css`)

Always use semantic tokens - **never hardcode hex values**.

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | #FED835 | Brand yellow, CTAs |
| `--primary-foreground` | #000000 | Text on primary |
| `--secondary` | #304fff | Blue accent |
| `--foreground` | #171717 | Main text |
| `--background` | #ffffff | Page background |
| `--card` | #ffffff | Card surfaces |
| `--muted` | #f5f5f5 | Subtle backgrounds |
| `--muted-foreground` | #666666 | Secondary text |
| `--border` | #e5e5e5 | Borders |
| `--success` | #16a34a | Success state |
| `--warning` | #f59e0b | Warning state |
| `--error` / `--destructive` | #dc2626 | Error state |

Transparency works on every token class (`border-foreground/80`, `bg-secondary/10`): `tailwind.config.ts` wraps them in `color-mix`. Keep text at `/60` or stronger on white, `/70` on grey.

Legacy tokens (still in use, migrate when possible):
- `--primary-accent`: #e5c230
- `--foreground-accent`: #454545
- `--hero-background`: #F3F3F5

### Typography

- **Headings**: Manrope (`font-heading`) - loaded via `next/font/google`
- **Body**: Source Sans 3 (`font-body`) - default
- **Data/numbers**: System monospace (`font-mono`)

### Fluid Sizing

CSS `clamp()` is used for responsive typography and spacing without breakpoints:
- `--text-display-xl`: clamp(3rem, 5vw + 1rem, 5rem)
- `--space-section`: clamp(4rem, 8vw, 8rem)

### Animation Strategy

Two animation systems are used intentionally:
- **CSS keyframes** (`globals.css`): Simple fade-in, stagger delays (`.stagger-1` to `.stagger-8`), gradient-text
- **Framer Motion**: Scroll-triggered animations only (`whileInView`, spring physics) in `BenefitSection` and `BenefitBullet`

This split keeps the bundle small - Framer Motion is only loaded in components that need scroll-triggered orchestration.

### Transition Standard
```tsx
className="transition-all duration-mechanical ease-mechanical"
// 150ms, cubic-bezier(0.25, 0.1, 0.25, 1)
```

## Key Conventions

### Component Patterns
- Functional components with `React.FC` typing
- Client components marked with `'use client'` when interactive
- Props destructured in function signature
- `clsx` for conditional className composition

### Content Management
- All content lives in `src/data/` files - this is the project's CMS
- Types for content structures are in `src/types.ts` (I-prefixed interfaces)
- `companyDetails.ts` is the single source of truth for legal/company info
- Images must be `.webp` format in `public/images/`
- Icons referenced via SVG sprite IDs or react-icons imports

### Path Aliases
- `@/*` maps to `./src/*` (configured in tsconfig.json)

### Responsive Design
- Mobile-first approach (base styles = mobile, `md:` / `lg:` for desktop)
- Breakpoints: `sm:` (640px), `md:` (768px), `lg:` (1024px)
- Fluid typography with CSS `clamp()` reduces breakpoint-dependent sizing

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build (run before pushing)
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Important External Links

- **App Sign-in**: `https://app.opscel.com/handler/sign-in`
- **App Sign-up**: `https://app.opscel.com/handler/sign-up`
- **Help Centre**: `/help` (internal page — `help.opscel.com` was retired; it now redirects here)
- **Status Page**: `https://status.opscel.com`
- **Contact Email**: `hello@opscel.com` (demo requests)
- **Support Email**: `support@opscel.com`
- **Privacy Email**: `privacy@opscel.com`
- **LinkedIn**: `https://www.linkedin.com/company/opscel`

## Common Tasks

### Adding a New Feature Detail Page
1. Create data file in `src/data/featureDetails/` following `IFeatureDetail` interface
2. Export it from `src/data/featureDetails/index.ts`
3. Add its slug to `featureShowcase` in `src/data/featureShowcase.ts`: short name, plan (must match `pricing.ts`), the animated hero mock (`FeatureMock`, example data), optional support-video clips. The build fails without it
4. Add the slug to `featureGroups` (same file): that one list drives the Features menu, `/features` and "Works with". Remove it from `alsoInOpscel` if it was there
5. The dynamic route `src/app/features/[slug]/page.tsx` picks it up automatically via `generateStaticParams`

### Adding a New Documentation Page
1. Create data file in `src/data/docs/` following `IDocGuide` interface
2. Create route at `src/app/docs/<slug>/page.tsx`
3. Uses `DocSidebar` for navigation and `LegalPage`-style layout

### Adding or Updating a Product Video on a Support Page
Read `.claude/skills/support-videos.md` first. Videos are YouTube **Unlisted** (never Private), listed once in `src/data/videos.ts`, and referenced from a doc section by video slug + chapter NAME, never by seconds.

### Blog template and Help centre (design, 2026-12-04)
- Blog posts get their trade (Fire safety / Electrical / Product news / Running the business) from their existing tags via `src/lib/blogTrade.ts`: it drives the chip colour, the index filter, the sidebar pitch and the mid-article card. No new frontmatter needed.
- The mid-article "How contractors do this in Opscel" card goes before a post's third H2 and links to the post's own `cta` feature page; posts with fewer than three H2s don't get one. Guides carry no email capture (SEO_CONTENT_STRATEGY.md): their CTA is the product.
- A post with a matching free PDF shows it at the top: add the pair to `src/lib/blogTemplates.ts`.
- The EICR codes guide has a searchable fault list, `<EicrCodeLookup />`: its codes are in `src/data/eicrCodes.ts` and follow Electrical Safety First's Best Practice Guide 4. Check a new issue of that guide before changing one, and update the "36" in the two EICR posts if the count changes.
- The EIC / EICR / Minor Works guide has a certificate picker, `<CertificatePicker />`: its rules and sources are in `src/lib/certificatePicker.ts`. Keep it in step with the guide's tables.
- `/docs` lists every support video automatically from the guides (`src/lib/docsVideos.ts`): add a `clip()` to a guide and it appears in "Watch how it works".
- Tailwind scans `src/lib` too, so class names kept in lib maps (like `TRADE_CHIP`) are generated.

### Free templates and software landing pages
- `/templates/<slug>`: add the entry to `src/data/templates.ts` and the PDF to `scripts/build-templates.py` (own layouts only, never a copy of a BSI or IET model form), then run the script. Ungated.
- `/templates/fire-alarm-zone-plan` also has a drawing tool (`tool: 'zone-plan'` in its entry): the rules are in `src/lib/zonePlan.ts`, the screen and print sheets in `src/components/tools/ZonePlanMaker.tsx`. Plans stay in the visitor's browser.
- Sample certificates in `public/samples/` are rendered by the app's own PDF code with example data. Don't publish the BS 5839-1 ones: they print BSI's model wording.
- Retest reminders: only the fire risk assessment report sets a due date in the app (`reviewDateField`), so only it triggers the 30-day email and Certificates Due (checked in app code 2026-12-25). For everything else say "service contract creates the next draft job", until the app sets dates for other types.
- What the certificate checks really block or only flag is set in the app (`preIssueValidation` rules: `error` blocks, `warning` flags). Check there before writing "can't be issued".
- Software pages (`/fire-alarm-certificate-software`, `/fire-extinguisher-service-software` and the two `/job-management-software-*` pages) share `SoftwarePage.tsx`; their copy is in `src/data/softwarePages.ts`. Product claims must already be true on a feature page, and no unsourced figures.

### Free tools (`/tools/<slug>`)
- `/tools/fire-alarm-false-alarm-rate-calculator`: the rules are in `src/lib/falseAlarmRate.ts` (BS 5839-1:2025 clause 31 and Annex F). Add new tools to `sitemap.ts` by hand.
- `/tools/fire-alarm-category-finder`: the rules are in `src/lib/fireAlarmCategory.ts` (BS 5839-1:2025 clauses 4 and 7, Annex A). It gives the typical category and always says who confirms it; the page's own building table must match the rules.

### British Standards (this repo is public)
- Never commit a British Standard, pages from one or passages copied from one, and never put one behind a public chat or search. BSI's licence is for one named user and internal use.
- Do use the standard to check our own facts, then write them in our own words with the clause number.

### Comparison pages (`/compare`)
- Copy and sources live in `src/data/comparisons.ts`; Opscel's own prices are worked out from `pricing.ts`.
- UK advertising rules apply when we name a competitor: every fact comes from their own public site and is linked on the page, write "we couldn't find it" rather than "they don't have it", and say where they are cheaper or better. No competitor logos.
- Re-read their pages and update `checked` at least every three months, and whenever our prices or plans change.

### Adding a New Legal Page
1. Create route at `src/app/<slug>/page.tsx`
2. Use `LegalPage` wrapper component for consistent layout with `PageHeader`

### Adding a New Feature/Benefit (homepage)
1. Add entry to `src/data/benefits.tsx` following `IBenefit` interface
2. Add corresponding mockup image to `public/images/`

### Trial and demo buttons (conversion rules)
- Use `TrialButton` / `DemoButton` / `CtaPair` from `src/components/CtaButtons.tsx`. Rule: **"Start free trial" is always yellow and first; "Book a demo" is always an outline and second**, with `trialReassurance` (`src/data/cta.ts`) under them.
- All links come from `ctaLinks` in `src/data/cta.ts`. Demo buttons go to **`/demo`** (our page with the embedded Google scheduler), never straight to Google Calendar.
- Every trial/demo click is tracked automatically as `cta_click { cta, placement, page }` by `CtaTracker` (Vercel Analytics + GA when consented). Name a new placement with `data-cta="…"` on the link or `data-cta-placement="…"` on a wrapper.
- `StickyCta` (phones only) hides whenever any `main [data-cta]` / `[data-cta-placement]` is on screen; pages listed in its `HIDDEN_ON` never show it.
- Customer quotes: `src/data/testimonials.ts`, real and approved only. The homepage proof band and the footer link appear once it has an entry.
- Customer logos: `src/data/customers.ts`; make each with `npx tsx scripts/customer-logo.ts <image> <slug>` (flat white + grey versions). The "Trusted by" strip appears once `MIN_LOGOS` have one.
- The 2-minute sales video sits behind `DemoVideoGate` (sector → email → play). Videos per sector live in `src/data/demoVideos.ts` (not the support registry); leads go to `/api/lead` and are emailed via `src/lib/sendTeamEmail.ts`.

### Modifying Navigation
- Edit `src/data/menuItems.ts` for nav items. The Features menu is built from `featureGroups` in `src/data/featureShowcase.ts`
- Edit `src/components/Header.tsx` for CTA buttons

### Updating Pricing
- Edit `src/data/pricing.ts` (follows `IPricing` interface; `PROMO_DISCOUNT`, `PROMO_MONTHS` and `MOST_POPULAR_TIER` drive the promo prices, savings and badge in `PricingPlans.tsx`)

### Adding Testimonials
- Edit `src/data/testimonials.ts` (follows `ITestimonial` interface)
- Add avatar images to `public/images/`

### Changing Site Metadata
- Edit `src/data/siteDetails.ts` for title, description, URLs, GA ID
- OpenGraph/Twitter card metadata configured in `src/app/layout.tsx`

### Updating Company/Legal Info
- Edit `src/data/companyDetails.ts` - single source of truth for registered name, Companies House number, compliance info, about text, etc.
- See `SITE_CONTENT_TO_UPDATE.md` for pending placeholder values

## Code Quality

### ESLint
- Extends `next/core-web-vitals` and `next/typescript`
- Run `npm run lint` before committing

### TypeScript
- Strict mode enabled
- All content data must have proper type definitions
- Interfaces prefixed with `I` (e.g., `IMenuItem`, `IBenefit`, `IFeatureDetail`)

### Accessibility
- Semantic HTML (nav, main, article, footer, heading hierarchy)
- ARIA attributes on interactive elements
- Screen reader text via `sr-only` class
- `prefers-reduced-motion` respected in canvas animations
- 44px minimum touch targets on mobile
- Status colors standardized (green/amber/red)

## Notes for AI Assistants

1. **Content changes**: Most copy/text changes should be made in `src/data/` files
2. **Multi-page site**: Homepage plus features, docs, legal, about, contact, support pages
3. **Almost no backend**: Static marketing site, except `src/app/api/contact/route.ts` (contact form → email via Resend; needs `RESEND_API_KEY`, optional `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL` on Vercel; without the key the form offers a direct email link instead). Signup lives at `app.opscel.com`
4. **Images**: Use `.webp` format, place in `public/images/`
5. **Responsive design**: Always test with mobile breakpoints in mind
6. **Brand colors**: Use semantic tokens, never hardcode hex values
7. **Company source of truth**: `src/data/companyDetails.ts` for all legal/compliance info
8. **Feature pages**: Dynamic `[slug]` routing - just add a data file to create a new page
9. **Icons**: Use SVG sprite (`/icons/features-sprite.svg`) for feature icons, react-icons for UI
10. **Related repo**: Main application at `github.com/animeshatgoodtill/opscel-starter-kit`
11. **Deployment**: Vercel auto-deploys from GitHub - no config file needed
12. **See also**: `.claude/skills/` for design system and workflow guidance
13. **Blog and SEO content**: read `SEO_CONTENT_STRATEGY.md` before any blog, guide, template or SEO page work. Claude Code does **not** write or rewrite page prose. Prose arrives as an approved handoff from Claude in chat; Claude Code does the repo side (frontmatter, slug, links, assets, build). Hero illustrations follow the strategy's illustration checklist.
14. **Product videos on support pages**: `.claude/skills/support-videos.md` (owner decision 2026-10-14). Revising a support article? Check its table of which video chapter fits which section.
