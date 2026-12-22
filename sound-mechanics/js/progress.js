/*
 * Sound Mechanics – progress tracking (saved in the browser's localStorage)
 * ------------------------------------------------------------------------
 * Everything shown on the progress page is calculated from what the learner
 * actually did. Nothing is invented. Refreshing the page keeps all of it.
 */
(function (root) {
  const KEY = 'lingotran.soundMechanics.v1';
  const CORE_UNITS = ['nasal', 'r', 'silent', 'combos', 'connected'];

  const ACHIEVEMENTS = [
    { id: 'first-unit', title: 'First Sound', desc: 'Complete your first unit', icon: '★' },
    { id: 'first-voice', title: 'First Words', desc: 'Get a word recognised by speech recognition', icon: '🎙' },
    { id: 'sharp-ears', title: 'Sharp Ears', desc: 'Answer 10 listening challenges right first time', icon: '👂' },
    { id: 'unit-nasal', title: 'Nasal Navigator', desc: 'Complete Nasal Vowels', icon: 'ɑ̃' },
    { id: 'unit-r', title: 'R Ready', desc: 'Complete The French R', icon: 'ʁ' },
    { id: 'unit-silent', title: 'Silent Spotter', desc: 'Complete Silent Letters', icon: 'ŧ' },
    { id: 'unit-combos', title: 'Vowel Voyager', desc: 'Complete Vowel Combinations', icon: 'eau' },
    { id: 'unit-connected', title: 'Smooth Linker', desc: 'Complete Connected Speech', icon: '‿' },
    { id: 'all-units', title: 'Sound Master', desc: 'Complete all five sound units', icon: '♛' }
  ];

  function blank() { return { version: 1, units: {}, achievements: {}, reviewRuns: 0 }; }

  let state = blank();
  let loadWarning = null;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1 && parsed.units) state = Object.assign(blank(), parsed);
    }
  } catch (e) {
    loadWarning = 'Saved progress could not be read, so it was reset.';
  }

  let storageOk = true;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageOk = true; } catch (e) { storageOk = false; }
  }

  function unit(id) {
    if (!state.units[id]) state.units[id] = { step: 0, maxStep: 0, completed: false, quiz: {}, speak: {} };
    return state.units[id];
  }

  function setStep(id, step) {
    const u = unit(id);
    u.step = step;
    u.maxStep = Math.max(u.maxStep || 0, step);
    if (!u.startedAt) u.startedAt = new Date().toISOString();
    save();
  }

  /** Record one answer to a challenge question. */
  function recordAnswer(unitId, qid, correct) {
    const q = unit(unitId).quiz[qid] || (unit(unitId).quiz[qid] = { attempts: 0, firstTry: null, correct: false });
    q.attempts++;
    if (q.firstTry === null) q.firstTry = !!correct;
    q.correct = !!correct;
    q.at = new Date().toISOString();
    checkAchievements();
    save();
    return q;
  }

  /** Record one speaking attempt. status comes from SM_speech.evaluate (or 'unscored'). */
  function recordSpeech(unitId, word, status, heard) {
    const s = unit(unitId).speak[word] || (unit(unitId).speak[word] = { attempts: 0, recognised: 0, scored: 0, self: null });
    s.attempts++;
    if (status !== 'unscored') s.scored++;
    if (status === 'match') s.recognised++;
    s.lastStatus = status;
    s.lastHeard = heard || '';
    checkAchievements();
    save();
    return s;
  }

  function recordSelf(unitId, word, rating) {
    const s = unit(unitId).speak[word] || (unit(unitId).speak[word] = { attempts: 0, recognised: 0, scored: 0, self: null });
    s.self = rating;
    save();
  }

  function completeUnit(id) {
    const u = unit(id);
    if (!u.completed) { u.completed = true; u.completedAt = new Date().toISOString(); }
    if (id === 'review') state.reviewRuns = (state.reviewRuns || 0) + 1;
    checkAchievements();
    save();
  }

  function restartUnit(id) { const u = unit(id); u.step = 0; save(); }

  function stats(id) {
    const u = state.units[id];
    if (!u) return { answered: 0, firstTry: 0, attempts: 0, spoken: 0, speakAttempts: 0, recognised: 0, scored: 0, selfGood: 0, selfRated: 0 };
    const qs = Object.values(u.quiz || {});
    const sp = Object.values(u.speak || {});
    return {
      answered: qs.length,
      firstTry: qs.filter((q) => q.firstTry).length,
      attempts: qs.reduce((a, q) => a + q.attempts, 0),
      spoken: sp.filter((s) => s.attempts > 0).length,
      speakAttempts: sp.reduce((a, s) => a + s.attempts, 0),
      scored: sp.reduce((a, s) => a + (s.scored || 0), 0),
      recognised: sp.reduce((a, s) => a + s.recognised, 0),
      selfRated: sp.filter((s) => s.self).length,
      selfGood: sp.filter((s) => s.self === 'good').length
    };
  }

  function earn(id) { if (!state.achievements[id]) state.achievements[id] = new Date().toISOString(); }

  function checkAchievements() {
    const done = CORE_UNITS.filter((id) => state.units[id] && state.units[id].completed);
    if (done.length) earn('first-unit');
    done.forEach((id) => earn('unit-' + id));
    if (done.length === CORE_UNITS.length) earn('all-units');
    let first = 0, recog = 0;
    Object.values(state.units).forEach((u) => {
      Object.values(u.quiz || {}).forEach((q) => { if (q.firstTry) first++; });
      Object.values(u.speak || {}).forEach((s) => { recog += s.recognised; });
    });
    if (first >= 10) earn('sharp-ears');
    if (recog >= 1) earn('first-voice');
  }

  function reset() { state = blank(); save(); }

  root.SM_progress = {
    get state() { return state; },
    get loadWarning() { return loadWarning; },
    get storageOk() { return storageOk; },
    CORE_UNITS, ACHIEVEMENTS,
    unit, setStep, recordAnswer, recordSpeech, recordSelf, completeUnit, restartUnit, stats, reset, save
  };
})(window);
