/* ============================================================
   Lesson 1 — Bonjour !  (content + characters)
   ============================================================ */

/* ---------- Reusable character SVGs ---------- */
/* Three recurring Lingotran characters — same look every lesson.
   Each character has: body + head + hair + eyes + arms + mouth-closed + mouth-open
   The mouth-closed / mouth-open pair are swapped by CSS when the character is "talking". */
const CHARACTERS = {

  /* Emma — tourist, brown hair, orange top */
  emma: () => `
    <g class="char char-emma">
      <ellipse class="shadow" cx="0" cy="110" rx="34" ry="5" fill="#00000022"/>
      <g class="arm arm-left"  transform="translate(-26,60)"><rect x="-6" y="0" width="12" height="38" rx="6" fill="#ff6b4a"/></g>
      <g class="arm arm-right" transform="translate(26,60)"><rect  x="-6" y="0" width="12" height="38" rx="6" fill="#ff6b4a"/></g>
      <rect class="body" x="-26" y="48" width="52" height="60" rx="14" fill="#ff6b4a"/>
      <rect x="-28" y="68" width="56" height="12" rx="3" fill="#ff8569"/>
      <g class="head">
        <circle cx="0" cy="22" r="24" fill="#fbd7bd"/>
        <path d="M-22 22 Q0 -8 22 22 Q22 2 0 -4 Q-22 2 -22 22z" fill="#3a1f0b"/>
        <circle cx="-23" cy="18" r="2.4" fill="#3a1f0b"/>
        <circle cx="23" cy="18" r="2.4" fill="#3a1f0b"/>
        <circle cx="-8" cy="23" r="2.2" fill="#2a1704"/>
        <circle cx="8" cy="23" r="2.2" fill="#2a1704"/>
        <g class="mouth-closed">
          <path d="M-7 32 Q0 38 7 32" stroke="#2a1704" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>
        <g class="mouth-open">
          <ellipse cx="0" cy="34" rx="5" ry="6" fill="#2a1704"/>
          <ellipse cx="0" cy="36" rx="3" ry="2.5" fill="#ff7a8a"/>
        </g>
        <circle cx="-14" cy="30" r="3" fill="#ff8aa0" opacity="0.6"/>
        <circle cx="14" cy="30" r="3" fill="#ff8aa0" opacity="0.6"/>
      </g>
    </g>
  `,

  /* Léo — café worker, black hair, purple top, apron */
  leo: () => `
    <g class="char char-leo">
      <ellipse class="shadow" cx="0" cy="110" rx="34" ry="5" fill="#00000022"/>
      <g class="arm arm-left"  transform="translate(-26,60)"><rect x="-6" y="0" width="12" height="38" rx="6" fill="#5b21b6"/></g>
      <g class="arm arm-right" transform="translate(26,60)"><rect  x="-6" y="0" width="12" height="38" rx="6" fill="#5b21b6"/></g>
      <rect class="body" x="-26" y="48" width="52" height="60" rx="14" fill="#5b21b6"/>
      <rect x="-26" y="60" width="52" height="48" fill="#f6ecff"/>
      <rect x="-26" y="60" width="52" height="4" fill="#5b21b6"/>
      <g class="head">
        <circle cx="0" cy="22" r="24" fill="#f6c89f"/>
        <path d="M-24 18 Q0 -8 24 18 Q20 0 0 -4 Q-20 0 -24 18z" fill="#0b0b0b"/>
        <circle cx="-8" cy="23" r="2.2" fill="#2a1704"/>
        <circle cx="8" cy="23" r="2.2" fill="#2a1704"/>
        <g class="mouth-closed">
          <path d="M-7 32 Q0 38 7 32" stroke="#2a1704" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>
        <g class="mouth-open">
          <ellipse cx="0" cy="34" rx="5" ry="6" fill="#2a1704"/>
          <ellipse cx="0" cy="36" rx="3" ry="2.5" fill="#ff7a8a"/>
        </g>
        <path d="M-20 42 Q-10 38 0 42" stroke="#3a1f0b" stroke-width="1.4" fill="none"/>
      </g>
    </g>
  `,

  /* Camille — baker, light blonde hair, green top */
  camille: () => `
    <g class="char char-camille">
      <ellipse class="shadow" cx="0" cy="110" rx="34" ry="5" fill="#00000022"/>
      <g class="arm arm-left"  transform="translate(-26,60)"><rect x="-6" y="0" width="12" height="38" rx="6" fill="#12a16b"/></g>
      <g class="arm arm-right" transform="translate(26,60)"><rect  x="-6" y="0" width="12" height="38" rx="6" fill="#12a16b"/></g>
      <rect class="body" x="-26" y="48" width="52" height="60" rx="14" fill="#12a16b"/>
      <g class="head">
        <circle cx="0" cy="22" r="24" fill="#fbd7bd"/>
        <path d="M-24 24 Q-20 -6 0 -6 Q20 -6 24 24 Q22 6 0 0 Q-22 6 -24 24z" fill="#e8c76a"/>
        <circle cx="-8" cy="23" r="2.2" fill="#2a1704"/>
        <circle cx="8" cy="23" r="2.2" fill="#2a1704"/>
        <g class="mouth-closed">
          <path d="M-7 32 Q0 38 7 32" stroke="#2a1704" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>
        <g class="mouth-open">
          <ellipse cx="0" cy="34" rx="5" ry="6" fill="#2a1704"/>
          <ellipse cx="0" cy="36" rx="3" ry="2.5" fill="#ff7a8a"/>
        </g>
      </g>
    </g>
  `
};

