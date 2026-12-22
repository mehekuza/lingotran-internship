# Sound Mechanics – Master French Sounds

A French pronunciation chapter for the Lingotran learner app. Learners **hear** a sound, **see** how the mouth makes it, **say** it into the microphone, get **feedback**, take **listening challenges**, and their **progress is saved**.

It sits inside the **Lingotran-Learning-Enhancements** project as **Chapter 17** of *Cambridge French – Grade 7*, right after Chapter 16 with the *Become the Shopkeeper* game. It uses the same Lingotran look: navy sidebar, purple gradient, and the white lesson screen with soft purple and peach glows. It is a **local demo**. Nothing is deployed, hosted or pushed.

---

## 1. Run it locally (Windows)

**You need:** Node.js 18 or newer, Google Chrome or Microsoft Edge, a microphone, and an internet connection (needed for speech recognition, see §6).

**Easiest:** double-click **`start-lingotran.bat`** in the `Lingotran-Learning-Enhancements` folder.
It starts the local server and opens **http://localhost:5500** in your browser. Keep the black window open while you use the app. Closing it stops the app.

**From VS Code:** open the `Lingotran-Learning-Enhancements` folder → **Terminal → New Terminal** →
```
node sound-mechanics/server.js
```
then open **http://localhost:5500**. Stop with **Ctrl + C**.

The server serves the **whole project**, so the Shopkeeper page and Sound Mechanics work together.

Automated checks (inside the `sound-mechanics` folder): `npm test`

> ⚠ Don't double-click `sound-mechanics/index.html`. Browsers block the microphone on `file://` pages. Always use `http://localhost:5500`.

No `npm install` is needed. The project has **zero dependencies**.

### Audio: install a French voice (one-time)
Model audio uses the browser's built-in French voice.
- **Edge** already has natural French voices (e.g. *Denise*). This is the best option.
- **Chrome** usually has "Google français". It needs internet.
- If the top-right chip says **"⚠ No French voice installed"**: Windows **Settings → Time & language → Speech → Manage voices → Add voices → Français (France)**, then restart the browser.

---

## 2. Folder structure

```
Lingotran-Learning-Enhancements/
├── index.html, css/, js/      Your Lingotran page + Shopkeeper game (Chapter 16)
│   └── js/course.js, js/app.js  now also list Chapter 17 and open Sound Mechanics
├── start-lingotran.bat        Double-click to start everything
└── sound-mechanics/
├── index.html                 Lesson player + My Progress (uses ../css/platform.css for the shell)
├── server.js                  Tiny local web server for the whole project (no packages)
├── start-sound-mechanics.bat  Same as start-lingotran.bat
├── package.json               npm start / npm test
├── css/
│   └── sound-mechanics.css    All styling, matched to Lingotran
├── js/
│   ├── content/
│   │   ├── lexicon.js         Verified word list: every word + IPA + meaning + homophones
│   │   └── units.js           The 5 units: steps, explanations, questions, speaking items
│   ├── validate.js            Checks every activity before it is shown
│   ├── app.js                 Pages, lesson player, challenges, results, progress page
│   ├── audio.js               Plays model audio (French text-to-speech or recorded files)
│   ├── speech.js              Microphone, recording, speech recognition, feedback logic
│   ├── diagrams.js            Mouth / tongue / lips diagrams (SVG)
│   ├── progress.js            Saves progress + achievements in localStorage
│   └── pronunciation-api.js   OPTIONAL phoneme-scoring service (switched off)
└── tests/
    └── run-tests.js           26 automated checks (content + feedback logic)
```

---

## 3. What's implemented

| Area | What works |
|---|---|
| **Placement** | **Chapter 17 of "Cambridge French – Grade 7"** on the same My Learning page as the Shopkeeper game. Each unit is a lesson row with ✓, NEW, Start/Resume/Redo, and the course progress bar counts them (52 lessons). |
| **5 modules** | Nasal Vowels (/ɑ̃/ /ɔ̃/ /ɛ̃/ /œ̃/), The French R (/ʁ/), Silent Letters, Vowel Combinations (ou, oi, eu, ai, eau), Connected Speech (liaison + enchaînement) |
| **Review unit** | Unlocks after 2 units. Uses **only** questions from units you finished, and gives a different selection each run. |
| **Learning flow** | Introduce → explain → play audio → diagram → replay → speak → feedback → challenge → result → saved → continue to next unit |
| **Controls** | Listen, Slow, Record, Stop, Retry, Previous/Next word, Previous/Next step, Retry question, Practise again, Continue learning, Exit (with "Keep Learning / Exit" confirm, like Lingotran) |
| **Challenges** | Hear & Identify, Similar Sound (minimal pairs), Sound Detective (rule spotting), Silent Letter (tap the letters), Listen & Repeat, Pronunciation Challenge, Phrase Practice |
| **Microphone** | Permission request, recording state, processing state, playback of your own recording next to the model, retry |
| **Error handling** | Permission blocked, no microphone, mic busy, insecure page, browser without recognition, recognition offline/blocked, nothing heard |
| **Progress** | Steps reached, completed units, first-try accuracy, attempts, speaking attempts, recognition results, self-ratings, 9 achievements. **Survives refresh.** Reset button. |
| **Regional notes** | /œ̃/ vs /ɛ̃/ merger, rolled R, "ai" as /ɛ/ or /e/ |
| **Responsive** | Desktop, tablet, phone |

