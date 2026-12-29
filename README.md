# Seven Oak Prestige

UK company formation, London address services, and international founder advisory built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **Sanity CMS**.

## Quick Start

```bash
npm install
cp .env.example .env   # fill in your keys below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js dev server |
| `npm run build` | Create a production build (requires network for Google Fonts) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run strict TypeScript type checks |

## Environment Variables

Configure these keys in `.env` (never commit secrets):

| Variable | Purpose |
| --- | --- |
| `API_KEY` | Companies House REST API key (used by `/api/check-company`) |
| `ZOHO_SMTP_HOST` / `ZOHO_SMTP_USER` / `ZOHO_SMTP_PASS` | Zoho SMTP credentials for contact form notifications & auto-replies |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` | Sanity CMS project & dataset for `/blog` and Studio |
| `SANITY_REVALIDATE_SECRET` | Secret for `/api/revalidate` Sanity webhook cache invalidation |
| `NEXT_PUBLIC_TAWK_PROPERTY_ID` / `NEXT_PUBLIC_TAWK_WIDGET_ID` | Tawk.to live chat widget (loaded only after cookie consent) |
| `NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID` | Optional Google Tag Manager ID |

## Design System

This project follows the **Seven Oak 2027 Design System** (`AGENTS.md` and `.agents/rules/design-system.md`):

- **Tokens:** `src/app/globals.css`, `tailwind.config.ts`, `src/lib/fonts.ts`
- **UI Primitives:** `src/components/ui/*` (`shadcn/ui`)
- **Layout Primitives:** `src/components/ds/index.tsx` (`Section`, `Container`, `Heading`, `Text`, `SectionHeader`, `BrandLogo`, `BrandIcon`, `Metric`)
- **Live Showcase:** `/design-system`
- **Typography:** `Playfair` (headings), `Poppins` (body & UI), `Red Hat Mono` (`tabular-nums` prices/metrics)

## Key Shared Components & Utilities

| Path | What it does |
| --- | --- |
| `src/lib/company-name-match.ts` | Shared Companies House **"same as"** matcher (strips UK suffixes, normalizes `&` ↔ `and`, acronym/number variations, Levenshtein similarity, ignores dissolved/closed companies) |
| `src/app/api/check-company/route.ts` | Proxy route to Companies House search API (forwards `restrictions`, `search_type`, `items_per_page=20`) |
| `src/components/PageBreadcrumb.tsx` | `shadcn/ui` breadcrumb wrapper with automatic `BreadcrumbList` JSON-LD schema |
| `src/components/home/OakConfiguratorSection.tsx` | Homepage interactive package & company name configurator |
| `src/components/home/OakRings3D.tsx` | Interactive Growth Readiness Trajectory (`Starter` / `Prestige` / `Elite`, `44%` → `67%` → `100%`) |
| `src/components/home/ReviewsAndFactsSection.tsx` | Shared Google reviews carousel used across landing & service pages |
| `src/components/home/RelatedGuidesSection.tsx` | Reusable editorial guides carousel wired into homepage, Non-Residents, India, France, Germany, and Iraq pages |
| `src/components/home/FatfNotice.tsx` | LLP FATF eligibility notice with toggleable country list and official FATF link |
| `src/components/TawkChat.tsx` | Consent-gated Tawk.to live chat loader |

## Content & Automation

- **Blog:** Managed in Sanity CMS (`src/sanity/`). Featured posts and article pages live in `src/app/blog/`.
- **SEO & AI Discovery:** `src/app/sitemap.ts` (EN/FR alternates) and `public/llms.txt`.
- **Browser & Workflow Automation:** See [`AUTOMATION_GUIDE.md`](./AUTOMATION_GUIDE.md) for Google products and services you can use to automate dashboard edits, testing, and site operations.
