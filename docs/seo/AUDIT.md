# MailMyCertificate — Phase 1 SEO / AEO / GEO Audit

- **Audit date:** 2026-11-20
- **Scope:** Read-only. No application code was changed for this audit.
- **Method:** Read the source of `main` (including the uncommitted working tree). Ran a production build, a typecheck and ESLint locally. Fetched all 22 sitemap URLs plus app and junk routes from production (`https://mailmycertificate.tech`). Ran Lighthouse 13.6 (mobile + desktop) against production. Ran a parallel link check on every `href` found on those pages.
- **Why production HTML and not the local build:** `.env.local` sets `APP_URL=http://localhost:3000`, so locally built canonicals point at localhost. Rendered-HTML checks therefore used the live site, fetched with a Googlebot user-agent. That shows exactly what crawlers receive without running JS.

Severity scale: **Critical** means it damages ranking, trust or legal standing now. **High** means a clear, measurable loss. **Med** is worth fixing in this program. **Low** is polish.

---

## 0. Executive summary

The technical base is better than the brief assumed:

- Every page scores 100 on Lighthouse performance, mobile and desktop.
- Every page is server-rendered.
- Canonicals are self-referencing and apex.
- JSON-LD is present on every page.
- Junk URLs already return real 404s.
- `/tool`, `/settings` and `/email` are already `noindex` and left out of the sitemap.
- robots.txt already allows the AI crawlers.

The biggest problems are **truthfulness** and **host consolidation**, not raw technical SEO:

1. **Critical: privacy copy contradicts the code in about 20 places, and the schema `featureList` repeats the false claims.** The code shows:
   - Gmail sending routes recipient email, subject, body and the PDF through the Flask API.
   - Sheets import is fetched by the server.
   - The analytics DB stores the **sender's raw Gmail address**.
   - The opt-in verification registry stores **recipient names** and serves them publicly by ID.

   The privacy policy does not mention the verification registry at all.
2. **Critical: "unlimited / no cap / 1,000 / 5,000 attendees" claims ignore a hard 400-row-per-batch limit.** The limit is enforced in `csvService.ts`, `UploadCSV.tsx` and the `/api/sheets/import` handler. One blog post's H1 is "…to 500+ Participants in Minutes".
3. **Critical: `www.mailmycertificate.tech` returns 200 instead of a 301 to the apex.** Its canonical does point to the apex, but Search Console still splits impressions across both hosts.
4. **High: `/certificate/[id]` (public verification pages) has no metadata.** It inherits the homepage canonical and title, is indexable, returns 200 for IDs that don't exist (a soft 404), and can show recipient names.
5. **High: production's `/api/analytics/event` returns 404.** Server-side funnel analytics are not recording frontend events. Your uncommitted `api/index.py` change, which adds alias routes, looks like the fix in progress.
6. **High: GA4 is loaded twice**, once by direct `gtag.js` and once by GTM's GA4 tag. Every event is also pushed to the dataLayer *and* sent with `gtag('event')`. This is a likely source of double counting and the duplicate page titles in GA.
7. **High: the homepage H1 ("Create and send certificates in batches.") does not contain the primary keyword.** "bulk certificate generator" gets 991 impressions at position 10.6.
8. **High: blog posts are cut off from the site.** They have no nav or footer, no `BlogPosting` schema, no breadcrumbs, 2–7 internal links each, and the `/blog` index has 122 words. `/blog/how-to-make-certificates-for-events` has one inbound link.
9. **Med: a `pdf-lib`/`fontkit` chunk loads on every marketing page.** It is 1.1 MB raw, about 420 KB transferred, and comes from viewport prefetch of the `/tool` nav link. It doesn't hurt LCP, but every visitor pays for it in mobile data. That matters because India is about 55% of traffic.
10. **Med: `<meta name="keywords">` is on every page.** Five meta descriptions exceed 160 characters. Homepage H2s render with missing spaces ("Your participant list**is** processed").

---

## 1. Corrections to the brief's assumptions