---

## 4. Demo guide for your mentor (about 10 minutes)

1. Double-click **start-lingotran.bat** → **http://localhost:5500** opens in Chrome/Edge.
2. **My Learning** shows *Cambridge French – Grade 7*. Show **Chapter 16 → Become the Shopkeeper**, then scroll to **Chapter 17: Sound Mechanics** with 5 lessons + Sound Review (locked).
3. Open **Nasal Vowels** → **▶ Start Lesson**.
4. Intro screen → **Next**.
5. **Sound 1 /ɑ̃/**: point at the diagram (lowered soft palate, air through the nose = blue arrows). Click ▶ on *sans*, *enfant*, then **Play all**.
6. **Compare** step: play *sans* vs *son*, and *bon* vs *bonne* (oral vs nasal).
7. **Listen and repeat**: click **Listen**, then **Record**. Allow the microphone. Say *sans*. Show:
   - the green "Recognised correctly" message and what the recogniser heard,
   - your recording next to the **Model** button,
   - the self-check buttons.
   Then say **"son"** on purpose. The app says *"It sounded like 'son' /sɔ̃/"* and gives the nasal-vowel tip.
8. **Hear and identify**: the word plays automatically. Pick a wrong answer on purpose to show the explanation, then **Retry question**.
9. **Sound detective**: *bonne*. Is "onn" nasal? (No, the n is pronounced.)
10. Finish the unit and show the **Result** page: real numbers, "Worth another look", new achievements.
11. Click **Continue learning: The French R**, show the friction diagram, then press **✕ → Exit**. You're back on Chapter 17 and Nasal Vowels has a ✓ (course count went up by 1).
12. Click **My Progress** in the sidebar: per-unit stats, completed challenges list, achievements, content check (*"… activities checked – 0 problems"*).
13. Press **F5 / refresh**. Everything is still there.
14. (Optional) Show **Silent Letters → Silent letter challenge** (tap letters) and **Connected Speech → ils ont vs ils sont**.
15. (Optional) Terminal: `npm test` → 26 passed.

---

## 5. Main components explained

- **`lexicon.js` (word bank):** Every French word used anywhere, with its IPA (pronunciation), English meaning and *homophones* (spellings that sound identical, like *sans / cent / sang*).
- **`units.js` (lessons):** Each unit is a list of **steps**: `intro`, `sound`, `rules`, `compare`, `speak`, `quiz`, `silent`, `result`. The app has one generic player that knows how to show each step type, so adding content means adding data, not code.
- **`validate.js`:** Runs before anything is shown (and in `npm test`). If an activity fails, it's **hidden** and listed in the console.
- **`app.js`:** The router (`#/course`, `#/play/nasal`, `#/progress`), the course page, the lesson player, the review builder, the result and progress pages.
- **`speech.js`:** Records the voice, runs speech recognition and compares the result with the expected word (`evaluate()`).
- **`audio.js`:** Speaks the exact displayed text in French. If a lexicon entry has `audio: '/path.mp3'`, it plays that real recording instead.
- **`diagrams.js`:** Draws the mouth from a few numbers (tongue front/back height, jaw, lip shape, nose open or closed).
- **`progress.js`:** Saves everything in the browser's `localStorage` under `lingotran.soundMechanics.v1`.

---

## 6. How pronunciation feedback works (be honest about this!)

1. **Record:** the browser's `getUserMedia` + `MediaRecorder` captures your voice so you can **play it back next to the model**. This works in Chrome, Edge, Firefox and Safari.
2. **Recognise:** in Chrome/Edge, the **Web Speech API** (`SpeechRecognition`, language `fr-FR`) turns your speech into text and returns up to 5 guesses. **Chrome sends the audio to Google's online speech service, so this needs internet.**
3. **Compare** (`evaluate()` in `speech.js`):
   - guess = target word, or a word that sounds identical (e.g. *cent* for *sans*) → **"Recognised correctly"**
   - guess = the minimal-pair partner (e.g. *son* for *sans*, *petite* for *petit*, *ils sont* for *ils ont*) → **"It sounded like 'son'"** + a tip for that exact sound
   - phrase with words missing → **"Part of it was recognised. Missing: …"**
   - anything else → **"Word not recognised"** + what it heard + listen-again tip
   - nothing heard → **"We didn't hear anything"**
4. **Self-assessment:** the learner rates *Like the model / Close / Needs practice*.

**What it does NOT do:** it does **not** score accent or individual sounds. Speech-to-text only says *which words* it heard. A strong English accent can still be "recognised". The app never shows a made-up pronunciation score. Every number on the result and progress pages comes from real answers and real recognition results.

**Optional upgrade:** real phoneme scoring needs a service like **Azure AI Speech – Pronunciation Assessment** or **Speechace**, called from a backend so the API key stays secret. `js/pronunciation-api.js` is the single place to plug it in. It's switched off.

---

## 7. How content stays relevant to each sound

1. **One verified word list.** Every word must be in `lexicon.js` with its IPA. Spelling is checked against this list.
2. **Automatic checks** (`validate.js`). Before showing an activity:
   - the word exists in the verified list
   - the target sound is **really in the word's IPA** (e.g. every R-unit speaking word contains /ʁ/)
   - sound-explainer words use the spelling being taught (an/am/en/em…)
   - the correct answer is one of the options; options are unique
   - every question has an explanation
   - audio text = displayed text (and in "similar sound" questions, the audio is the correct word)
   - highlights and silent-letter positions point at real letters
   - difficulty (level 1 → 3) never goes down inside an activity
   Anything that fails is **removed**, never shown.
3. **No random generation.** Questions are written by hand per concept, not generated by AI at runtime.
4. **Review only uses finished units.** It never brings in a new concept.
5. **Tests** (`npm test`) prove the validator catches bad content (wrong word, missing sound, bad answer, mismatched audio, wrong letter index, falling difficulty).

---

## 8. Known limitations

- **Model audio is synthetic** (browser text-to-speech), not native-speaker recordings. Quality depends on the voice installed. Real Lingotran recordings can be dropped in with `audio:` in `lexicon.js`.
- **The TTS voice may merge /œ̃/ and /ɛ̃/** (*brun / brin*), like many Paris speakers. The lesson explains this.
- **Speech recognition is word-level only** (see §6). Very short single words are harder for recognisers than phrases, and homophones can't be told apart. That's why homophones count as correct.
- **Speech recognition needs Chrome or Edge + internet.** Firefox has no recognition: you can still record, compare and self-assess (the app says so).
- **Progress is saved per browser** (localStorage), not on a server or across devices.
- **Not wired into the real Lingotran codebase.** I didn't have access to the company source code, so it plugs into your local Lingotran-style prototype (the Shopkeeper project), not the live site.
- **Testing:** the whole flow was clicked through automatically in headless Chrome (all 6 units, quizzes, silent-letter challenge, retry, results, progress, refresh, mobile size, mic-error messages), with 0 console errors. Real microphone + real speech recognition + real French voice could **not** be tested in that environment, so do one practice run on your laptop before the demo.

---

## 9. How it's connected to the Shopkeeper page

- `js/course.js` has **Chapter 17** with 6 lessons whose type is `sm:<unit>` (e.g. `sm:nasal`). `TOTAL_LESSONS` went from 46 to **52**.
- `js/app.js` reads Sound Mechanics' saved progress (`localStorage` key `lingotran.soundMechanics.v1`) to show ✓ / NEW / Resume and to count finished lessons. **▶ Start Lesson** opens `sound-mechanics/index.html#/play/<unit>`.
- Sound Mechanics' **✕ Exit** and **Back to My Learning** go to `index.html#ch17`. **My Progress** in the sidebar opens the Sound Mechanics progress page.
- The originals of the 3 changed files are in `backup-before-sound-mechanics/`.

## 10. Adding a new sound later

1. Add the words to `lexicon.js` with IPA.
2. Add a unit object to `UNITS` in `units.js` (copy an existing one, keep the same step types).
3. Add a diagram preset in `diagrams.js` if needed.
4. Run `npm test`. The validator tells you if any word, sound or answer doesn't fit.
