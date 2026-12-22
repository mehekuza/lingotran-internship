/*
 * Sound Mechanics – content validator
 * -----------------------------------
 * Runs in the browser (before any activity is shown) and in Node (tests/run-tests.js).
 * It checks that every activity really teaches the sound it claims to teach:
 *   • every word / phrase exists in the verified lexicon (spelling is checked against it)
 *   • the target sound is really in the word's IPA
 *   • the correct answer is one of the options, options are unique
 *   • explanations exist, highlights and silent-letter positions point at real letters
 *   • the audio is the same text as the displayed word
 *   • difficulty levels never go down inside an activity
 * Any activity that fails is REMOVED from the lesson (and reported), never shown.
 */
(function (root) {
  function validate(units, lexicon) {
    const errors = [];      // { where, msg }
    const invalid = new Set(); // keys "unitId|stepIndex|itemId"
    const has = (w) => Object.prototype.hasOwnProperty.call(lexicon, w);
    const ipa = (w) => (has(w) ? lexicon[w].ipa : '');

    function fail(key, where, msg) {
      errors.push({ where, msg });
      if (key) invalid.add(key);
    }

    units.forEach((unit) => {
      if (!unit.steps) return;
      unit.steps.forEach((step, si) => {
        const where = `${unit.id} › step ${si + 1} (${step.type})`;
        const key = (itemId) => `${unit.id}|${si}|${itemId}`;

        if (step.type === 'sound') {
          const symbols = (step.symbol || '').split('·').map((s) => s.replace(/[\/\s]/g, '')).filter(Boolean);
          const spellings = (step.spelling || '').replace(/[()]/g, ' ').replace(/also/g, ' ').split(/[·\s]+/).filter(Boolean);
          (step.words || []).forEach((w) => {
            if (!has(w)) return fail(key(w), where, `"${w}" is not in the verified lexicon`);
            if (symbols.length && !symbols.some((s) => ipa(w).includes(s))) fail(key(w), where, `"${w}" /${ipa(w)}/ does not contain ${step.symbol}`);
            if (spellings.length && !spellings.some((sp) => w.toLowerCase().includes(sp))) fail(key(w), where, `"${w}" does not use the spelling ${step.spelling}`);
          });
        }

        if (step.type === 'compare') {
          (step.pairs || []).forEach((p, i) => {
            [p.a, p.b].forEach((w) => { if (!has(w)) fail(key('pair' + i), where, `"${w}" is not in the verified lexicon`); });
            if (p.a === p.b) fail(key('pair' + i), where, 'a compare pair uses the same word twice');
          });
        }

        if (step.type === 'rules') {
          (step.cards || []).forEach((c, ci) => (c.examples || []).forEach((ex) => {
            if (!has(ex.word)) fail(key('card' + ci), where, `"${ex.word}" is not in the verified lexicon`);
            (ex.silent || []).forEach((ix) => {
              if (ix < 0 || ix >= ex.word.length || ex.word[ix] === ' ') fail(key('card' + ci), where, `silent index ${ix} is not a letter in "${ex.word}"`);
            });
            const nWords = ex.word.split(' ').length;
            ['linkAt', 'noLinkAt'].forEach((f) => {
              if (ex[f] !== undefined && (ex[f] < 0 || ex[f] >= nWords - 1)) fail(key('card' + ci), where, `${f} is outside "${ex.word}"`);
            });
          }));
        }

        if (step.type === 'speak') {
          let lastLevel = 0;
          (step.items || []).forEach((it) => {
            if (!has(it.word)) return fail(key(it.word), where, `"${it.word}" is not in the verified lexicon`);
            if (it.focus && !ipa(it.word).includes(it.focus)) fail(key(it.word), where, `"${it.word}" /${ipa(it.word)}/ does not contain the target ${it.focus}`);
            if (!it.tip) fail(key(it.word), where, `"${it.word}" has no pronunciation tip`);
            (it.confusables || []).forEach((c) => { if (!has(c)) fail(key(it.word), where, `confusable "${c}" is not in the verified lexicon`); });
            if (it.level) { if (it.level < lastLevel) fail(key(it.word), where, 'difficulty goes down'); lastLevel = it.level; }
          });
        }

        if (step.type === 'quiz') {
          let lastLevel = 0;
          (step.questions || []).forEach((q) => {
            const k = key(q.id);
            const ids = (q.options || []).map((o) => o.id);
            if (!q.id) fail(k, where, 'question without id');
            if (ids.length < 2) fail(k, where, `${q.id}: needs at least 2 options`);
            if (new Set(ids).size !== ids.length) fail(k, where, `${q.id}: duplicate options`);
            if (!ids.includes(q.answer)) fail(k, where, `${q.id}: the answer "${q.answer}" is not one of the options`);
            if (!q.explain || q.explain.length < 10) fail(k, where, `${q.id}: missing explanation`);
            if (q.audio && !has(q.audio)) fail(k, where, `${q.id}: audio "${q.audio}" is not in the verified lexicon`);
            if (q.ipaAnswer && !ipa(q.audio).includes(q.answer)) fail(k, where, `${q.id}: "${q.audio}" /${ipa(q.audio)}/ does not contain the answer ${q.answer}`);
            if (step.kind === 'similar') {
              if (q.audio !== q.answer) fail(k, where, `${q.id}: the played audio must be the correct answer`);
              ids.forEach((w) => { if (!has(w)) fail(k, where, `${q.id}: option "${w}" is not in the verified lexicon`); });
            }
            if (q.show) {
              if (!has(q.show.word)) fail(k, where, `${q.id}: "${q.show.word}" is not in the verified lexicon`);
              if (q.audio && q.audio !== q.show.word) fail(k, where, `${q.id}: audio "${q.audio}" does not match the displayed word "${q.show.word}"`);
              const [a, b] = q.show.hl || [];
              if (!(a >= 0 && b > a && b <= q.show.word.length) || !q.show.word.slice(a, b).trim()) fail(k, where, `${q.id}: highlight is outside the word`);
            }
            if (q.level < lastLevel) fail(k, where, `${q.id}: difficulty goes down`);
            lastLevel = q.level || lastLevel;
          });
        }

        if (step.type === 'silent') {
          let lastLevel = 0;
          (step.words || []).forEach((w) => {
            const k = key(w.id);
            if (!has(w.word)) fail(k, where, `"${w.word}" is not in the verified lexicon`);
            if (!w.silent || !w.silent.length) fail(k, where, `${w.id}: no silent letters given`);
            (w.silent || []).forEach((ix) => {
              if (ix < 0 || ix >= w.word.length || w.word[ix] === ' ') fail(k, where, `${w.id}: silent index ${ix} is not a letter in "${w.word}"`);
            });
            if (!w.explain) fail(k, where, `${w.id}: missing explanation`);
            if (w.level < lastLevel) fail(k, where, `${w.id}: difficulty goes down`);
            lastLevel = w.level || lastLevel;
          });
        }
      });
    });

    return {
      ok: errors.length === 0,
      errors,
      isValid: (unitId, stepIndex, itemId) => !invalid.has(`${unitId}|${stepIndex}|${itemId}`)
    };
  }

  root.SM_validate = validate;
  if (typeof module !== 'undefined' && module.exports) module.exports = validate;
})(typeof window !== 'undefined' ? window : globalThis);