/* ---------- Scene backgrounds ---------- */
const SCENES_BG = {

  /* Scene 1 — Café exterior, Parisian street */
  cafeExterior: `
    <defs>
      <linearGradient id="sky1" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fcd5b8"/>
        <stop offset="1" stop-color="#f6eeff"/>
      </linearGradient>
    </defs>
    <rect width="800" height="420" fill="url(#sky1)"/>
    <!-- street -->
    <rect y="340" width="800" height="80" fill="#c7b4a3"/>
    <rect y="338" width="800" height="4" fill="#8b7566"/>
    <!-- café building -->
    <rect x="130" y="100" width="540" height="240" fill="#f3eadb"/>
    <rect x="130" y="100" width="540" height="40" fill="#5b21b6"/>
    <text x="400" y="128" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#fff" letter-spacing="2">CAFÉ DE PARIS</text>
    <!-- window -->
    <rect x="170" y="160" width="200" height="140" fill="#dcefff" stroke="#8a7761" stroke-width="3"/>
    <line x1="270" y1="160" x2="270" y2="300" stroke="#8a7761" stroke-width="2"/>
    <line x1="170" y1="230" x2="370" y2="230" stroke="#8a7761" stroke-width="2"/>
    <!-- door -->
    <rect x="430" y="180" width="110" height="160" fill="#8b5a3c"/>
    <rect x="440" y="195" width="90" height="70" fill="#dcefff"/>
    <circle cx="525" cy="260" r="3" fill="#f3d675"/>
    <!-- chalkboard -->
    <rect x="570" y="200" width="80" height="100" fill="#2d3a2e" stroke="#8b5a3c" stroke-width="4"/>
    <text x="610" y="225" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="11" font-weight="800" fill="#fff">MENU</text>
    <text x="610" y="245" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="8" fill="#fff">Café 2€</text>
    <text x="610" y="258" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="8" fill="#fff">Croissant 3€</text>
    <text x="610" y="271" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="8" fill="#fff">Pain 1€</text>
    <!-- lamp -->
    <line x1="700" y1="100" x2="700" y2="190" stroke="#2c2c2c" stroke-width="3"/>
    <circle cx="700" cy="195" r="10" fill="#ffd97d"/>
  `,

  /* Scene 2+ — Café interior with counter */
  cafeInterior: `
    <defs>
      <linearGradient id="wall2" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fbeedb"/>
        <stop offset="1" stop-color="#f4dcbd"/>
      </linearGradient>
    </defs>
    <rect width="800" height="420" fill="url(#wall2)"/>
    <!-- floor -->
    <rect y="340" width="800" height="80" fill="#a97e5a"/>
    <!-- counter -->
    <rect x="0" y="260" width="800" height="90" fill="#5b3a22"/>
    <rect x="0" y="260" width="800" height="8" fill="#8b5a3c"/>
    <!-- shelf behind -->
    <rect x="80" y="80" width="640" height="140" fill="#e9d2b2" stroke="#8b5a3c" stroke-width="2"/>
    <line x1="80" y1="130" x2="720" y2="130" stroke="#8b5a3c" stroke-width="2"/>
    <line x1="80" y1="180" x2="720" y2="180" stroke="#8b5a3c" stroke-width="2"/>
    <!-- bottles and cups on shelf -->
    <rect x="110" y="95" width="18" height="30" fill="#7a3e19"/>
    <rect x="140" y="92" width="16" height="33" fill="#355e1d"/>
    <rect x="170" y="98" width="18" height="27" fill="#a93e19"/>
    <rect x="210" y="145" width="22" height="30" rx="3" fill="#fff"/>
    <rect x="245" y="145" width="22" height="30" rx="3" fill="#fff"/>
    <rect x="280" y="145" width="22" height="30" rx="3" fill="#fff"/>
    <rect x="320" y="195" width="30" height="20" rx="3" fill="#5b21b6"/>
    <rect x="370" y="195" width="30" height="20" rx="3" fill="#ff6b4a"/>
    <!-- espresso machine -->
    <rect x="500" y="170" width="80" height="60" rx="6" fill="#2c2c2c"/>
    <circle cx="520" cy="200" r="8" fill="#555"/>
    <circle cx="560" cy="200" r="8" fill="#555"/>
    <rect x="510" y="215" width="60" height="4" fill="#888"/>
    <!-- a cup on the counter -->
    <ellipse cx="600" cy="265" rx="18" ry="6" fill="#fff"/>
    <rect x="582" y="252" width="36" height="16" rx="2" fill="#fff"/>
    <ellipse cx="600" cy="252" rx="18" ry="5" fill="#3a2518"/>
  `,

  /* Scene 5 — exit, slight wave */
  cafeExit: `
    <defs>
      <linearGradient id="sky5" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#f6eeff"/>
        <stop offset="1" stop-color="#fcd5b8"/>
      </linearGradient>
    </defs>
    <rect width="800" height="420" fill="url(#sky5)"/>
    <rect y="340" width="800" height="80" fill="#c7b4a3"/>
    <rect x="200" y="80" width="460" height="260" fill="#f3eadb"/>
    <rect x="200" y="80" width="460" height="40" fill="#5b21b6"/>
    <text x="430" y="108" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="22" font-weight="800" fill="#fff" letter-spacing="2">CAFÉ DE PARIS</text>
    <rect x="370" y="150" width="130" height="190" fill="#8b5a3c"/>
    <rect x="382" y="166" width="106" height="80" fill="#dcefff"/>
    <!-- small hearts floating -->
    <path d="M550 180 l6 -6 6 6 -6 10 z" fill="#ff6b4a" opacity="0.7"/>
    <path d="M580 220 l5 -5 5 5 -5 8 z" fill="#5b21b6" opacity="0.6"/>
    <path d="M250 200 l5 -5 5 5 -5 8 z" fill="#ff6b4a" opacity="0.6"/>
  `
};

