/*
 * Sound Mechanics – structured content bank
 * -----------------------------------------
 * One object per unit (pronunciation concept). Every word used here must exist in
 * lexicon.js. js/validate.js checks each activity before it is shown.
 *
 * Step types
 *   intro    – concept introduction + "I can…" objective
 *   sound    – one sound: articulation diagram, simple explanation, example words
 *   rules    – rule cards with playable, colour-marked examples
 *   compare  – listen to two similar words side by side
 *   speak    – listen & repeat with the microphone (mode: repeat | challenge | phrase)
 *   quiz     – listening / identification questions (kind: hear | similar | detective)
 *   silent   – tap the silent letters
 *   result   – unit results (generated from the learner's real answers)
 *
 * Validation fields
 *   focus      – IPA that MUST appear in the word's lexicon IPA (speak items)
 *   ipaAnswer  – true when the answer id is an IPA symbol that must be in the audio word
 *   level      – 1 (easy) → 3 (harder). Questions are kept in this order.
 */
(function (root) {
  const NASAL_OPTIONS = [
    { id: 'ɑ̃', label: '/ɑ̃/  an · en', hint: 'as in sans' },
    { id: 'ɔ̃', label: '/ɔ̃/  on · om', hint: 'as in bon' },
    { id: 'ɛ̃', label: '/ɛ̃/  in · ain', hint: 'as in pain' },
    { id: 'œ̃', label: '/œ̃/  un · um', hint: 'as in un' }
  ];
  const COMBO_OPTIONS = [
    { id: 'ou', label: 'ou', hint: '/u/ as in vous' },
    { id: 'oi', label: 'oi', hint: '/wa/ as in moi' },
    { id: 'eu', label: 'eu', hint: '/ø/ as in deux' },
    { id: 'ai', label: 'ai', hint: '/ɛ/ as in lait' },
    { id: 'eau', label: 'eau', hint: '/o/ as in beau' }
  ];
  const LIAISON_TYPES = [
    { id: 'obligatory', label: 'Obligatory liaison', hint: 'always link' },
    { id: 'optional', label: 'Optional liaison', hint: 'both are correct' },
    { id: 'forbidden', label: 'Forbidden liaison', hint: 'never link' },
    { id: 'enchainement', label: 'Enchaînement', hint: 'a spoken consonant slides over' }
  ];

  const UNITS = [
    // =====================================================================
    // A. NASAL VOWELS
    // =====================================================================
    {
      id: 'nasal',
      order: 1,
      title: 'Nasal Vowels',
      subtitle: 'an · on · in · un',
      icon: 'nose',
      minutes: 12,
      objective: 'I can hear and say the four French nasal vowels /ɑ̃/, /ɔ̃/, /ɛ̃/ and /œ̃/.',
      steps: [
        {
          type: 'intro',
          title: 'Sounds that use your nose',
          body: [
            'French has four vowels where air goes out through your mouth AND your nose at the same time. They are called nasal vowels.',
            'They are usually spelled with a vowel + n or m: an, on, in, un. The n or m is NOT pronounced as a consonant – it just tells you to make the vowel nasal.',
            'In this unit you will meet each sound, hear it in real words, practise saying it and then test your ears.'
          ],
          tryIt: 'Try this: say "ah", then pinch your nose. Now say a French nasal vowel with your nose pinched – you will feel a buzz, because air is trying to come out through it.'
        },
        {
          type: 'sound', diagram: 'an', symbol: '/ɑ̃/', spelling: 'an · am · en · em',
          title: 'Sound 1: /ɑ̃/ as in "sans"',
          explain: [
            'Open your mouth wide, like the "a" in "father".',
            'Keep the back of your tongue low and relaxed.',
            'Lower your soft palate so air flows out through your nose as well.',
            "Don't close it with an n sound at the end – stop on the vowel."
          ],
          words: ['sans', 'enfant', 'chanter', 'temps', 'lampe']
        },
        {
          type: 'sound', diagram: 'on', symbol: '/ɔ̃/', spelling: 'on · om',
          title: 'Sound 2: /ɔ̃/ as in "bon"',
          explain: [
            'Round your lips and push them forward into a small "o".',
            'Pull your tongue back.',
            'Let the air come out through your nose and mouth together.',
            'The mouth is much more closed and rounded than for /ɑ̃/.'
          ],
          words: ['bon', 'nom', 'maison', 'pont', 'monde']
        },
        {
          type: 'sound', diagram: 'in', symbol: '/ɛ̃/', spelling: 'in · im · ain · ein',
          title: 'Sound 3: /ɛ̃/ as in "pain"',
          explain: [
            'Spread your lips a little, like a small smile.',
            'Keep your tongue forward, as if saying the "e" in "bed".',
            'Open your mouth a bit more, then send the air through your nose too.',
            'Many spellings give this sound: in, im, ain, ein.'
          ],
          words: ['pain', 'matin', 'demain', 'simple', 'plein']
        },
        {
          type: 'sound', diagram: 'un', symbol: '/œ̃/', spelling: 'un · um',
          title: 'Sound 4: /œ̃/ as in "un"',
          explain: [
            'Start from /ɛ̃/ (pain), then round your lips slightly.',
            'Your tongue stays forward; only the lips change.',
            'Air goes out through your nose and mouth.'
          ],
          regional: 'Regional note: in Paris and much of France, many speakers now say /œ̃/ exactly like /ɛ̃/, so "brun" and "brin" can sound the same. In Belgium, Switzerland, southern France and Quebec the difference is kept. Both are correct French – as a beginner, aim for the rounded /œ̃/, but don\'t worry if you hear people merge them.',
          words: ['un', 'lundi', 'parfum', 'brun', 'chacun']
        },
        {
          type: 'compare',
          title: 'Compare similar nasal sounds',
          intro: 'Listen to each pair. Only one sound changes. Play them several times and watch your mouth in a mirror.',
          pairs: [
            { a: 'sans', b: 'son', note: '/ɑ̃/ open mouth  vs  /ɔ̃/ rounded lips' },
            { a: 'vent', b: 'vin', note: '/ɑ̃/ tongue back  vs  /ɛ̃/ tongue forward, lips spread' },
            { a: 'banc', b: 'bain', note: '/ɑ̃/  vs  /ɛ̃/' },
            { a: 'bon', b: 'saint', note: '/ɔ̃/ rounded  vs  /ɛ̃/ spread' },
            { a: 'brun', b: 'brin', note: '/œ̃/ rounded  vs  /ɛ̃/ – merged for many Paris speakers' },
            { a: 'bon', b: 'bonne', note: 'nasal /ɔ̃/  vs  oral /ɔ/ + a real n. When n is followed by e, it is pronounced!' }
          ]
        },
        {
          type: 'speak', mode: 'repeat',
          title: 'Listen and repeat',
          intro: 'Listen to each word, then press Record and say it. Stop on the vowel – no n at the end.',
          items: [
            { word: 'sans', focus: 'ɑ̃', tip: 'Mouth wide open, no "n" at the end.', confusables: ['son', 'saint'] },
            { word: 'enfant', focus: 'ɑ̃', tip: 'Two /ɑ̃/ sounds: en-fant.' },
            { word: 'bon', focus: 'ɔ̃', tip: 'Round your lips forward.', confusables: ['bain', 'banc', 'bonne'] },
            { word: 'maison', focus: 'ɔ̃', tip: 'The nasal is in the last syllable: mai-SON.' },
            { word: 'pain', focus: 'ɛ̃', tip: 'Lips slightly spread, tongue forward.', confusables: ['pont'] },
            { word: 'matin', focus: 'ɛ̃', tip: 'ma-TIN: the "in" is nasal, no n sound.' },
            { word: 'un', focus: 'œ̃', tip: 'Like /ɛ̃/ with slightly rounded lips.' },
            { word: 'lundi', focus: 'œ̃', tip: 'LUN-di: the "un" is nasal.' }
          ]
        },
        {
          type: 'quiz', kind: 'hear',
          title: 'Hear and identify',
          intro: 'Listen to the word, then choose the nasal vowel you hear in it.',
          questions: [
            { id: 'n-h1', level: 1, audio: 'chanter', options: NASAL_OPTIONS, answer: 'ɑ̃', ipaAnswer: true, explain: '"chanter" = /ʃɑ̃te/. The "an" is the open /ɑ̃/.' },
            { id: 'n-h2', level: 1, audio: 'nom', options: NASAL_OPTIONS, answer: 'ɔ̃', ipaAnswer: true, explain: '"nom" = /nɔ̃/. "om" gives the rounded /ɔ̃/ – the m is silent.' },
            { id: 'n-h3', level: 2, audio: 'demain', options: NASAL_OPTIONS, answer: 'ɛ̃', ipaAnswer: true, explain: '"demain" = /dəmɛ̃/. "ain" gives /ɛ̃/, with spread lips.' },
            { id: 'n-h4', level: 2, audio: 'parfum', options: NASAL_OPTIONS, answer: 'œ̃', ipaAnswer: true, explain: '"parfum" = /paʁfœ̃/. "um" gives /œ̃/ (many Parisians say /ɛ̃/ here).' },
            { id: 'n-h5', level: 3, audio: 'temps', options: NASAL_OPTIONS, answer: 'ɑ̃', ipaAnswer: true, explain: '"temps" = /tɑ̃/. "em" sounds like "an"; the p and s are silent.' },
            { id: 'n-h6', level: 3, audio: 'pont', options: NASAL_OPTIONS, answer: 'ɔ̃', ipaAnswer: true, explain: '"pont" = /pɔ̃/. "on" + silent t.' }
          ]
        },
        {
          type: 'quiz', kind: 'similar',
          title: 'Similar sound challenge',
          intro: 'You will hear ONE of the two words. Which one was it?',
          questions: [
            { id: 'n-s1', level: 1, audio: 'son', options: [{ id: 'sans', label: 'sans' }, { id: 'son', label: 'son' }], answer: 'son', explain: 'You heard "son" /sɔ̃/ – rounded lips. "sans" /sɑ̃/ has a wide-open mouth.' },
            { id: 'n-s2', level: 1, audio: 'vent', options: [{ id: 'vin', label: 'vin' }, { id: 'vent', label: 'vent' }], answer: 'vent', explain: 'You heard "vent" /vɑ̃/ – tongue low and back. "vin" /vɛ̃/ is more forward and spread.' },
            { id: 'n-s3', level: 2, audio: 'bain', options: [{ id: 'banc', label: 'banc' }, { id: 'bain', label: 'bain' }], answer: 'bain', explain: 'You heard "bain" /bɛ̃/. "ain" = /ɛ̃/, while "an" in "banc" = /ɑ̃/.' },
            { id: 'n-s4', level: 3, audio: 'bonne', options: [{ id: 'bon', label: 'bon' }, { id: 'bonne', label: 'bonne' }], answer: 'bonne', explain: 'You heard "bonne" /bɔn/: the n is pronounced because an e follows, so the vowel is NOT nasal. "bon" /bɔ̃/ ends on the nasal vowel.' }
          ]
        },
        {
          type: 'quiz', kind: 'detective',
          title: 'Sound detective',
          intro: 'Look at the highlighted letters. Which pronunciation rule do they show?',
          questions: [
            { id: 'n-d1', level: 1, show: { word: 'temps', hl: [1, 3] }, audio: 'temps', prompt: 'What sound do the letters "em" make here?', options: NASAL_OPTIONS, answer: 'ɑ̃', ipaAnswer: true, explain: '"en" and "em" usually sound exactly like "an": /ɑ̃/.' },
            { id: 'n-d2', level: 2, show: { word: 'simple', hl: [1, 3] }, audio: 'simple', prompt: 'What sound do the letters "im" make here?', options: NASAL_OPTIONS, answer: 'ɛ̃', ipaAnswer: true, explain: '"im" before a consonant (p) is nasal /ɛ̃/, the same sound as "in" and "ain".' },
            { id: 'n-d3', level: 3, show: { word: 'bonne', hl: [1, 4] }, audio: 'bonne', prompt: 'Is "onn" a nasal vowel in this word?', options: [{ id: 'nasal', label: 'Yes – nasal /ɔ̃/' }, { id: 'oral', label: 'No – oral /ɔ/ + a real n' }], answer: 'oral', explain: 'When n (or m) is followed by a vowel or doubled, the vowel is NOT nasal and you pronounce the n: bonne = /bɔn/.' },
            { id: 'n-d4', level: 3, show: { word: 'chacun', hl: [4, 6] }, audio: 'chacun', prompt: 'What sound does "un" make at the end of this word?', options: NASAL_OPTIONS, answer: 'œ̃', ipaAnswer: true, explain: '"un" at the end of a word = /œ̃/ (or /ɛ̃/ for many Paris speakers).' }
          ]
        },
        {
          type: 'speak', mode: 'challenge',
          title: 'Pronunciation challenge',
          intro: 'Harder words with two nasal sounds or nasal + other sounds. Listen first, then record.',
          items: [
            { word: 'chanter', focus: 'ɑ̃', tip: 'chan-TER: nasal /ɑ̃/, then "é".' },
            { word: 'demain', focus: 'ɛ̃', tip: 'de-MAIN: finish on the nasal, no n.' },
            { word: 'parfum', focus: 'œ̃', tip: 'par-FUM: no m sound at the end.' },
            { word: 'blanc', focus: 'ɑ̃', tip: 'The c is silent: /blɑ̃/.', confusables: ['blond'] }
          ]
        },
        {
          type: 'speak', mode: 'phrase',
          title: 'Phrase practice',
          intro: 'Now say whole phrases that use the nasal sounds you learned.',
          items: [
            { word: 'un bon vin blanc', focus: 'œ̃', tip: 'All four nasals in one phrase: /œ̃/ /ɔ̃/ /ɛ̃/ /ɑ̃/.' },
            { word: 'le matin, je mange du pain', focus: 'ɛ̃', tip: 'Listen for /ɛ̃/ in matin and pain, /ɑ̃/ in mange.' }
          ]
        },
        { type: 'result' }
      ]
    },

    // =====================================================================
    // B. FRENCH R
    // =====================================================================
    {
      id: 'r',
      order: 2,
      title: 'The French R',
      subtitle: 'the throat R /ʁ/',
      icon: 'throat',
      minutes: 10,
      objective: 'I can make the French R at the back of my mouth in words like rouge, Paris and restaurant.',
      steps: [
        {
          type: 'intro',
          title: 'An R from the back of the mouth',
          body: [
            'The English R is made with the tip of the tongue. The standard French R is made at the BACK of the mouth, near the uvula (the little thing hanging at the back of your throat).',
            'Its symbol is /ʁ/. It sounds a little like a very soft gargle, or the sound you make when clearing your throat gently.',
            'You will practise it at the start of words, between vowels, after consonants and at the end – step by step.'
          ],
          tryIt: 'Try this: say "ka-ka-ka". Feel where the back of your tongue touches? The French R is made just behind that spot – but without closing it completely.'
        },
        {
          type: 'sound', diagram: 'r', symbol: '/ʁ/', spelling: 'r · rr',
          title: 'Where the French R is made',
          explain: [
            'Keep the TIP of your tongue down, resting behind your bottom front teeth.',
            'Raise the BACK of your tongue towards the uvula, at the back of the mouth.',
            'Leave a narrow gap and push air through it, so you hear a soft friction (like a light gargle without water).',
            'Your voice is on – it should buzz, not just hiss.'
          ],
          regional: 'Regional note: in some rural areas, in older singing styles and in parts of Quebec you may hear a rolled R made with the tongue tip. The back-of-the-mouth /ʁ/ is the standard everywhere, so learn that one first.',
          words: ['rouge', 'Paris', 'trois', 'mer']
        },
        {
          type: 'compare',
          title: 'R or no R?',
          intro: 'Each pair differs only by the R. Listen for the soft friction at the back of the throat.',
          pairs: [
            { a: 'roue', b: 'où', note: '/ʁu/ wheel  vs  /u/ where' },
            { a: 'trois', b: 'toi', note: '/tʁwa/ three  vs  /twa/ you' },
            { a: 'rire', b: 'lire', note: '/ʁiʁ/ to laugh  vs  /liʁ/ to read: back R vs tongue-tip L' }
          ]
        },
        {
          type: 'speak', mode: 'repeat',
          title: 'Listen and repeat – step by step',
          intro: 'The words get harder: R at the start → between vowels → after a consonant → at the end → several Rs.',
          items: [
            { word: 'rouge', level: 1, focus: 'ʁ', tip: 'Level 1 – R at the start. Tongue tip down!' },
            { word: 'rue', level: 1, focus: 'ʁ', tip: 'Level 1 – then round your lips for "u".', },
            { word: 'Paris', level: 2, focus: 'ʁ', tip: 'Level 2 – R between two vowels: pa-Ri. The s is silent.' },
            { word: 'mari', level: 2, focus: 'ʁ', tip: 'Level 2 – a light R between vowels.' },
            { word: 'trois', level: 3, focus: 'ʁ', tip: 'Level 3 – t + R together: tRwa.', confusables: ['toi'] },
            { word: 'frère', level: 3, focus: 'ʁ', tip: 'Level 3 – two Rs: fRèRe.' },
            { word: 'mer', level: 4, focus: 'ʁ', tip: 'Level 4 – R at the end, keep it soft.' },
            { word: 'sur', level: 4, focus: 'ʁ', tip: 'Level 4 – lips round for "u", then R.' },
            { word: 'regarder', level: 5, focus: 'ʁ', tip: 'Level 5 – Re-gaR-der. The last r is silent (-er ending).' },
            { word: 'restaurant', level: 5, focus: 'ʁ', tip: 'Level 5 – Res-tau-Rant: two Rs and a nasal /ɑ̃/.' }
          ]
        },
        {
          type: 'quiz', kind: 'hear',
          title: 'Hear and identify',
          intro: 'Listen. Where do you hear the R sound?',
          questions: [
            { id: 'r-h1', level: 1, audio: 'rouge', options: [{ id: 'start', label: 'At the start' }, { id: 'middle', label: 'In the middle' }, { id: 'end', label: 'At the end' }], answer: 'start', explain: '"rouge" /ʁuʒ/ starts with R.' },
            { id: 'r-h2', level: 1, audio: 'mer', options: [{ id: 'start', label: 'At the start' }, { id: 'middle', label: 'In the middle' }, { id: 'end', label: 'At the end' }], answer: 'end', explain: '"mer" /mɛʁ/ ends with a pronounced R.' },
            { id: 'r-h3', level: 2, audio: 'mari', options: [{ id: 'start', label: 'At the start' }, { id: 'middle', label: 'In the middle' }, { id: 'end', label: 'At the end' }], answer: 'middle', explain: '"mari" /maʁi/ has the R between two vowels.' },
            { id: 'r-h4', level: 3, audio: 'arriver', options: [{ id: 'start', label: 'At the start' }, { id: 'middle', label: 'In the middle' }, { id: 'end', label: 'At the end' }], answer: 'middle', explain: '"arriver" /aʁive/: you hear R only in the middle. The final -er sounds like "é" – that r is silent.' }
          ]
        },
        {
          type: 'quiz', kind: 'similar',
          title: 'Similar sound challenge',
          intro: 'You will hear ONE of the two words. Was there an R?',
          questions: [
            { id: 'r-s1', level: 1, audio: 'roue', options: [{ id: 'roue', label: 'roue (wheel)' }, { id: 'où', label: 'où (where)' }], answer: 'roue', explain: 'You heard "roue" /ʁu/, with the R friction before the vowel.' },
            { id: 'r-s2', level: 2, audio: 'toi', options: [{ id: 'trois', label: 'trois (three)' }, { id: 'toi', label: 'toi (you)' }], answer: 'toi', explain: 'You heard "toi" /twa/ – no R after the t. "trois" is /tʁwa/.' },
            { id: 'r-s3', level: 3, audio: 'lire', options: [{ id: 'rire', label: 'rire (to laugh)' }, { id: 'lire', label: 'lire (to read)' }], answer: 'lire', explain: 'You heard "lire" /liʁ/: it starts with the tongue-tip L. Both words END with /ʁ/.' }
          ]
        },
        {
          type: 'quiz', kind: 'detective',
          title: 'Sound detective: is the final R pronounced?',
          intro: 'Look at the final R. Do you pronounce it?',
          questions: [
            { id: 'r-d1', level: 1, show: { word: 'mer', hl: [2, 3] }, audio: 'mer', prompt: 'Is the final r pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'yes', explain: 'A final r is usually pronounced: mer /mɛʁ/, sur /syʁ/. (Remember "CaReFuL": final c, r, f, l are usually heard.)' },
            { id: 'r-d2', level: 2, show: { word: 'parler', hl: [5, 6] }, audio: 'parler', prompt: 'Is the final r pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'no', explain: 'Verbs ending in -er (parler, chanter, regarder) end with the sound "é" /e/. The r is silent – but the r in the middle (paR) is pronounced!' },
            { id: 'r-d3', level: 2, show: { word: 'partir', hl: [5, 6] }, audio: 'partir', prompt: 'Is the final r pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'yes', explain: 'Verbs ending in -ir (partir, finir) DO pronounce the final r: /paʁtiʁ/.' },
            { id: 'r-d4', level: 3, show: { word: 'premier', hl: [6, 7] }, audio: 'premier', prompt: 'Is the final r pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'no', explain: 'Many words ending in -ier / -er are like the verbs: premier = /pʁəmje/. But the r after the p IS pronounced.' }
          ]
        },
        {
          type: 'speak', mode: 'challenge',
          title: 'Pronunciation challenge',
          intro: 'Two Rs, or an R next to other consonants.',
          items: [
            { word: 'arriver', focus: 'ʁ', tip: 'a-Ri-ver: one R sound (the double rr is one sound), final -er = "é".' },
            { word: 'partir', focus: 'ʁ', tip: 'paR-tiR: both Rs are pronounced.' },
            { word: 'restaurant', focus: 'ʁ', tip: 'Take it slowly: Res-tau-Rant.' }
          ]
        },
        {
          type: 'speak', mode: 'phrase',
          title: 'Phrase practice',
          intro: 'Put the French R into full sentences.',
          items: [
            { word: 'mon frère arrive à Paris', focus: 'ʁ', tip: 'Four R sounds: fRèRe aRRive PaRis.' },
            { word: 'je regarde la rue', focus: 'ʁ', tip: 'Three Rs: Re-gaRde, Rue.' }
          ]
        },
        { type: 'result' }
      ]
    },

    // =====================================================================
    // C. SILENT LETTERS
    // =====================================================================
    {
      id: 'silent',
      order: 3,
      title: 'Silent Letters',
      subtitle: 'what you see but don\'t say',
      icon: 'mute',
      minutes: 10,
      objective: 'I can tell which letters are silent in common French words, and spot the main exceptions.',
      steps: [
        {
          type: 'intro',
          title: 'Not every letter is spoken',
          body: [
            'French spelling keeps many letters that are no longer pronounced, especially at the END of words.',
            'Knowing a few rules helps you read new words aloud correctly. But these are tendencies, not laws – there are exceptions, and we will look at them too.'
          ],
          tryIt: 'Silent letters are shown in light grey with a line through them. Tap ▶ to hear each word.'
        },
        {
          type: 'rules',
          title: 'The main silent-letter rules',
          cards: [
            { title: '1. Final consonants are usually silent', text: 'Most consonants at the end of a word are not pronounced.', examples: [{ word: 'petit', silent: [4] }, { word: 'beaucoup', silent: [7] }, { word: 'vous', silent: [3] }, { word: 'trop', silent: [3] }] },
            { title: '2. A final -e is silent – but wakes up the consonant before it', text: 'The e is not pronounced, but the consonant before it now is.', examples: [{ word: 'petite', silent: [5] }, { word: 'grande', silent: [5] }] },
            { title: '3. -er and -ez endings sound like "é"', text: 'In verbs (and many nouns) the r or z is silent.', examples: [{ word: 'parler', silent: [5] }, { word: 'nez', silent: [2] }] },
            { title: '4. The letter h is never pronounced', text: 'Words starting with h start with the vowel sound.', examples: [{ word: 'hôtel', silent: [0] }, { word: 'heure', silent: [0, 4] }] },
            { title: '5. The verb ending -ent is silent', text: '"ils parlent" sounds exactly like "il parle". (But in nouns like "vent", -ent is a nasal vowel!)', examples: [{ word: 'ils parlent', silent: [2, 8, 9, 10] }] }
          ]
        },
        {
          type: 'rules',
          title: 'Exceptions: remember "CaReFuL"',
          cards: [
            { title: 'Final c, r, f, l are usually pronounced', text: 'These four letters are often heard at the end of a word.', examples: [{ word: 'sac', silent: [] }, { word: 'avec', silent: [] }, { word: 'neuf', silent: [] }, { word: 'hôtel', silent: [0] }] },
            { title: '…but not always!', text: 'Some common words still drop them, and -er verbs drop the r.', examples: [{ word: 'blanc', silent: [4] }, { word: 'gentil', silent: [5] }, { word: 'parler', silent: [5] }] },
            { title: 'Some words keep a final s', text: 'A few short words and borrowed words pronounce the s.', examples: [{ word: 'bus', silent: [] }] }
          ]
        },
        {
          type: 'compare',
          title: 'Hear the difference',
          intro: 'The final -e changes what you hear. The last pair sounds exactly the same!',
          pairs: [
            { a: 'petit', b: 'petite', note: '/pəti/ – t silent  vs  /pətit/ – t pronounced' },
            { a: 'grand', b: 'grande', note: '/ɡʁɑ̃/ – d silent  vs  /ɡʁɑ̃d/ – d pronounced' },
            { a: 'il parle', b: 'ils parlent', note: 'Same sound /il paʁl/! The s and -ent are silent.' }
          ]
        },
        {
          type: 'silent',
          title: 'Silent letter challenge',
          intro: 'Tap every letter that is SILENT, then press Check.',
          words: [
            { id: 's-t1', level: 1, word: 'petit', silent: [4], explain: 'Final consonant t is silent: /pəti/.' },
            { id: 's-t2', level: 1, word: 'vous', silent: [3], explain: 'Final s is silent: /vu/.' },
            { id: 's-t3', level: 2, word: 'beaucoup', silent: [7], explain: 'Final p is silent: /boku/. "eau" is one vowel sound /o/ – those letters are not silent, they work together.' },
            { id: 's-t4', level: 2, word: 'parler', silent: [5], explain: 'The -er ending sounds "é": the r is silent. The first r (paR) is pronounced.' },
            { id: 's-t5', level: 2, word: 'grand', silent: [4], explain: 'Final d is silent. The n is not "silent" – with a it makes the nasal vowel /ɑ̃/.' },
            { id: 's-t6', level: 3, word: 'petite', silent: [5], explain: 'Only the final e is silent – and it makes the t pronounced: /pətit/.' },
            { id: 's-t7', level: 3, word: 'heure', silent: [0, 4], explain: 'h is always silent and final e is silent: /œʁ/. The r is pronounced (CaReFuL).' },
            { id: 's-t8', level: 3, word: 'ils parlent', silent: [2, 8, 9, 10], explain: 'The s of "ils" and the verb ending -ent are silent: /il paʁl/.' }
          ]
        },
        {
          type: 'quiz', kind: 'detective',
          title: 'Sound detective: rule or exception?',
          intro: 'Look at the last letter. Is it pronounced?',
          questions: [
            { id: 's-d1', level: 1, show: { word: 'sac', hl: [2, 3] }, audio: 'sac', prompt: 'Is the final c pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'yes', explain: 'Final c is usually pronounced (CaReFuL): sac = /sak/.' },
            { id: 's-d2', level: 1, show: { word: 'chocolat', hl: [7, 8] }, audio: 'chocolat', prompt: 'Is the final t pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'no', explain: 'Final t follows the main rule – silent: /ʃɔkɔla/.' },
            { id: 's-d3', level: 2, show: { word: 'neuf', hl: [3, 4] }, audio: 'neuf', prompt: 'Is the final f pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'yes', explain: 'Final f is usually pronounced (CaReFuL): neuf = /nœf/.' },
            { id: 's-d4', level: 3, show: { word: 'gentil', hl: [5, 6] }, audio: 'gentil', prompt: 'Is the final l pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'no', explain: 'An exception to CaReFuL: gentil = /ʒɑ̃ti/, the l is silent. (Compare hôtel, where the l IS pronounced.)' },
            { id: 's-d5', level: 3, show: { word: 'bus', hl: [2, 3] }, audio: 'bus', prompt: 'Is the final s pronounced?', options: [{ id: 'yes', label: 'Yes, pronounced' }, { id: 'no', label: 'No, silent' }], answer: 'yes', explain: 'An exception to the main rule: bus = /bys/. A few words keep their final s.' }
          ]
        },
        {
          type: 'speak', mode: 'repeat',
          title: 'Listen and repeat',
          intro: 'Say each word without the silent letters.',
          items: [
            { word: 'petit', focus: 'pəti', tip: 'Stop on "i": no t.', confusables: ['petite'] },
            { word: 'petite', focus: 'pətit', tip: 'Now you DO say the t.', confusables: ['petit'] },
            { word: 'grand', focus: 'ɡʁɑ̃', tip: 'No d at the end.', confusables: ['grande'] },
            { word: 'grande', focus: 'ɡʁɑ̃d', tip: 'Say the d, but not the e.', confusables: ['grand'] },
            { word: 'beaucoup', focus: 'boku', tip: 'bo-KOU. No p.' },
            { word: 'parler', focus: 'paʁle', tip: 'par-LÉ. No final r.' },
            { word: 'hôtel', focus: 'ɔtɛl', tip: 'No h – start straight on "o". Say the l.' }
          ]
        },
        {
          type: 'speak', mode: 'phrase',
          title: 'Phrase practice',
          intro: 'A phrase full of silent letters. How many can you spot before you listen?',
          items: [
            { word: 'le petit chocolat est trop bon', focus: 'pəti', tip: 'Silent: the t of petit, the t of chocolat, the st of est, the p of trop.' }
          ]
        },
        { type: 'result' }
      ]
    },

    // =====================================================================
    // D. VOWEL COMBINATIONS
    // =====================================================================
    {
      id: 'combos',
      order: 4,
      title: 'Vowel Combinations',
      subtitle: 'ou · oi · eu · ai · eau',
      icon: 'vowels',
      minutes: 12,
      objective: 'I can read and say ou, oi, eu, ai and eau, and hear the difference between them.',
      steps: [
        {
          type: 'intro',
          title: 'Two or three letters, one sound',
          body: [
            'In French, some groups of vowel letters make ONE sound. "eau" has three letters but is just /o/.',
            'Once you know these five groups, you can read thousands of words aloud.'
          ],
          tryIt: 'Careful: if the group is followed by n or m (ain, oin), it becomes nasal – like you saw in the Nasal Vowels unit.'
        },
        {
          type: 'sound', diagram: 'ou', symbol: '/u/', spelling: 'ou',
          title: '"ou" sounds like /u/',
          explain: [
            'Round your lips tightly and push them forward.',
            'Pull your tongue back and up.',
            'Like the "oo" in "food", but shorter and with no glide at the end.',
            'Don\'t mix it up with the French "u" (rue), where the tongue is forward.'
          ],
          words: ['vous', 'tout', 'rouge', 'jour', 'nous']
        },
        {
          type: 'sound', diagram: 'oi', symbol: '/wa/', spelling: 'oi',
          title: '"oi" sounds like /wa/',
          explain: [
            'Start with rounded lips, as for "ou" – that is the /w/.',
            'Quickly open your mouth to "a".',
            'One quick movement: w → a, like "wa" in "wand".'
          ],
          words: ['voix', 'moi', 'trois', 'toi', 'roi']
        },
        {
          type: 'sound', diagram: 'eu', symbol: '/ø/ · /œ/', spelling: 'eu',
          title: '"eu" sounds like /ø/ (or /œ/)',
          explain: [
            'Put your tongue in position for "é" (forward).',
            'Now round your lips, as for "o". That mix is /ø/, as in "deux".',
            'Before a pronounced consonant, the mouth opens a little more: /œ/, as in "fleur".',
            'There is no exact English sound – the lips are rounded but the tongue is forward.'
          ],
          words: ['deux', 'bleu', 'peu', 'fleur', 'peur']
        },
        {
          type: 'sound', diagram: 'ai', symbol: '/ɛ/', spelling: 'ai',
          title: '"ai" sounds like /ɛ/',
          explain: [
            'Like the "e" in "bed".',
            'Mouth half open, lips relaxed, tongue forward.',
            'Just one sound – don\'t say "a" + "i".'
          ],
          regional: 'Regional note: in some words (like "j\'ai") and in some regions, "ai" is closer to "é" /e/. Both sound natural.',
          words: ['lait', 'mais', 'faire', 'vrai']
        },
        {
          type: 'sound', diagram: 'eau', symbol: '/o/', spelling: 'eau (also au)',
          title: '"eau" sounds like /o/',
          explain: [
            'Round your lips into a small "o".',
            'Tongue back.',
            'Keep it pure: English "go" glides into "oo" at the end; French /o/ does not move.'
          ],
          words: ['eau', 'beau', 'bateau', 'chapeau', 'gâteau']
        },
        {
          type: 'compare',
          title: 'Compare similar combinations',
          intro: 'Each pair changes only the vowel group.',
          pairs: [
            { a: 'vous', b: 'voix', note: 'ou /u/  vs  oi /wa/' },
            { a: 'tout', b: 'toi', note: 'ou /u/  vs  oi /wa/' },
            { a: 'doux', b: 'deux', note: 'ou /u/ tongue back  vs  eu /ø/ tongue forward' },
            { a: 'beau', b: 'bout', note: 'eau /o/  vs  ou /u/: /u/ has tighter lips' },
            { a: 'lait', b: "l'eau", note: 'ai /ɛ/ spread  vs  eau /o/ rounded' }
          ]
        },
        {
          type: 'quiz', kind: 'hear',
          title: 'Hear and identify',
          intro: 'Listen. Which letter group makes the vowel sound you hear?',
          questions: [
            { id: 'c-h1', level: 1, audio: 'toi', options: COMBO_OPTIONS, answer: 'oi', explain: '"toi" = /twa/. "oi" always gives /wa/.' },
            { id: 'c-h2', level: 1, audio: 'jour', options: COMBO_OPTIONS, answer: 'ou', explain: '"jour" = /ʒuʁ/. "ou" gives /u/.' },
            { id: 'c-h3', level: 2, audio: 'bleu', options: COMBO_OPTIONS, answer: 'eu', explain: '"bleu" = /blø/: rounded lips, tongue forward.' },
            { id: 'c-h4', level: 2, audio: 'lait', options: COMBO_OPTIONS, answer: 'ai', explain: '"lait" = /lɛ/, like "e" in "bed". The t is silent.' },
            { id: 'c-h5', level: 3, audio: 'bateau', options: COMBO_OPTIONS, answer: 'eau', explain: '"bateau" = /bato/. Three letters "eau", one sound /o/.' },
            { id: 'c-h6', level: 3, audio: 'peur', options: COMBO_OPTIONS, answer: 'eu', explain: '"peur" = /pœʁ/. Before a pronounced r, "eu" opens to /œ/.' }
          ]
        },
        {
          type: 'quiz', kind: 'similar',
          title: 'Similar sound challenge',
          intro: 'You will hear ONE of the two words. Which one?',
          questions: [
            { id: 'c-s1', level: 1, audio: 'voix', options: [{ id: 'vous', label: 'vous' }, { id: 'voix', label: 'voix' }], answer: 'voix', explain: 'You heard "voix" /vwa/ – the mouth opens to "a" at the end.' },
            { id: 'c-s2', level: 2, audio: 'deux', options: [{ id: 'doux', label: 'doux' }, { id: 'deux', label: 'deux' }], answer: 'deux', explain: 'You heard "deux" /dø/ – tongue forward. "doux" /du/ has the tongue back.' },
            { id: 'c-s3', level: 2, audio: 'bout', options: [{ id: 'beau', label: 'beau' }, { id: 'bout', label: 'bout' }], answer: 'bout', explain: 'You heard "bout" /bu/ – tighter, more rounded lips than "beau" /bo/.' },
            { id: 'c-s4', level: 3, audio: "l'eau", options: [{ id: 'lait', label: 'lait' }, { id: "l'eau", label: "l'eau" }], answer: "l'eau", explain: "You heard \"l'eau\" /lo/ – rounded lips. \"lait\" /lɛ/ has relaxed lips." }
          ]
        },
        {
          type: 'quiz', kind: 'detective',
          title: 'Sound detective',
          intro: 'Look at the highlighted letters and think about the rule.',
          questions: [
            { id: 'c-d1', level: 1, show: { word: 'chapeau', hl: [4, 7] }, audio: 'chapeau', prompt: 'Which word has the same vowel sound as the highlighted "eau"?', options: [{ id: 'beau', label: 'beau' }, { id: 'bout', label: 'bout' }, { id: 'bleu', label: 'bleu' }], answer: 'beau', explain: '"eau" is always /o/, as in "beau". "bout" has /u/ and "bleu" has /ø/.' },
            { id: 'c-d2', level: 2, show: { word: 'fleur', hl: [2, 4] }, audio: 'fleur', prompt: 'Is this "eu" closed /ø/ (like deux) or open /œ/ (like peur)?', options: [{ id: 'closed', label: 'Closed /ø/ – like deux' }, { id: 'open', label: 'Open /œ/ – like peur' }], answer: 'open', explain: 'Before a pronounced consonant (here r), "eu" usually opens to /œ/: fleur = /flœʁ/.' },
            { id: 'c-d3', level: 2, show: { word: 'bleu', hl: [2, 4] }, audio: 'bleu', prompt: 'Is this "eu" closed /ø/ (like deux) or open /œ/ (like peur)?', options: [{ id: 'closed', label: 'Closed /ø/ – like deux' }, { id: 'open', label: 'Open /œ/ – like peur' }], answer: 'closed', explain: 'At the end of a word, "eu" is the closed /ø/: bleu = /blø/.' },
            { id: 'c-d4', level: 3, show: { word: 'pain', hl: [1, 4] }, audio: 'pain', prompt: '"ai" is followed by n here. What happens?', options: [{ id: 'ai', label: 'Still /ɛ/ + a pronounced n' }, { id: 'nasal', label: 'It becomes the nasal vowel /ɛ̃/' }], answer: 'nasal', explain: '"ain" at the end of a word or before a consonant is nasal: pain = /pɛ̃/. You met this in Nasal Vowels!' }
          ]
        },
        {
          type: 'speak', mode: 'repeat',
          title: 'Listen and repeat',
          intro: 'Say each word. Watch your lips: rounded or relaxed?',
          items: [
            { word: 'vous', focus: 'u', tip: 'Tight rounded lips.', confusables: ['voix'] },
            { word: 'voix', focus: 'wa', tip: 'w → a in one move.', confusables: ['vous'] },
            { word: 'deux', focus: 'ø', tip: 'Tongue forward, lips round.', confusables: ['doux'] },
            { word: 'fleur', focus: 'œ', tip: 'Open "eu" before the r.' },
            { word: 'lait', focus: 'ɛ', tip: 'Relaxed lips, "e" of "bed".', confusables: ["l'eau"] },
            { word: 'bateau', focus: 'o', tip: 'Pure /o/ at the end – no glide.' },
            { word: 'jour', focus: 'u', tip: 'Rounded "ou", then a soft French R.' }
          ]
        },
        {
          type: 'speak', mode: 'phrase',
          title: 'Phrase practice',
          intro: 'Mix the vowel groups in short phrases.',
          items: [
            { word: "moi, je bois de l'eau", focus: 'wa', tip: 'oi /wa/ in moi and bois, eau /o/ in l\'eau.' },
            { word: 'deux bateaux bleus', focus: 'ø', tip: 'eu /ø/ in deux and bleus, eau /o/ in bateaux. Final x and s are silent.' }
          ]
        },
        { type: 'result' }
      ]
    },

    // =====================================================================
    // E. CONNECTED SPEECH
    // =====================================================================
    {
      id: 'connected',
      order: 5,
      title: 'Connected Speech',
      subtitle: 'liaison & enchaînement',
      icon: 'link',
      minutes: 12,
      objective: 'I can link French words together with liaison and enchaînement, and I know when NOT to link.',
      steps: [
        {
          type: 'intro',
          title: 'French words flow together',
          body: [
            'When French people speak, words are not separated. The end of one word often joins the start of the next.',
            'Liaison: a silent final consonant WAKES UP when the next word starts with a vowel or a silent h. "les" alone = /le/, but "les amis" = /le‿zami/.',
            'Enchaînement: a consonant that is ALREADY pronounced slides onto the next vowel. "il est" = /i‿lɛ/.'
          ],
          tryIt: 'In this unit, the link is shown with ‿. Listen for it in every example.'
        },
        {
          type: 'rules',
          title: 'How liaison sounds',
          cards: [
            { title: 's or x → /z/', text: 'The most common liaison. A silent s or x becomes a z sound.', examples: [{ word: 'les amis', linkAt: 0, linkSound: 'z' }, { word: 'vous avez', linkAt: 0, linkSound: 'z' }, { word: 'deux enfants', linkAt: 0, linkSound: 'z' }] },
            { title: 't or d → /t/', text: 'A silent t (or d) is heard as t.', examples: [{ word: 'petit ami', linkAt: 0, linkSound: 't' }] },
            { title: 'n → /n/', text: 'After un, mon, on… the n is heard. In "un enfant" the vowel of "un" stays nasal and an n is added.', examples: [{ word: 'un enfant', linkAt: 0, linkSound: 'n' }] }
          ]
        },
        {
          type: 'rules',
          title: 'Obligatory, optional, forbidden',
          cards: [
            { title: 'Obligatory – always link', text: 'After a determiner (les, un, deux, mes), between a pronoun and its verb (vous avez, ils ont), and after an adjective before a noun (petit ami).', examples: [{ word: 'les amis', linkAt: 0, linkSound: 'z' }, { word: 'ils ont', linkAt: 0, linkSound: 'z' }, { word: 'nous avons', linkAt: 0, linkSound: 'z' }] },
            { title: 'Optional – both are correct', text: 'More linking sounds more formal; everyday speech often skips it.', examples: [{ word: "c'est important", linkAt: 0, linkSound: 't' }, { word: 'pas encore', linkAt: 0, linkSound: 'z' }] },
            { title: 'Forbidden – never link', text: 'After "et", before an "aspirated" h (héros, haricots), and after a singular noun.', examples: [{ word: 'et alors', noLinkAt: 0 }, { word: 'les héros', noLinkAt: 0 }, { word: 'un garçon intelligent', noLinkAt: 1 }] }
          ]
        },
        {
          type: 'rules',
          title: 'Enchaînement: sliding consonants',
          cards: [
            { title: 'A spoken final consonant joins the next vowel', text: 'Nothing new is added – the consonant you already say just moves to the next syllable.', examples: [{ word: 'il est', linkAt: 0, linkSound: 'l' }, { word: 'elle a', linkAt: 0, linkSound: 'l' }, { word: 'avec elle', linkAt: 0, linkSound: 'k' }, { word: 'une amie', linkAt: 0, linkSound: 'n' }] }
          ]
        },
        {
          type: 'compare',
          title: 'One sound changes the meaning',
          intro: 'Liaison can be the only difference between two phrases.',
          pairs: [
            { a: 'ils ont', b: 'ils sont', note: '/il‿zɔ̃/ they HAVE (z)  vs  /il sɔ̃/ they ARE (s)' },
            { a: 'les amis', b: 'les héros', note: 'liaison /le‿zami/  vs  NO liaison before aspirated h /le eʁo/' }
          ]
        },
        {
          type: 'quiz', kind: 'hear',
          title: 'Hear and identify',
          intro: 'Listen to the phrase and answer.',
          questions: [
            { id: 'l-h1', level: 1, audio: 'ils ont', prompt: 'Which phrase did you hear?', options: [{ id: 'ils ont', label: 'ils ont (they have)' }, { id: 'ils sont', label: 'ils sont (they are)' }], answer: 'ils ont', explain: 'You heard a /z/ link: "ils ont" /il‿zɔ̃/. "ils sont" has a hissing /s/ instead.' },
            { id: 'l-h2', level: 1, audio: 'les amis', prompt: 'Which sound links the two words?', options: [{ id: 'z', label: '/z/' }, { id: 's', label: '/s/' }, { id: 'none', label: 'No link' }], answer: 'z', explain: 'A silent s becomes /z/ in liaison: /le‿zami/.' },
            { id: 'l-h3', level: 2, audio: 'petit ami', prompt: 'Which sound links the two words?', options: [{ id: 't', label: '/t/' }, { id: 'z', label: '/z/' }, { id: 'none', label: 'No link' }], answer: 't', explain: 'The silent t of "petit" is heard: /pəti‿tami/.' },
            { id: 'l-h4', level: 2, audio: 'un enfant', prompt: 'Which sound links the two words?', options: [{ id: 'n', label: '/n/' }, { id: 'z', label: '/z/' }, { id: 'none', label: 'No link' }], answer: 'n', explain: '"un enfant" = /œ̃‿nɑ̃fɑ̃/: an n joins the words.' },
            { id: 'l-h5', level: 3, audio: 'ils sont', prompt: 'Which phrase did you hear?', options: [{ id: 'ils ont', label: 'ils ont (they have)' }, { id: 'ils sont', label: 'ils sont (they are)' }], answer: 'ils sont', explain: 'You heard /s/: "ils sont" /il sɔ̃/. With /z/ it would be "ils ont".' }
          ]
        },
        {
          type: 'quiz', kind: 'detective',
          title: 'Sound detective: which kind of link?',
          intro: 'Read the phrase. Is it obligatory, optional, forbidden liaison – or enchaînement?',
          questions: [
            { id: 'l-d1', level: 1, show: { word: 'vous avez', hl: [3, 6] }, audio: 'vous avez', prompt: 'What kind of link is this?', options: LIAISON_TYPES, answer: 'obligatory', explain: 'Pronoun + verb: liaison is obligatory. /vu‿zave/.' },
            { id: 'l-d2', level: 1, show: { word: 'et alors', hl: [1, 4] }, audio: 'et alors', prompt: 'What kind of link is this?', options: LIAISON_TYPES, answer: 'forbidden', explain: 'Never link after "et". The t is always silent: /e alɔʁ/.' },
            { id: 'l-d3', level: 2, show: { word: 'il est', hl: [1, 4] }, audio: 'il est', prompt: 'What kind of link is this?', options: LIAISON_TYPES, answer: 'enchainement', explain: 'The l of "il" is always pronounced, so it is enchaînement, not liaison: /i‿lɛ/.' },
            { id: 'l-d4', level: 2, show: { word: "c'est important", hl: [4, 7] }, audio: "c'est important", prompt: 'What kind of link is this?', options: LIAISON_TYPES, answer: 'optional', explain: 'After "est", liaison is optional: /sɛ‿tɛ̃pɔʁtɑ̃/ and /sɛ ɛ̃pɔʁtɑ̃/ are both correct.' },
            { id: 'l-d5', level: 3, show: { word: 'les héros', hl: [2, 5] }, audio: 'les héros', prompt: 'What kind of link is this?', options: LIAISON_TYPES, answer: 'forbidden', explain: '"héros" starts with an aspirated h, which blocks liaison: /le eʁo/. (Linking here would sound like "les zéros" – the zeros!)' },
            { id: 'l-d6', level: 3, show: { word: 'un garçon intelligent', hl: [7, 11] }, audio: 'un garçon intelligent', prompt: 'What kind of link is this (garçon → intelligent)?', options: LIAISON_TYPES, answer: 'forbidden', explain: 'No liaison after a singular noun: /œ̃ ɡaʁsɔ̃ ɛ̃teliʒɑ̃/.' }
          ]
        },
        {
          type: 'speak', mode: 'repeat',
          title: 'Listen and repeat',
          intro: 'Say each pair of words as ONE block, with the link.',
          items: [
            { word: 'les amis', focus: 'z‿', tip: 'le-ZA-mi' },
            { word: 'vous avez', focus: 'z‿', tip: 'vou-ZA-vé' },
            { word: 'un enfant', focus: 'n‿', tip: 'un-NEN-fant' },
            { word: 'nous avons', focus: 'z‿', tip: 'nou-ZA-von' },
            { word: 'ils ont', focus: 'z‿', tip: 'il-ZON (not "il-SON")', confusables: ['ils sont'] },
            { word: 'il est', focus: 'i.lɛ', tip: 'i-LÈ: let the l slide over.' },
            { word: 'elle a', focus: 'ɛ.la', tip: 'è-LA' }
          ]
        },
        {
          type: 'speak', mode: 'phrase',
          title: 'Phrase practice',
          intro: 'Whole sentences with liaison and enchaînement.',
          items: [
            { word: 'vous avez deux enfants', focus: 'z‿', tip: 'Two /z/ links: vou-ZA-vé deu-ZEN-fant.' },
            { word: 'elle a un ami', focus: 'n‿', tip: 'Enchaînement in "elle a", liaison /n/ in "un ami".' }
          ]
        },
        { type: 'result' }
      ]
    }
  ];

  // The review unit is built at runtime from units the learner has completed
  // (see buildReviewUnit in js/app.js) – it never invents new content.
  const REVIEW_UNIT = {
    id: 'review',
    order: 6,
    title: 'Sound Review',
    subtitle: 'revise what you have learned',
    icon: 'review',
    minutes: 8,
    objective: 'I can recognise and say the sounds from the units I have finished.',
    requiresCompleted: 2
  };

  const CHAPTER = {
    id: 'sound-mechanics',
    number: 17,
    title: 'Sound Mechanics – Master French Sounds',
    description: 'Hear, see and say the sounds of French: nasal vowels, the French R, silent letters, vowel combinations and connected speech.'
  };

  const API = { UNITS, REVIEW_UNIT, CHAPTER, NASAL_OPTIONS, COMBO_OPTIONS, LIAISON_TYPES };
  root.SM_CONTENT = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
