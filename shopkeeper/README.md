# Lingotran Learning Enhancements – Become the Shopkeeper + Sound Mechanics

A French learning activity added to Lingotran's **Cambridge French – Grade 7** course,
as the last lesson of **Chapter 16 · Partitive Articles**.
The learner is a shopkeeper: a customer asks for products in French (du / de la / de l' / des),
the learner taps products (hears each French word), fills the basket and checks the order.

Plain **HTML + CSS + JavaScript**. No installs, no build step, no internet needed except for fonts.

---

## 🆕 Chapter 17 · Sound Mechanics – Master French Sounds

A French pronunciation chapter added after the Shopkeeper chapter: nasal vowels, the French R,
silent letters, vowel combinations, connected speech and a review. It uses mouth diagrams, listening challenges, the microphone, feedback and saved progress.

**To run everything (Shopkeeper + Sound Mechanics):** double-click **`start-lingotran.bat`**,
then use **http://localhost:5500** (the microphone only works on localhost, not on a double-clicked file).
Full details, demo guide and limitations: **`sound-mechanics/README.md`**.

Changed for Chapter 17 (originals saved in `backup-before-sound-mechanics/`):
- `js/course.js`: added Chapter 17 and its 6 lessons, `TOTAL_LESSONS` 46 → 52
- `js/app.js`: Chapter 17 rows open Sound Mechanics and show ✓/NEW/Resume, the course count includes them, and **My Progress** opens the Sound Mechanics progress page
- `README.md`: this section

---

## ▶ How to run it (Shopkeeper only)

**Option 1 (easiest):** double-click `index.html`. It opens in Chrome.

**Option 2 (best while editing):** in VS Code, install the **Live Server** extension,
right-click `index.html` → **Open with Live Server**. The page reloads every time you save a file.

Then: scroll to **Chapter 16 · Partitive Articles** → **Become the Shopkeeper** → **▶ Start Activity**.

Tip: open `index.html#play` to jump straight into the activity.
To reset the ✓ (lesson completed), open DevTools (Ctrl+Shift+I) → Console → `localStorage.clear()` → refresh.

---

## 📂 What each file does

```
Lingotran-Learning-Enhancements/
├── index.html            ← the page: Lingotran sidebar, top bar, course header + the lesson player box
├── css/
│   ├── platform.css      ← look of the Lingotran page (sidebar, chapter cards, progress bar)
│   └── shopkeeper.css    ← look of the activity (customer, products, basket, completion)
└── js/
    ├── course.js         ← DATA: the list of chapters and lessons shown on My Learning
    ├── shop-data.js      ← DATA: products on the shelf + the 3 customers and their orders
    ├── audio.js          ← French voice (🔊) and the 🎤 speaking check
    ├── shopkeeper.js     ← MAIN LOGIC of the activity (intro → customers → check order → finish)
    └── app.js            ← draws the chapter list, opens / closes the activity, saves "completed"
```

| I want to change…                     | Open this file        |
|---------------------------------------|-----------------------|
| Colours / sizes of the Lingotran page | `css/platform.css`    |
| Colours / layout of the activity      | `css/shopkeeper.css`  |
| Products, customers, what they order  | `js/shop-data.js`     |
| How the order is checked / feedback   | `js/shopkeeper.js` → `check()` |
| Voice speed or speaking check         | `js/audio.js`         |
| Chapter / lesson names                | `js/course.js`        |

## 👀 Read the code in this order
1. `index.html` – see the page skeleton.
2. `js/shop-data.js` – the products and customers (easy to read, just data).
3. `js/shopkeeper.js` – the activity. Functions in order:
   `intro()` → `customer()` → `draw()` → `check()` → `served()` → `finish()`.
4. `js/app.js` – how the lesson is opened from Chapter 16 and marked as done.
5. The two CSS files.

## 🧠 How the activity works (short)
- **Customer:** `customer()` picks the current customer and speaks their French line (`Audio_FR.say`).
- **Tap a product:** adds 1 to `basket`, shows the word card (French + English + article), says the word.
- **Basket:** `−` / `+` / `✕` change `basket`, then `draw()` redraws the screen.
- **Check My Order:** `check()` compares `basket` with the customer's `items` and lists what is
  missing, wrong amount, or extra. Only when everything matches does `served()` show the thank-you.
- **Finish:** after 3 customers, `finish()` shows the French words with 🔊 and marks the lesson done
  (saved in the browser with `localStorage`).
- **🎤 Say it:** only shown if the browser supports speech recognition (Chrome/Edge). No fake mic.

## Notes
- Only the Shopkeeper lesson is clickable. Other lessons and sidebar links show "Not part of this demo".
- Chapter names were copied from learn.lingotran.com (My Learning). This is a local prototype only:
  nothing is connected to the live Lingotran website.
