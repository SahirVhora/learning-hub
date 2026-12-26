# StudySpark — Adaptive Learning Hub & Printable Weekly Pack

An offline-first static web app / PWA for UK KS2 (Years 4–6) and 11+ families. It combines a 160-question curated bank across 5 subjects and 20 topics (including Year 6 / 11+ stretch items and offline SVG diagrams), Leitner spaced-repetition weak-spot tracking, optional 11+ pacing timer, multi-child profiles with editable daily goals, offline paper-mistake & paper-pack score logging, instant retry for missed questions, and A4 printable weekly booster PDFs.

**Live app:** <https://sahirvhora.github.io/learning-hub/>

## Unified StudySpark Suite

All modules share a persistent top shell (`suite-shell.css` / `suite-shell.js`), synced light/dark theme toggle, and unified cross-module **XP & Streak pill** aggregating progress across Adaptive Drills, Daily Word Workout, Printable Worksheets, and Year 4 SATs papers:

- `index.html` — Today's Adaptive Drill (PWA)
- `word-workout/index.html` — Daily Word Workout
- `worksheets/index.html` & `worksheets/quiz.html` — Printable Worksheets & Interactive Quiz
- `year4/index.html` — Year 4 SATs Papers
- `suite-pack.html` — 100% offline A4 Print-to-PDF **Weekly Practice Pack** (5 vocabulary words, 8 self-contained KS2 questions, and detachable Parent Answer Key)

![StudySpark Weekly Practice Pack](docs/screenshots/studyspark-weekly-pack.png)

## Run locally

```bash
npm start
```

Open <http://127.0.0.1:4322>. No account, API key, or build step is required. In this mode, the **Companion Family Apps** buttons open the live GitHub Pages URLs.

To serve the sibling static apps locally side by side:

```bash
npm run start:suite
```

Open <http://127.0.0.1:4322/learning-hub/>. Pure-static companion apps (`year4-prep`, `daily-word-workout`, `worksheet-generator`, `nobel-explorer`) then open locally at `../<app>/`; `11plus-prep` and `kiddoWorkbook` (School Quest) always open their live URLs because they are built Vite apps.

## Install as an offline app (PWA)

- **iPad / iPhone (Safari):** Open the hosted URL → tap **Share** → **Add to Home Screen**.
- **Mac / Windows / Android (Chrome or Edge):** Open the URL → click the **Install** icon in the address bar.

Once loaded once, the service worker caches the app shell, question bank, and logic modules so drills and PDF generation work offline.

## How adaptive learning works

- **Leitner spaced-repetition boxes:** Answering correctly promotes a question up a box (`1 → 2 → 5 → 12 → 30` days). Missing a question resets it to **Box 1** due today so it resurfaces quickly.
- **Instant retry & gentle pacing:** Finish any drill to immediately retry just the questions you missed. Toggle the opt-in **11+ pacing timer** to track calm time-per-question fluency (target ~45s) without pressure.
- **Offline paper-mistake logging & pack scoring:** Use **+ Log paper mistake** to record tricky questions from AE Tuition, CGP, Bond, or sibling apps, or tap **Record paper score** in **Weekly Pack (PDF)** after marking a printed worksheet to promote/reset each exact Leitner card in one pass.
- **Visual offline SVG diagrams:** Fraction grids, angle figures, coordinate grids, NVR shape sequences, symmetry shapes, and cube nets render cleanly inline in dark mode, light mode, and A4 print.
- **Weekly Pack (A4 PDF):** Builds a balanced 10-, 15-, or 20-question sheet (~60% weak spots / paper follow-ups and ~40% spiral review). Click **Print / Save A4 PDF**, pick **Practice sheet only**, **Parent answer key only**, or **Practice + Answer key**, and choose **Save as PDF** at A4 scale.

## Privacy & backups

All learner profiles, progress, streaks, and logged mistakes stay strictly in browser `localStorage` under `studyspark.v1`. There is no analytics, cloud sync, or backend.

Open **Parent Desk** to add, edit (rename, promote year group, set daily drill goal), switch, or delete child profiles, switch Light/Dark appearance or extra reading spacing, and download/restore JSON backups (maximum 512 KB, validated before import).

## Companion family apps

The **Family Hub** tab links to sibling apps in the `education/` folder when hosted side by side:

- `../11plus-prep/` (`https://sahirvhora.github.io/11plus-prep/`)
- `../kiddoWorkbook/` (`https://kiddo-workbook.vercel.app/`)
- `../year4-prep/` (`https://sahirvhora.github.io/year4-prep/`)
- `../daily-word-workout/` (`https://sahirvhora.github.io/daily-word-workout/`)
- `../worksheet-generator/` (`https://sahirvhora.github.io/worksheet-generator/`)
- `../nobel-explorer/` (`https://sahirvhora.github.io/nobel-explorer/`)

## Verify

```bash
npm test       # Question bank integrity, Leitner scheduling, Weekly Pack & backup validation
npm run test:e2e  # Desktop Chrome + Mobile Pixel 5 Playwright tests
```
