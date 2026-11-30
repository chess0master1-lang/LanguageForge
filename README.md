# LanguageForge

A personal, evidence-informed language education platform that runs entirely in the browser and installs on iPhone, iPad and desktop as a Progressive Web App.

- **313 studiable languages:** 9 authored full courses (Spanish, French, Egyptian Arabic, MSA, Levantine, Bohairic & Sahidic Coptic, Italian, Portuguese), 6 authored core courses (Syriac, Ancient Greek, Biblical Hebrew, Russian, Japanese, Korean), and sentence courses for ~285 more languages built from Tatoeba, Coptic SCRIPTORIUM and public-domain scripture, plus 13 sub-varieties via a related course — in a 344-entry library with honest support labels (31 still await reliable open data).
- **Advanced Lab (B2→C2):** authentic Wikipedia reading in any language with Wiktionary tap-to-define, C-tests, summary writing and a reading-volume log.
- FSRS spaced repetition, adaptive placement, personalised timelines, daily lessons balanced across Nation's Four Strands, unlimited practice, grammar academy, immersion reader, pronunciation lab, comparison lab, analytics with uncertainty.
- Local-first and offline. No account, no server, no recurring costs. Optional AI tutor uses **your own** Anthropic API key.

Sentence courses for 296 languages are built from [Tatoeba](https://tatoeba.org) (CC BY 2.0 FR); see [`docs/DATA.md`](docs/DATA.md) for every data source and licence.

See [`docs/PROGRESS.md`](docs/PROGRESS.md) for exact status, verification results and content limitations. An honest comparison with Rosetta Stone and Duolingo is in [`docs/COMPARISON.md`](docs/COMPARISON.md).

## Run locally

```powershell
python -m http.server 5173
```

Then open http://localhost:5173. (Any static file server works; there is no build step.)

## Test

```powershell
node --test tests/
```

## Deploy (free, stays online when your computer is off)

The app is static files. Any of these works; all provide HTTPS, which the service worker, microphone and speech features require.

**GitHub Pages**
1. Create a GitHub repository and push this folder.
2. Repository → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Open `https://<user>.github.io/<repo>/` on your iPhone in Safari → Share → **Add to Home Screen**.

**Netlify / Cloudflare Pages**: create a site from the folder (drag-and-drop on Netlify, or connect the repo); no build command, publish directory `/`.

Free-tier notes: GitHub Pages and Cloudflare Pages have generous bandwidth limits far above personal use; nothing in LanguageForge calls a paid service unless you enable the AI tutor with your own key.

After deploying an update, bump `VERSION` in `sw.js` so installed copies refresh their offline cache.

## Your data

Progress is stored in the browser on each device. Use **Settings → Export backup** to save a JSON file (API key excluded) and **Import** it on another device. Installed (Home Screen) web apps on iOS are exempt from Safari's 7-day storage eviction; regular backups are still recommended.

## Optional AI tutor

Settings → AI tutor → paste an Anthropic API key. The key is stored only in that browser and sent only to Anthropic's API; usage is billed to your Anthropic account. The default model is Claude Opus 5.5; Sonnet 5.5 and Haiku 5.5 are cheaper options. Without a key, the reference tutor answers from verified course content and guided conversations still work.

## Regenerate icons

```powershell
node scripts/make-icons.mjs
```
