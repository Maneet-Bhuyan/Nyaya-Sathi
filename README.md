# Nyaya-Sathi

A client-side, multilingual Indian legal aid web app built with Next.js 14 and TypeScript. It helps citizens look up basic rights, follow step-by-step legal procedures, ask questions by voice or text, reach verified national helplines, and export formal complaint letters as PDFs without creating an account.

**Live Demo:** [https://maneet-bhuyan.github.io/Nyaya-Sathi/](https://maneet-bhuyan.github.io/Nyaya-Sathi/)

## Why This Exists

Most legal aid portals are dense, desktop-first, and written in formal English. When someone needs to act quickly after a UPI scam, an FIR refusal, a withheld security deposit, or domestic harassment, they usually need four things in plain language:

1. What rights apply right now.
2. The exact order of steps to take and documents to keep.
3. The right national helpline number or government portal.
4. A properly formatted written complaint they can print or submit.

Nyaya-Sathi puts all four in a static web app that runs entirely in the browser with no external AI API dependency and optional Supabase persistence.

## Features

- **Multilingual UI (English, Hindi, Kannada):** Instant language switcher persisted in `localStorage`, backed by `locales/en.json`, `locales/hi.json`, and `locales/kn.json`.
- **Voice and Text Legal Q&A:** Uses the browser Web Speech API (`SpeechRecognition` and `speechSynthesis` tuned to `en-IN`, `hi-IN`, and `kn-IN`) with automatic text fallback. Matches queries against a structured local Indian legal knowledge base (`lib/legal-kb.ts`).
- **Guided Legal Procedures:** Six actionable checklists covering FIR and Police Rights, Cybercrime and Online Financial Fraud, Domestic Violence and Dowry Harassment, Consumer Complaints, Tenant and Property Disputes, and Workplace Harassment / Unpaid Wages.
- **Complaint PDF Builder:** Pre-filled templates for each legal category, live A4 letter preview, direct browser PDF download via `jspdf`, and a clean print stylesheet for Devanagari and Kannada script export.
- **Verified National Helplines:** Click-to-call cards for 112 (Emergency), 1930 (Cybercrime), 181 (Women Helpline), 1098 (Childline), 15100 (NALSA Free Legal Aid), and 1915 (National Consumer Helpline).
- **Anonymous by Default:** Drafts and Q&A history stay in `localStorage`. If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are configured, anonymous logs and drafts also sync to Supabase.

## Architecture

```text
Nyaya-Sathi/
├── app/
│   ├── globals.css                  # Design tokens and print-only letter stylesheet
│   ├── layout.tsx                   # Root HTML metadata
│   └── page.tsx                     # Entry point
├── components/
│   ├── emergency-helpline-panel.tsx # Verified Indian national helpline cards
│   ├── language-selector.tsx        # EN / HI / KN header toggle
│   ├── legal-guides-section.tsx     # Step-by-step rights, checklists, and required docs
│   ├── locale-provider.tsx          # React context + localStorage locale persistence
│   ├── nyaya-sathi-app.tsx          # Main layout shell and cross-section navigation
│   ├── pdf-complaint-form.tsx       # Interactive form, live A4 preview, PDF & print export
│   └── voice-chat-box.tsx           # Web Speech API + structured local Q&A assistant
├── lib/
│   ├── helplines.ts                 # Localized national helpline directory
│   ├── i18n.ts                      # Locale types and BCP-47 speech language codes
│   ├── legal-kb.ts                  # Structured Indian legal knowledge base and matcher
│   ├── pdf-generator.ts             # Formal letter formatter and jsPDF exporter
│   ├── supabase.ts                  # Optional Supabase client with localStorage fallback
│   └── utils.ts                     # Tailwind class merging helper
├── locales/
│   ├── en.json                      # English strings
│   ├── hi.json                      # Hindi strings
│   └── kn.json                      # Kannada strings
├── public/
│   └── .nojekyll                    # Ensures GitHub Pages serves _next/ static assets
├── scripts/
│   └── create-supabase-tables.sql   # Optional RLS-protected Supabase schema
└── .github/workflows/deploy.yml     # Automated build and GitHub Pages deployment
```

## Local Setup

### Prerequisites

- Node.js 20+ and npm

### Run Locally

```bash
git clone https://github.com/Maneet-Bhuyan/Nyaya-Sathi.git
cd Nyaya-Sathi
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Static Build

```bash
npm run lint
npm run build
```

Next.js exports the static site to `out/`. Because `next.config.mjs` sets `basePath: '/Nyaya-Sathi'` in production, the exported assets are ready for GitHub Pages.

### Optional Supabase Persistence

The app works completely offline/client-side without a backend. To enable optional cloud persistence:

1. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2. Run `scripts/create-supabase-tables.sql` in the Supabase SQL Editor.

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml`, which builds `out/` and deploys it to GitHub Pages on every push to `main`.

To enable it once in GitHub repository settings:

1. Go to **Settings > Pages**.
2. Under **Build and deployment > Source**, select **GitHub Actions**.

## Disclaimer

Nyaya-Sathi provides general legal awareness under Indian law and is not a substitute for formal legal advice. For representation or urgent court filings, contact NALSA Free Legal Aid at **15100** or consult a qualified advocate.

## License

MIT License. See [LICENSE](LICENSE) for details.
