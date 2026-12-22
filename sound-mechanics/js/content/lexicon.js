/*
 * Sound Mechanics – verified lexicon
 * ----------------------------------
 * Every French word or phrase used anywhere in Sound Mechanics MUST be listed here.
 * The content validator (js/validate.js) refuses to show an activity whose word is
 * missing from this list, or whose IPA does not contain the sound being taught.
 *
 *   ipa         – standard (Parisian) pronunciation, IPA. "‿" marks a liaison link.
 *   en          – English meaning shown to the learner.
 *   homophones  – other spellings that sound EXACTLY the same. Speech recognition
 *                 often returns one of these (e.g. "cent" for "sans"); that still
 *                 counts as the right sounds.
 */
(function (root) {
  const LEXICON = {
    // ---------- Nasal vowel /ɑ̃/ ----------
    'sans':        { ipa: 'sɑ̃',      en: 'without',            homophones: ['cent', 'sang', "s'en", '100'] },
    'enfant':      { ipa: 'ɑ̃fɑ̃',     en: 'child' },
    'chanter':     { ipa: 'ʃɑ̃te',    en: 'to sing',            homophones: ['chanté', 'chantez', 'chantait'] },
    'temps':       { ipa: 'tɑ̃',      en: 'time / weather',     homophones: ['tant', 'taon', 'tend', 'tends'] },
    'lampe':       { ipa: 'lɑ̃p',     en: 'lamp' },
    'dans':        { ipa: 'dɑ̃',      en: 'in',                 homophones: ['dent', 'dents'] },
    'vent':        { ipa: 'vɑ̃',      en: 'wind',               homophones: ['vend', 'vends', 'van'] },
    'banc':        { ipa: 'bɑ̃',      en: 'bench',              homophones: ['ban'] },
    'blanc':       { ipa: 'blɑ̃',     en: 'white' },
    'lent':        { ipa: 'lɑ̃',      en: 'slow',               homophones: ["l'an"] },
    'mange':       { ipa: 'mɑ̃ʒ',     en: '(I) eat',            homophones: ['manges', 'mangent'] },

    // ---------- Nasal vowel /ɔ̃/ ----------
    'bon':         { ipa: 'bɔ̃',      en: 'good',               homophones: ['bond', 'bonds'] },
    'nom':         { ipa: 'nɔ̃',      en: 'name',               homophones: ['non'] },
    'maison':      { ipa: 'mɛzɔ̃',    en: 'house',              homophones: ['maisons'] },
    'pont':        { ipa: 'pɔ̃',      en: 'bridge',             homophones: ['ponts'] },
    'son':         { ipa: 'sɔ̃',      en: 'sound / his',        homophones: ['sont'] },
    'long':        { ipa: 'lɔ̃',      en: 'long' },
    'blond':       { ipa: 'blɔ̃',     en: 'blond' },
    'monde':       { ipa: 'mɔ̃d',     en: 'world' },
    'bonne':       { ipa: 'bɔn',     en: 'good (feminine)' },

    // ---------- Nasal vowel /ɛ̃/ ----------
    'pain':        { ipa: 'pɛ̃',      en: 'bread',              homophones: ['pin', 'peint', 'pains'] },
    'matin':       { ipa: 'matɛ̃',    en: 'morning' },
    'demain':      { ipa: 'dəmɛ̃',    en: 'tomorrow' },
    'vin':         { ipa: 'vɛ̃',      en: 'wine',               homophones: ['vingt', 'vain', 'vint', '20'] },
    'bain':        { ipa: 'bɛ̃',      en: 'bath' },
    'simple':      { ipa: 'sɛ̃pl',    en: 'simple' },
    'plein':       { ipa: 'plɛ̃',     en: 'full',               homophones: ['plain', 'plains'] },
    'saint':       { ipa: 'sɛ̃',      en: 'saint',              homophones: ['sein', 'cinq', 'sain', 'ceint'] },
    'brin':        { ipa: 'bʁɛ̃',     en: 'blade (of grass)' },

    // ---------- Nasal vowel /œ̃/ ----------
    'un':          { ipa: 'œ̃',       en: 'one / a',            homophones: ['1', 'hun'] },
    'lundi':       { ipa: 'lœ̃di',    en: 'Monday' },
    'parfum':      { ipa: 'paʁfœ̃',   en: 'perfume',            homophones: ['parfums'] },
    'brun':        { ipa: 'bʁœ̃',     en: 'brown' },
    'chacun':      { ipa: 'ʃakœ̃',    en: 'each one' },

    // ---------- French R /ʁ/ ----------
    'rouge':       { ipa: 'ʁuʒ',     en: 'red' },
    'rue':         { ipa: 'ʁy',      en: 'street',             homophones: ['ru', 'rues'] },
    'rire':        { ipa: 'ʁiʁ',     en: 'to laugh' },
    'Paris':       { ipa: 'paʁi',    en: 'Paris',              homophones: ['pari', 'paris'] },
    'mari':        { ipa: 'maʁi',    en: 'husband',            homophones: ['marie', 'marri'] },
    'arriver':     { ipa: 'aʁive',   en: 'to arrive',          homophones: ['arrivé', 'arrivez', 'arrivée'] },
    'trois':       { ipa: 'tʁwa',    en: 'three',              homophones: ['3'] },
    'frère':       { ipa: 'fʁɛʁ',    en: 'brother' },
    'très':        { ipa: 'tʁɛ',     en: 'very',               homophones: ['trait', 'traie'] },
    'mer':         { ipa: 'mɛʁ',     en: 'sea',                homophones: ['mère', 'maire'] },
    'sur':         { ipa: 'syʁ',     en: 'on',                 homophones: ['sûr', 'sure'] },
    'partir':      { ipa: 'paʁtiʁ',  en: 'to leave' },
    'regarder':    { ipa: 'ʁəɡaʁde', en: 'to look at',         homophones: ['regardé', 'regardez'] },
    'restaurant':  { ipa: 'ʁɛstɔʁɑ̃', en: 'restaurant',         homophones: ['restaurants'] },
    'roue':        { ipa: 'ʁu',      en: 'wheel',              homophones: ['roux', 'roues'] },
    'où':          { ipa: 'u',       en: 'where',              homophones: ['ou', 'houx', 'août'] },
    'lire':        { ipa: 'liʁ',     en: 'to read' },
    'toi':         { ipa: 'twa',     en: 'you',                homophones: ['toit'] },
    'premier':     { ipa: 'pʁəmje',  en: 'first' },
    'parler':      { ipa: 'paʁle',   en: 'to speak',           homophones: ['parlé', 'parlez', 'parlait'] },

    // ---------- Silent letters ----------
    'petit':       { ipa: 'pəti',    en: 'small (masc.)',      homophones: ['petits'] },
    'petite':      { ipa: 'pətit',   en: 'small (fem.)',       homophones: ['petites'] },
    'grand':       { ipa: 'ɡʁɑ̃',     en: 'big (masc.)',        homophones: ['grands'] },
    'grande':      { ipa: 'ɡʁɑ̃d',    en: 'big (fem.)',         homophones: ['grandes'] },
    'beaucoup':    { ipa: 'boku',    en: 'a lot' },
    'vous':        { ipa: 'vu',      en: 'you (polite / plural)', homophones: ['vu', 'vue'] },
    'chocolat':    { ipa: 'ʃɔkɔla',  en: 'chocolate',          homophones: ['chocolats'] },
    'heure':       { ipa: 'œʁ',      en: 'hour',               homophones: ['heur', 'heures'] },
    'hôtel':       { ipa: 'ɔtɛl',    en: 'hotel',              homophones: ['hôtels', 'hotel'] },
    'trop':        { ipa: 'tʁo',     en: 'too much',           homophones: ['trot'] },
    'nez':         { ipa: 'ne',      en: 'nose',               homophones: ['né', 'née'] },
    'il parle':    { ipa: 'il paʁl', en: 'he speaks',          homophones: ['ils parlent'] },
    'ils parlent': { ipa: 'il paʁl', en: 'they speak',         homophones: ['il parle'] },
    'sac':         { ipa: 'sak',     en: 'bag' },
    'avec':        { ipa: 'avɛk',    en: 'with' },
    'neuf':        { ipa: 'nœf',     en: 'nine / new',         homophones: ['9'] },
    'gentil':      { ipa: 'ʒɑ̃ti',    en: 'kind',               homophones: ['gentils'] },
    'bus':         { ipa: 'bys',     en: 'bus' },

    // ---------- Vowel combinations ----------
    'tout':        { ipa: 'tu',      en: 'all',                homophones: ['tous', 'toux'] },
    'jour':        { ipa: 'ʒuʁ',     en: 'day' },
    'nous':        { ipa: 'nu',      en: 'we',                 homophones: ['nu', 'nue'] },
    'doux':        { ipa: 'du',      en: 'soft',               homophones: ["d'où"] },
    'bout':        { ipa: 'bu',      en: 'end / tip',          homophones: ['boue', 'bous'] },
    'voix':        { ipa: 'vwa',     en: 'voice',              homophones: ['vois', 'voit', 'voie'] },
    'moi':         { ipa: 'mwa',     en: 'me',                 homophones: ['mois'] },
    'noix':        { ipa: 'nwa',     en: 'nut' },
    'roi':         { ipa: 'ʁwa',     en: 'king' },
    'bois':        { ipa: 'bwa',     en: '(I) drink / wood',   homophones: ['boit'] },
    'deux':        { ipa: 'dø',      en: 'two',                homophones: ['2'] },
    'bleu':        { ipa: 'blø',     en: 'blue',               homophones: ['bleus'] },
    'peu':         { ipa: 'pø',      en: 'a little',           homophones: ['peut', 'peux'] },
    'feu':         { ipa: 'fø',      en: 'fire',               homophones: ['feux'] },
    'fleur':       { ipa: 'flœʁ',    en: 'flower',             homophones: ['fleurs'] },
    'peur':        { ipa: 'pœʁ',     en: 'fear' },
    'lait':        { ipa: 'lɛ',      en: 'milk',               homophones: ['laid', 'les', 'laie'] },
    'mais':        { ipa: 'mɛ',      en: 'but',                homophones: ['mai', 'mes', 'met', 'mets'] },
    'faire':       { ipa: 'fɛʁ',     en: 'to do / make',       homophones: ['fer', 'ferre'] },
    'vrai':        { ipa: 'vʁɛ',     en: 'true' },
    'eau':         { ipa: 'o',       en: 'water',              homophones: ['au', 'aux', 'haut', 'oh', 'o'] },
    "l'eau":       { ipa: 'lo',      en: 'the water',          homophones: ['lot', 'los'] },
    'beau':        { ipa: 'bo',      en: 'beautiful',          homophones: ['baux', 'bot'] },
    'bateau':      { ipa: 'bato',    en: 'boat' },
    'chapeau':     { ipa: 'ʃapo',    en: 'hat' },
    'gâteau':      { ipa: 'ɡato',    en: 'cake',               homophones: ['gâteaux', 'gateau'] },

    // ---------- Connected speech (‿ = liaison link) ----------
    'les amis':          { ipa: 'le.z‿a.mi',     en: 'the friends' },
    'vous avez':         { ipa: 'vu.z‿a.ve',     en: 'you have' },
    'un enfant':         { ipa: 'œ̃.n‿ɑ̃.fɑ̃',      en: 'a child' },
    'nous avons':        { ipa: 'nu.z‿a.vɔ̃',     en: 'we have' },
    'deux enfants':      { ipa: 'dø.z‿ɑ̃.fɑ̃',     en: 'two children',  homophones: ['2 enfants'] },
    'petit ami':         { ipa: 'pə.ti.t‿a.mi',  en: 'boyfriend' },
    'ils ont':           { ipa: 'il.z‿ɔ̃',        en: 'they have' },
    'ils sont':          { ipa: 'il.sɔ̃',         en: 'they are',      homophones: ['il sont'] },
    "c'est important":   { ipa: 'sɛ.t‿ɛ̃.pɔʁ.tɑ̃', en: "it's important" },
    'pas encore':        { ipa: 'pa.(z‿)ɑ̃.kɔʁ',  en: 'not yet' },
    'je suis allé':      { ipa: 'ʒə.sɥi.(z‿)a.le', en: 'I went',       homophones: ['je suis allée', 'je suis aller'] },
    'et alors':          { ipa: 'e.a.lɔʁ',       en: 'and so' },
    'les héros':         { ipa: 'le.e.ʁo',       en: 'the heroes' },
    'les haricots':      { ipa: 'le.a.ʁi.ko',    en: 'the beans' },
    'un garçon intelligent': { ipa: 'œ̃.ɡaʁ.sɔ̃.ɛ̃.te.li.ʒɑ̃', en: 'a clever boy' },
    'il est':            { ipa: 'i.lɛ',          en: 'he is' },
    'elle a':            { ipa: 'ɛ.la',          en: 'she has' },
    'avec elle':         { ipa: 'a.vɛ.kɛl',      en: 'with her' },
    'une amie':          { ipa: 'y.na.mi',       en: 'a (female) friend' },

    // ---------- Practice phrases ----------
    'un bon vin blanc':            { ipa: 'œ̃ bɔ̃ vɛ̃ blɑ̃',          en: 'a good white wine', homophones: ['1 bon vin blanc'] },
    'le matin, je mange du pain':  { ipa: 'lə matɛ̃ ʒə mɑ̃ʒ dy pɛ̃',  en: 'in the morning, I eat bread' },
    'mon frère arrive à Paris':    { ipa: 'mɔ̃ fʁɛʁ aʁiv a paʁi',    en: 'my brother arrives in Paris' },
    'je regarde la rue':           { ipa: 'ʒə ʁəɡaʁd la ʁy',        en: 'I look at the street' },
    'le petit chocolat est trop bon': { ipa: 'lə pəti ʃɔkɔla ɛ tʁo bɔ̃', en: 'the little chocolate is too good' },
    'moi, je bois de l\'eau':      { ipa: 'mwa ʒə bwa də lo',       en: 'me, I drink water' },
    'deux bateaux bleus':          { ipa: 'dø bato blø',            en: 'two blue boats', homophones: ['2 bateaux bleus'] },
    'vous avez deux enfants':      { ipa: 'vu.z‿a.ve dø.z‿ɑ̃.fɑ̃',    en: 'you have two children', homophones: ['vous avez 2 enfants'] },
    'elle a un ami':               { ipa: 'ɛ.la œ̃.n‿a.mi',          en: 'she has a friend', homophones: ['elle a 1 ami'] }
  };

  root.SM_LEXICON = LEXICON;
  if (typeof module !== 'undefined' && module.exports) module.exports = LEXICON;
})(typeof window !== 'undefined' ? window : globalThis);
