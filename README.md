# Viral Lens — Instagram Topic & Trend Finder

A Next.js web app that researches a niche and generates a complete **viral
Instagram content brief**: trending subtopics, content ideas with formats,
scroll-stopping hooks, ready-to-post captions, and tiered hashtag clusters.

Results stream in section-by-section using structured AI output.

## Features

- **Trending Subtopics** — 5 rising topics in your niche with why they're trending
- **Viral Content Ideas** — 6 concepts (Reels, Carousels, Posts, Stories) with angle, hook & why it works
- **Scroll-Stopping Hooks** — 10 opening lines that win the first 2 seconds
- **Ready-to-Post Captions** — 3 styles, copy-to-clipboard
- **Hashtag Clusters** — Broad / Niche / Micro tiers with copy-all

## Tech

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with an Instagram-inspired gradient theme
- **Vercel AI SDK** (`streamObject`) for progressive structured streaming
- **Zod** schema for typed, validated output
- Supports **OpenRouter**, **Anthropic (Claude)**, and **OpenAI** — configurable via env (priority order: OpenRouter → Anthropic → OpenAI)

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure your AI provider

Copy the example env file and add at least one API key:

```bash
cp .env.local.example .env.local
```

```env
# OpenRouter (takes priority if set — one key, many models)
OPENROUTER_API_KEY=sk-or-...

# OR Anthropic
ANTHROPIC_API_KEY=sk-ant-...

# OR OpenAI
OPENAI_API_KEY=sk-...
```

Optional model overrides:

```env
OPENROUTER_MODEL=openrouter/free
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
OPENAI_MODEL=gpt-4o
```

> **OpenRouter** lets you access many models (Claude, GPT-4o, Llama, etc.)
> with a single API key. Browse models at [openrouter.ai/models](https://openrouter.ai/models)
> and set `OPENROUTER_MODEL` to the model slug.
>
> **Free by default** — the app uses `openrouter/free`, a router that
> auto-selects free models supporting the features your request needs
> (including structured outputs). No credits required. To use a specific free
> model, set `OPENROUTER_MODEL` to a slug ending in `:free`
> (e.g. `meta-llama/llama-3.3-70b-instruct:free`). Paid models need credits at
> [openrouter.ai/credits](https://openrouter.ai/credits).

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), enter a niche, and
generate.

## Scripts

| Command              | Description                  |
| -------------------- | ---------------------------- |
| `npm run dev`        | Start dev server             |
| `npm run build`      | Production build             |
| `npm run start`      | Run production server        |
| `npm run typecheck`  | TypeScript type checking     |
| `npm run lint`       | ESLint                       |

## How it works

1. You enter a niche (e.g. "sustainable fashion").
2. The client calls `POST /api/generate` with `{ niche }`.
3. The API route uses `streamObject` with a Zod schema to generate a typed
   `ViralBrief`, streaming partial JSON back.
4. The `useObject` hook on the client merges the partial object and renders
   each section as it arrives.

## Project structure

```
src/
├── app/
│   ├── api/generate/route.ts   # streamObject endpoint
│   ├── globals.css             # Tailwind + theme
│   ├── layout.tsx
│   └── page.tsx                # main UI + useObject
├── components/
│   ├── CopyButton.tsx
│   ├── ResultsDisplay.tsx      # renders all brief sections
│   ├── Section.tsx
│   └── TopicInput.tsx
└── lib/
    ├── ai.ts                   # provider switch (Anthropic/OpenAI)
    ├── prompts.ts              # viral strategist prompt
    └── schema.ts               # Zod schema for the brief
```
