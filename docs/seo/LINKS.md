# MailMyCertificate: link building, round 1

- **Date:** 2026-12-07
- **Scope:** Tactics 1 (recover lost links) and 2 (unlinked mentions) only, as the playbook recommends starting there. Nothing was sent to anyone and no app code was changed.
- **Data limits:** I had no Ahrefs, Moz or Search Console export. Backlinks were found through web search, GitHub search, Product Hunt and by opening each page. This catches the obvious links and will miss most of the rest. A Search Console "Links" export would be the next thing to add.

---

## 1. Findings

### 1a. Broken backlink: TechnoForum-BIAS credits the project, but the link 404s

- **Page:** https://github.com/TechnoForum-BIAS/Techno-website (README)
- **Text:** "E-Certificate Studio & Verification Hub: Inspired by *MailMyCertificate* architecture, adapted from Python to pure Node.js (pdf-lib…)"
- **Link:** `https://github.com/akshatthakur22/MailMyCertificate` → **404**. The real repo is `MailMyCertificate` (missing "i").
- **What readers expected:** the source repo.

Two ways to fix it. Either works, and A needs no outreach:

- **A. Rename the repo to `MailMyCertificate`.** GitHub redirects the old `MailMyCertificate` URL automatically, so existing links, clones and the Vercel Git connection keep working. Their link starts resolving the moment you rename, and so does any future link where someone spells the name correctly. Don't create a new repo with the old name afterwards: that breaks the redirect.
- **B. Ask them to fix the URL.** Draft below (§3). It's a one-character PR.

Count this as a **recovered** link, not a new one.

### 1b. `www` still doesn't redirect to the apex (open since the Nov 20 audit, T1)

`https://www.mailmycertificate.tech/` → **200** (checked 2026-12-07). Any backlink pointing at `www` builds up a second host instead of the apex. Search Console already shows `/blog/best-free-certificate-generators` getting impressions on the `www` URL. This matters more for link equity than any outreach item below. The fix is in Vercel → Domains → `www` → "Redirect to mailmycertificate.tech".

### 1c. Deleted pages still 404

| Old URL | Status | Removed | Closest equivalent |
|---|---|---|---|
| `/cookies` | 404 | 2026-05-11 (`84983aa`) | `/privacy-policy` (if it has a cookies section) |
| `/disclaimer` | 404 | 2026-05-11 (`84983aa`) | `/terms-of-service` |

I found **no evidence that anyone links to these**. Redirect them only if Search Console's Links report, or its 404 report, shows external links or impressions. Otherwise they're fine as 404s. Don't send them to the homepage.

### 1d. Mentions checked

| Page | Mentions | Links? | Action |
|---|---|---|---|
| TechnoForum-BIAS/Techno-website README | Yes, credit | Broken (see 1a) | Fix |
| priyasarvutthan.org/developer | Yes, "Creator of … MailMyCertificate" | ✅ `https://mailmycertificate.tech` | None |
| Product Hunt: products/mailmycertificate | Yes (launched 2026-10-04, 2 points) | ✅ apex | None |
| GitHub repo "website" field | — | ✅ apex | None |
| cassette-share.vercel.app/developer | Listed in search as your profile | **Page now 404s** | Your own site: restore it or drop the URL if it's gone on purpose |
| nicheloom.com (2 pages), onesvibe.app, alternativeto.net | Showed up in results | **Couldn't verify** (403 to automated fetch) | Open in a browser and check for the name plus a link |
| tablif.com/town/… | Showed up in results | No mention found in the page HTML | Probably a false match; ignore |

**Summary:** no third-party editorial site mentions the brand yet apart from one GitHub README. Tactic 2 is nearly done; the bigger opportunity is earning first mentions.

---

## 2. What blocks outreach (fix before tactics 3–6)

The playbook says to do outreach only once you have a page worth linking to. Right now the pages you'd pitch make claims a reader or editor can check and find false:

- **17 lines in 13 files still say "unlimited", "no limit", "5,000 attendees" or "500+ participants"**, against the enforced 400-row batch cap. The homepage trust tile still renders "Unlimited" in production. Files: `LandingPage.tsx`, `homeFaqs.ts`, `webinarPageContent.ts`, `canvaComparisonContent.ts`, `certifierComparisonContent.ts`, `vs/certifier`, `vs/certifyem`, `hackathon-…`, `workshop-…`, and all three blog posts plus `/blog`.
- The privacy claims flagged as Critical in `AUDIT.md` §0.1.

An editor who adds you to a "best free certificate generators" list and then finds a cap you didn't mention will remove the link, and the mention becomes a negative one. Fix these first.

