/*
 * Sound Mechanics – main app (views, lesson player, routing)
 * ----------------------------------------------------------
 * Routes (hash based, so it works from any static server):
 *   #/course            goes back to the main Lingotran page (../index.html#ch17)
 *   #/play/<unitId>     lesson player (resumes at the saved step)
 *   #/progress          My Progress
 */
(function () {
  'use strict';
  const L = window.SM_LEXICON;
  const C = window.SM_CONTENT;
  const P = window.SM_progress;
  const A = window.SM_audio;
  const S = window.SM_speech;
  const D = window.SM_diagrams;

  // ------------------------------------------------------------------
  // 1. Validate content, drop anything that fails
  // ------------------------------------------------------------------
  const CHECK = window.SM_validate(C.UNITS, L);
  if (!CHECK.ok) {
    console.warn('[Sound Mechanics] Content problems – these activities are hidden:');
    CHECK.errors.forEach((e) => console.warn('  •', e.where, '→', e.msg));
  }
  let activityCount = 0;
  function prepareUnit(u) {
    const unit = JSON.parse(JSON.stringify(u));
    unit.steps = unit.steps.map((step, si) => {
      const ok = (id) => CHECK.isValid(u.id, si, id);
      if (step.type === 'sound') step.words = step.words.filter(ok);
      if (step.type === 'compare') step.pairs = step.pairs.filter((p, i) => ok('pair' + i));
      if (step.type === 'rules') step.cards = step.cards.filter((c, i) => ok('card' + i));
      if (step.type === 'speak') step.items = step.items.filter((it) => ok(it.word));
      if (step.type === 'quiz') step.questions = step.questions.filter((q) => ok(q.id)).map((q) => Object.assign(q, { kind: q.kind || step.kind }));
      if (step.type === 'silent') step.words = step.words.filter((w) => ok(w.id));
      return step;
    }).filter((step) => {
      const n = { sound: 'words', compare: 'pairs', rules: 'cards', speak: 'items', quiz: 'questions', silent: 'words' }[step.type];
      if (n) activityCount += step[n].length;
      return !n || step[n].length > 0; // an empty activity is removed, never shown
    });
    return unit;
  }
  const UNITS = C.UNITS.map(prepareUnit);
  const ORDER = UNITS.map((u) => u.id).concat('review');

  // ------------------------------------------------------------------
  // 2. Small helpers
  // ------------------------------------------------------------------
  const $app = document.getElementById('app');
  const COURSE_URL = '../shopkeeper/index.html#ch17'; // My Learning page with Chapter 17
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ipaOf = (w) => (L[w] ? L[w].ipa : '');
  const enOf = (w) => (L[w] ? L[w].en : '');
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
    slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6a6 6 0 0 0-6 6h2a4 4 0 1 1 4 4v2a6 6 0 0 0 0-12zm-1 2v5l4 2 .8-1.6L13 12V8z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4V7z"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.3 12.9-1.4 1.4L12 13.4l-2.9 2.9-1.4-1.4 2.9-2.9-2.9-2.9 1.4-1.4 2.9 2.9 2.9-2.9 1.4 1.4-2.9 2.9z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z"/></svg>',
    chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h11a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v16h2V4H6z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2v20A10 10 0 0 1 11 2zm2 0v9h9a9 9 0 0 0-9-9zm0 11v9a9 9 0 0 0 9-9h-9z"/></svg>'
  };
  const UNIT_GLYPH = { nasal: 'ɑ̃', r: 'ʁ', silent: 't̶', combos: 'eau', connected: '‿', review: '↻' };

  function sayBtn(text, opts) {
    opts = opts || {};
    return `<button type="button" class="btn-say ${opts.big ? 'big' : ''}" data-action="say" data-text="${esc(text)}" aria-label="Listen to ${esc(text)}">${ICON.play}${opts.label ? `<span>${esc(opts.label)}</span>` : ''}</button>`;
  }
  function slowBtn(text) {
    return `<button type="button" class="btn-say slow" data-action="say" data-rate="0.6" data-text="${esc(text)}" aria-label="Listen slowly">${ICON.slow}<span>Slow</span></button>`;
  }
  function wordChip(w) {
    return `<div class="word-chip">${sayBtn(w)}<div><b lang="fr">${esc(w)}</b><span class="ipa">/${esc(ipaOf(w))}/</span><span class="en">${esc(enOf(w))}</span></div></div>`;
  }
  function highlight(word, hl) {
    const [a, b] = hl;
    return `${esc(word.slice(0, a))}<mark>${esc(word.slice(a, b))}</mark>${esc(word.slice(b))}`;
  }
  function markSilent(word, silent) {
    return [...word].map((ch, i) => (ch === ' ' ? '<span class="sp"> </span>' : silent.includes(i) ? `<span class="silent">${esc(ch)}</span>` : `<span>${esc(ch)}</span>`)).join('');
  }
  function markLinks(ex) {
    const words = ex.word.split(' ');
    return words.map((w, i) => {
      let sep = '';
      if (i < words.length - 1) {
        if (ex.linkAt === i) sep = `<span class="lk" title="linked with /${esc(ex.linkSound)}/">‿<sup>${esc(ex.linkSound)}</sup></span>`;
        else if (ex.noLinkAt === i) sep = '<span class="nolk" title="no liaison here">✕</span>';
        else sep = ' ';
      }
      return esc(w) + sep;
    }).join('');
  }

  // ------------------------------------------------------------------
  // 3. Audio + global click handling
  // ------------------------------------------------------------------
  let voiceStatus = A.status();
  A.onStatus((s) => { voiceStatus = s; const el = document.getElementById('voice-chip'); if (el) el.outerHTML = voiceChip(); });

  function voiceChip() {
    if (!voiceStatus.ttsSupported) return '<span id="voice-chip" class="voice-chip warn" title="This browser cannot play text-to-speech">⚠ No audio in this browser</span>';
    if (voiceStatus.voicesLoaded && !voiceStatus.hasFrenchVoice) return '<span id="voice-chip" class="voice-chip warn" title="Install a French voice – see README">⚠ No French voice installed</span>';
    return `<span id="voice-chip" class="voice-chip" title="Model audio is generated by the browser's French voice">${ICON.play} ${esc(voiceStatus.voiceName || (voiceStatus.voicesLoaded ? 'French voice' : 'Loading French voice…'))}</span>`;
  }

  async function say(text, rate, btn) {
    if (btn) btn.classList.add('playing');
    try { await A.speak(text, { rate: rate || 0.9 }); } catch (e) {
      toast(e.message === 'tts-unsupported'
        ? 'This browser cannot play the French audio. Please use Chrome or Edge.'
        : 'The French audio could not play. Check your volume, and that a French voice is installed (see README → Audio).');
    }
    if (btn) btn.classList.remove('playing');
  }

  let toastTimer;
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.className = 'show';
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = ''; }, 4200);
  }

  function modal(title, text, okLabel, cancelLabel) {
    return new Promise((resolve) => {
      const m = document.createElement('div');
      m.className = 'modal-wrap';
      m.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-t"><h3 id="m-t">${esc(title)}</h3><p>${esc(text)}</p><div class="modal-btns"><button class="btn-link" data-m="no">${esc(cancelLabel)}</button><button class="btn-primary" data-m="yes">${esc(okLabel)}</button></div></div>`;
      document.body.appendChild(m);
      m.querySelector('[data-m="yes"]').focus();
      m.addEventListener('click', (e) => {
        const b = e.target.closest('[data-m]');
        if (b || e.target === m) { m.remove(); resolve(b && b.dataset.m === 'yes'); }
      });
    });
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    const fn = ACTIONS[el.dataset.action];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { document.body.classList.remove('nav-open'); }
  });

  // ------------------------------------------------------------------
  // 4. App shell (top bar + side drawer) – matches Lingotran's learner app
  // ------------------------------------------------------------------
  function shell(active, content) {
    const nav = (href, label, icon, on) => `<a href="${href}" class="${on ? 'active' : ''}">${icon}${label}</a>`;
    return `
<div class="app">
  <aside class="sidebar" aria-label="Main menu">
    <div class="side-top">
      <button class="icon-btn menu" data-action="drawer" aria-label="Menu">≡</button>
      <div class="logo"><img src="../img/lingotran-wordmark-white.png" alt="lingotran" style="height:38px;width:auto;display:block;margin:0 auto"></div>
    </div>
    <div class="profile">
      <div class="avatar"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#5b21b6" stroke-width="1.8"><circle cx="12" cy="8" r="4.2"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5"/></svg></div>
      <b>Learner</b><small>learner@lingotran.com</small>
    </div>
    <nav class="nav">
      ${nav(COURSE_URL, 'My Learning', '<svg viewBox="0 0 24 24"><path d="M3 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z"/></svg>', active === 'course')}
      ${nav('#/progress', 'My Progress', '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/></svg>', active === 'progress')}
    </nav>
  </aside>
  <div class="scrim" data-action="drawer"></div>
  <div class="main">
    <header class="topbar">
      <button class="icon-btn menu mobile-only" data-action="drawer" aria-label="Menu" style="color:#111426">≡</button>
      <img class="mobile-only" src="../img/lingotran-wordmark-purple.png" alt="lingotran" style="height:30px;width:auto">
      <span class="grow"></span>
      ${voiceChip()}
      <div class="user"><div><b>Learner</b><small>Learner</small></div>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#5b21b6" stroke-width="1.8"><circle cx="12" cy="8" r="4.2"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5"/></svg></div>
    </header>
    <main class="content" id="main">${content}</main>
  </div>
</div>`;
  }

  // ------------------------------------------------------------------
  // 5. Course page – Sound Mechanics sits inside the French course
  // ------------------------------------------------------------------
  function unitMeta(id) {
    const u = id === 'review' ? reviewPreview() : UNITS.find((x) => x.id === id);
    const rec = P.state.units[id];
    return { u, rec, completed: !!(rec && rec.completed), started: !!(rec && rec.maxStep > 0) };
  }
  function reviewPreview() {
    const done = UNITS.filter((u) => P.state.units[u.id] && P.state.units[u.id].completed).length;
    return Object.assign({}, C.REVIEW_UNIT, { locked: done < C.REVIEW_UNIT.requiresCompleted, doneCount: done, steps: [{}, {}, {}, {}, {}] });
  }

  // ------------------------------------------------------------------
  // 6. Review unit – built ONLY from units the learner has completed
  // ------------------------------------------------------------------
  function buildReviewUnit() {
    const done = UNITS.filter((u) => P.state.units[u.id] && P.state.units[u.id].completed);
    const base = Object.assign({}, C.REVIEW_UNIT);
    if (done.length < base.requiresCompleted) return Object.assign(base, { locked: true, steps: [] });
    const run = P.state.reviewRuns || 0;
    const rotate = (arr, n) => arr.length ? arr.map((_, i) => arr[(i + run * n) % arr.length]).slice(0, n) : [];
    const listen = [], detect = [], speak = [];
    done.forEach((u) => {
      const quizzes = u.steps.filter((s) => s.type === 'quiz');
      const tag = (q) => Object.assign({}, q, { from: u.title, fromId: u.id, id: q.id });
      // Keep each question's original wording (it often lives in its step's intro).
      const withPrompt = (s) => s.questions.map((q) => Object.assign({}, q, { prompt: q.prompt || (s.kind === 'similar' ? 'Which word did you hear?' : s.intro) }));
      listen.push(...rotate(quizzes.filter((s) => s.kind !== 'detective').flatMap(withPrompt).map(tag), 2));
      detect.push(...rotate(quizzes.filter((s) => s.kind === 'detective').flatMap(withPrompt).map(tag), 1));
      speak.push(...rotate(u.steps.filter((s) => s.type === 'speak' && s.mode !== 'phrase').flatMap((s) => s.items)
        .map((it) => Object.assign({}, it, { from: u.title, fromId: u.id })), 1));
    });
    return Object.assign(base, {
      steps: [
        { type: 'intro', title: 'Time to revise', body: ['This review only uses sounds you have already studied:', done.map((u) => u.title).join(' · '), 'Each question shows which unit it comes from. Every time you finish the review, you get a different selection.'] },
        { type: 'quiz', kind: 'mixed', title: 'Listening review', intro: 'Listen and answer. These come from your finished units.', questions: listen },
        { type: 'quiz', kind: 'detective', title: 'Rule review', intro: 'Spot the pronunciation rule.', questions: detect },
        { type: 'speak', mode: 'review', title: 'Speaking review', intro: 'Say one word from each unit you finished.', items: speak },
        { type: 'result' }
      ].filter((s) => s.type !== 'quiz' || s.questions.length)
    });
  }

  // ------------------------------------------------------------------
  // 7. Lesson player
  // ------------------------------------------------------------------
  let cur = null; // { unit, i, ui }

  function stopActivity() {
    A.stop();
    if (cur && cur.ui && cur.ui.attempt) { try { cur.ui.attempt.stop(); } catch (e) { /* ignore */ } }
  }

  function openPlayer(unitId) {
    const unit = unitId === 'review' ? buildReviewUnit() : UNITS.find((u) => u.id === unitId);
    if (!unit) { location.href = COURSE_URL; return; }
    if (unit.locked) { location.href = COURSE_URL; return; }
    const rec = P.unit(unitId);
    let i = Math.min(rec.step || 0, unit.steps.length - 1);
    if (rec.completed && i === unit.steps.length - 1) i = 0;
    cur = { unit, i, ui: {} };
    P.setStep(unitId, i);
    renderPlayer();
  }

  function stepLabel(step) {
    return { intro: 'Explainer', sound: 'Explainer', rules: 'Explainer', compare: 'Listening', speak: 'Speaking', quiz: 'Practice', silent: 'Practice', result: 'Result' }[step.type];
  }

  function stepComplete(step) {
    const ui = cur.ui;
    if (step.type === 'quiz') return step.questions.every((q) => ui.answered && ui.answered[q.id] || P.unit(cur.unit.id).quiz[q.id]);
    if (step.type === 'silent') return step.words.every((w) => ui.answered && ui.answered[w.id] || P.unit(cur.unit.id).quiz[w.id]);
    return true;
  }

  function renderPlayer() {
    const { unit, i } = cur;
    const step = unit.steps[i];
    const n = unit.steps.length;
    const isResult = step.type === 'result';
    if (isResult && !cur.completedThisRun) { P.completeUnit(unit.id); cur.completedThisRun = true; }
    const canNext = stepComplete(step);
    const nextLabel = i === n - 2 ? 'Finish unit' : 'Next';
    $app.innerHTML = `
<div class="player" data-step-type="${step.type}">
  <div class="glow glow-a" aria-hidden="true"></div><div class="glow glow-b" aria-hidden="true"></div>
  <header class="pl-head">
    <button class="close-btn" data-action="exit" aria-label="Exit this lesson">✕</button>
    <img src="../img/lingotran-icon.png" alt="" aria-hidden="true" style="width:34px;height:34px;flex:none">
    <div class="lesson-meta"><small>${C.CHAPTER.number} · SOUND MECHANICS</small><b>${esc(unit.title)}</b></div>
    <div class="lesson-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i + 1}"><div class="track"><div class="fill" style="width:${pct(i + 1, n)}%"></div></div><span>Step ${i + 1} of ${n} · ${stepLabel(step)}</span></div>
    ${voiceChip()}
  </header>
  <main class="pl-main" id="main">${renderStep(step)}</main>
  ${isResult ? '' : `<footer class="pl-foot">
    <button class="btn-outline" data-action="prev" ${i === 0 ? 'disabled' : ''}>← Previous</button>
    <span class="pl-hint">${canNext ? '' : 'Answer every question to continue'}</span>
    <button class="btn-primary" data-action="next" ${canNext ? '' : 'disabled'}>${nextLabel} →</button>
  </footer>`}
</div>`;
    window.scrollTo(0, 0);
    afterRender(step);
  }

  function refreshStep() {
    const step = cur.unit.steps[cur.i];
    const main = document.getElementById('main');
    if (main) main.innerHTML = renderStep(step);
    const canNext = stepComplete(step);
    const nb = document.querySelector('[data-action="next"]');
    if (nb) nb.disabled = !canNext;
    const hint = document.querySelector('.pl-hint');
    if (hint) hint.textContent = canNext ? '' : 'Answer every question to continue';
  }

  function afterRender(step) {
    // Listening questions play automatically (the learner has already clicked, so audio is allowed).
    if (step.type === 'quiz') autoPlayQuestion();
  }
  function autoPlayQuestion() {
    const step = cur.unit.steps[cur.i];
    if (step.type !== 'quiz') return;
    const q = step.questions[cur.ui.q || 0];
    if (q && q.audio && (q.kind === 'hear' || q.kind === 'similar') && !(cur.ui.answered || {})[q.id]) setTimeout(() => say(q.audio), 350);
  }

  function renderStep(step) {
    switch (step.type) {
      case 'intro': return viewIntro(step);
      case 'sound': return viewSound(step);
      case 'rules': return viewRules(step);
      case 'compare': return viewCompare(step);
      case 'speak': return viewSpeak(step);
      case 'quiz': return viewQuiz(step);
      case 'silent': return viewSilent(step);
      case 'result': return viewResult();
      default: return '';
    }
  }

  // ---- intro ----
  function viewIntro(step) {
    return `<article class="card narrow">
  <p class="eyebrow">${esc(cur.unit.title).toUpperCase()}</p>
  <h1>${esc(step.title)}</h1>
  ${step.body.map((p) => `<p class="lead">${esc(p)}</p>`).join('')}
  ${step.tryIt ? `<div class="tip-box"><b>Try it</b><p>${esc(step.tryIt)}</p></div>` : ''}
  <div class="objective"><span>Goal</span>${esc(cur.unit.objective)}</div>
</article>`;
  }

  // ---- sound explainer ----
  function viewSound(step) {
    return `<article class="card">
  <div class="sound-head"><span class="ipa-big">${esc(step.symbol)}</span><div><h1>${esc(step.title)}</h1><p class="muted">Spelling: <b>${esc(step.spelling)}</b></p></div></div>
  <div class="sound-grid">
    <div class="sound-visual">${D.render(step.diagram)}<p class="fine">Simplified diagram. Blue arrows show where the air goes.</p></div>
    <div class="sound-text">
      <h2>How to make it</h2>
      <ol class="how">${step.explain.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      <h2>Listen to examples</h2>
      <div class="word-list">${step.words.map(wordChip).join('')}</div>
      <button class="btn-outline sm" data-action="play-all" data-words="${esc(step.words.join('|'))}">${ICON.play} Play all</button>
      ${step.regional ? `<div class="note-box"><b>🌍 Regional variation</b><p>${esc(step.regional)}</p></div>` : ''}
    </div>
  </div>
</article>`;
  }

  // ---- rule cards ----
  function viewRules(step) {
    return `<article class="card">
  <h1>${esc(step.title)}</h1>
  <div class="rule-grid">${step.cards.map((c) => `
    <section class="rule-card"><h2>${esc(c.title)}</h2><p>${esc(c.text)}</p>
      <div class="rule-examples">${c.examples.map((ex) => `
        <div class="rule-ex">${sayBtn(ex.word)}<span class="rule-word" lang="fr">${ex.silent ? markSilent(ex.word, ex.silent) : markLinks(ex)}</span><span class="ipa">/${esc(ipaOf(ex.word))}/</span></div>`).join('')}
      </div></section>`).join('')}
  </div>
  <p class="fine">${step.cards.some((c) => c.examples.some((e) => e.silent)) ? '<span class="silent">grey</span> letters are silent.' : '‿ = the words are linked, with the sound shown. ✕ = do not link.'}</p>
</article>`;
  }

  // ---- compare ----
  function viewCompare(step) {
    return `<article class="card">
  <h1>${esc(step.title)}</h1><p class="lead">${esc(step.intro)}</p>
  <div class="pairs">${step.pairs.map((p) => `
    <div class="pair">
      <button class="pair-btn" data-action="say" data-text="${esc(p.a)}">${ICON.play}<b lang="fr">${esc(p.a)}</b><span class="ipa">/${esc(ipaOf(p.a))}/</span><span class="en">${esc(enOf(p.a))}</span></button>
      <span class="vs">vs</span>
      <button class="pair-btn" data-action="say" data-text="${esc(p.b)}">${ICON.play}<b lang="fr">${esc(p.b)}</b><span class="ipa">/${esc(ipaOf(p.b))}/</span><span class="en">${esc(enOf(p.b))}</span></button>
      <button class="btn-link sm" data-action="play-all" data-words="${esc(p.a + '|' + p.b)}">Play both</button>
      <p class="pair-note">${esc(p.note)}</p>
    </div>`).join('')}
  </div>
</article>`;
  }

  // ---- speaking ----
  const MODE_TITLE = { repeat: 'Listen and repeat', challenge: 'Pronunciation challenge', phrase: 'Phrase practice', review: 'Speaking review' };
  function viewSpeak(step) {
    const ui = cur.ui;
    ui.item = ui.item || 0;
    const it = step.items[ui.item];
    const rec = (P.unit(cur.unit.id).speak || {})[it.word] || { attempts: 0 };
    const caps = S.capabilities();
    let capNote = '';
    if (!caps.secure) capNote = 'The microphone only works when the app is opened from http://localhost (run "npm start"), not by double-clicking the file.';
    else if (!caps.mic) capNote = 'This browser cannot use the microphone. Use Chrome or Edge.';
    else if (!caps.recognition) capNote = 'Speech recognition is not available in this browser (use Chrome or Edge for it). You can still record yourself, compare with the model and rate your attempt.';
    const dots = step.items.map((x, k) => `<button class="dot ${k === ui.item ? 'on' : ''} ${(P.unit(cur.unit.id).speak[x.word] || {}).attempts ? 'tried' : ''}" data-action="speak-go" data-k="${k}" aria-label="Item ${k + 1}"></button>`).join('');
    return `<article class="card narrow speak">
  <p class="eyebrow">${esc(MODE_TITLE[step.mode] || 'Speaking')}${it.level ? ` · LEVEL ${it.level}` : ''}${it.from ? ` · FROM ${esc(it.from).toUpperCase()}` : ''}</p>
  <h1>${esc(step.title)}</h1>
  <p class="muted">${esc(step.intro)}</p>
  <div class="dots">${dots}<span class="muted sm">${ui.item + 1} of ${step.items.length}</span></div>
  ${capNote ? `<div class="warn-box">${esc(capNote)}</div>` : ''}
  <div class="speak-target">
    <div class="speak-word" lang="fr">${esc(it.word)}</div>
    <div class="ipa">/${esc(ipaOf(it.word))}/</div>
    <div class="en">${esc(enOf(it.word))}</div>
    <div class="speak-listen">${sayBtn(it.word, { big: true, label: 'Listen' })}${slowBtn(it.word)}</div>
    <p class="speak-tip">💡 ${esc(it.tip)}</p>
  </div>
  <div id="speak-panel">${speakPanel(it, rec)}</div>
  <div class="speak-nav">
    <button class="btn-link" data-action="speak-go" data-k="${ui.item - 1}" ${ui.item === 0 ? 'disabled' : ''}>← Previous word</button>
    <button class="btn-link" data-action="speak-go" data-k="${ui.item + 1}" ${ui.item === step.items.length - 1 ? 'disabled' : ''}>Next word →</button>
  </div>
</article>`;
  }

  function speakPanel(it, rec) {
    const ui = cur.ui;
    const phase = ui.phase || 'idle';
    let main;
    if (phase === 'requesting') main = `<button class="btn-mic" disabled>${ICON.mic}<span>Allow the microphone…</span></button><p class="muted sm">Your browser is asking for permission.</p>`;
    else if (phase === 'recording') main = `<button class="btn-mic recording" data-action="stop-rec">${ICON.stop}<span>Stop recording</span></button><p class="rec-live"><span class="rec-dot"></span> Recording… say “${esc(it.word)}”</p>`;
    else if (phase === 'processing') main = `<button class="btn-mic" disabled><span class="spinner"></span><span>Checking…</span></button>`;
    else main = `<button class="btn-mic" data-action="record">${ICON.mic}<span>${ui.last ? 'Retry' : 'Record'}</span></button><p class="muted sm">${rec.attempts ? `Attempts on this word: ${rec.attempts}` : 'Press Record, say the word, then press Stop (or just pause).'}</p>`;
    return `<div class="mic-zone">${main}</div>${ui.last && phase === 'idle' ? feedbackHtml(it, ui.last, rec) : ''}`;
  }

  function hintFor(it) {
    const unitId = it.fromId || cur.unit.id;
    return {
      nasal: `Pay attention to the target vowel /${it.focus}/. ${it.tip}`,
      r: `Practise the French R sound again: tongue tip down, back of the tongue up towards the uvula. ${it.tip}`,
      silent: `Check the silent letters. ${it.tip}`,
      combos: `Pay attention to the vowel group. ${it.tip}`,
      connected: `Link the words together into one block. ${it.tip}`
    }[unitId] || it.tip;
  }

  function feedbackHtml(it, last, rec) {
    const r = last;
    let box;
    if (r.fatal) {
      const msg = {
        denied: ['Microphone permission was blocked.', 'Click the microphone / lock icon in the address bar, choose “Allow”, then press Record again.'],
        nomic: ['No microphone was found.', 'Plug in a microphone or headset. On Windows also check Settings → Privacy & security → Microphone.'],
        busy: ['The microphone is being used by another app.', 'Close apps like Zoom/Meet/WhatsApp that may be using it, then try again.'],
        insecure: ['The microphone needs a secure page.', 'Open the app with “npm start” and go to http://localhost:5500.'],
        nomedia: ['This browser cannot record audio.', 'Please use a recent version of Chrome or Edge.'],
        unknown: ['The microphone could not start.', r.detail || 'Try again, or restart the browser.'],
        cancelled: ['Recording cancelled.', '']
      }[r.fatal];
      box = `<div class="fb bad"><b>${esc(msg[0])}</b><p>${esc(msg[1])}</p></div>`;
    } else {
      const ev = r.eval;
      const heard = ev && ev.heard ? `<p class="heard">Speech recognition heard: <q lang="fr">${esc(ev.heard)}</q></p>` : '';
      if (!r.usedRecognition) {
        box = `<div class="fb info"><b>Recording saved.</b><p>Speech recognition is not available here, so compare your recording with the model below and rate yourself.</p></div>`;
      } else if (r.recError && r.recError !== 'no-speech' && r.recError !== 'aborted' && !(ev && ev.heard)) {
        const m = {
          network: 'Speech recognition needs an internet connection (Chrome sends the audio to its online speech service). Your recording still works – compare it with the model below.',
          'not-allowed': 'Speech recognition was blocked by the browser. Allow the microphone for this site and try again.',
          'service-not-allowed': 'Speech recognition is switched off in this browser. You can still compare your recording with the model.',
          'language-not-supported': 'This browser cannot recognise French speech. You can still compare your recording with the model.',
          'audio-capture': 'No sound reached the recogniser. Check the microphone and try again.'
        }[r.recError] || `Speech recognition stopped (${r.recError}). Try again.`;
        box = `<div class="fb info"><b>Couldn't check the word this time.</b><p>${esc(m)}</p></div>`;
      } else if (!ev || ev.status === 'silence') {
        box = `<div class="fb bad"><b>We didn't hear anything.</b><p>Press Record, wait for the red dot, then speak clearly and a little closer to the microphone.</p></div>`;
      } else if (ev.status === 'match') {
        box = `<div class="fb ok"><b>${ICON.check} Recognised correctly</b>${heard}
          ${ev.viaHomophone ? `<p>“${esc(ev.matchedAlt)}” sounds exactly like “${esc(it.word)}” – same sounds, different spelling. Well done.</p>` : ''}
          ${ev.extraWords ? '<p>(The recogniser also picked up some extra words around it.)</p>' : ''}
          <p class="fine">This means a French speech recogniser understood your word. It is not a detailed accent score – listen to your recording next to the model to fine-tune.</p></div>`;
      } else if (ev.status === 'confused') {
        box = `<div class="fb bad"><b>It sounded like “${esc(ev.confusedWith)}” /${esc(ipaOf(ev.confusedWith))}/</b>${heard}
          <p>You wanted “${esc(it.word)}” /${esc(ipaOf(it.word))}/. ${esc(hintFor(it))}</p></div>`;
      } else if (ev.status === 'partial') {
        box = `<div class="fb warn"><b>Part of it was recognised</b>${heard}<p>Missing: <b lang="fr">${esc(ev.missing.join(', '))}</b>. Listen again, then say the whole phrase in one breath.</p></div>`;
      } else {
        box = `<div class="fb bad"><b>Word not recognised</b>${heard}<p>Try listening again (use Slow), then speak a little slower. ${esc(hintFor(it))}</p></div>`;
      }
    }
    const compare = r.audioUrl ? `
      <div class="compare-row"><span>Compare:</span>${sayBtn(it.word, { label: 'Model' })}<audio controls src="${r.audioUrl}" aria-label="Your recording"></audio></div>` : '';
    const selfRow = r.fatal ? '' : `
      <div class="self-row"><span>How did it sound to you?</span>
        ${[['good', 'Like the model'], ['close', 'Close'], ['again', 'Needs practice']].map(([k, l]) => `<button class="chip ${rec.self === k ? 'on' : ''}" data-action="self" data-v="${k}">${l}</button>`).join('')}
      </div>`;
    return `<div class="feedback" aria-live="polite">${box}${compare}${selfRow}</div>`;
  }

  async function startRecording() {
    const step = cur.unit.steps[cur.i];
    const it = step.items[cur.ui.item];
    const ui = cur.ui;
    A.stop();
    ui.last = null;
    const paint = () => {
      const panel = document.getElementById('speak-panel');
      if (panel) panel.innerHTML = speakPanel(it, (P.unit(cur.unit.id).speak[it.word]) || { attempts: 0 });
    };
    ui.phase = 'requesting'; paint();
    const myCur = cur;
    ui.attempt = S.createAttempt({
      maxMs: it.word.includes(' ') ? 9000 : 6000,
      onState: (st) => { if (cur === myCur) { ui.phase = st; paint(); } }
    });
    const res = await ui.attempt.result;
    ui.attempt = null;
    if (cur !== myCur) return; // learner left the page
    const last = Object.assign({}, res);
    if (!res.fatal && res.usedRecognition) {
      last.eval = S.evaluate(it.word, res.alternatives, L, it.confusables);
      const status = last.eval.status;
      const scoredStatus = (res.recError && res.recError !== 'no-speech' && !res.alternatives.length) ? 'unscored' : status;
      P.recordSpeech(cur.unit.id, it.word, scoredStatus, last.eval.heard);
    } else if (!res.fatal) {
      P.recordSpeech(cur.unit.id, it.word, 'unscored', '');
    }
    ui.last = last;
    ui.phase = 'idle';
    // Update dots + panel
    refreshStep();
  }

  // ---- quiz ----
  const KIND_TITLE = { hear: 'Hear and identify', similar: 'Similar sound challenge', detective: 'Sound detective', mixed: 'Listening review' };
  function viewQuiz(step) {
    const ui = cur.ui;
    ui.q = ui.q || 0; ui.answered = ui.answered || {};
    const q = step.questions[ui.q];
    const ans = ui.answered[q.id];
    const kind = q.kind;
    const hideWord = (kind === 'hear' || kind === 'similar') && !ans;
    const prompt = q.prompt || (kind === 'similar' ? 'Which word did you hear?' : step.intro);
    const dots = step.questions.map((x, k) => {
      const a = ui.answered[x.id] || (P.unit(cur.unit.id).quiz[x.id] ? { prev: true, correct: P.unit(cur.unit.id).quiz[x.id].correct } : null);
      return `<span class="dot ${k === ui.q ? 'on' : ''} ${a ? (a.correct ? 'ok' : 'bad') : ''}"></span>`;
    }).join('');
    const options = q.options.map((o) => {
      let cls = '';
      if (ans) { if (o.id === q.answer) cls = 'correct'; else if (o.id === ans.choice) cls = 'wrong'; else cls = 'dim'; }
      return `<button class="opt ${cls}" data-action="answer" data-id="${esc(o.id)}" ${ans ? 'disabled' : ''}><span class="opt-label" ${kind === 'similar' ? 'lang="fr"' : ''}>${esc(o.label)}</span>${o.hint ? `<span class="opt-hint">${esc(o.hint)}</span>` : ''}</button>`;
    }).join('');
    const audioRow = q.audio && (kind !== 'detective' || ans)
      ? `<div class="q-audio">${sayBtn(q.audio, { big: true, label: kind === 'detective' ? 'Hear it' : 'Play again' })}${slowBtn(q.audio)}</div>` : '';
    const reveal = ans && q.audio ? `<p class="reveal"><b lang="fr">${esc(q.audio)}</b> <span class="ipa">/${esc(ipaOf(q.audio))}/</span> <span class="en">${esc(enOf(q.audio))}</span></p>` : '';
    const last = ui.q === step.questions.length - 1;
    return `<article class="card narrow quiz">
  <p class="eyebrow">${esc(KIND_TITLE[kind] || 'Challenge')}${q.from ? ` · FROM ${esc(q.from).toUpperCase()}` : ''}${q.level ? ` · LEVEL ${q.level}` : ''}</p>
  <h1>${esc(step.title)}</h1>
  <div class="dots">${dots}<span class="muted sm">Question ${ui.q + 1} of ${step.questions.length}</span></div>
  ${q.show ? `<div class="q-word" lang="fr">${highlight(q.show.word, q.show.hl)}</div>` : ''}
  ${hideWord ? '<div class="q-hidden" aria-hidden="true">?</div>' : ''}
  ${audioRow}
  <p class="q-prompt">${esc(prompt)}</p>
  <div class="opts ${q.options.length > 3 ? 'grid' : ''}">${options}</div>
  ${ans ? `<div class="fb ${ans.correct ? 'ok' : 'bad'}" aria-live="polite"><b>${ans.correct ? 'Correct!' : 'Not quite.'}</b>${reveal}<p>${esc(q.explain)}</p></div>
  <div class="q-next">
    ${ans.correct ? '' : '<button class="btn-outline" data-action="retry-q">↺ Retry question</button>'}
    ${last ? (stepComplete(step) ? '<span class="muted">All done – press Next below.</span>' : '<button class="btn-primary" data-action="first-open">Go to unanswered question</button>') : '<button class="btn-primary" data-action="next-q">Next question →</button>'}
  </div>` : ''}
</article>`;
  }

  // ---- silent letter challenge ----
  function viewSilent(step) {
    const ui = cur.ui;
    ui.q = ui.q || 0; ui.answered = ui.answered || {}; ui.sel = ui.sel || {};
    const w = step.words[ui.q];
    const ans = ui.answered[w.id];
    const sel = ui.sel[w.id] || [];
    const tiles = [...w.word].map((ch, i) => {
      if (ch === ' ') return '<span class="tile-gap"></span>';
      let cls = sel.includes(i) ? 'sel' : '';
      if (ans) {
        const isSilent = w.silent.includes(i);
        cls = isSilent && sel.includes(i) ? 'hit' : isSilent ? 'missed' : sel.includes(i) ? 'wrong' : 'said';
      }
      return `<button class="tile ${cls}" data-action="tile" data-i="${i}" ${ans ? 'disabled' : ''} aria-pressed="${sel.includes(i)}">${esc(ch)}</button>`;
    }).join('');
    const dots = step.words.map((x, k) => {
      const a = ui.answered[x.id] || (P.unit(cur.unit.id).quiz[x.id] ? { correct: P.unit(cur.unit.id).quiz[x.id].correct } : null);
      return `<span class="dot ${k === ui.q ? 'on' : ''} ${a ? (a.correct ? 'ok' : 'bad') : ''}"></span>`;
    }).join('');
    const last = ui.q === step.words.length - 1;
    return `<article class="card narrow silent-ch">
  <p class="eyebrow">SILENT LETTER CHALLENGE · LEVEL ${w.level}</p>
  <h1>${esc(step.title)}</h1>
  <p class="muted">${esc(step.intro)}</p>
  <div class="dots">${dots}<span class="muted sm">Word ${ui.q + 1} of ${step.words.length}</span></div>
  <div class="tiles" lang="fr">${tiles}</div>
  <p class="en center">${esc(enOf(w.word))}</p>
  ${ans ? `<div class="q-audio">${sayBtn(w.word, { big: true, label: 'Hear it' })}</div>` : ''}
  ${ans ? `<div class="fb ${ans.correct ? 'ok' : 'bad'}"><b>${ans.correct ? 'Correct!' : 'Not quite.'}</b><p><span class="ipa">/${esc(ipaOf(w.word))}/</span> – ${esc(w.explain)}</p>
    <p class="legend"><span class="tile hit mini">a</span> silent – you found it <span class="tile missed mini">a</span> silent – missed <span class="tile wrong mini">a</span> pronounced</p></div>
    <div class="q-next">${ans.correct ? '' : '<button class="btn-outline" data-action="retry-q">↺ Retry word</button>'}
    ${last ? (stepComplete(step) ? '<span class="muted">All done – press Next below.</span>' : '<button class="btn-primary" data-action="first-open">Go to unanswered word</button>') : '<button class="btn-primary" data-action="next-q">Next word →</button>'}</div>`
    : `<div class="q-next"><button class="btn-primary" data-action="check-silent" ${sel.length ? '' : 'disabled'}>Check</button></div>`}
</article>`;
  }

  // ---- result ----
  function viewResult() {
    const unit = cur.unit;
    const s = P.stats(unit.id);
    const rec = P.unit(unit.id);
    const missed = [];
    unit.steps.forEach((st) => {
      (st.questions || []).forEach((q) => { const r = rec.quiz[q.id]; if (r && r.firstTry === false) missed.push({ label: q.show ? q.show.word : q.audio, explain: q.explain }); });
      if (st.type === 'silent') st.words.forEach((w) => { const r = rec.quiz[w.id]; if (r && r.firstTry === false) missed.push({ label: w.word, explain: w.explain }); });
    });
    const next = ORDER.slice(ORDER.indexOf(unit.id) + 1).concat(ORDER.slice(0, ORDER.indexOf(unit.id)))
      .find((id) => !unitMeta(id).completed && !(id === 'review' && reviewPreview().locked));
    const nextUnit = next && (next === 'review' ? C.REVIEW_UNIT : UNITS.find((u) => u.id === next));
    const recent = P.ACHIEVEMENTS.filter((a) => P.state.achievements[a.id] && (Date.now() - new Date(P.state.achievements[a.id]).getTime()) < 10 * 60 * 1000);
    return `<article class="card narrow result">
  <div class="result-badge">${ICON.check}</div>
  <p class="eyebrow">UNIT COMPLETE</p>
  <h1>${esc(unit.title)}</h1>
  <p class="lead">${esc(unit.objective)}</p>
  <div class="stat-grid">
    <div class="stat"><b>${s.answered ? `${s.firstTry}/${s.answered}` : '–'}</b><span>challenges right first time${s.answered ? ` (${pct(s.firstTry, s.answered)}%)` : ''}</span></div>
    <div class="stat"><b>${s.speakAttempts}</b><span>speaking attempts on ${s.spoken} word${s.spoken === 1 ? '' : 's'}</span></div>
    <div class="stat"><b>${s.scored ? `${s.recognised}/${s.scored}` : '–'}</b><span>${s.scored ? 'attempts recognised as the target word' : 'no speech-recognition results yet'}</span></div>
    <div class="stat"><b>${s.selfRated ? `${s.selfGood}/${s.selfRated}` : '–'}</b><span>words you rated “like the model”</span></div>
  </div>
  <p class="fine">All numbers come from your own answers and recordings in this browser. Speech recognition checks which word was understood – it is not an accent score.</p>
  ${missed.length ? `<div class="revisit"><h2>Worth another look</h2><ul>${missed.map((m) => `<li><b lang="fr">${esc(m.label)}</b> – ${esc(m.explain)}</li>`).join('')}</ul></div>` : (s.answered ? '<div class="fb ok"><b>Perfect listening!</b><p>You answered every challenge correctly the first time.</p></div>' : '')}
  ${recent.length ? `<div class="ach-row">${recent.map((a) => `<div class="ach earned new"><span class="ach-icon">${esc(a.icon)}</span><b>${esc(a.title)}</b><span>${esc(a.desc)}</span></div>`).join('')}</div>` : ''}
  <div class="result-btns">
    <button class="btn-outline" data-action="restart" data-unit="${unit.id}">↺ Practise again</button>
    ${nextUnit ? `<a class="btn-primary" href="#/play/${next}">Continue learning: ${esc(nextUnit.title)} →</a>` : '<a class="btn-primary" href="#/progress">See my progress →</a>'}
    <a class="btn-link" href="${COURSE_URL}">Back to My Learning</a>
  </div>
</article>`;
  }

  // ------------------------------------------------------------------
  // 8. Progress page
  // ------------------------------------------------------------------
  function renderProgress() {
    const core = UNITS;
    const done = core.filter((u) => unitMeta(u.id).completed).length;
    const all = core.concat(C.REVIEW_UNIT);
    const totals = all.map((u) => P.stats(u.id)).reduce((a, s) => { Object.keys(s).forEach((k) => { a[k] = (a[k] || 0) + s[k]; }); return a; }, {});
    const anything = Object.keys(P.state.units).length > 0;
    const ring = pct(done, core.length);
    const rows = all.map((u) => {
      const id = u.id;
      const m = unitMeta(id);
      const st = P.stats(id);
      const steps = id === 'review' ? null : u.steps.length;
      const reached = m.rec ? Math.min((m.rec.maxStep || 0) + 1, steps || 1) : 0;
      const status = m.completed ? '<span class="badge-done">Completed</span>' : m.started ? '<span class="badge-prog">In progress</span>' : '<span class="badge-not">Not started</span>';
      const list = m.rec ? Object.entries(m.rec.quiz).map(([qid, q]) => `<li class="${q.firstTry ? 'ok' : 'bad'}">${esc(questionLabel(id, qid))} <span class="muted">· ${q.attempts} attempt${q.attempts === 1 ? '' : 's'} · ${q.firstTry ? 'right first time' : 'needed a retry'}</span></li>`).join('') : '';
      const words = m.rec ? Object.entries(m.rec.speak).map(([w, s]) => `<li><b lang="fr">${esc(w)}</b> <span class="muted">· ${s.attempts} attempt${s.attempts === 1 ? '' : 's'}${s.scored ? ` · recognised ${s.recognised}/${s.scored}` : ''}${s.self ? ` · self-check: ${{ good: 'like the model', close: 'close', again: 'needs practice' }[s.self]}` : ''}</span></li>`).join('') : '';
      return `<section class="prog-unit">
  <div class="prog-top"><span class="unit-node sm">${m.completed ? ICON.check : `<span>${UNIT_GLYPH[id]}</span>`}</span><h3>${esc(u.title)}</h3>${status}</div>
  ${steps ? `<div class="prog-bar"><div class="bar"><span style="width:${pct(reached, steps)}%"></span></div><span class="muted sm">step ${reached}/${steps}</span></div>` : ''}
  <dl class="prog-stats">
    <div><dt>Challenges right first time</dt><dd>${st.answered ? `${st.firstTry}/${st.answered} (${pct(st.firstTry, st.answered)}%)` : '–'}</dd></div>
    <div><dt>Total challenge attempts</dt><dd>${st.attempts || '–'}</dd></div>
    <div><dt>Speaking attempts</dt><dd>${st.speakAttempts || '–'}</dd></div>
    <div><dt>Recognised as target word</dt><dd>${st.scored ? `${st.recognised}/${st.scored}` : '–'}</dd></div>
  </dl>
  ${list || words ? `<details><summary>Completed challenges &amp; words</summary>${list ? `<ul class="done-list">${list}</ul>` : ''}${words ? `<ul class="done-list">${words}</ul>` : ''}</details>` : ''}
</section>`;
    }).join('');

    const achievements = P.ACHIEVEMENTS.map((a) => {
      const at = P.state.achievements[a.id];
      return `<div class="ach ${at ? 'earned' : ''}"><span class="ach-icon">${esc(a.icon)}</span><b>${esc(a.title)}</b><span>${esc(a.desc)}</span>${at ? `<em>${new Date(at).toLocaleDateString()}</em>` : '<em>locked</em>'}</div>`;
    }).join('');

    const empty = `<div class="card narrow center empty">
  <h2>Track your learning progress 👋</h2>
  <p class="muted">Your progress dashboard fills in as you complete Sound Mechanics lessons from My Learning.</p>
  <a class="btn-primary" href="${COURSE_URL}">Go to My Learning →</a></div>`;

    return shell('progress', `
<section class="sm-head"><p class="eyebrow orange">CHAPTER ${C.CHAPTER.number} · SOUND MECHANICS</p><h1>My Progress</h1></section>
${P.loadWarning ? `<div class="warn-box">${esc(P.loadWarning)}</div>` : ''}
${!anything ? empty : `
<div class="prog-overview card">
  <div class="ring" style="--p:${ring}"><div><b>${ring}%</b><span>Complete</span></div></div>
  <div class="ov-stats">
    <div><b>${done} of ${core.length}</b><span>sound units completed</span></div>
    <div><b>${totals.answered || 0}</b><span>challenges answered (${totals.answered ? pct(totals.firstTry, totals.answered) : 0}% right first time)</span></div>
    <div><b>${totals.speakAttempts || 0}</b><span>speaking attempts${totals.scored ? ` · ${totals.recognised}/${totals.scored} recognised` : ''}</span></div>
  </div>
</div>
<h2 class="sec-title">Units</h2>
<div class="prog-units">${rows}</div>`}
<h2 class="sec-title">Achievements</h2>
<div class="ach-grid">${achievements}</div>
<div class="card system">
  <h2>Content check</h2>
  <p>${CHECK.ok ? `✅ ${activityCount} activities checked against the verified word list – 0 problems found.` : `⚠ ${CHECK.errors.length} problem(s) found; those activities are hidden. Details are in the browser console.`}</p>
  <p class="muted sm">Every word, sound and answer is checked before it is shown (see js/validate.js).</p>
  ${anything ? '<button class="btn-outline danger sm" data-action="reset">Reset my Sound Mechanics progress</button>' : ''}
  ${P.storageOk ? '' : '<p class="warn-box">Progress cannot be saved in this browser (storage is blocked, e.g. private mode).</p>'}
</div>`);
  }

  function questionLabel(unitId, qid) {
    const pools = unitId === 'review' ? UNITS : [UNITS.find((u) => u.id === unitId)];
    for (const u of pools) {
      if (!u) continue;
      for (const st of u.steps) {
        const q = (st.questions || []).find((x) => x.id === qid);
        if (q) return `${KIND_TITLE[q.kind] || 'Challenge'}: ${q.show ? q.show.word : q.audio}`;
        const w = st.type === 'silent' && st.words.find((x) => x.id === qid);
        if (w) return `Silent letters: ${w.word}`;
      }
    }
    return qid;
  }

  // ------------------------------------------------------------------
  // 9. Actions
  // ------------------------------------------------------------------
  const ACTIONS = {
    drawer: () => document.body.classList.toggle('nav-open'),
    say: (el) => say(el.dataset.text, parseFloat(el.dataset.rate) || 0.9, el),
    'play-all': async (el) => {
      el.disabled = true;
      for (const w of el.dataset.words.split('|')) { await say(w); await new Promise((r) => setTimeout(r, 350)); }
      el.disabled = false;
    },
    exit: async () => {
      const ok = await modal('Are you sure you want to exit this unit?', 'You can pick up right where you left off from your Learning Journey page.', 'Exit', 'Keep Learning');
      if (ok) location.href = COURSE_URL;
    },
    prev: () => goStep(cur.i - 1),
    next: () => goStep(cur.i + 1),
    restart: (el, e) => {
      P.restartUnit(el.dataset.unit);
      if (location.hash === '#/play/' + el.dataset.unit) openPlayer(el.dataset.unit); else location.hash = '#/play/' + el.dataset.unit;
    },
    'speak-go': (el) => {
      const step = cur.unit.steps[cur.i];
      const k = +el.dataset.k;
      if (k < 0 || k >= step.items.length) return;
      stopActivity();
      Object.assign(cur.ui, { item: k, last: null, phase: 'idle', attempt: null });
      refreshStep();
    },
    record: () => startRecording(),
    'stop-rec': () => { if (cur.ui.attempt) cur.ui.attempt.stop(); },
    self: (el) => {
      const it = cur.unit.steps[cur.i].items[cur.ui.item];
      P.recordSelf(cur.unit.id, it.word, el.dataset.v);
      document.querySelectorAll('.self-row .chip').forEach((c) => c.classList.toggle('on', c === el));
    },
    answer: (el) => {
      const step = cur.unit.steps[cur.i];
      const q = step.questions[cur.ui.q];
      const correct = el.dataset.id === q.answer;
      cur.ui.answered[q.id] = { choice: el.dataset.id, correct };
      P.recordAnswer(cur.unit.id, q.id, correct);
      refreshStep();
    },
    'retry-q': () => {
      const step = cur.unit.steps[cur.i];
      const item = (step.questions || step.words)[cur.ui.q];
      delete cur.ui.answered[item.id];
      if (cur.ui.sel) cur.ui.sel[item.id] = [];
      refreshStep();
      if (step.type === 'quiz') autoPlayQuestion();
    },
    'next-q': () => { cur.ui.q++; refreshStep(); autoPlayQuestion(); },
    'first-open': () => {
      const step = cur.unit.steps[cur.i];
      const list = step.questions || step.words;
      const k = list.findIndex((x) => !cur.ui.answered[x.id] && !P.unit(cur.unit.id).quiz[x.id]);
      if (k >= 0) { cur.ui.q = k; refreshStep(); autoPlayQuestion(); }
    },
    tile: (el) => {
      const w = cur.unit.steps[cur.i].words[cur.ui.q];
      const sel = cur.ui.sel[w.id] = cur.ui.sel[w.id] || [];
      const i = +el.dataset.i;
      const k = sel.indexOf(i);
      if (k >= 0) sel.splice(k, 1); else sel.push(i);
      refreshStep();
    },
    'check-silent': () => {
      const w = cur.unit.steps[cur.i].words[cur.ui.q];
      const sel = (cur.ui.sel[w.id] || []).slice().sort((a, b) => a - b);
      const correct = sel.length === w.silent.length && w.silent.slice().sort((a, b) => a - b).every((x, k) => x === sel[k]);
      cur.ui.answered[w.id] = { correct };
      P.recordAnswer(cur.unit.id, w.id, correct);
      refreshStep();
      say(w.word);
    },
    reset: async () => {
      const ok = await modal('Reset Sound Mechanics progress?', 'This deletes all your saved answers, recordings statistics and achievements for Sound Mechanics in this browser. It cannot be undone.', 'Reset', 'Cancel');
      if (ok) { P.reset(); route(); toast('Progress reset.'); }
    }
  };

  function goStep(i) {
    if (!cur || i < 0 || i >= cur.unit.steps.length) return;
    const step = cur.unit.steps[cur.i];
    if (i > cur.i && !stepComplete(step)) return;
    stopActivity();
    cur.i = i;
    cur.ui = {};
    P.setStep(cur.unit.id, i);
    renderPlayer();
  }

  // ------------------------------------------------------------------
  // 10. Router
  // ------------------------------------------------------------------
  function route() {
    stopActivity();
    document.body.classList.remove('nav-open');
    const h = (location.hash || '#/course').slice(2).split('/');
    if (h[0] === 'play' && h[1]) { document.title = 'Sound Mechanics · Lingotran'; return openPlayer(h[1]); }
    cur = null;
    if (h[0] === 'progress') { $app.innerHTML = renderProgress(); document.title = 'My Progress · Lingotran'; return; }
    // The course page now lives in the main Lingotran page (Chapter 17)
    location.replace(COURSE_URL);
  }
  window.addEventListener('hashchange', route);
  route();

  // Expose for debugging / tests
  window.SM_app = { UNITS, CHECK, activityCount: () => activityCount, buildReviewUnit };
})();
