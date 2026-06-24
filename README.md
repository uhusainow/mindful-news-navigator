# Mindful News Navigator — clickable prototype

A clickable **design prototype** of the *Mindful News Navigator*, an AI-powered news app concept that reduces
**news anxiety** by filtering out overwhelming content, summarizing stories at a chosen level of detail, offering
calm audio, and answering follow-up questions — all while keeping the user transparently in control.

Built for the HumanAIInterfaces course, **Group 12** (Aino Kurri, Umar Husainow, Peppi Sundell, Patrick Schmiedek,
Sanni Saarinen) as Task 6, Part 1.

## ⚠️ This is a concept prototype — there is NO real AI

Everything that looks like "AI" is **pre-scripted (wizard-of-oz)**:

- **Summaries** at each Detail Level are hand-written variants stored in [`src/data.ts`](src/data.ts).
- The **AI chat assistant** replies from a small set of canned answers, chosen by simple keyword matching
  ([`src/lib.ts`](src/lib.ts) → `fakeAnswer`). **No language model is ever called.**
- **News articles** are a fixed, hand-written pool — there is no live news API.
- **Audio** ("Listen as podcast") uses the browser's built-in `speechSynthesis` (a native Web API, not an AI service).

What *is* genuinely functional: all navigation, the **Anxiety Profile** (trigger topics, tone, briefing length),
**rule-based feed filtering**, the **filtering-indicator banner**, the **"keep important local news"** safeguard, and
`localStorage` persistence (the profile really is "stored only on your device"). There is **no backend, no API key, and
no network request** — the app runs fully offline.

In a full build, these placeholders would be powered by an NLP summarizer, a sentiment/emotion model, a
recommendation engine, a text-to-speech service, and a news API (see the Task 4 technology diagram).

## Run locally

```bash
npm install
npm run dev      # opens a localhost URL — open it on a phone on the same Wi-Fi to test on mobile
```

```bash
npm run build    # type-checks and produces static files in dist/
npm run preview  # preview the production build
```

## Responsive

- **Desktop:** the app appears inside a centered phone frame (like the design mockup).
- **Phone (≤ 560px):** it goes full-screen like a real installed app.

## Hosting on GitHub Pages

This is a 100% static site. Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds and publishes `dist/` to GitHub Pages. After the first push:

1. In the repo, go to **Settings → Pages → Build and deployment → Source = GitHub Actions**.
2. The public URL will be `https://<your-username>.github.io/<repo-name>/`.

`vite.config.ts` uses `base: './'` (relative asset paths), so it works from any repo sub-path without extra config.

## Screen map

Welcome → Anxiety Profile setup (wizard) → Feed → Article detail (Detail-Level slider) → Filter / Anxiety Profile →
AI chat → Audio player → Re-calibration wizard. See [`../PART1_PROTOTYPE_SPEC.md`](../PART1_PROTOTYPE_SPEC.md) for the
full design spec.
