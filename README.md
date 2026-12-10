<h1 align="center">📜 MailMyCertificate</h1>

<p align="center">
  <strong>Turn one certificate design + a spreadsheet into hundreds of personalized PDFs, then email each one from your own Gmail.</strong><br/>
  Free, open source, no signup. PDFs are generated in your browser, so participant data never leaves your device.
</p>

<p align="center">
  <a href="https://mailmycertificate.tech/tool"><strong>Try it live →</strong></a> ·
  <a href="#-quick-start-2-minutes">Run locally</a> ·
  <a href="#-contributing">Contribute</a> ·
  <a href="https://github.com/akshatthakur22/MailMyCertificate/issues">Report a bug</a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/akshatthakur22/MailMyCertificate?style=flat&logo=github" alt="GitHub stars" />
  <img src="https://img.shields.io/github/license/akshatthakur22/MailMyCertificate?style=flat" alt="MIT license" />
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat" alt="PRs welcome" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js" alt="Next.js 16" />
</p>

<!--
  TODO: record a 15–20s GIF of the real flow (upload template → CSV → drag name field
  → generate → ZIP) and save it as docs/demo.gif, then swap the image below for:
  <img src="docs/demo.gif" alt="MailMyCertificate demo" width="800" />
-->
<p align="center">
  <a href="https://mailmycertificate.tech">
    <img src="public/og-image-v2.png" alt="MailMyCertificate: create and send certificates in batches" width="800" />
  </a>
</p>

<p align="center">
  <sub>⭐ If this saved you an afternoon of copy-pasting names into Canva, a star helps other organizers find it.</sub>
</p>

---

## Why this exists

Every hackathon, workshop and webinar ends the same way: someone spends hours pasting names into a Canva template, exporting PDFs one by one and attaching them to emails one at a time.

The alternatives are either paid SaaS tools that charge per certificate, or tools that make you upload your participant list to someone else's server.

MailMyCertificate does it in a few minutes, for free, and the generation happens **in your browser**:

| | MailMyCertificate | Typical certificate SaaS |
|---|---|---|
| Price | Free, MIT licensed | Per-certificate or monthly plans |
| Signup | None | Required |
| Where PDFs are generated | Your browser (Web Worker) | Their servers |
| Where participant data lives | Your device (IndexedDB) | Their database |
| Email sent from | Your own Gmail | Their domain |
| Self-hostable | Yes | No |

## How it works

1. **Upload a template.** Any JPG/PNG design, e.g. one you made in Canva.
2. **Add participants.** CSV upload or a public Google Sheets link.
3. **Place fields.** Drag `{{Name}}`, `{{Event}}` and other columns onto the design and pick the font, size and color.
4. **Generate.** All PDFs are rendered client-side with `pdf-lib`. Download them as a ZIP or one combined PDF.
5. **Send (optional).** Connect Gmail and send each person their own certificate with a personalized message.

## ✨ Features

- **Visual field editor:** drag and drop, zoom, alignment, undo/redo (Ctrl+Z / Ctrl+Y)
- **Fonts:** standard PDF fonts, Google fonts (including Hindi/Devanagari and Arabic), or upload your own TTF
- **Batch generation in a Web Worker:** the UI stays responsive, and an interrupted batch resumes after a refresh
- **Export:** ZIP of individual PDFs, or a single multi-page PDF for printing
- **Gmail delivery:** `{{column}}` variables in subject/body, live progress, retry on failure
- **Opt-in verification:** QR code on each certificate linking to a public verification page
- **Privacy-first:** sessions are stored in IndexedDB on your device; you can wipe them from `/settings`

---

## 🚀 Quick start (2 minutes)

You **don't** need Google Cloud credentials to work on the editor, CSV import or PDF generation; those run entirely in the browser.

```bash
git clone https://github.com/akshatthakur22/MailMyCertificate.git
cd MailMyCertificate
npm install
npm run dev
```

Open <http://localhost:3000/tool>. Use `test.csv` and `Test_Template.png` from the repo root as sample data.

