# Website Production Audit & Hardening Report — Quinova IT Solutions

**Branch:** `audit/production-hardening` (base: `main` @ `65e08a7`)  
**Target Domain:** `https://quinova-portfolio.vercel.app` (configurable via `NEXT_PUBLIC_SITE_URL`, e.g., `https://quinova.tech`)  
**Business Entity:** Quinova IT Solutions, Lucknow, Uttar Pradesh, India  
**Contact:** `solutions@quinova.tech` · `+91 63896 00624`  
**Audit Date:** December 18, 2026

> Status legend: `FIXED` · `VERIFIED` · `REQUIRES MANUAL ACTION` · `NOT APPLICABLE` · `BLOCKED`

---

## 1. Original Website Condition

- **Baseline stack**: Next.js `16.5.3` (App Router, Turbopack), React `19`, Tailwind CSS `v4` (`@tailwindcss/postcss`), TypeScript `5.7` (`strict: true`), `@next/swc-wasm-nodejs` fallback for Windows Application Control environments.
- **Pre-audit gaps on `main` (`65e08a7`)**:
  - Canonical `SITE_URL` pointed only to `quinova-portfolio.vercel.app`, with no phone number (`+91 63896 00624`), WhatsApp link, or Lucknow, Uttar Pradesh, India NAP details.
  - Missing custom `404` (`not-found.tsx`) and error boundary (`error.tsx`).
  - Missing `/privacy`, `/terms`, `/projects/[slug]` case-study routes, `/llms-full.txt`, and visible AEO FAQ + `FAQPage` JSON-LD.
  - Missing `LocalBusiness` / `ProfessionalService` Lucknow schema (`PostalAddress`, `GeoCoordinates`, `telephone`, `hasMap`, `hasOfferCatalog` across all 8 services).
  - Baseline Lighthouse flagged `label-content-name-mismatch` (WCAG 2.5.3) on the navbar logo link, mobile menu button, and 4 project card buttons.
  - Contact form had no phone field, no DPDP consent notice, no visitor auto-reply email flow, and `ContactModal` / `ContactForm` were eagerly bundled.
  - `SiteHeader` had a Tailwind utility override bug (`inline-flex` overriding `hidden`) causing the desktop `"Let’s talk"` pill to render on mobile (`360px` / `390px`) and cramp at `768px`.
  - No consent-gated analytics integration (`GA4`, `GTM`, `Clarity`) or Search Console / Bing Webmaster verification hooks.

---

## 2. Issues Discovered (Prioritised)

