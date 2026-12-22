/* ============================================================
   progress.js — localStorage-backed learner progress
   Tracks: XP, completed lessons, streak, vocabulary learned.
   ============================================================ */

const Progress = (function () {

  const KEY = "lingotran_learn_french_v1";

  /* ---------- Defaults ---------- */
  function fresh() {
    return {
      xp: 0,
      streak: 0,
      lastOpened: null,     // YYYY-MM-DD
      completed: [],        // lesson ids ["l1"]
      scenesWatched: {},    // { l1: 5 }   — how many scenes seen
      vocabLearned: [],     // ["Bonjour !"]
      quizScores: {},       // { l1: 80 }
      speakingDone: {}      // { l1: true }
    };
  }

  /* ---------- Load from localStorage ---------- */
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      return { ...fresh(), ...JSON.parse(raw) };
    } catch (_) { return fresh(); }
  }

  /* ---------- Save to localStorage ---------- */
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
  }

  /* ---------- Public helpers ---------- */
  function addXP(n) {
    const s = load();
    s.xp += n;
    save(s);
    return s.xp;
  }

  function markCompleted(lessonId) {
    const s = load();
    if (!s.completed.includes(lessonId)) s.completed.push(lessonId);
    save(s);
  }

  function setSceneCount(lessonId, count) {
    const s = load();
    s.scenesWatched[lessonId] = Math.max(s.scenesWatched[lessonId] || 0, count);
    save(s);
  }

  function addVocab(word) {
    const s = load();
    if (!s.vocabLearned.includes(word)) s.vocabLearned.push(word);
    save(s);
  }

  function setQuizScore(lessonId, score) {
    const s = load();
    s.quizScores[lessonId] = Math.max(s.quizScores[lessonId] || 0, score);
    save(s);
  }

  function setSpeakingDone(lessonId) {
    const s = load();
    s.speakingDone[lessonId] = true;
    save(s);
  }

  /* ---------- Streak bump (once per day on open) ---------- */
  function touchStreak() {
    const s = load();
    const today = new Date().toISOString().slice(0, 10);
    if (s.lastOpened === today) { return s.streak; }

    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    s.streak = (s.lastOpened === yesterday) ? s.streak + 1 : 1;
    s.lastOpened = today;
    save(s);
    return s.streak;
  }

  /* ---------- Reset (for testing) ---------- */
  function reset() {
    try { localStorage.removeItem(KEY); } catch (_) {}
  }

  return {
    load, save,
    addXP, markCompleted, setSceneCount, addVocab, setQuizScore, setSpeakingDone,
    touchStreak, reset
  };
})();