Only the **Gmail sending** and **Google Sheets import** features need the Python API. See [Full setup](#full-setup-with-gmail-sending) below.

---

## 🤝 Contributing

Contributions of every size are welcome, from typo fixes to new features.

- 🟢 **New here?** Pick an issue labelled [`good first issue`](https://github.com/akshatthakur22/MailMyCertificate/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). They're scoped, and each one says which files to look at.
- 🙋 **Want something bigger?** See [`help wanted`](https://github.com/akshatthakur22/MailMyCertificate/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22).
- 💡 **Have an idea or a use case we don't cover?** [Open an issue](https://github.com/akshatthakur22/MailMyCertificate/issues/new/choose).

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow. Comment on an issue before starting so two people don't build the same thing.

<a href="https://github.com/akshatthakur22/MailMyCertificate/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=akshatthakur22/MailMyCertificate" alt="Contributors" />
</a>

---

## 🏗 Architecture

```
┌──────────────────────────────────────────────────────────────────────────┐
│                         Browser (Next.js 16)                             │
│  /tool  → Wizard (Zustand + Dexie IDB) → Web Worker → pdf-lib → ZIP      │
│  /email → Gmail composer → fetch('/api/...', credentials: 'include')     │
└───────────────────────────────┬──────────────────────────────────────────┘
                                │  /api/*  (only when sending email / importing Sheets)
                                ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                    Flask backend (api/index.py)                          │
│  GET  /api/auth/login      → Google OAuth URL                            │
│  GET  /api/auth/callback   → Exchange code, session + CSRF               │
│  GET  /api/auth/status     → Connected Gmail + csrf_token sync           │
│  POST /api/send-email      → Gmail API send (PDF attachment)             │
│  POST /api/sheets/import   → Google Sheets CSV fetch                     │
└──────────────────────────────────────────────────────────────────────────┘
```

| Layer | What runs where |
|--------|------------------|
| **PDF generation** | 100% in the browser (Web Worker + `pdf-lib`) |
| **Participant data** | Stored in **IndexedDB** (Dexie) on your device |
| **Gmail send + OAuth** | **Flask API** on Vercel (`/api/*`), only when you choose to email |

**Tech stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Zustand + `zundo` · Dexie · pdf-lib + fontkit · JSZip · PapaParse · Flask · Gmail API · Vercel

<details>
<summary><strong>Project structure</strong></summary>

```
MailMyCertificate/
├── api/
│   ├── index.py              # Flask app (OAuth, send-email, sheets)
│   └── site_config.py        # APP_URL, CORS, redirect URI helpers
├── public/                   # Brand assets, PWA manifest, service worker
├── src/
│   ├── app/                  # Routes (/, /tool, /email, /guide, …)
│   ├── views/                # Page-level views
│   ├── components/           # UI, wizard, email, session, seo, guide
│   ├── core/
│   │   ├── db/schema.ts      # Dexie tables
│   │   ├── engine/           # PDF renderer + font manager
│   │   ├── session/          # Session manager + recovery
│   │   ├── queue/            # Email queue
│   │   └── worker/           # PDF generation worker
│   ├── services/             # template, csv, email, sheets, zip, pdf
│   ├── store/useAppStore.ts  # Zustand + temporal + persist
│   └── lib/                  # analytics, metadata, SEO, structured data
├── tests/                    # Python API tests (pytest)
├── vercel.json               # Next + Flask services
└── .env.example
```

</details>

---

## Full setup (with Gmail sending)

<details>
<summary><strong>Expand for Gmail / Google Sheets setup</strong></summary>

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.10
- A **Google Cloud** OAuth client (Web) with the Gmail API enabled

### 1. Install

```bash
npm install
pip install -r requirements.txt
cp .env.example .env.local
```

### 2. Environment variables

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
APP_URL=http://localhost:3000
NEXT_PUBLIC_VERIFICATION_URL=http://localhost:3000
FLASK_SECRET_KEY=<random-hex>
GOOGLE_CREDENTIALS_JSON={"web":{...,"redirect_uris":["http://localhost:3000/api/auth/callback"]}}
```

In **Google Cloud Console** → OAuth client → add:

- **Authorized JavaScript origins:** `http://localhost:3000`
- **Authorized redirect URIs:** `http://localhost:3000/api/auth/callback`

### 3. Run (two terminals)

```bash
# Terminal A: Flask API on :8000
python api/index.py

# Terminal B: Next.js on :3000 (proxies /api/* to :8000 in development)
npm run dev
```

Or run both with the [Vercel CLI](https://vercel.com/docs/cli): `vercel dev -L`.

### Public verification domain

Verification is opt-in in the certificate editor. When enabled, generated QR codes
point to `https://verify.mailmycertificate.tech/certificate/<id>`. Set
`NEXT_PUBLIC_VERIFICATION_URL` to your own domain when self-hosting. Verification records
need `DATABASE_URL` in production; local development falls back to SQLite.

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `python api/index.py` | Flask API on `:8000` |
| `pytest tests/` | Python API tests |

</details>

## 🚢 Deploy your own copy (Vercel)

<details>
<summary><strong>Expand for deployment steps</strong></summary>

1. Fork this repo and import it on Vercel.
2. Set **Production** environment variables:

| Variable | Example |
|----------|---------|
| `APP_URL` | `https://your-domain.com` |
| `NEXT_PUBLIC_APP_URL` | `https://your-domain.com` |
| `FLASK_SECRET_KEY` | long random string |
| `GOOGLE_CREDENTIALS_JSON` | full OAuth client JSON (single line) |

3. `vercel.json` already routes Next.js at `/` and Flask at `/api` via `experimentalServices`.
4. Redeploy after changing env vars.

**Checklist after deploy**

- `GET /api/auth/login` returns JSON with `authorization_url` (not an HTML 500).
- The `redirect_uri` in that URL matches Google Console exactly.
- Connect Gmail on `/email` and send yourself a test message.

</details>

## 📧 How email works

1. The user clicks **Connect Gmail** → `/api/auth/login` → Google OAuth (`gmail.send` scope only).
2. The callback at `/api/auth/callback` stores OAuth credentials in an **encrypted field inside Flask's signed session cookie**. The cookie lives in the browser; there is no server-side session store.
3. The frontend syncs a **CSRF token** from the redirect URL and `/api/auth/status`.
4. Each send is a `POST /api/send-email` with `credentials: 'include'`, `X-CSRF-Token` and the PDF attachment.

CSV parsing and PDF rendering stay in the browser. When you send email, each recipient's message and PDF pass through the Flask API to Gmail. Public Google Sheets are fetched through the Flask API.

---

## 🗺 Roadmap

**Shipped**
- Gmail OAuth + send, Google Sheets import
- Custom and Google fonts (incl. Devanagari and Arabic), custom TTF upload
- ZIP and combined-PDF export, QR verification pages
- IndexedDB sessions with recovery, undo/redo, preview

**Next** (each has or will have an issue; comment there to pick it up)
- [ ] Choose the ZIP filename pattern from CSV columns
- [ ] CSV validation: duplicate rows, invalid emails, email-column hints
- [ ] Excel (`.xlsx`) upload
- [ ] Dark mode
- [ ] Automated tests (Jest unit + Playwright E2E)
- [ ] Better UX for Gmail daily send limits on large batches
- [ ] Docker image for self-hosting

---

## 👤 Author

Built by **[Akshat Thakur](https://github.com/akshatthakur22)** · [LinkedIn](https://www.linkedin.com/in/akshatthakur22/) · [Twitter/X](https://twitter.com/akshatt66612958)

Other projects: [SafeExam](https://safexam.in) (online exams) · [Calcuzy](https://calcuzy.app) (calculators) · [Priya Sarv Utthan](https://priyasarvutthan.org) (non-profit site)

Built on [pdf-lib](https://pdf-lib.js.org/), [PapaParse](https://www.papaparse.com/), [JSZip](https://stuk.github.io/jszip/), [Zustand](https://github.com/pmndrs/zustand), [Dexie](https://dexie.org/), [Next.js](https://nextjs.org/) and [Flask](https://flask.palletsprojects.com/).

## 📄 License

[MIT](LICENSE): free to use, modify and self-host, including commercially.

<p align="center">
  <br/>
  <strong>If MailMyCertificate helped your event, please ⭐ star the repo.</strong><br/>
  <sub>It's the main way other organizers discover it.</sub>
</p>