/* ---------- Lesson 1 content ---------- */
const LESSON_1 = {
  id: "l1",
  number: 1,
  title: "Bonjour !",
  subtitle: "Greetings in a Parisian café",
  level: "A1",
  duration: "6 min",
  objectives: [
    "Say hello in French",
    "Introduce yourself",
    "Ask someone's name",
    "Say goodbye politely"
  ],

  /* ---------- Animated scenes ---------- */
  scenes: [
    {
      id: "s1",
      title: "Scene 1 · Walking into the café",
      bg: "cafeExterior",
      characters: [
        { who: "emma", x: 400, y: 215, expr: "smile", scale: 1.1 }
      ],
      bubbles: [
        { who: "emma", text: "Bonjour !", side: "right" }
      ],
      fr: "Bonjour !",
      en: "Hello! / Good day!"
    },
    {
      id: "s2",
      title: "Scene 2 · Meeting the café worker",
      bg: "cafeInterior",
      characters: [
        { who: "emma", x: 260, y: 230, expr: "smile", scale: 1 },
        { who: "leo",  x: 540, y: 230, expr: "smile", scale: 1 }
      ],
      bubbles: [
        { who: "leo",  text: "Bonjour madame !", side: "left" },
        { who: "emma", text: "Bonjour !", side: "right" }
      ],
      fr: "— Bonjour madame !  — Bonjour !",
      en: "— Hello, madam!  — Hello!"
    },
    {
      id: "s3",
      title: "Scene 3 · Introducing themselves",
      bg: "cafeInterior",
      characters: [
        { who: "emma", x: 260, y: 230, expr: "smile", scale: 1 },
        { who: "leo",  x: 540, y: 230, expr: "smile", scale: 1 }
      ],
      bubbles: [
        { who: "emma", text: "Je m'appelle Emma.", side: "right" }
      ],
      fr: "Je m'appelle Emma.",
      en: "My name is Emma. (literally: I call myself Emma.)"
    },
    {
      id: "s4",
      title: "Scene 4 · Asking each other's names",
      bg: "cafeInterior",
      characters: [
        { who: "emma", x: 260, y: 230, expr: "smile", scale: 1 },
        { who: "leo",  x: 540, y: 230, expr: "smile", scale: 1 }
      ],
      bubbles: [
        { who: "emma", text: "Comment vous appelez-vous ?", side: "right" },
        { who: "leo",  text: "Je m'appelle Léo. Enchanté !", side: "left" }
      ],
      fr: "— Comment vous appelez-vous ?  — Je m'appelle Léo. Enchanté !",
      en: "— What's your name?  — My name is Léo. Pleased to meet you!"
    },
    {
      id: "s5",
      title: "Scene 5 · Saying goodbye",
      bg: "cafeExit",
      characters: [
        { who: "emma", x: 320, y: 215, expr: "smile", scale: 1 },
        { who: "leo",  x: 540, y: 215, expr: "smile", scale: 1 }
      ],
      bubbles: [
        { who: "emma", text: "Au revoir !", side: "right" },
        { who: "leo",  text: "Au revoir, à bientôt !", side: "left" }
      ],
      fr: "— Au revoir !  — Au revoir, à bientôt !",
      en: "— Goodbye!  — Goodbye, see you soon!"
    }
  ],

  /* ---------- Vocabulary panel ---------- */
  vocabulary: [
    { fr: "Bonjour !",                   en: "Hello! / Good day!",         note: "Formal, anytime of day" },
    { fr: "Salut !",                     en: "Hi!",                        note: "Casual — friends only" },
    { fr: "Comment ça va ?",             en: "How's it going?",            note: "Casual" },
    { fr: "Ça va bien, merci.",          en: "I'm fine, thank you.",       note: "Polite reply" },
    { fr: "Je m'appelle Emma.",          en: "My name is Emma.",           note: "Introduce yourself" },
    { fr: "Comment tu t'appelles ?",     en: "What's your name?",          note: "Casual 'tu'" },
    { fr: "Comment vous appelez-vous ?", en: "What's your name?",          note: "Formal 'vous'" },
    { fr: "Enchanté(e).",                en: "Pleased to meet you.",       note: "Add -e if you're female" },
    { fr: "Au revoir !",                 en: "Goodbye!",                   note: "Formal farewell" },
    { fr: "À bientôt !",                 en: "See you soon!",              note: "Casual farewell" }
  ],

  /* ---------- Activities after the video ---------- */
  activities: [
    {
      type: "match",
      title: "Match the French expressions with their English meanings.",
      pairs: [
        { fr: "Bonjour !",            en: "Hello!" },
        { fr: "Je m'appelle Emma.",   en: "My name is Emma." },
        { fr: "Au revoir !",          en: "Goodbye!" },
        { fr: "Enchanté !",           en: "Pleased to meet you!" }
      ]
    },
    {
      type: "mcq",
      title: "Quick quiz — pick the right answer.",
      questions: [
        {
          q: "How do you say 'Hello!' in French?",
          options: ["Au revoir !", "Bonjour !", "Merci !", "Enchanté !"],
          correct: 1,
          why: "Bonjour means 'Hello' or 'Good day'. Use it anytime during the day."
        },
        {
          q: "What does 'Je m'appelle Léo' mean?",
          options: ["I am Léo (literal translation)", "My name is Léo", "Where is Léo?", "Hello, Léo"],
          correct: 1,
          why: "Literally 'I call myself Léo' — it's how you introduce yourself."
        },
        {
          q: "You meet someone formally. Which goodbye is best?",
          options: ["Salut !", "À plus !", "Au revoir !", "Ciao !"],
          correct: 2,
          why: "'Au revoir' is the polite, formal way. 'Salut' is casual."
        },
        {
          q: "'Comment vous appelez-vous ?' is used when…",
          options: ["Asking the time", "Asking a friend's name", "Asking a stranger or elder their name", "Saying goodbye"],
          correct: 2,
          why: "'Vous' is the formal 'you' — used with strangers, elders, or in polite settings."
        },
        {
          q: "A woman meets someone new. She should say…",
          options: ["Enchanté", "Enchantée", "Enchantez", "Enchanto"],
          correct: 1,
          why: "French adjectives agree with gender. Add '-e' at the end when you're female."
        }
      ]
    },
    {
      type: "fill",
      title: "Complete the French sentences.",
      items: [
        { before: "", answer: "Bonjour",     after: " madame !", hint: "Hello" },
        { before: "Je m'", answer: "appelle", after: " Emma.",    hint: "call (myself)" },
        { before: "Au ",   answer: "revoir",  after: " !",         hint: "goodbye (literally 'to the seeing again')" }
      ]
    },
    {
      type: "order",
      title: "Put the words in the correct order.",
      items: [
        { words: ["m'appelle", "Je", "Léo"], correct: ["Je", "m'appelle", "Léo"], en: "My name is Léo." },
        { words: ["vous", "Comment", "appelez-vous", "?"], correct: ["Comment", "vous", "appelez-vous", "?"], en: "What is your name? (formal)" },
        { words: ["!", "À", "bientôt"], correct: ["À", "bientôt", "!"], en: "See you soon!" }
      ]
    }
  ],

  /* ---------- Speaking practice (after activities) ---------- */
  speaking: [
    { fr: "Bonjour !",                en: "Hello!" },
    { fr: "Je m'appelle…",            en: "My name is…" },
    { fr: "Enchanté(e) !",            en: "Pleased to meet you!" },
    { fr: "Au revoir !",              en: "Goodbye!" }
  ],

  xp: 100
};