**Update 2026-12-07: limit claims fixed.** All copy now says the same thing: free, no per-certificate fees, no cap on total certificates, up to 400 rows per batch, and sending subject to Gmail's daily quota. `pageDates.ts` was bumped for the 12 affected pages.

**Update 2026-12-07: privacy claims fixed.** Every "never uploaded / no server / zero tracking / only gmail.send" statement now matches the data flow in `AUDIT.md` §3. The privacy policy discloses the verification registry and how to delete records. **Ship this together with the `api/index.py` alias-route fix:** the copy now says opt-in QR verification exists, and its endpoints return 404 in production today.

---

## 3. Draft: ask TechnoForum-BIAS to fix the link (only if you skip option A)

Send it as a PR on their README (a one-character fix, easy to merge) or, failing that, an issue. Address it to whoever wrote that README section, found in the file's git blame, not the org.

> **Title:** Fix MailMyCertificate link in README
>
> Hi! Thanks for crediting MailMyCertificate in the E-Certificate Studio section. The link currently 404s because the repo name is spelled `MailMyCertificate`. This PR points it to https://github.com/Akshatthakur22/MailMyCertificate so readers can find the source. If you'd rather link the live tool, it's https://mailmycertificate.tech/hackathon-certificate-generator.

(68 words. Send one follow-up after a week, then stop.)

---

## 4. Outreach targets (researched 2026-12-07)

**Send these only after the copy fixes are deployed.** Each pitch below quotes the target's own sentence and links the page matching it. None has been sent.

**Method and limits:** I couldn't query ChatGPT or Perplexity, so I used web search to find the pages that rank for "best free certificate generator", "Certify'em alternatives" and hackathon organizer resources. I opened every candidate and checked its tool list, author, date and whether it already mentions you. Before sending anything, ask ChatGPT and Perplexity "best free bulk certificate generator" and see whether they cite Lilach Bullock or SoftPicker. The playbook says to favour pages that keep showing up.

### Targets worth pitching

