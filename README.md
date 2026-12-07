# SayKventures

**Learning and Practice for Mental Wellness-Centered Campus Response.** The original SayKventures game, first built in Gemini. It draws on psychological first aid (PFA) principles and has three scenarios (earthquake, super typhoon, campus fire), four short lessons, staff roles, and Look, Listen, Link practice with debriefs.

**Play:** https://eaadionido4ai-ui.github.io/saykventures/ (once GitHub Pages is on), or open `index.html` in a browser.

The full-motion version of the earthquake scenario lives in [saykventuresfm](https://github.com/eaadionido4ai-ui/saykventuresfm).

## Files

| File | What it holds |
|---|---|
| `index.html` | The playable game: one page with everything inside. Built from `src/`; do not edit by hand. |
| `src/App.tsx` | The game source (React), as made in Gemini |
| `src/main.jsx`, `src/input.css`, `tailwind.config.js`, `build.mjs` | The small build that turns the source into `index.html` |
| `img/` | Logo files the game shows (emblem, wordmark, full lockup, icon) |
| `brand/` | The original logo artwork: a (full lockup), b (emblem), c (wordmark) |
| `tests/smoke.cjs` | Opens the page, triages the earthquake scenario and starts a conversation |

## Changes from the uploaded Gemini file

Only these, so the game plays the same:

1. All 104 em dashes were replaced: with a colon in titles and headings, and with a comma or space inside sentences. A story script pass can polish the wording later.
2. The scenario cards now take their subtitle from after the colon, to match the new titles.
3. The English subtitle on the home screen and the page title now read "Learning and Practice for Mental Wellness-Centered Campus Response" (it was "Campus Psychological First Aid Learning & Disaster Response Simulator").
4. The real logo artwork is switched on (`useImageFiles: true`), with paths that work on GitHub Pages.

## Updating the game

1. Edit `src/App.tsx`.
2. Run `npm install` once, then `npm run build` to remake `index.html`.
3. Run `npm test`, and scan for em and en dashes before publishing.

## Credits and notes

Conceptualized and developed with AI assistance by Edward Andrew A. Dionido, Science Research Specialist II, UP Resilience Institute (UPRI).

- SayKventures: Sayantipikong Pagpapaunlad ng Kasanayan sa Sikolohiya ng Pakikitungo sa Panahon ng Sakuna. Working name; a name check is still pending.
- Look, Listen, Link follows *Psychological First Aid: Guide for Field Workers* (World Health Organization, War Trauma Foundation and World Vision International, 2011).
- Status: prototype, subject for code and content validation.
