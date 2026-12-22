# Learn French with Lingotran

An animated storytelling French-learning section for the Lingotran platform.

## What this is

A standalone demo (same pattern as `sound-mechanics/` and the main Shopkeeper page):
- Dashboard with 4 units, 24 lessons total.
- **Lesson 1 (Bonjour !)** is the fully-built demo lesson with animated scenes, vocabulary, 4 interactive activities, and speaking practice.
- Other lessons are locked placeholders (shown in the UI as 🔒).
- Matches the Lingotran platform theme (soft purple/peach glow, navy sidebar, green progress).

## How to open

Double-click `index.html` → opens in your default browser.
(Works best in **Google Chrome** — speech recognition only works there.)

## How to test Lesson 1

1. Open `index.html`.
2. See the hero banner with 2 Lingotran characters bobbing.
3. Click **Continue · Lesson 1** OR click **Start Lesson** on Lesson 1 card.
4. **Scenes (5)** — click 🔊 to replay French audio; click Next to move through scenes.
5. **Vocabulary** — 10 expressions, each with audio and "Save" button.
6. **4 Exercises** — match pairs → MCQ quiz (5 Qs) → fill-in-the-blanks → sentence ordering.
7. **Speaking** — click the mic, say the French phrase; it compares & gives % match. Chrome will ask for mic permission.
8. **Done screen** — XP totals shown. Close → dashboard shows Lesson 1 ✓ completed and progress updated.

## File structure

```
learn-french-with-lingotran/
├── index.html           Dashboard + lesson player shell
├── css/
│   ├── platform.css     Shared Lingotran theme
│   └── learn-french.css Styles (hero, player, activities, speaking)
├── js/
│   ├── course-data.js   Units & lessons list
│   ├── lesson1-data.js  Lesson 1 content (scenes, vocab, activities, characters)
│   ├── progress.js      localStorage progress tracking
│   ├── speak.js         Web Speech API wrapper (TTS + STT)
│   ├── activities.js    Interactive exercises (match, mcq, fill, order)
│   ├── lesson-player.js Full lesson flow
│   └── app.js           Dashboard
├── img/                 (reserved)
└── README.md
```

## Build status

- [x] Step 2 — Dashboard with hero, units, lesson cards
- [x] Step 3 — Lesson 1 animated player (5 scenes with Emma & Léo)
- [x] Step 4 — Vocabulary panel (10 expressions with audio)
- [x] Step 5 — 4 interactive activities (match, MCQ, fill, order)
- [x] Step 6 — Speaking practice with Web Speech API
- [x] Step 7 — Progress tracking (localStorage: XP, streak, vocab, completed lessons)
- [ ] Step 8 — Netlify deploy

## What's using free/built-in APIs (no keys needed)

- **French audio**: Browser's built-in `speechSynthesis` API with `fr-FR` voice.
- **Speech recognition**: Browser's built-in `SpeechRecognition` API (Chrome only, works offline-ish).
- **Progress storage**: Browser `localStorage`. Clears if you clear browser data.

## Known limitations

- Speech recognition only works in Chrome / Edge (not Firefox or Safari).
- Pronunciation scoring is a simple word-match (% of words matched). Real scoring would need a paid API.
- AI conversation practice (spec section 12) is not included — would need a free API key (Gemini/OpenAI) and backend; can be added later.
- No real backend/database — all progress is in `localStorage` for the demo.
- Lessons 2–24 are locked placeholders (per spec: "Only Lesson 1 needs to be fully populated").

## Resetting progress (for demos)

Open browser DevTools (Ctrl+Shift+I in Chrome) → Console → paste:
```js
Progress.reset(); location.reload();
```
