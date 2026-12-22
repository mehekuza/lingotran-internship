// Products on the shelf. "say" = the French word with its partitive article.
window.PRODUCTS = [
  { id: "pomme",     emoji: "🍎", word: "pomme",     say: "des pommes",       art: "des",   gender: "plural",    en: "apples",        sing: "une pomme" },
  { id: "banane",    emoji: "🍌", word: "banane",    say: "des bananes",      art: "des",   gender: "plural",    en: "bananas",       sing: "une banane" },
  { id: "raisin",    emoji: "🍇", word: "raisin",    say: "du raisin",        art: "du",    gender: "masculine", en: "grapes",        sing: "du raisin" },
  { id: "orange",    emoji: "🍊", word: "orange",    say: "des oranges",      art: "des",   gender: "plural",    en: "oranges",       sing: "une orange" },
  { id: "fromage",   emoji: "🧀", word: "fromage",   say: "du fromage",       art: "du",    gender: "masculine", en: "cheese",        sing: "du fromage" },
  { id: "lait",      emoji: "🥛", word: "lait",      say: "du lait",          art: "du",    gender: "masculine", en: "milk",          sing: "du lait" },
  { id: "beurre",    emoji: "🧈", word: "beurre",    say: "du beurre",        art: "du",    gender: "masculine", en: "butter",        sing: "du beurre" },
  { id: "confiture", emoji: "🍯", word: "confiture", say: "de la confiture",  art: "de la", gender: "feminine",  en: "jam",           sing: "de la confiture" },
  { id: "salade",    emoji: "🥬", word: "salade",    say: "de la salade",     art: "de la", gender: "feminine",  en: "lettuce",       sing: "de la salade" },
  { id: "eau",       emoji: "💧", word: "eau",       say: "de l'eau",         art: "de l'", gender: "vowel",     en: "water",         sing: "de l'eau" },
  { id: "baguette",  emoji: "🥖", word: "baguette",  say: "une baguette",     art: "une",   gender: "feminine",  en: "a baguette",    sing: "une baguette" },
  { id: "croissant", emoji: "🥐", word: "croissant", say: "des croissants",   art: "des",   gender: "plural",    en: "croissants",    sing: "un croissant" }
];

// 3 customers, a little harder each time. items = what the basket must hold.
window.CUSTOMERS = [
  { name: "Léa",      face: "👧🏻",
    fr: "Bonjour ! Je voudrais du fromage et deux pommes, s'il vous plaît.",
    en: "Hello! I would like some cheese and two apples, please.",
    items: { fromage: 1, pomme: 2 },
    parts: ["du fromage", "deux pommes"],
    thanks: "Merci beaucoup ! Bonne journée !" },
  { name: "M. Martin", face: "👴🏻",
    fr: "Bonjour ! Je voudrais de la confiture, de l'eau et une baguette.",
    en: "Hello! I would like some jam, some water and a baguette.",
    items: { confiture: 1, eau: 1, baguette: 1 },
    parts: ["de la confiture", "de l'eau", "une baguette"],
    thanks: "Parfait, merci ! Au revoir !" },
  { name: "Inès",     face: "👩🏽",
    fr: "Bonsoir ! Je voudrais du lait, de la salade et trois bananes, s'il vous plaît.",
    en: "Good evening! I would like some milk, some lettuce and three bananas, please.",
    items: { lait: 1, salade: 1, banane: 3 },
    parts: ["du lait", "de la salade", "trois bananes"],
    thanks: "Merci ! Vous êtes très gentil ! À bientôt !" }
];

// Number words used in feedback ("le client veut deux pommes")
window.NUM_FR = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"];
