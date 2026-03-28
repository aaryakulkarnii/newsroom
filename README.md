# ET Newsroom — AI-Powered Business Intelligence Platform

Five AI features that fundamentally change how India reads business news.

## Features

| Feature | Description |
|---------|-------------|
| **My ET** | Personalized newsroom — AI curates by your profile (investor, founder, student, analyst) |
| **News Navigator** | Interactive AI briefings — ask follow-ups, explore angles, go deep |
| **AI Video Studio** | Article → 90-second broadcast script with narration & visual directions |
| **Story Arc Tracker** | Visual narrative intelligence — timeline, players, sentiment, AI predictions |
| **Vernacular Engine** | Culturally adapted translation into Hindi, Tamil, Telugu, Bengali |

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **AI**: Groq API — llama-3.3-70b (FREE, no credit card)
- **Styling**: Tailwind CSS + Framer Motion
- **Language**: TypeScript

---

## Quick Start (Local)

### 1. Prerequisites

```bash
node --version   # Must be v18 or higher
npm --version    # Any recent version
```

If Node.js is not installed: https://nodejs.org (download LTS)

---

### 2. Install dependencies

```bash
cd et-newsroom
npm install
```

---

### 3. Get a FREE Groq API Key

1. Go to: **https://console.groq.com**
2. Sign up (Google/GitHub — no credit card needed)
3. Click **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_...`)

> **The app works without a key** — all pages load with mock data.
> The key enables LIVE AI: chat, translations, video scripts, predictions.

---

### 4. Set environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and set:
```
GROQ_API_KEY=gsk_your_actual_key_here
```

---

### 5. Run development server

```bash
npm run dev
```

Open: **http://localhost:3000**

---

### 6. Build for production

```bash
npm run build
npm start
```

---

## Deploy to Vercel (Free)

### Option A — Vercel CLI (fastest)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add environment variable
vercel env add GROQ_API_KEY
# Paste your key when prompted

# Deploy to production
vercel --prod
```

### Option B — GitHub + Vercel Dashboard

```bash
# Push to GitHub
git init
git add .
git commit -m "ET Newsroom v1.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/et-newsroom.git
git push -u origin main
```

Then:
1. Go to **https://vercel.com** → New Project
2. Import your GitHub repo
3. Click **Deploy**
4. Go to **Settings → Environment Variables**
5. Add `GROQ_API_KEY` = your key
6. Click **Redeploy**

Your app will be live at `https://et-newsroom-xyz.vercel.app`

---

## Project Structure

```
et-newsroom/
├── app/
│   ├── api/
│   │   ├── chat/route.ts        ← News Navigator AI chat
│   │   ├── news/route.ts        ← My ET personalized signal
│   │   ├── translate/route.ts   ← Vernacular adaptation
│   │   ├── video/route.ts       ← Video script generation
│   │   └── story/route.ts       ← Story Arc AI predictions
│   ├── my-et/page.tsx
│   ├── navigator/page.tsx
│   ├── video-studio/page.tsx
│   ├── story-arc/page.tsx
│   ├── vernacular/page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Navigation.tsx
│   └── ui/
│       └── animated-gradient-background.tsx
├── lib/
│   ├── groq.ts                  ← AI client
│   └── utils.ts                 ← Mock data + utilities
├── .env.example
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

---

## API Routes Reference

### POST /api/chat
News Navigator AI chat.
```json
{ "messages": [...], "context": "briefing text", "topic": "RBI Policy" }
```

### POST /api/news
Personalized AI market signal.
```json
{ "persona": "Mutual Fund Investor", "interests": ["SIP", "Large Cap"] }
```

### POST /api/translate
Vernacular adaptation.
```json
{ "text": "English article...", "targetLang": "hi" }
```

### POST /api/video
Video script generation.
```json
{ "article": "Article text...", "duration": "90" }
```

### POST /api/story
AI story predictions.
```json
{ "storyId": "rbi-policy", "storyLabel": "RBI Monetary Policy Cycle" }
```

---

## Troubleshooting

**`Module not found: @/...`**
Check `tsconfig.json` — paths should be `"@/*": ["./*"]` (not `"./src/*"`)

**`npm install` fails**
Try: `npm install --legacy-peer-deps`

**AI features not working**
- Check `.env.local` exists and has your key
- Restart the dev server after adding the key: `Ctrl+C` then `npm run dev`
- Check the browser console and terminal for error messages

**Port 3000 already in use**
```bash
npm run dev -- -p 3001
```

---

## License

MIT — Built for demonstration purposes.
