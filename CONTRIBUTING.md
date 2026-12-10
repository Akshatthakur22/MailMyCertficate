# Contributing to MailMyCertificate

Thanks for helping out! Whether it's your first open-source PR or your hundredth, you're welcome here.

- **Issues:** https://github.com/akshatthakur22/MailMyCertificate/issues
- **Live site:** https://mailmycertificate.tech

---

## Find something to work on

1. Browse [`good first issue`](https://github.com/akshatthakur22/MailMyCertificate/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). These are small, well-scoped tasks, and each one lists the files to start from.
2. For bigger work, look at [`help wanted`](https://github.com/akshatthakur22/MailMyCertificate/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22).
3. **Comment on the issue** ("I'd like to take this") before you start. You'll be assigned so nobody duplicates your work.
4. If you're stuck for more than a day, ask in the issue. Questions are a normal part of contributing.

Have your own idea? Open a feature request first so we can agree on the approach before you spend time on code.

---

## Setup

### Frontend only (most issues): about 2 minutes, no credentials

The template editor, CSV import, PDF generation and ZIP export all run in the browser. You don't need Python or Google Cloud for them.

```bash
git clone https://github.com/<your-username>/MailMyCertificate.git
cd MailMyCertificate
npm install
npm run dev
```

Open http://localhost:3000/tool and use `Test_Template.png` and `test.csv` from the repo root as sample data.

### Full stack (Gmail sending / Google Sheets import)

Only needed if your change touches `api/` or the `/email` flow:

```bash
pip install -r requirements.txt
cp .env.example .env.local   # fill in Google OAuth credentials (see README → Full setup)
python api/index.py          # Flask API on :8000, in a second terminal
```

`npm run dev` proxies `/api/*` to `localhost:8000` in development.

---

## Where things live

| You want to change… | Look in |
|---|---|
| The certificate editor | `src/components/wizard/`, `src/components/studio/` |
| CSV parsing / validation | `src/services/csvService.ts` |
| PDF rendering and fonts | `src/core/engine/` (`pdfRenderer.ts`, `fontManager.ts`) |
| Batch generation worker | `src/core/worker/` |
| ZIP / combined PDF download | `src/components/wizard/GenerationView.tsx`, `src/services/zipService.ts` |
| Email sending UI | `src/views/email/`, `src/components/email/` |
| Gmail / OAuth backend | `api/index.py` |
| Local storage (IndexedDB) | `src/core/db/schema.ts` |

---

## Making a pull request

1. Fork the repo and create a branch: `git checkout -b fix/short-description`
2. Make your change and keep the PR focused on one thing.
3. Check it:
   ```bash
   npm run lint
   npm run build
   pytest tests/        # only if you touched api/
   ```
4. Test it manually in the browser (Chrome and Firefox if it's a UI change). Screenshots or a short GIF in the PR help a lot.
5. Commit using this format:
   - `fix: Handle empty rows in CSV import`
   - `feat: Add ZIP filename pattern picker`
   - `docs: Clarify Gmail setup`
   - `refactor: Simplify font loading`
6. Open the PR and link the issue (`Closes #12`).

You should get a first review within a few days. Small follow-up changes are normal, not a sign that something is wrong.

---

## Reporting bugs and requesting features

Use the [issue templates](https://github.com/akshatthakur22/MailMyCertificate/issues/new/choose). For bugs, browser + OS + steps to reproduce make them fixable. **Never attach real participant CSVs**; use made-up names and emails.

---

## Principles

- **Privacy first:** participant data stays on the user's device unless they choose to email.
- **Browser first:** do work client-side when possible.
- **Simplicity:** remove friction rather than add settings.
- **Honesty:** clear communication, no dark patterns.

## Code of conduct

Be respectful, assume good intent, and keep feedback about the code, not the person.

## Recognition

Every merged contributor appears in the contributors grid on the README automatically. Thank you! 🎓
