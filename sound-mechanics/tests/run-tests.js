/*
 * Sound Mechanics – automated checks (no extra packages needed)
 * Run:  npm test
 *
 *  1. Content: every activity passes the validator (words exist, target sound is present,
 *     answers are valid, explanations exist, audio matches the displayed word).
 *  2. The validator really catches bad content (we feed it broken examples).
 *  3. Speech feedback logic: matching, homophones, minimal pairs, phrases, numbers.
 */
const assert = require('assert');
const LEX = require('../js/content/lexicon.js');
const { UNITS } = require('../js/content/units.js');
const validate = require('../js/validate.js');
const { evaluate, normalize } = require('../js/speech.js');

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓', name); } catch (e) { failed++; console.log('  ✗', name, '\n     ', e.message); }
}

console.log('\n1) Content bank');
const result = validate(UNITS, LEX);
test('all content passes validation', () => {
  assert.strictEqual(result.errors.length, 0, result.errors.map((e) => `${e.where}: ${e.msg}`).join('\n'));
});
test('five pronunciation units in the right order', () => {
  assert.deepStrictEqual(UNITS.map((u) => u.id), ['nasal', 'r', 'silent', 'combos', 'connected']);
});
test('every unit has listening, speaking, a challenge and a result', () => {
  UNITS.forEach((u) => {
    const types = u.steps.map((s) => s.type);
    assert.ok(types.includes('speak'), u.id + ' has no speaking step');
    assert.ok(types.includes('quiz') || types.includes('silent'), u.id + ' has no challenge');
    assert.ok(types.includes('compare'), u.id + ' has no listening comparison');
    assert.strictEqual(types[types.length - 1], 'result', u.id + ' must end with result');
  });
});
test('nasal unit only uses nasal-vowel words in its sound steps', () => {
  const nasal = UNITS.find((u) => u.id === 'nasal');
  nasal.steps.filter((s) => s.type === 'sound').forEach((s) => s.words.forEach((w) => {
    assert.ok(/[ɑɔɛœ]̃/.test(LEX[w].ipa), `${w} has no nasal vowel`);
  }));
});
test('R unit speaking words all contain /ʁ/', () => {
  const r = UNITS.find((u) => u.id === 'r');
  r.steps.filter((s) => s.type === 'speak').forEach((s) => s.items.forEach((it) => assert.ok(LEX[it.word].ipa.includes('ʁ'), it.word)));
});
test('all question ids are unique', () => {
  const ids = [];
  UNITS.forEach((u) => u.steps.forEach((s) => (s.questions || []).concat(s.type === 'silent' ? s.words : []).forEach((q) => ids.push(q.id))));
  assert.strictEqual(new Set(ids).size, ids.length);
});

console.log('\n2) Validator catches bad content');
function broken(step) { return [{ id: 'x', steps: [step] }]; }
test('rejects a word that is not in the verified lexicon', () => {
  const r = validate(broken({ type: 'speak', items: [{ word: 'chien', focus: 'ʃ', tip: 't' }] }), LEX);
  assert.ok(!r.ok && !r.isValid('x', 0, 'chien'));
});
test('rejects a word that does not contain the target sound', () => {
  const r = validate(broken({ type: 'speak', items: [{ word: 'rouge', focus: 'ɑ̃', tip: 't' }] }), LEX);
  assert.ok(!r.ok);
});
test('rejects an answer that is not among the options', () => {
  const r = validate(broken({ type: 'quiz', kind: 'hear', questions: [{ id: 'q', level: 1, audio: 'bon', options: [{ id: 'a' }, { id: 'b' }], answer: 'c', explain: 'long enough text' }] }), LEX);
  assert.ok(!r.ok);
});
test('rejects audio that does not match the displayed word', () => {
  const r = validate(broken({ type: 'quiz', kind: 'detective', questions: [{ id: 'q', level: 1, show: { word: 'bon', hl: [1, 3] }, audio: 'pain', options: [{ id: 'a' }, { id: 'b' }], answer: 'a', explain: 'long enough text' }] }), LEX);
  assert.ok(!r.ok);
});
test('rejects a silent-letter index that is not a letter', () => {
  const r = validate(broken({ type: 'silent', words: [{ id: 's', level: 1, word: 'petit', silent: [9], explain: 'x' }] }), LEX);
  assert.ok(!r.ok);
});
test('rejects difficulty that goes down', () => {
  const q = (id, level) => ({ id, level, audio: 'bon', options: [{ id: 'ɔ̃' }, { id: 'ɑ̃' }], answer: 'ɔ̃', explain: 'long enough text' });
  const r = validate(broken({ type: 'quiz', kind: 'hear', questions: [q('a', 2), q('b', 1)] }), LEX);
  assert.ok(!r.ok);
});

console.log('\n3) Speech feedback logic');
test('exact word is a match', () => assert.strictEqual(evaluate('sans', ['sans'], LEX).status, 'match'));
test('homophone counts as a match ("cent" for "sans")', () => {
  const r = evaluate('sans', ['cent'], LEX);
  assert.strictEqual(r.status, 'match'); assert.ok(r.viaHomophone);
});
test('a lower-ranked alternative can match', () => assert.strictEqual(evaluate('vin', ['vent', 'vingt'], LEX, ['vent']).status, 'match'));
test('minimal-pair confusion is detected ("son" for "sans")', () => {
  const r = evaluate('sans', ['son'], LEX, ['son', 'saint']);
  assert.strictEqual(r.status, 'confused'); assert.strictEqual(r.confusedWith, 'son');
});
test('digits from the recogniser are understood ("1" = "un")', () => assert.strictEqual(evaluate('un', ['1'], LEX).status, 'match'));
test('capitals, accents and punctuation are ignored', () => assert.strictEqual(evaluate('frère', ['Frère.'], LEX).status, 'match'));
test('phrase with digits matches', () => assert.strictEqual(evaluate('vous avez deux enfants', ['Vous avez 2 enfants'], LEX).status, 'match'));
test('phrase with a missing word is partial', () => {
  const r = evaluate('un bon vin blanc', ['un bon vin'], LEX);
  assert.strictEqual(r.status, 'partial'); assert.deepStrictEqual(r.missing, ['blanc']);
});
test('word with extra words around it still matches', () => assert.strictEqual(evaluate('pain', ['du pain'], LEX).status, 'match'));
test('wrong word is "nomatch"', () => assert.strictEqual(evaluate('rouge', ['bonjour'], LEX).status, 'nomatch'));
test('nothing heard is "silence"', () => assert.strictEqual(evaluate('rouge', [], LEX).status, 'silence'));
test('silent-letter confusion: "petite" said for "petit"', () => assert.strictEqual(evaluate('petit', ['petite'], LEX, ['petite']).status, 'confused'));
test('liaison confusion: "ils sont" said for "ils ont"', () => assert.strictEqual(evaluate('ils ont', ['ils sont'], LEX, ['ils sont']).status, 'confused'));
test('normalize keeps French accents', () => assert.strictEqual(normalize("  L’Eau! "), "l'eau"));

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed ? 1 : 0);