| Brief said | Actual (verified) | Status |
|---|---|---|
| Next.js, router unknown | **Next.js 16.1.6, App Router, Turbopack, React 19.2 with React Compiler.** Backend is a **Flask app (`api/index.py`)** deployed as a Vercel `experimentalServices` backend on `/api`. Data lives in Postgres (prod) or SQLite (dev). | — |
| JSON-LD not detected | Present on **all** pages: Organization, WebSite, SoftwareApplication, Person, FAQPage, HowTo, BreadcrumbList, WebPage. The problems are scope and accuracy, not absence (see §6). | Partly wrong |
| GTM `<noscript>` iframe leaks as visible text | `<noscript>` is effectively the first child of `<body>` (only Next's empty `<div hidden>` comes before it) and holds an iframe with no text. **Not reproduced.** | Not a bug |
| Sitemap lastmod frozen at July 2026 | Confirmed. Every `lastmod` is 2026-07-27 or 2026-07-31, hand-maintained in `src/data/pageDates.ts`. | Confirmed |
| GitHub links use "MailMyCertificate" (typo) | That **is** the real repo name (`git remote`: `Akshatthakur22/MailMyCertificate`). Links resolve with 200. Renaming the repo is optional; GitHub would redirect. | Not broken |
| "Try sample project" CTA has no href | It is a `<button>` (`SampleProjectLauncher.tsx`) that builds a sample session in IndexedDB and then routes to `/tool`. It works. | Not a bug |
| Junk URLs indexed | All 9 listed URLs already return **404** in production. They will drop out on their own. Optional: 301 the ones that still get impressions. | Mostly done |
| `/tool`, `/settings` noindex | Confirmed `noindex, nofollow`, and left out of the sitemap. `/email` too. | Done |
| Guide title ~72 chars | Now 52 chars ("How to Generate Bulk Certificates from CSV or Sheets"). H1 still lacks the keyword. | Partly fixed |
| FAQ questions are bold text, not headings | **Use-case and /vs pages already use `<h3>` inside `<summary>`.** Only the **homepage** FAQ uses a bare `<summary>`. | Partly true |
| robots allows AI crawlers | Confirmed: GPTBot, OAI-SearchBot, Google-Extended, PerplexityBot, anthropic-ai, ClaudeBot, CCBot, Bingbot, FacebookBot. | Keep |
| `llms.txt` | **Already exists** (`public/llms.txt`) but contains false privacy claims. `/llms-full.txt` returns 404. | Needs rewrite |

---

## 2. Repository map

### 2.1 Stack and hosting
- **Frontend:** Next.js 16.1.6 App Router (`src/app`), Tailwind 4, Zustand + zundo, Dexie (IndexedDB), pdf-lib + fontkit inside a Web Worker pool, JSZip, PapaParse, qrcode/jsbarcode. `exceljs` is a dependency but is **not imported anywhere**.
- **Backend:** Flask in `api/index.py` (1,074 lines) and `api/analytics_db.py`. Routed at `/api` by `vercel.json` `experimentalServices`. In dev, `next.config.ts` rewrites `/api/*` to `localhost:8000`.
- **Hosting:** Vercel. `vercel.json` sets `cleanUrls: true` and `trailingSlash: false`. Trailing-slash URLs 308 to the slashless version, and http 308s to https. Uppercase paths 404.
- **No `middleware.ts` / `proxy.ts`.** No host redirects exist anywhere in code.
- **Analytics:** GTM `GTM-NC668PWC` plus direct GA4 `G-Z9M1R745VG` (both `next/script afterInteractive`), Vercel Analytics, a localStorage "admin" collector, and a server-side analytics DB fed by `/api/analytics/event`.
- **SEO plumbing that already exists:**
  - `src/lib/metadata.ts` → `createPageMetadata()`
  - `src/app/sitemap.ts`, `src/app/robots.ts`
  - `src/lib/structured-data.ts`, `src/components/seo/*`
  - `src/data/pageDates.ts`, `src/data/relatedPages.ts`
  - `src/lib/seo-keywords.ts`
  - `src/config/site.ts` → `getAppUrl()` / `absoluteUrl()`. This is the single `SITE_URL` source.
- **Build health:** `next build` ✅. TypeScript ✅. **ESLint ❌: 73 errors and 14 warnings, all pre-existing** (63 × `react/no-unescaped-entities`, 13 unused vars, 6 `no-explicit-any`, and a few others). There is no `test` npm script. Python tests live in `tests/` (pytest).
- **Hygiene:** `api/__pycache__/*.pyc` files are tracked in git. `src/services/analyticsService.ts.bak` and `src/data/test-file.txt` are tracked. `src/app/admin` and `src/views/admin` are git-ignored but **are deployed** (the build lists `/admin`; it's noindex).

### 2.2 Routes

| Route | Type | Indexable | In sitemap |
|---|---|---|---|
| `/` | marketing (home) | ✅ | ✅ |
| `/guide` | hub/guide | ✅ | ✅ |
| `/google-sheets-certificate-generator`, `/google-forms-to-certificates`, `/send-certificates-gmail-bulk`, `/hackathon-certificate-generator`, `/workshop-certificate-generator`, `/webinar-certificate-generator`, `/certificate-generator-from-excel`, `/canva-certificate-alternative`, `/free-certificate-templates` | use-case | ✅ | ✅ |
| `/vs/certifyem`, `/vs/certifier`, `/vs/canva` | comparison | ✅ | ✅ |
| `/blog`, `/blog/best-free-certificate-generators`, `/blog/how-to-make-certificates-for-events`, `/blog/how-to-send-certificates-to-participants` | blog | ✅ | ✅ |
| `/about`, `/contact`, `/privacy-policy`, `/terms-of-service` | core | ✅ | ✅ |
| `/tool`, `/email`, `/settings` | app | noindex | ❌ (correct) |
| `/admin` | admin | noindex | ❌ |
| `/certificate/[id]` | public verification (dynamic) | **⚠ indexable, canonical = `/`** | ❌ |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` | generated/static | — | — |

---

## 3. Data-flow trace (source of truth for every privacy claim)

| Step | Where it runs | What leaves the browser | Stored server-side? | Code |
|---|---|---|---|---|
| Template upload (PNG/JPG) | Browser | Nothing | No. Kept in IndexedDB (`files` table) | `UploadTemplate.tsx`, `core/db/schema.ts` |
| CSV import | Browser (PapaParse) | Nothing | No. IndexedDB `rows` table. **400-row limit** | `csvService.ts:50`, `UploadCSV.tsx:98,244` |
| Google Sheets import | **Server** fetches `docs.google.com/.../export?format=csv` | Sheet URL goes to our API; **all rows come back through our API** | No DB write. Not logged on success. On error, `print()` writes the exception string to Vercel logs | `api/index.py:990-1063`. The sheet **must be public** ("Anyone with the link"). Same 400-row limit |
| PDF render | Browser, Web Worker pool (pdf-lib + fontkit) | Nothing | No. Certificates go to IndexedDB | `core/worker/*`, `core/engine/pdfRenderer.ts` |
| ZIP download | Browser (JSZip) | Nothing | No | `services/zipService.ts` |
| Public verification (**opt-in**, toggled from a QR field) | **Server** | `recipient_name`, `certificate_title`, `issued_at`, `pdf_hash`, `client_key` | **Yes, permanently** in the `verification_certificates` table. Served publicly at `/certificate/MMC-XXXXXXXXXX` | `useGenerator.ts:153-178`, `api/index.py:545-596`, `analytics_db.py:335-450` |
| Gmail OAuth | Google ↔ our API | Auth code | Tokens are **encrypted inside the Flask signed session cookie** (held by the browser, 1-hour lifetime), not in the DB. **Scopes:** `gmail.send`, `openid`, `userinfo.profile`, `userinfo.email` | `api/index.py:127-232, 637-760` |
| OAuth success | Our API | — | **Yes.** The `sessions` table stores **`user_email` (raw sender Gmail address)** plus a 16-char SHA-256 `user_id`, visitor ID and counters | `api/index.py:722-742`, `analytics_db.py:601-660` |
| Send email | **Server**: multipart POST to `/api/send-email`, then Gmail API | **Recipient email, subject, body and PDF attachment** | Message content is not stored. Analytics events are stored (`email_send_started/completed/failed`, hashed user_id, counters). Exceptions are `print()`ed to logs | `services/emailService.ts:123,166`, `api/index.py:803-975` |
| Frontend analytics | Browser → GA4 (gtag + GTM), Vercel Analytics, `/api/analytics/event`, localStorage | Event names + counts/dimensions (`row_count`, `certificates_count`, `import_source`, template **dimensions**, `visitor_id`). `template_name` is omitted for user uploads | Server: an `events` table with `meta` sanitized against `email/password/token/recipient` keys. **Production endpoint currently 404s** | `lib/analytics/*`, `services/analyticsService.ts`, `api/index.py:487-540`, `analytics_db.py:318-330` |

**No personal data in GA4 event params was found.** `visitor_id` is a random client ID, and `page_location` is the full URL. Because OAuth redirects back to `/email?auth_success=true&csrf_token=…`, the **CSRF token can land in GA `page_location`** if a page view fires before `EmailView.tsx:209` strips it with `history.replaceState`. This is low risk because the token is session-scoped, but it should be stripped before tracking.

### What a truthful privacy statement can say (draft for Phase 4)

> Certificates are generated in your browser, and your template and participant list are saved only in this browser (IndexedDB) until you delete them. Two actions use our server:
>
> - **Importing a Google Sheet:** our server fetches the public sheet and passes the rows straight back to your browser.
> - **Sending by Gmail:** each recipient's address, the message and the PDF pass through our server to Google.
>
> Neither is saved to a database. We do record your connected Gmail address and send counts for usage analytics. If you turn on public verification, the recipient's name and certificate title are stored so the QR link can be checked.

---

## 4. Per-page on-page audit (production HTML)

Legend: T = title length, D = description length, Words = visible body words (approximate). **KW** = `<meta name="keywords">` present (it is on every page). OG image is the shared `/og-image.png` everywhere.

| URL | T | D | H1 | H2/H3 | Words | Int links | JSON-LD (page-specific) | Target query (from GSC) | Problems |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 63 | 154 | "Create and send certificates in batches." | 7/12 | 1156 | 21 | FAQPage, WebPage | bulk certificate generator (991 impr, pos 10.6, 8.5%); bulk certificate generator free | H1 lacks keyword. Title 63 > 60. H2s missing spaces at `<br>` ("list**is**", "public.**Trusted**", "weekends**to**"). FAQ `<summary>` not headings. "Unlimited / No certificate cap" trust tile. No robots meta (fine). Ships the Dexie chunk (SampleProjectLauncher) plus the `/tool` prefetch |
| `/guide` | 52 | 152 | "Create professional certificates in minutes." | 13/44 | 2147 | 23 | HowTo, FAQPage, Breadcrumb | how to generate bulk certificates from CSV; how to send certificates through email in bulk | H1 lacks keyword. "5–30 minutes" (`BeforeYouStart.tsx:18`) vs "5–15 minutes" (`WorkflowOverview.tsx:162`). Only one H2 is numbered ("Step 6: Send Emails"). Heading skip. Claims "100% Private. No data uploaded" (`Step4…:78`), "Never uploaded" (`LocalDataManagementSection.tsx:36,174`), "Join thousands of organizers" (`CTASection.tsx:20`). pos 27.2 / CTR 0.66% |
| `/vs/certifyem` | 50 | 152 | "MailMyCertificate vs Certify'em" | 6/17 | 928 | 22 | HowTo, FAQPage, Breadcrumb | certify'em / certifyem (~3,700 impr, pos 6.4, 0.3%) | Brand-first title buries "Certify'em alternative". Desc claims "no certificate limits, no cloud upload". H2 "No add-on. No limits." Competitor facts unverified. Lowest-CTR, highest-impression page |
| `/google-forms-to-certificates` | 49 | 156 | "Google Forms to Certificates" | 9/15 | 1253 | 22 | HowTo, FAQPage, Breadcrumb | google forms to certificates (4,988 impr, 1.1%) | Table row "No sharing required; stays on your device" (`:139`) sits beside a flow that **requires a public sheet**. Title lacks "free / no add-on" hook |
| `/certificate-generator-from-excel` | **64** | **173** | "Certificate Generator from Excel / CSV" | 6/15 | 1006 | 23 | HowTo, FAQPage, Breadcrumb | generate certificates from csv (478, pos 24.8); e certificate generator from excel (84, pos 4.2) | Title too long and says "from CSV" while the URL says Excel. Desc too long. `.xlsx` is **not** accepted (CSV only, `UploadCSV.tsx:597`); copy handles it honestly ("export as CSV") |
| `/send-certificates-gmail-bulk` | 41 | 156 | "Send Certificates by Gmail in Bulk" | 7/14 | 1090 | 22 | HowTo, FAQPage, Breadcrumb | how to send certificates through email in bulk (pos 4.7, 7.4%) | Good honest limits copy (400 rows, Gmail quota). Title could carry the question intent. Overlaps `/blog/how-to-send-certificates-to-participants` |
| `/webinar-certificate-generator` | 43 | **170** | "Webinar Certificate Generator" | 5/21 | 858 | 22 | HowTo, FAQPage, Breadcrumb | webinar certificate generator (1,939 impr, pos 18.5) | FAQ "50 or 5,000 webinar attendees, the tool handles it" (`webinarPageContent.ts:15`) is **false** with the 400-row cap. Desc too long. Thin vs. competitors at pos 18 |
| `/canva-certificate-alternative` | 58 | 155 | "Canva Certificate Alternative for Bulk Generation" | 8/16 | 1300 | 22 | HowTo, FAQPage, Breadcrumb | canva certificate alternative (1,594, 1.8%) | **Cannibalizes `/vs/canva`** (same intent). Only 7 inbound internal links |
| `/vs/canva` | 55 | **164** | "MailMyCertificate vs Canva" | 6/17 | 1023 | 22 | HowTo, FAQPage, Breadcrumb | canva vs | Overlaps the above. "unlimited, one click" (`canvaComparisonContent.ts:37`). Desc too long |
| `/vs/certifier` | 50 | 150 | "MailMyCertificate vs Certifier" | 9/16 | 1293 | 23 | HowTo, FAQPage, Breadcrumb | certifier alternative | "free, unlimited certificate generation" (`page.tsx:144`). "historically around 250 certificates" needs TODO(owner) verification |
| `/hackathon-certificate-generator` | 45 | 150 | "Hackathon Certificate Generator" | 7/15 | 1083 | 23 | HowTo, FAQPage, Breadcrumb | hackathon certificate generator (pos 3.4, 20.7%); hackathon certificate (608, pos 8.5, 1.2%); free hackathon certificate; hackathon participation certificate | "Unlimited, local" table cell (`:131`), "local and unlimited" (`:205`). No "participation certificate" section |
| `/workshop-certificate-generator` | 44 | **171** | "Workshop Certificate Generator" | 6/21 | 963 | 23 | HowTo, FAQPage, Breadcrumb | workshop certificate (114, pos 2.9, **0.9%**) | "10 or 1,000 workshop attendees" (`workshopPageContent.ts:10`) is false at 400/batch. "no limit on certificates" (`page.tsx:34`). Desc too long. Pos 2.9 with 0.9% CTR means the title/snippet mismatches intent (people probably want templates/FDP certificates) |
| `/google-sheets-certificate-generator` | 42 | 153 | "Google Sheets Certificate Generator" | 7/15 | 1096 | 23 | HowTo, FAQPage, Breadcrumb | google sheets certificate generator | "No sharing required; stays on your device" row (`:193`) is about CSV but ambiguous next to the public-sheet requirement |
| `/free-certificate-templates` | 61 | **170** | "Free Certificate Templates" | 5/14 | 587 | 24 | FAQPage, Breadcrumb | free certificate templates; hackathon certificate template | Title 61. Desc too long. Thin (587 words). Check the templates are real downloads |
| `/blog` | 43 | 151 | "Certificate Tips & Guides" | 4/0 | **122** | **4** | — (global only) | — | **No nav/footer**. Thin index. No breadcrumbs. Not a hub |
| `/blog/best-free-certificate-generators` | 37 | **158** | "Best Free Certificate Generators in 2026 (Comparison)" | 4/10 | 456 | **2** | **no BlogPosting** | best free certificate generator (www URL: 1,144 impr, pos 28.8, 0.44%) | Thin for a "best of". No method notes or competitor facts. "Unlimited free" pro. Heading-order failure. No author box |
| `/blog/how-to-make-certificates-for-events` | 35 | 145 | "How to Make Professional Certificates for Your Events" | 6/4 | 546 | 7 | no BlogPosting | bulk certificate generator for events (387, pos 18) | **1 inbound link (orphan)**. Heading skip |
| `/blog/how-to-send-certificates-to-participants` | 40 | 154 | "How to Send Certificates to **500+** Participants in Minutes" | 5/9 | 502 | 5 | no BlogPosting | send certificates to participants | H1 conflicts with the 400-row batch cap. "500 emails per day" stated as fact (needs TODO verify). "Unlimited sending" is attributed to another option (check context). Overlaps `/send-certificates-gmail-bulk` |
| `/about` | 47 | 140 | "About MailMyCertificate" | 8/14 | 1480 | 22 | FAQPage, Breadcrumb | brand / E-E-A-T | Good. ProfilePage belongs here only |
| `/contact` | 25 | 135 | "Get in Touch" | 4/7 | 653 | 22 | FAQPage, Breadcrumb | — | Heading skip |
| `/privacy-policy` | 34 | 148 | "Certificate generation runs on your device." | 12/25 | 2824 | 21 | Breadcrumb | — | Says "We do not retain participant names… in any permanent database" (`:276`) but the **verification registry does**, and it isn't disclosed. Line 447: "CSV files… never uploaded" is true. Line ~806 correctly discloses the stored sender email |
| `/terms-of-service` | 36 | 159 | "Terms of Service" | 10/4 | 538 | 22 | Breadcrumb | — | No `article:modified_time` |
| `/certificate/[id]` | default | default | (client) | — | — | — | global only | — | **Canonical → `/`, indexable, title = homepage default, 200 for unknown IDs** |

Cross-cutting:

- **Meta keywords** are on all 22 pages. Sources: `layout.tsx:23` (`SEO_KEYWORDS.home` includes "Akshat Thakur") and each `createPageMetadata({ keywords })`.
- **OG image:** one shared `og-image.png` for everything.
- **Duplicate FAQs:** 10 questions repeat across pages (e.g. "Which tool is better for privacy?" ×3, "Is my data uploaded to your servers?" ×2). There are 118 FAQs in total.
- **Inbound links:** most pages get about 18 site-wide inbound links from shared nav, footer and related-pages blocks. Contextual in-body links are sparse.

---

## 5. Technical / rendered-HTML findings

| # | Finding | Evidence | Severity |
|---|---|---|---|
| T1 | `www` host serves 200, no redirect | `curl https://www.mailmycertificate.tech/` → 200; canonical → apex | **Critical** |
| T2 | `/certificate/[id]` inherits root `alternates.canonical: "/"` and default title; indexable; 200 for nonexistent IDs; can show recipient names | `src/app/certificate/[id]/page.tsx` has no `generateMetadata`; root `layout.tsx:69` sets canonical `/` | **High** |
| T3 | Root layout sets `alternates.canonical: "/"`. Any future route that forgets metadata will canonicalize to home | `src/app/layout.tsx:68-70` | Med |
| T4 | Sitemap `lastmod` is hand-maintained and stale (all Jul 27/31). The blog isn't auto-discovered | `src/data/pageDates.ts`, `src/app/sitemap.ts` | Med |
| T5 | `<meta name="keywords">` on every page | `layout.tsx:23`, every `layout.tsx` | Med |
| T6 | Five descriptions > 160 chars (excel 173, workshop 171, webinar 170, templates 170, vs/canva 164); two titles > 60 (excel 64, home 63, templates 61) | §4 | Med |
| T7 | Homepage H2s lose spaces at `<br/>` (bots read "listis", "weekendsto") | `LandingPage.tsx` H2s | Med |
| T8 | GTM `<noscript>` placement | Correct; not a bug | — |
| T9 | Blog section lacks the shared nav/footer, breadcrumbs and BlogPosting schema | `src/app/blog/layout.tsx` returns bare children | High |
| T10 | robots.txt: good. Optional: add explicit `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `Perplexity-User`, `Applebot-Extended` (already covered by `*`) | `src/app/robots.ts` | Low |
| T11 | Service worker pre-caches `/` and `/tool`, plus `/next.svg`, `/globe.svg`, `/window.svg` (template leftovers) | `public/sw.js` | Low |
| T12 | `/admin` is deployed from git-ignored source (noindex) | build output | Low (info) |

---

## 6. Structured data findings

| # | Finding | Location | Severity |
|---|---|---|---|
| S1 | `SoftwareApplication.featureList` contains false claims: "no server uploads", "No participant data collection or storage", "Local-first architecture (data stays on device)", "AI/ML data protection guarantees (2026 compliance)" (vague, unverifiable) | `src/lib/structured-data.ts:136-145` | **Critical** (AI engines quote this) |
| S2 | `WebSite.potentialAction` `SearchAction` → `/guide?q=` but no search exists. (Google also retired the sitelinks search box in Nov 2024) | `structured-data.ts:107-114` | Med |
| S3 | `ProfilePage` and the "Origin Story" `CreativeWork` are emitted **on every page** with `url: /about` | `structured-data.ts:155-175` | Med |
| S4 | Blog posts have no `BlogPosting`/`Article`. `buildArticleJsonLd` exists but is unused, and lacks `@context` and `publisher` | `structured-data.ts:256-286` | High |
| S5 | `/blog` and blog posts have no `BreadcrumbList` | — | Med |
| S6 | `SoftwareApplication.downloadUrl = appUrl` (not a download). No `screenshot` beyond the OG image. No `softwareVersion` | `structured-data.ts:146-148` | Low |
| S7 | Person schema publishes `email: mailto:akshatthakur22@…` site-wide; `sameAs` uses `twitter.com` while links use `x.com` | `structured-data.ts:19-30` | Low (owner decision) |
| S8 | No aggregateRating or reviews anywhere | — | ✅ good |
| S9 | FAQ JSON-LD on the homepage matches the visible `<details>` text | spot-checked | ✅ |

---

## 7. Performance (Lighthouse 13.6, production, simulated throttling)

| Page | Mode | Perf | A11y | SEO | BP | LCP | TBT | CLS | Unused JS |
|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 100 | 85 | 100 | 96 | 1.1 s | 40 ms | 0 | 886 KiB |
| `/` | desktop | 100 | 89 | 100 | 96 | 0.3 s | 0 ms | 0 | 761 KiB |
| `/certificate-generator-from-excel` | mobile | 100 | 88 | 100 | 96 | 0.9 s | 0 ms | 0 | 768 KiB |
| `/certificate-generator-from-excel` | desktop | 100 | 92 | 100 | 96 | 0.3 s | 0 ms | 0 | 173 KiB |
| `/vs/certifyem` | mobile | 100 | 88 | 100 | 96 | 0.9 s | 0 ms | 0 | 769 KiB |
| `/vs/certifyem` | desktop | 100 | 92 | 100 | 96 | 0.3 s | 0 ms | 0 | 769 KiB |
| `/blog/best-free-certificate-generators` | mobile | 100 | 98 | 100 | 96 | 1.0 s | 0 ms | 0 | 172 KiB |
| `/blog/best-free-certificate-generators` | desktop | 100 | 98 | 100 | 96 | 0.3 s | 0 ms | 0 | 171 KiB |

INP can't be measured in a lab run. TBT is 0–40 ms, so INP risk is low.

Findings:

- **P1 (Med): the `/tool` route's PDF engine is downloaded on marketing pages.** Chunk `28e80a817d1acbcb.js` (pdf-lib + fontkit, 1.1 MB raw, about 421 KB transferred) is fetched at low priority after load. Viewport prefetch of `<Link href="/tool">` in the nav and CTAs triggers it. The blog pages have no nav and don't pay it. Fix: `prefetch={false}` on `/tool` links, or prefetch on hover/intent only.
- **P2 (Med):** `gtag.js` is fetched **twice** on `/` (direct plus GTM's GA4 tag, about 200 KB), and `gtm.js` adds about 65 KB. Removing the direct gtag (`GoogleAnalytics.tsx`) after confirming the GTM GA4 config saves about 75–125 KB and fixes double counting (see §9).
- **P3 (Low):** Home ships a Dexie and Zustand chunk (`e65f44c1…js`, 108 KB raw) for `SampleProjectLauncher`. It could be dynamically imported on click.
- **P4 (Low):** "errors-in-console" on every page comes from `POST /api/analytics/event` → **404** (see §9). "valid-source-maps" fails too (cosmetic).

Core Web Vitals are already well within targets. **Phase 2 performance work should be limited to P1, P2 and P3.** The brief's `next/image` / `next/font` work isn't needed: `next/font` is already used and the site has almost no raster images.

---

## 8. Accessibility (Lighthouse + markup)

| # | Issue | Where | Severity |
|---|---|---|---|
| A1 | Color contrast: 2 `<p>` elements fail | home, use-case and vs pages | Med |
| A2 | Icon-only link with no accessible name (mobile nav or footer GitHub icon) | home, use-case and vs pages (mobile) | Med |
| A3 | Links inside text blocks are distinguished only by color | most pages | Low |
| A4 | Invalid `<dl>` structure (non-`dt/dd` children) | home | Low |
| A5 | Heading order skips (h2→h4 or h1→h3) | 4 blog posts, guide, contact, privacy | Low |
| A6 | Homepage FAQ questions are `<summary>` text, not headings | `LandingPage.tsx` | Low (SEO/AEO, not a11y) |
| A7 | FAQ anchor IDs contain `'` and `?` (`faq-what-is-certify'em?`) | `/vs/*` FAQ component | Low |
| A8 | No images missing `alt` were found | all | ✅ |

---

## 9. Analytics and measurement findings

| # | Finding | Evidence | Severity |
|---|---|---|---|
| M1 | **`/api/analytics/event` returns 404 in production.** Server-side funnel and admin data aren't receiving frontend events | Lighthouse network log. The uncommitted diff in `api/index.py` adds alias routes `/analytics/event` and `/verification/*`, which suggests the Vercel service strips the `/api` prefix | **High** |
| M2 | **GA4 loaded twice and events sent twice.** `dataLayer.ts:31-38` pushes every event to the dataLayer *and* calls `gtag('event')` directly. If GTM has GA4 event tags on those dataLayer events (its GA4 tag is clearly live: `gtag/js?…&gtm=` loaded), GA counts each event twice | `GoogleAnalytics.tsx`, `dataLayer.ts` | **High**. Owner must check the GTM container |
| M3 | Duplicate GA page titles ("Certificate Tool" vs "Certificate Tool \| MailMyCertificate"). Current app titles use `title.absolute` without the brand (`/tool` → "Certificate Tool"). Older titles had it, and `trackPageView` reads `document.title` in an effect on pathname change, which can capture the previous route's title on client navigations | `metadata.ts:35`, `track.ts:50` | Med |
| M4 | An event taxonomy already exists: `template_selected`, `csv_uploaded` (`import_source`), `certificate_generation_started`, `certificate_generated`, `certificate_downloaded`, `certificate_emailed`, `github_*`, `virtual_page_view`, plus a typed `trackEvent()`. **Phase 10 should map onto these names, not invent parallel ones.** Gaps: `gmail_connect_clicked`, `gmail_connected` (frontend), `sample_project_opened`, `cta_click` (`TrackToolCta` covers tool CTAs only) | `lib/analytics/types.ts` | Med |
| M5 | Dead event types for a payments funnel that doesn't exist (`checkout_started`, `purchase_completed`, `pricing_viewed`, `sign_up_*`) | `types.ts` | Low |
| M6 | OAuth return URL `/email?auth_success=true&csrf_token=…` can end up in GA `page_location` | `api/index.py:749`, `EmailView.tsx:209` | Low |
| M7 | `accounts.google.com` self-referral and the `star_prompt` / (not set) source are GA admin and UTM fixes. I found no `utm_source=star_prompt` in code, so the URL is probably built elsewhere or in GitHub | owner checklist | Low |

---

## 10. Claims audit (TRUE / FALSE / NEEDS QUALIFIER)

Checked against §3. "Batch cap" means the 400-row-per-import limit. "Server path" means Sheets import or Gmail send going through `/api`.

| File:line | Claim | Verdict | Why |
|---|---|---|---|
| `public/llms.txt:6` | "Participant data is never uploaded to MailMyCertificate servers." | **FALSE** | Gmail send uploads the recipient email and the PDF (with the name); verification stores names |
| `public/llms.txt:80` | "Zero data collection, zero uploads, zero tracking of participant info" | **FALSE** | Same as above; the sender email is stored |
| `public/llms.txt:110` | "…participant data is never uploaded." | **FALSE** | Same as above |
| `src/lib/structured-data.ts:137,141,142` | "no server uploads", "data stays on device", "No participant data collection or storage" | **FALSE** | Same as above |
| `src/lib/structured-data.ts:143` | "AI/ML data protection guarantees (2026 compliance)" | **NEEDS QUALIFIER / remove** | Not a defined standard |
| `src/components/guide/Step4GenerateCertificates.tsx:78` | "100% Private. No data uploaded. All processing happens here." | **NEEDS QUALIFIER** | True for generation only |
| `…Step4GenerateCertificates.tsx:105` | "entirely in your browser… no server involvement at all" | **NEEDS QUALIFIER** | True for generation unless verification is enabled |
| `src/components/guide/LocalDataManagementSection.tsx:36,174` | "templates, participant lists, and certificates are never uploaded" | **FALSE** | Sheets rows pass through the server, the email path uploads PDFs, verification stores names |
| `src/components/product/ProductFooter.tsx:20` | "Runs entirely in your browser." (site-wide footer) | **FALSE** | Email and Sheets use the server |
| `src/components/wizard/UploadTemplate.tsx:166` | "Stored locally… • Zero cloud tracking" | **FALSE** | GA4, GTM, Vercel Analytics and server analytics all run |
| `src/components/session/SaveSessionModal.tsx:115` | "Your certificates stay on your device. We never store them." | **NEEDS QUALIFIER** | PDFs aren't stored, but they transit on email send |
| `src/components/session/SessionRecoveryModal.tsx:139` | "your certificates never leave this device" | **FALSE** | Emailing sends PDFs via the server |
| `src/app/vs/certifyem/layout.tsx:14` | "no certificate limits, no cloud upload of participant data" | **FALSE** | Batch cap; server path |
| `src/app/vs/certifyem/page.tsx:68` | "no cloud processing of participant data" | **FALSE** | Server path |
| `src/app/vs/certifyem/page.tsx:129,167` | "unlimited certificate exports", "No limits." | **NEEDS QUALIFIER** | No total cap, but 400 per batch, and Gmail quota applies |
| `src/app/vs/canva/page.tsx:38` | "no cloud upload of participant data" | **FALSE** | Server path |
| `src/data/canvaComparisonContent.ts:37` | "unlimited, one click" | **NEEDS QUALIFIER** | Batch cap |
| `src/app/vs/certifier/page.tsx:144` | "free, unlimited certificate generation" | **NEEDS QUALIFIER** | Batch cap |
| `src/app/vs/certifier/page.tsx:211` | "no server keeping a record to verify against" | **FALSE** | An opt-in verification registry exists |
| `src/data/certifierComparisonContent.ts:13-15` | "no export caps… only limits are Gmail API daily quotas" | **FALSE** | Batch cap |
| `src/data/certifierComparisonPageContent.ts:15` | "Certifier free tier historically around 250 certificates" | **TODO(owner): verify on certifier.io, add date checked** | Competitor fact |
| `src/data/certifyemComparisonContent.ts:15` | "Certify'em has a free tier with limits — paid plans are required…" | **TODO(owner): verify on certifyem.com** | Competitor fact |
| `src/data/workshopPageContent.ts:10` | "no certificate limit… 10 or 1,000 workshop attendees" | **FALSE as phrased** | 1,000 needs 3 batches |
| `src/app/workshop-certificate-generator/page.tsx:34` | "no limit on certificates" | **NEEDS QUALIFIER** | Batch cap |
| `src/app/workshop-certificate-generator/page.tsx:118` | "PDF generation runs locally via Web Worker (no server)" | **TRUE** | — |
| `src/data/webinarPageContent.ts:15` | "50 or 5,000 webinar attendees, the tool handles it in your browser" | **FALSE** | 400/batch; 5,000 also exceeds personal Gmail quotas |
| `src/app/hackathon-certificate-generator/page.tsx:131,205` | "Unlimited, local" / "local and unlimited" | **NEEDS QUALIFIER** | Batch cap |
| `src/views/landing/LandingPage.tsx:134` | Trust tile "Unlimited — No certificate cap" | **NEEDS QUALIFIER** | Batch cap |
| `src/data/homeFaqs.ts` ("Is MailMyCertificate free?") | "no cap on how many you generate" | **NEEDS QUALIFIER** | True in total, 400 per batch |
| `src/app/blog/best-free-certificate-generators/page.tsx:10` | pro "Unlimited free" | **NEEDS QUALIFIER** | Batch cap |
| `src/app/blog/how-to-send-certificates-to-participants` H1 | "…to 500+ Participants in Minutes" | **NEEDS QUALIFIER** | 400/batch, Gmail quota |
| `…how-to-send-certificates-to-participants/page.tsx:89` | "Gmail allows up to 500 emails per day per user" | **TODO(owner): verify current Gmail limits** | — |
| `src/components/guide/CTASection.tsx:20` | "Join thousands of organizers…" | **UNSUPPORTED** | No verified user count. GA shows ~3.5K users in 5 months, and "organizers" isn't measured |
| `src/app/google-forms-to-certificates/page.tsx:139`, `google-sheets…/page.tsx:193`, `certificate-generator-from-excel/page.tsx:160` | "No sharing required; stays on your device" (CSV row) | **TRUE for CSV**, but ambiguous next to the Sheets row | Make the column header explicit |
| `src/app/privacy-policy/page.tsx:276` | "We do not retain participant names… in any permanent database" | **FALSE when verification is enabled** | `verification_certificates.recipient_name` |
| `src/app/privacy-policy/page.tsx:447` | "CSV files… never uploaded to our servers" | **TRUE** | — |
| `src/app/privacy-policy/page.tsx:~806` | "analytics database does store the connected Google account [email]" | **TRUE** (good disclosure) | — |
| `src/data/guideFaqs.ts:10`, `src/app/guide/page.tsx:217` | Accurate description of the Sheets and Gmail server path | **TRUE**. Use as the model | — |
| `src/app/blog/how-to-make-certificates-for-events/page.tsx:124` | "your credentials are never stored" | **NEEDS QUALIFIER** | The password is never seen; OAuth tokens are stored encrypted in your session cookie |
| `src/components/email/redesign/ConnectGmailPanel.tsx` | "We never read your inbox." | **TRUE** | Only the `gmail.send` scope |
| `src/lib/seo-keywords.ts:242` | keyword "certificate generator no cloud upload" | Remove with T5 | — |

---

## 11. Broken links
- **0 broken links** among the 49 unique `href`s on the 22 live pages. That covers internal links, all GitHub URLs, Google docs and certifier.io.
- `linkedin.com/in/akshatthakur22/` returns 999 (LinkedIn's anti-bot response, not broken).
- The "Try sample project" CTA is a working `<button>`.

---

## 12. Ordered implementation plan

Effort: **S** ≤ 2 h, **M** ≈ half a day, **L** ≈ 1–2 days. ⚠️ means it needs your approval before I implement it.

### Phase 2 — Technical foundation (≈ 1.5 days)
1. ⚠️ **www → apex 301** (Critical, S). Preferred: Vercel → Domains → set `www` to "Redirect to mailmycertificate.tech (308/301)". This is a dashboard step for you. Fallback: a `has: [{type:'host', value:'www.mailmycertificate.tech'}]` redirect in `next.config.ts`.
2. **`/certificate/[id]`** (High, S). Add `generateMetadata` with `noindex`, a self canonical and a proper title, and return `notFound()` for invalid or unknown IDs (soft-404 fix).
3. **Remove the root `alternates.canonical: "/"`** default and keep it on `/` only (Med, S).
4. **Remove `<meta name="keywords">`** sitewide and delete `SEO_KEYWORDS` usage (Med, S).
5. **Sitemap** (Med, M). Derive `lastModified` from git (`git log -1 --format=%cI -- <route dir>`) at build time, with a `pageDates.ts` fallback. Build the route list from one registry so new pages and blog posts can't be forgotten.
6. **Blog layout** (High, M). Wrap in the shared nav, footer and breadcrumbs, and add `BlogPosting` (fix `buildArticleJsonLd`).
7. **Titles and descriptions** over limit (Med, S). Full rewrites happen in Phase 5.
8. **Homepage H2 spacing** (`<br/>` → `{' '}<br/>`), homepage H1 containing "bulk certificate generator", homepage FAQ questions as `<h3>` (High, S).
9. **Perf** (Med, S). `prefetch={false}` on `/tool` links; lazy-load `SampleProjectLauncher` internals; then remove the direct gtag once the GTM GA4 tag is confirmed (needs your GTM check, see Decisions).
10. **A11y** (Med, S). Contrast tokens, icon-link `aria-label`, `<dl>` fix, heading order on blog and guide.
11. **Guide consistency** (Med, S). One time estimate, consistent step numbering, keyword H1.
12. Not needed: junk-URL work (already 404), `next/image`, `next/font`, or noscript moves.

### Phase 3 — Structured data (≈ 0.5 day)
- Fix the `featureList` (truthful), drop `SearchAction`, scope `ProfilePage` and `CreativeWork` to `/about`, and add `BlogPosting`, blog breadcrumbs and an `ItemList` on the best-of post.
- Add a `scripts/check-jsonld.mjs` that fetches every sitemap URL from `next start` and asserts JSON-LD parses and has the expected `@type`s (M).

### Phase 4 — Truthful privacy and limits copy (≈ 1 day, high priority)
- One `src/content/trust.ts`, holding the canonical privacy statement (§3 draft), the limits statement ("400 rows per batch; no total cap; Gmail sending quota applies — TODO(owner): verify current Gmail limits") and a `<TrustBox>` ("What we access / What we never do") for the Connect Gmail step.
- Fix every FALSE and NEEDS QUALIFIER row in §10, including `llms.txt`, the footer, the guide, the session modals, `/vs/*`, use-case FAQs and blog copy.
- ⚠️ **Privacy policy:** add the verification registry (what's stored, that it's public by ID, how to delete). This is a legal-facing text change, so you should review the wording.
- ⚠️ **Product (separate branch):** Google Picker + `drive.file` (or `spreadsheets.readonly` on a user-picked file) to replace the public-sheet requirement. Phase 4 delivers a design doc only, covering OAuth verification impact (restricted vs. sensitive scope), UX and the server path.
- ⚠️ **Product:** consider dropping raw `user_email` from `sessions` (keep only the hashed `user_id`). That would make the privacy copy simpler and stronger.
- Remove "Join thousands of organizers".

### Phase 5 — CTR (≈ 0.5 day)
- Rewrite titles and descriptions for the §4 target table, plus `docs/seo/CTR-CHANGES.md`.
- Priority order by impression × CTR gap: `/vs/certifyem` → `/google-forms-to-certificates` → `/certificate-generator-from-excel` → `/` → `/send-certificates-gmail-bulk` → `/webinar` → `/canva-certificate-alternative` → `/guide` → hackathon and workshop.
- Visible "Last updated" already exists on many pages (`LastUpdated.tsx`); make it universal and git-driven.

### Phase 6 — AEO (≈ 1 day)
- A 40–60 word answer block under each H1, question-style H2s, de-duplicate the 10 repeated FAQs, and a "Key facts" box from `trust.ts`.

### Phase 7 — GEO (≈ 0.5 day)
- Rewrite `public/llms.txt` truthfully.
- Add `/llms-full.txt`, generated from `trust.ts` and FAQs so it can't drift.
- Add a `/facts` page and an author box on blog and guide pages.
- List the external profiles you need to sync (GitHub README, LinkedIn, X, Product Hunt).

### Phase 8 — Content (≈ 2–3 days, drafts for your review)
- A CSV section and anchor on the Excel page.
- An events, college and fest page.
- Participation-certificate and hackathon-participation sections.
- India-focused FDP, NSS/NCC and college-fest content.
- A Gmail-limits post.
- Make `/vs/*` fair (pricing TODOs, "when the other tool is better", migration steps).
- **Resolve the Canva cannibalization:** keep `/canva-certificate-alternative` (more impressions) and either 301 `/vs/canva` into it or differentiate them clearly. ⚠️ A 301 is an approval item.
- Merge the overlap between the blog "how to send" post and `/send-certificates-gmail-bulk`.
- ⚠️ Optional product item: accept `.xlsx` directly. `exceljs` is already a dependency; this would make the Excel page literally true.

### Phase 9 — Internal linking (≈ 0.5 day)
- Contextual in-body links, fixing the orphan blog post, a blog index rebuilt as a hub, and visible breadcrumbs on blog pages.

### Phase 10 — Analytics (≈ 0.5 day)
- Fix the production 404 on `/api/analytics/event`; your WIP diff may already do it.
- Remove the double send (pick GTM *or* direct gtag).
- Add the missing events (`gmail_connect_clicked`, `gmail_connected`, `sample_project_opened`, `cta_click`) to the existing typed `trackEvent()`.
- Strip `csrf_token` before page views.
- Write the key-event list and your GA admin checklist.

### Phase 11 — Verify and report
- As specified in the brief. Lint is currently red (73 pre-existing errors). I'll keep new code lint-clean and report the baseline separately, unless you want the baseline fixed too (S–M, mostly escaping apostrophes).

---

## 13. TODO(owner) items found so far
- Verify Certify'em free-tier limits and pricing (certifyem.com) and record the date checked.
- Verify Certifier free-tier limits and pricing (certifier.io/pricing) and record the date checked.
- Verify Canva bulk-create availability and plan requirements and record the date checked.
- Verify current Gmail sending limits (personal vs. Workspace) and record the date checked.
- Confirm in GTM whether a GA4 event tag forwards dataLayer events (for the double-count fix).
- Decide whether `email` stays in the public Person schema.
- Vercel dashboard: www → apex redirect.
- GA admin: add `accounts.google.com` to unwanted referrals; find the source of `utm_source=star_prompt` (not in this repo).