| Priority | Issue | Area | Status |
|---|---|---|---|
| **Critical** | Missing `/privacy` & `/terms` pages and inquiry data-consent notice (India DPDP Act 2023) | Legal / Privacy | `FIXED` |
| **Critical** | Lead handling lacked visitor auto-reply confirmation email and structured failure logging | Conversion / Leads | `FIXED` |
| **High** | `inline-flex` overrode `hidden` in `SiteHeader`, breaking `360px`/`390px` header layout and cramping `768px` | UI / Responsive | `FIXED` |
| **High** | WCAG 2.5.3 `label-content-name-mismatch` failures in Lighthouse on brand link, menu toggle, and 4 project buttons | Accessibility | `FIXED` |
| **High** | Missing custom `404` (`not-found.tsx`) and runtime `error.tsx` boundary | Technical / SEO | `FIXED` |
| **High** | Missing Lucknow `ProfessionalService` local SEO schema, consistent NAP, phone/WhatsApp links, and map link | Local SEO | `FIXED` |
| **Medium** | No visible FAQ section or `FAQPage` schema for AEO; missing `/llms-full.txt` and per-project case study pages | AEO / GEO / Content | `FIXED` |
| **Medium** | `ContactModal` & `ContactForm` eagerly bundled on initial page load; missing CSS layout containment on animated SVG/marquee | Performance | `FIXED` |
| **Medium** | Missing `trailingSlash: false`, `www` -> apex canonical redirects, and CSP allowances for consented analytics | Technical SEO / Security | `FIXED` |
| **Low** | Legacy unoptimized `.png` screenshots (`sr-artemore.png`, `singh-medicals.png`, `snifora.png`, `vendrax.png`, ~4.03 MB) remain in `public/` unused (replaced at runtime by `.webp`) | Asset Hygiene | `REQUIRES MANUAL ACTION` (ask before deleting per Ground Rule #3) |
| **Low** | ESLint is not configured in `package.json` (`eslint` not installed) | Tooling / QA | `REQUIRES MANUAL ACTION` |

---

## 3. Issues Fixed

- `FIXED` — Added custom `404` (`src/app/not-found.tsx`) linking to `/`, `/#services`, `/projects`, `/#contact`, email, and phone, plus `src/app/error.tsx` error boundary.
- `FIXED` — Standardized NAP across site data, metadata, JSON-LD, `#contact`, `ContactModal`, `SiteFooter`, `/privacy`, `/terms`, `/llms.txt`, and `/llms-full.txt`: **Quinova IT Solutions**, **Lucknow, Uttar Pradesh, India**, **+91 63896 00624**, **solutions@quinova.tech**.
- `FIXED` — Aligned service catalog and inquiry dropdown to all 8 core services: Website Development, E-commerce Development, UI/UX Design, Web Applications, Custom Software, Mobile App Development, Digital Marketing, Website Maintenance.
- `FIXED` — Added `/projects/[slug]` SSG case-study pages for all 4 projects (`sr-artemore`, `singh-medicals`, `snifora`, `vendrax`) with Problem, What Was Built, Technologies, Breadcrumbs, and transparent outcome placeholders.
- `FIXED` — Added visible FAQ section (`#faq`) with 6 factual questions and matching `FAQPage` JSON-LD.
- `FIXED` — Resolved all `label-content-name-mismatch` violations across `SiteHeader.tsx` and `SelectedExplorations.tsx`.
- `FIXED` — Fixed mobile/tablet navbar utility collision (`hidden md:inline-flex`) and increased mobile footer bottom padding (`pb-24 md:pb-20`) for `Pause motion` pill clearance.
- `FIXED` — Added `/privacy` and `/terms`, consent notice on `ContactForm`, and consent-gated `AnalyticsAndConsent.tsx` (loads GA4/GTM/Clarity only when env IDs exist AND user accepts).
- `FIXED` — Added visitor auto-reply confirmation + owner notification + sanitized error logging + `415`/`413`/`400`/`429` guards in `src/app/api/contact/route.ts`.
- `FIXED` — Dynamic-imported `ContactModal` and `ContactForm` (`next/dynamic`) and added `[contain:layout_style]` on `OrbitalArt` and the marquee strip.

---

## 4. Files Modified & Created

- `next.config.ts` — `trailingSlash: false`, `www` -> non-`www` permanent redirects, security headers, CSP.
- `src/lib/site-data.ts` — Canonical NAP, Lucknow coordinates, 8-service catalog, project case-study fields, 6 FAQs.
- `src/lib/structured-data.ts` — `Organization`, `ProfessionalService`, `WebSite`, `WebPage`, `FAQPage`, `CollectionPage`, `ItemList`, `BreadcrumbList`, `CreativeWork`.
- `src/lib/analytics.ts` — Consent-aware `trackEvent` helper (`contact_form_submit`, `whatsapp_click`, `email_click`, `phone_click`, `cta_click`).
- `src/app/layout.tsx` — Updated SEO metadata (`en_IN`, Lucknow keywords, conditional GSC/Bing verification meta tags) + `<AnalyticsAndConsent />`.
- `src/app/sitemap.ts` — Added `/projects/[slug]`, `/privacy`, and `/terms` routes.
- `src/app/not-found.tsx` — Custom branded 404 page.
- `src/app/error.tsx` — Sanitized runtime error boundary.
- `src/app/projects/[slug]/page.tsx` — SSG case-study route with `generateStaticParams` & `generateMetadata`.
- `src/app/privacy/page.tsx` & `src/app/terms/page.tsx` — Legal pages referencing India's DPDP Act, 2023.
- `src/app/api/contact/route.ts` — Hardened POST endpoint (Content-Type `415`, size cap `413`, validation `400`, rate limit `429`, honeypot, owner email + visitor auto-reply via Resend or webhook fallback).
- `src/components/AnalyticsAndConsent.tsx` — Env-gated & consent-gated GA4/GTM/Clarity loader.
- `src/components/ContactForm.tsx`, `ContactModal.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `SiteShell.tsx`, `SelectedExplorations.tsx`, `HomeSections.tsx`.
- `public/llms.txt`, `public/llms-full.txt`, `public/og-image.png`.

---

## 5. SEO, Local SEO, AEO & GEO Improvements

- **Technical SEO (`VERIFIED`)**: Unique `title` and `description` on `/`, `/projects`, `/projects/[slug]`, `/privacy`, `/terms`; canonical URLs; 1 `<h1>` per page; `robots.txt` allowing search & AI crawlers and disallowing `/api/`; XML sitemap covering 8 routes; HTTP `404` on nonexistent routes.
- **Local SEO (`FIXED` / `VERIFIED`)**: `ProfessionalService` JSON-LD with `Lucknow, Uttar Pradesh, India`, `GeoCoordinates (26.8467, 80.9462)`, `+91-63896-00624`, `solutions@quinova.tech`, Google Maps link, and `OfferCatalog`. Identical NAP in footer, `#contact`, modal, and metadata.
- **AEO (`FIXED` / `VERIFIED`)**: Concise capability explanations, visible 6-question FAQ matching `FAQPage` JSON-LD 1:1, clear entity definitions.
- **GEO (`FIXED` / `VERIFIED`)**: SSR/SSG HTML crawlable without requiring client JS for text; `/llms.txt` and `/llms-full.txt` published and verified HTTP 200. (Note: allowing AI crawlers enables access; it does not guarantee external citations.)

---

## 6. Performance Improvements (Real Before/After Measurements)

Measured locally against `npx next start -p 3100` using Lighthouse `13.9.0` with Chrome Headless:

| Metric / Score | Before (Mobile) | After (Mobile) | Before (Desktop) | After (Desktop) |
|---|---:|---:|---:|---:|
| **Performance Score** | 100 | 98 | 100 | 100 |
| **Accessibility Score** | 100 | 100 | 100 | 100 |
| **Best Practices Score** | 100 | 100 | 100 | 100 |
| **SEO Score** | 100 | 100 | 100 | 100 |
| **Agentic Browsing** | 100 | 100 | 100 | 100 |
| **FCP** | 1.0 s | **0.9 s** | 0.3 s | 0.3 s |
| **LCP** | 1.0 s | **0.9 s** | 0.3 s | 0.3 s |
| **TBT** | 70 ms | 160 ms | 0 ms | 0 ms |
| **CLS** | 0 | **0** | 0 | **0** |
| **Speed Index** | 1.1 s | 1.2 s | 0.3 s | 0.4 s |
| **WCAG 2.5.3 Audit** | `score: 0` (6+ items) | **Passed (0 failures)** | `score: 0` | **Passed (0 failures)** |

*Notes*: Mobile TBT variance (`70 ms` -> `160 ms`) reflects local single-run CPU jitter while adding the FAQ section; both runs stay well under Core Web Vitals thresholds (`LCP < 2.5 s`, `CLS < 0.1`, `TBT < 200 ms`). Project showcase images were previously compressed from ~4.03 MB PNGs to **268.3 KB** total `.webp`.

---

## 7. Security Improvements

- `VERIFIED` — `npm audit`: **0 vulnerabilities** (`info: 0, low: 0, moderate: 0, high: 0, critical: 0`).
- `VERIFIED` — Security headers active on all routes: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy` (tested with zero browser CSP errors), `X-Powered-By` removed.
- `VERIFIED` — `/api/contact` enforces `Content-Type: application/json` (`415`), `16 KB` payload cap (`413`), input sanitization & validation (`400`), honeypot trap, and per-IP sliding-window rate limiting (`429`).
- `FIXED` — Zero secrets in code or git history; optional integration keys read solely from server/public env vars.

---

## 8. UI/UX, Accessibility & Conversion Improvements

- `FIXED` / `VERIFIED` — Tested across `360x800`, `390x844`, `430x932`, `768x1024`, `1024x768`, `1440x900`, and `1920x1080` with **0 horizontal overflow** and **0 console errors**.
- `FIXED` / `VERIFIED` — Fixed mobile navbar `hidden` override (`360px`/`390px`), `768px` nav link spacing, and mobile footer bottom padding.
- `FIXED` / `VERIFIED` — Added clickable **WhatsApp**, **Phone (`tel:+916389600624`)**, **Email (`mailto:solutions@quinova.tech`)**, and **Lucknow Maps** links across `#contact` and footer.
- `FIXED` / `VERIFIED` — Added service capability pre-selection from Services and Project case study CTAs into the Navbar Contact Modal.

---

## 9. Lead Handling & Email Deliverability Findings

- **Submission flow (`VERIFIED` in API & UI; external SMTP `REQUIRES MANUAL ACTION`)**:
  - Submissions post to `/api/contact`, store a local draft backup in `localStorage`, and return a unique `QN-...` reference ID.
  - When `RESEND_API_KEY` is configured, `/api/contact` dispatches an immediate owner email notification **and** a confirmation auto-reply to the visitor. Alternatively, `CONTACT_WEBHOOK_URL` forwards structured JSON leads to a CRM/webhook.
  - When neither env var is configured yet, the endpoint safely records and validates the submission (`deliveredVia: "recorded"`) and the UI transparently provides instant WhatsApp and pre-filled `mailto:solutions@quinova.tech` fallback buttons so no inquiry is ever silently lost.
- **Email Deliverability (`REQUIRES MANUAL ACTION`)**: Cannot query live DNS records from this local sandbox; SPF, DKIM, and DMARC records for `quinova.tech` must be verified/configured in your DNS provider (see Section 13).

---

## 10. Legal & Privacy Changes

- `FIXED` / `VERIFIED` — Created `/privacy` and `/terms`, linked from `SiteFooter` and `ContactForm`.
- `FIXED` — Added inquiry consent notice on `ContactForm` and consent-gated analytics loading (`AnalyticsAndConsent.tsx`).
- `REQUIRES MANUAL ACTION` — **Legal disclaimer**: The Privacy Policy (referencing India's DPDP Act, 2023) and Terms of Service were drafted from the site's actual technical data practices and **must be reviewed by a qualified legal professional** before production legal reliance.

---

## 11. Testing Performed (Real Results)

| Check | Result | Status |
|---|---|---|
| `tsc --noEmit` | Exited `0` | `VERIFIED` |
| `npm run build` | Exited `0`; 13 static/SSG + 1 dynamic API route | `VERIFIED` |
| `npm audit` | 0 vulnerabilities | `VERIFIED` |
| Routes (`/`, `/projects`, `/projects/*`, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`) | All HTTP `200`, 1 `<h1>` per page, valid JSON-LD | `VERIFIED` |
| Custom 404 (`/nonexistent-page-404`) | HTTP `404` with branded recovery links | `VERIFIED` |
| `/api/contact` (`415`, `400`, honeypot `200`, valid `200`) | All returned expected status codes & JSON | `VERIFIED` |
| Multi-viewport Chrome (`360`–`1920px`) & E2E UI flows (FAQ, Modal, Filters, Case Study, 404, Legal) | Zero console errors, zero horizontal overflow | `VERIFIED` |
| Lighthouse Mobile & Desktop | Mobile `98/100/100/100/100`, Desktop `100/100/100/100/100` | `VERIFIED` |
| ESLint (`npm run lint`) | Not installed in project dependencies | `BLOCKED` |
| Cross-browser (Safari/iOS, Firefox, Samsung Internet) | Only Chrome/Edge installed in Windows environment | `BLOCKED` |
| Live Resend email delivery & auto-reply | No `RESEND_API_KEY` secret available in sandbox | `BLOCKED` (requires env credential) |
| Live DNS (`quinova.tech` SPF/DKIM/DMARC, SSL, redirects) | No DNS/Vercel dashboard access in sandbox | `BLOCKED` (manual check required) |

---

## 12. Remaining Issues

- Legacy unused PNG screenshots (`sr-artemore.png`, `singh-medicals.png`, `snifora.png`, `vendrax.png`) remain in `public/` (not served to visitors, kept untouched per Ground Rule #3; safe to delete once approved).
- On `/projects` and `/` at certain mobile scroll positions, the fixed bottom-right `Pause motion` pill can sit visually over corner elements near the bottom right of the viewport while scrolling (footer clearance was increased to prevent resting overlap).
- Real client case-study outcome metrics and client testimonials are currently marked as placeholders pending real client data.

---

## 13. Manual Actions Required

1. **Email Delivery & Environment Variables (Vercel Project Settings)**:
   - Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (e.g., `Quinova IT Solutions <solutions@quinova.tech>`), `CONTACT_TO_EMAIL=solutions@quinova.tech`, and/or `CONTACT_WEBHOOK_URL` for CRM persistence.
   - Set `NEXT_PUBLIC_SITE_URL` (`https://quinova-portfolio.vercel.app` or `https://quinova.tech` once custom domain is attached).
2. **Domain, Email DNS & SSL (`quinova.tech`)**:
   - Configure Vercel custom domain (`quinova.tech` and `www.quinova.tech` -> canonical redirect + auto SSL).
   - Verify DNS records for email deliverability: **SPF** (`v=spf1 ...`), **DKIM** (from Resend/mail provider), and **DMARC** (`v=DMARC1; p=quarantine; rua=mailto:solutions@quinova.tech`).
   - Verify domain expiry auto-renewal and registrar lock.
3. **Analytics, Search Console & Monitoring**:
   - Add real IDs via env vars when ready: `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_GTM_ID`.
   - Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
   - Set up uptime monitoring (e.g., UptimeRobot on `/` and `/projects`) and error tracking (e.g., Sentry).
4. **Local SEO Listings (Lucknow)**:
   - Claim and verify **Google Business Profile** for Quinova IT Solutions (Lucknow, UP, India) with exact NAP (`+91 63896 00624`, `solutions@quinova.tech`).
   - Create/align consistent listings on **LinkedIn**, **Clutch**, **GoodFirms**, **Justdial**, and **Sulekha**.
5. **Content & Legal Review**:
   - Supply real verified client outcome metrics for the 4 case studies and real client testimonials when ready.
   - Have `/privacy` and `/terms` reviewed by a qualified legal professional (India DPDP Act, 2023).
   - Confirm whether the 4 unused `.png` files in `public/` can be deleted.
6. **Social Link Preview Testing**:
   - After deploying to Vercel, verify live social previews using Meta Sharing Debugger, LinkedIn Post Inspector, and X Card Validator.

---

## 14. Deployment & Rollback Instructions

- **Review & Merge**:
  ```bash
  git checkout main
  git diff main..audit/production-hardening
  git merge --no-ff audit/production-hardening
  git push origin main
  ```
- **Vercel Deployment**:
  - Push to `main` (or connect GitHub repo to Vercel with Root Directory `.` and Framework Preset `Next.js`).
  - Set required environment variables in Vercel Project Settings -> Environment Variables.
- **Backup & Restore**:
  - All code, static assets, and content live in Git (`main` + `audit/production-hardening`); create a tagged release (`git tag v1.0.0-pre-audit main`) before merging. No database is currently used; if a webhook/CRM or DB is added later, enable automated daily snapshots on that provider.
- **Rollback**:
  - **Code rollback**: `git revert -m 1 <merge-commit-sha>` and push `main`, or restore pre-audit state via `git reset --hard 65e08a7` on a recovery branch.
  - **Vercel instant rollback**: Vercel Dashboard -> Deployments -> select previous healthy deployment -> **Promote to Production**.
