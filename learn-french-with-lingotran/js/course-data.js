/* ============================================================
   Learn French with Lingotran — course data
   A1 Beginner course. Only Lesson 1 is unlocked for the demo.
   ============================================================ */

const COURSE = {
  title: "French A1 — Beginner",
  units: [
    {
      number: 1,
      title: "Unit 1 · First Contact",
      summary: "Say hello, introduce yourself, meet the characters.",
      lessons: [
        { id: "l1", number: 1, title: "Bonjour !", summary: "Greetings in a Parisian café", duration: "6 min", status: "available" },
        { id: "l2", number: 2, title: "The French alphabet", summary: "Letters and sounds", duration: "5 min", status: "locked" },
        { id: "l3", number: 3, title: "Je m'appelle…", summary: "Introduce yourself", duration: "6 min", status: "locked" },
        { id: "l4", number: 4, title: "Numbers 1–20", summary: "Count in French", duration: "5 min", status: "locked" },
        { id: "l5", number: 5, title: "The verb être", summary: "To be", duration: "7 min", status: "locked" },
        { id: "l6", number: 6, title: "The verb avoir", summary: "To have", duration: "7 min", status: "locked" }
      ]
    },
    {
      number: 2,
      title: "Unit 2 · People and Family",
      summary: "Articles, family vocabulary, describing people.",
      lessons: [
        { id: "l7",  number: 7,  title: "Le, la, les",         summary: "Definite articles", duration: "5 min", status: "locked" },
        { id: "l8",  number: 8,  title: "Un, une, des",         summary: "Indefinite articles", duration: "5 min", status: "locked" },
        { id: "l9",  number: 9,  title: "My family",            summary: "Family vocabulary", duration: "6 min", status: "locked" },
        { id: "l10", number: 10, title: "Describing people",    summary: "Adjectives", duration: "6 min", status: "locked" },
        { id: "l11", number: 11, title: "Colours and clothes",  summary: "Colours and what you wear", duration: "6 min", status: "locked" },
        { id: "l12", number: 12, title: "Review and mini-test", summary: "Check your progress", duration: "8 min", status: "locked" }
      ]
    },
    {
      number: 3,
      title: "Unit 3 · Everyday Life",
      summary: "Daily routine, verbs, asking questions.",
      lessons: [
        { id: "l13", number: 13, title: "-ER verbs",         summary: "Regular verbs ending in -er", duration: "7 min", status: "locked" },
        { id: "l14", number: 14, title: "Negation",          summary: "ne … pas", duration: "6 min", status: "locked" },
        { id: "l15", number: 15, title: "Asking questions",  summary: "Who, what, where", duration: "6 min", status: "locked" },
        { id: "l16", number: 16, title: "Time, days, months", summary: "Talking about time", duration: "6 min", status: "locked" },
        { id: "l17", number: 17, title: "My daily routine",  summary: "A day in Paris", duration: "7 min", status: "locked" },
        { id: "l18", number: 18, title: "Aller and faire",   summary: "To go and to do", duration: "7 min", status: "locked" }
      ]
    },
    {
      number: 4,
      title: "Unit 4 · Out and About",
      summary: "Café, food, directions, weather.",
      lessons: [
        { id: "l19", number: 19, title: "At the café",        summary: "Ordering drinks", duration: "7 min", status: "locked" },
        { id: "l20", number: 20, title: "Food and articles",  summary: "Partitive articles", duration: "6 min", status: "locked" },
        { id: "l21", number: 21, title: "Directions",         summary: "Finding your way", duration: "6 min", status: "locked" },
        { id: "l22", number: 22, title: "Weather and seasons", summary: "Talking about weather", duration: "6 min", status: "locked" },
        { id: "l23", number: 23, title: "Near future",        summary: "aller + infinitive", duration: "7 min", status: "locked" },
        { id: "l24", number: 24, title: "A1 revision + mock test", summary: "Final review", duration: "10 min", status: "locked" }
      ]
    }
  ]
};