| # | Page | Tactic | Lists | Mentions you? | Gap you fill | Your page | Contact |
|---|---|---|---|---|---|---|---|
| A | [dribdat/awesome-hackathon](https://github.com/dribdat/awesome-hackathon) → Tooling › Organizing | 4. Resource list | Open-source organizer tools (BoilerBot, HaQR, Planning Kit…). 320★, CC0 | No | Nothing covers certificates after the event | GitHub repo + `/hackathon-certificate-generator` | Pull request (the README asks for PRs) |
| B | [Lilach Bullock, "Free Certificate Maker Tools (2026): 10 Compared"](https://www.lilachbullock.com/free-certificate-maker/) | 5. Listicle | Adobe Express, Canva, Certificate Magic, **Certifier**, **Certify'em**, Fotor, Sertifier, Simplecert, Venngage, Visme | No | Her checklist asks *"does it email certificates, or do you send them yourself?"* and never answers it | `/send-certificates-gmail-bulk` | [/contact-us/](https://www.lilachbullock.com/contact-us/) (independent consultant; re-checked "Nov 2026") |
| C | [SoftPicker, "How to Create a Certificate Online Free in 2026 (7 Tools Tested)"](https://softpicker.com/how-to-create-certificate-online-free/) | 5. Listicle | **Canva**, **Certifier**, Adobe Express, Visme, SimpleCert, Google Slides, Piktochart | No | *"Bulk generation requires scripting"* (Google Slides section) | `/google-sheets-certificate-generator` | [/contact/](https://softpicker.com/contact/) (blank byline; published June 12, 2026) |

**Paid placement:** Lilach Bullock sells sponsored content and SoftPicker runs affiliate links. If either asks for payment or an affiliate deal, it's a paid placement, and the link needs `rel="sponsored"`. Decide before you reply.

### Checked and skipped

| Page | Why not |
|---|---|
| github/hackathons Resources.md | Repo is archived, so it accepts no changes |
| mbiesiad/awesome-hackathons | No merges since May 2024; PRs from 2026 are still open |
| OKZest "12 Best Free Certificate Generator Tools" | Vendor ranks itself #1 |
| ActiveMerge "11 Best Certificate Generator Software" | Vendor ranks itself #1 |
| NOXI "Best Certificate Maker: 12 Tools Scored" | Vendor (scores its own product) |
| MixCertificate, Certifier, Wauld blogs | Competitors |
| HackathonHost "Tools to Host a Hackathon" | Vendor; its own platform covers certificates |
| FormNX Google Forms certificates guide | Vendor; promotes its own PDF certificates |
| AutoPPT "15 Best AI Certificate Generators" | AI-generation list; you aren't an AI tool |
| Dryfta, holymeanings.com | Event-software vendor / low-quality blog |
| AngelHack organizer tools post | Doesn't cover certificates at all |

Also do yourself: add MailMyCertificate as an alternative on AlternativeTo for **Certify'em** and **Certifier** (self-submitted listing, mention value).

### Draft A: PR to dribdat/awesome-hackathon

Add under **Tooling › Organizing**, alphabetically between *Hubot-RedisRed* and *Planning Kit*:

```markdown
- [MailMyCertificate](https://github.com/Akshatthakur22/MailMyCertificate) ([www](https://mailmycertificate.tech/hackathon-certificate-generator)) - Generate participation and winner certificates from a CSV or Google Sheet in the browser, then email them from your own Gmail. MIT licensed.
```

> **Title:** Add MailMyCertificate to Tooling › Organizing
>
> Adds an open-source (MIT) tool for the last job of a hackathon: generating participation and winner certificates from the participant sheet and emailing them to each person. It fills a gap, since the list has nothing for certificates yet. Entry follows the name/link/description format, in alphabetical order. Disclosure: I'm the maintainer.

(57 words)

### Draft B: Lilach Bullock

> **Subject:** The "does it email certificates?" question in your certificate maker roundup
>
> Hi Lilach, your "Free Certificate Maker Tools (2026)" checklist asks *"does it email certificates, or do you send them yourself?"* For readers with no budget, there's a free, open-source option that does both: MailMyCertificate makes a PDF per row from a CSV or Google Sheet in the browser and sends each one from the organizer's own Gmail, up to 400 per batch. How it works: https://mailmycertificate.tech/send-certificates-gmail-bulk. Might suit an 11th entry. Disclosure: I built it. Akshat

(86 words)

### Draft C: SoftPicker

> **Subject:** Bulk certificates without Apps Script (your "7 Tools Tested" guide)
>
> Hi, your guide to creating certificates online notes that Google Slides bulk generation "requires scripting." Readers with names in a Google Sheet can skip the Apps Script: MailMyCertificate (free, MIT open source) builds one PDF per row in the browser and can email each from their own Gmail. Walkthrough: https://mailmycertificate.tech/google-sheets-certificate-generator. Happy to answer anything if you test it. Disclosure: I built it. Akshat

(68 words)

Send one follow-up after about a week, then stop. Log replies in §5, including the ones that never answer.

**Tactics 1 and 2 keep running:** a cloud scheduled task, "MailMyCertificate weekly link & mention check", runs every Sunday at 8:00 PM IST on Sonnet 5.5 (manage it at https://claude.ai/code/routines/trig_0194fz46mt2ecJJAAbkNMPpy).
- Each week it checks site health, searches for new mentions and re-checks known links. It also checks whether targets A–C have added you.
- It writes a dated report with draft requests to the Claude Doc "MailMyCertificate: weekly link & mention check". It never sends anything.
- It can't read this repo (GitHub isn't connected to the Claude account), so its baseline is copied into its prompt. Its own doc carries the state from week to week.
- **Not working yet (test run 2026-12-07):** the cloud environment ("Default") blocks outbound network, so it couldn't open any page. Set that environment's network access to full on claude.ai/code. The prompt has since been updated to find the Claude Docs tools through ToolSearch, because `ListConnectors` returned nothing.

**Pass value to money pages: done 2026-12-07.**
- Each blog post now has 5–9 contextual links plus a 6-card "Keep reading" block (`RelatedPages`).
- `/send-certificates-gmail-bulk`, `/hackathon-…`, `/workshop-…`, `/vs/canva` and `/vs/certifyem` now link to the matching post instead of `/blog`.
- I also fixed a false **API ✓** for MailMyCertificate in the "best free generators" table.
- The same post calls Credly "blockchain verification". Check that, and the other competitor facts, before anyone quotes the post.

---

## 5. Link log

Recovered and new links are counted separately. The log shows linking sites as well as total links.

| Date found | Source page | Destination | Anchor | Type | Status | Recovered / New |
|---|---|---|---|---|---|---|
| 2026-12-07 | github.com/TechnoForum-BIAS/Techno-website | github.com/akshatthakur22/MailMyCertificate (404) | *MailMyCertificate* | README credit (GitHub marks README links `nofollow`; still counts as a mention) | Broken | Recovered, once fixed |
| 2026-12-07 | priyasarvutthan.org/developer | mailmycertificate.tech | — | Developer profile (own) | Live | Existing |
| 2026-12-07 | producthunt.com/products/mailmycertificate | mailmycertificate.tech | — | Directory (own) | Live | Existing |

**Unlinked mentions:** none confirmed (4 unverifiable, see 1d).

**Totals:** 2 live linking sites (both your own), 1 broken third-party link.
