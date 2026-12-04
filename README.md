# GISP Exam Practice

A mobile-friendly practice quiz for the GISCI Geospatial Core Technical Knowledge Exam (GISP), organized by the **2019 exam blueprint** used through the December 2026 exam.

## Features
- **221 original exam-style questions:** scenarios, select-all-that-apply, calculations, NOT/EXCEPT, and SQL and pseudocode reading. Each is tagged to a blueprint knowledge area (KSA).
- **Practice mode:** instant feedback, explanations, and tappable definitions for the terms in each answer.
- **Exam simulation:** timed at the real pace (2.4 min per question), with flagging, a question palette, and scoring at the end.
- **Choose your session:** topics by category, number of questions, unseen-first / missed-only / flagged-only pools, and a blueprint-weighted mix.
- **Progress tracking:** accuracy by category, session history, and a "practice missed questions again" option. Progress is saved in your browser.
- **Cross-device sync (optional):** sign in with Google to sync progress between devices via Firebase. Setup takes about 10 minutes; see [`SETUP-FIREBASE.md`](SETUP-FIREBASE.md).
- **Glossary:** all 777 study terms with full definitions, searchable and filterable.
- **Works offline** once loaded over HTTPS (service worker). Add it to your phone's home screen.

## Files
| File | Purpose |
|---|---|
| `index.html` | The app (no build step, no dependencies) |
| `questions.json` | Question bank |
| `glossary.json` | Full term definitions |
| `meta.json` | Blueprint categories, weights and KSA labels |
| `firebase-config.js` | Your Firebase settings (leave as `null` to run without sync) |
| `firestore.rules` | Database security rules to paste into Firebase |
| `SETUP-FIREBASE.md` | Step-by-step sync setup |
| `sw.js`, `manifest.webmanifest`, icons | Offline and home-screen support |
| `classic.html`, `terms.json` | The original term-matching drill |

## Notes
These questions are original practice material written to mirror the exam's format and blueprint. They are not GISCI questions, and this project is not affiliated with or endorsed by GISCI. Use GISCI's official practice exam alongside it.

To update questions, edit `questions.json` and bump `CACHE` in `sw.js` so phones fetch the new version.
