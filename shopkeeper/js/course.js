// Chapters copied from the real Lingotran "Cambridge French – Grade 7" course.
// Only the new Shopkeeper lesson (chapter 16) is interactive in this prototype.
window.COURSE = [
  { n: 1,  title: "Sentence Basics", sub: "Learn to construct sentences step by step",
    lessons: [["Sentence Parts", "Discover how to use subjects, verbs, and nouns"], ["Advanced Sentences", "Add words like 'here,' 'there,' and 'today'"]] },
  { n: 2,  title: "IR verbs and Sentence Construction", sub: "IR and RE verbs and Sentence construction" },
  { n: 3,  title: "Sentence Basics", sub: "Learn to construct sentences step by step - IR" },
  { n: 4,  title: "ER and IR Verbs conjugation", sub: "Revision of ER and IR verbs" },
  { n: 5,  title: "Mastering Negations", sub: "Master saying \"no\" in French with this chapter on forming, practicing, and identifying negations through interactive exercises and listening activities." },
  { n: 6,  title: "Understanding Gender in French Nouns and Definite Articles", sub: "Introduction to gender in nouns and articles." },
  { n: 7,  title: "French Regular Verbs - RE", sub: "Learn Regular RE Verbs in French" },
  { n: 8,  title: "Sentence Basics", sub: "Learn to construct sentences step by step - RE" },
  { n: 9,  title: "Aller conjugation and sentences construction", sub: "Learn to conjugate aller and construct sentences" },
  { n: 10, title: "ER and IR Verbs conjugation", sub: "ER,IR & RE verbs - Revision" },
  { n: 11, title: "Numbers in French", sub: "Achieve a clear understanding and recognition of French numbers from 1-10 through targeted listening and comprehension activities, enabling accurate use in everyday situations." },
  { n: 12, title: "Common Phrases in French & Introducing Yourself", sub: "Become skilled at using and understanding essential French phrases for introductions and daily interactions, laying the foundation for effective communication." },
  { n: 13, title: "Understanding French Conversations", sub: "Listening and Reading Comphrension" },
  { n: 14, title: "Faire conjugation and sentences construction", sub: "Learn to conjugate faire and construct sentences" },
  { n: 15, title: "French Regular Verbs", sub: "Learn regular ER verbs in French" },
  { n: 16, title: "Partitive Articles", sub: "Understanding Partitive Articles", open: true,
    lessons: [
      ["Partitive Articles for Masculine Singular Nouns", "Understanding Partitive Articles for Masculine Singular Nouns"],
      ["Partitive Articles for Feminine Singular Nouns", "Understanding Partitive Articles for Feminine Singular Nouns"],
      ["Partitive Articles for Plural Nouns", "Understanding Partitive Articles for Plural Nouns"],
      ["Partitive Articles for Nouns that begin with a vowel", "Understanding Partitive Articles for Nouns that begin with a vowel"],
      ["Mastering the Partitive Article", "When to use the partitive article?"],
      ["Become the Shopkeeper", "Serve customers in French using du, de la, de l' and des", "shop"]
    ] },
  // NEW: Sound Mechanics – pronunciation chapter (opens sound-mechanics/index.html)
  { n: 17, title: "Sound Mechanics – Master French Sounds", sub: "Hear, see and say the sounds of French: nasal vowels, the French R, silent letters, vowel combinations and connected speech", open: true,
    lessons: [
      ["Nasal Vowels", "Hear and say /ɑ̃/, /ɔ̃/, /ɛ̃/ and /œ̃/ – an, on, in, un", "sm:nasal"],
      ["The French R", "Make the throat R /ʁ/ in rouge, Paris and restaurant", "sm:r"],
      ["Silent Letters", "Spot the letters you see but don't say – and the exceptions", "sm:silent"],
      ["Vowel Combinations", "Read and say ou, oi, eu, ai and eau", "sm:combos"],
      ["Connected Speech", "Link words with liaison and enchaînement – and know when not to", "sm:connected"],
      ["Sound Review", "Revise the sounds from the lessons you finished", "sm:review"]
    ] }
];
// Lessons in the real course: 45, plus the new shop lesson, plus 6 Sound Mechanics lessons.
window.TOTAL_LESSONS = 52;
window.DONE_BEFORE = 45;
