/* ============================================================
   lesson-player.js — animated-lesson player
   Flow: Scenes → Vocabulary → Activities → Speaking → Done
   ============================================================ */

const LessonPlayer = (function () {

  /* ---------- small helpers ---------- */
  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }
  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  /* ---------- Scene renderer (SVG) ----------
     Important: outer <g> holds the SVG position attribute,
     INNER .char-wrap takes the CSS entry animation.
     That way CSS transforms don't override the scene position. */
  function renderSceneSvg(scene) {
    const bg = SCENES_BG[scene.bg] || "";
    const chars = scene.characters.map((c, i) => {
      const svg = (CHARACTERS[c.who] || CHARACTERS.emma)();
      const sc  = c.scale || 1;
      const enterDir = c.enter || (c.x < 400 ? "left" : "right");
      const bubble = (scene.bubbles || []).find(b => b.who === c.who);
      const bx = bubble ? (bubble.side === "left" ? -90 : 90) : 0;
      const by = -80;
      const tailDx = bubble ? (bubble.side === "left" ? 24 : -24) : 0;
      const tailMid = bubble ? (bubble.side === "left" ? 16 : -16) : 0;
      const tailBase = bubble ? (bubble.side === "left" ? 10 : -10) : 0;

      return `
        <g transform="translate(${c.x},${c.y}) scale(${sc})" data-who="${c.who}">
          <g class="char-wrap enter-${enterDir}" style="animation-delay:${i*0.2}s">
            ${svg}
          </g>
          ${bubble ? `
            <g transform="translate(${bx},${by})" data-bubble-for="${c.who}" class="bubble-pos">
              <g class="bubble">
                <rect x="-70" y="-28" width="140" height="48" rx="12" fill="#fff" stroke="#5b21b6" stroke-width="2"/>
                <path d="M${tailDx} 34 L${tailMid} 20 L${tailBase} 20 Z" fill="#fff" stroke="#5b21b6" stroke-width="2"/>
                <rect x="-69" y="-27" width="138" height="2" fill="#fff"/>
                <text x="0" y="2" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#1b1333">${bubble.text}</text>
              </g>
            </g>
          ` : ""}
        </g>
      `;
    }).join("");
    return `
      <svg viewBox="0 0 800 420" class="scene-svg" preserveAspectRatio="xMidYMid meet">
        ${bg}
        ${chars}
      </svg>
    `;
  }

  /* ---------- Speak and wait with mouth animation ---------- */
  function speakAndAnimate(who, text, stage, state) {
    return new Promise(resolve => {
      const wrap = stage.querySelector(`[data-who="${who}"]`);
      const charG = wrap ? wrap.querySelector(".char") : null;
      if (charG) charG.classList.add("talking");

      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (charG) charG.classList.remove("talking");
        resolve();
      };

      // short-circuit if scene got aborted before we even started
      if (state && state.aborted) { done(); return; }

      let utter = null;
      try { utter = Speak.say(text); } catch (e) {}
      if (utter) {
        utter.onend   = done;
        utter.onerror = done;
      }
      // Fallback timing (slower now — matches slower audio rate)
      const chars = text.replace(/[^\p{L}\p{N}]/gu, "").length;
      const estMs = Math.min(9000, 1500 + chars * 180);
      state && (state._fallback = setTimeout(done, estMs));
      state && (state._cancel = () => { try { speechSynthesis.cancel(); } catch(e) {} done(); });
    });
  }

  function showBubble(who, stage) {
    const b = stage.querySelector(`[data-bubble-for="${who}"] .bubble`);
    if (b) b.classList.add("show");
  }
  function hideAllBubbles(stage) {
    stage.querySelectorAll(".bubble").forEach(b => b.classList.remove("show"));
  }

  /* ---------- Player state ---------- */
  let state = null;   // per-scene control state

  function open(lesson) {
    const player = document.getElementById("lessonPlayer");
    player.hidden = false;
    document.body.classList.add("in-lesson");
    runScenes(lesson, 0);
  }

  function close() {
    if (state) { state.aborted = true; }
    try { speechSynthesis.cancel(); } catch (e) {}
    const player = document.getElementById("lessonPlayer");
    player.hidden = true;
    document.body.classList.remove("in-lesson");
    document.getElementById("lessonStage").innerHTML = "";
  }

  /* ============================================================
     PHASE 1 — scenes (animated, with working pause/replay)
     ============================================================ */
  async function runScenes(lesson, startIdx) {
    let i = startIdx;
    const stage = document.getElementById("lessonStage");

    while (i < lesson.scenes.length) {
      const result = await playOneScene(lesson, i, stage);
      if (result === "exit")    return;
      if (result === "prev" && i > 0) { i--; continue; }
      if (result === "replay") { continue; }
      i++;
    }
    runVocab(lesson);
  }

  async function playOneScene(lesson, i, stage) {
    const scene = lesson.scenes[i];
    Progress.setSceneCount(lesson.id, i + 1);

    // Fresh state for this scene
    state = { paused: false, aborted: false, action: null };

    // Render
    stage.innerHTML = `
      <div class="player-card">
        <div class="player-head">
          <small class="player-tag">SCENE ${i+1} / ${lesson.scenes.length}</small>
          <h2>${scene.title}</h2>
        </div>
        <div class="scene-wrap" id="sceneWrap">${renderSceneSvg(scene)}</div>
        <div class="scene-progress"><div class="scene-progress-fill" id="sceneFill"></div></div>
        <div class="subtitle-box">
          <div class="fr-line">${scene.fr}</div>
          <div class="en-line">${scene.en}</div>
        </div>
        <div class="player-controls">
          <button class="icon-round" id="prevSceneBtn" ${i===0?"disabled":""} aria-label="Previous">◀ Prev</button>
          <button class="icon-round big" id="pausePlayBtn" aria-label="Pause/Resume">⏸ Pause</button>
          <button class="icon-round big" id="replaySceneBtn" aria-label="Replay this scene">⟲ Replay</button>
          <button class="icon-round" id="nextSceneBtn" aria-label="Next">${i===lesson.scenes.length-1?"Done ▶":"Next ▶"}</button>
        </div>
        <div class="scene-dots" id="sceneDots"></div>
      </div>
    `;

    // Progress dots
    const dots = document.getElementById("sceneDots");
    lesson.scenes.forEach((_, k) => {
      const d = document.createElement("span");
      d.className = "scene-dot" + (k === i ? " on" : k < i ? " done" : "");
      dots.appendChild(d);
    });

    // Wire the buttons
    const prevBtn   = document.getElementById("prevSceneBtn");
    const pauseBtn  = document.getElementById("pausePlayBtn");
    const replayBtn = document.getElementById("replaySceneBtn");
    const nextBtn   = document.getElementById("nextSceneBtn");

    let userAction = null;
    const setAction = (a) => { userAction = a; state.aborted = true; try { speechSynthesis.cancel(); } catch(e) {} if (state._fallback) clearTimeout(state._fallback); };

    prevBtn.onclick   = () => setAction("prev");
    nextBtn.onclick   = () => setAction("next");
    replayBtn.onclick = () => setAction("replay");
    pauseBtn.onclick  = () => {
      state.paused = !state.paused;
      pauseBtn.innerHTML = state.paused ? "▶ Resume" : "⏸ Pause";
      if (state.paused) {
        try { speechSynthesis.cancel(); } catch(e) {}
        // Remove talking visual while paused
        stage.querySelectorAll(".char.talking").forEach(c => c.classList.remove("talking"));
        if (state._fallback) clearTimeout(state._fallback);
      }
    };

    // Entry: wait for characters to slide in
    await wait(850);
    if (userAction) return userAction;

    // Progress bar
    const fill = document.getElementById("sceneFill");
    const bubbles = scene.bubbles || [];
    const totalMs = bubbles.reduce((n, b) => n + 1500 + b.text.length * 180, 0) + 1000;
    const start = Date.now();
    const progTimer = setInterval(() => {
      if (!fill) return;
      const t = Date.now() - start;
      const pct = Math.min(100, (t / totalMs) * 100);
      fill.style.width = pct + "%";
    }, 100);

    // Play each bubble one at a time
    hideAllBubbles(stage);
    for (const bubble of bubbles) {
      if (userAction) break;

      // Wait if paused
      while (state.paused && !userAction) { await wait(100); }
      if (userAction) break;

      showBubble(bubble.who, stage);
      await speakAndAnimate(bubble.who, bubble.text, stage, state);
      await wait(600);
    }
    clearInterval(progTimer);
    if (fill) fill.style.width = "100%";

    if (userAction) return userAction;

    // Highlight Next and wait for auto-advance OR user click
    nextBtn.classList.add("pulse");
    const autoAdv = new Promise(res => { state._autoTimer = setTimeout(() => res("auto"), 2000); });
    const clickP  = new Promise(res => {
      prevBtn.onclick   = () => { clearTimeout(state._autoTimer); res("prev"); };
      nextBtn.onclick   = () => { clearTimeout(state._autoTimer); res("next"); };
      replayBtn.onclick = () => { clearTimeout(state._autoTimer); res("replay"); };
    });
    const outcome = await Promise.race([autoAdv, clickP]);
    return outcome === "auto" ? "next" : outcome;
  }

  /* ============================================================
     PHASE 2 — vocabulary
     ============================================================ */
  function runVocab(lesson) {
    const stage = document.getElementById("lessonStage");
    stage.innerHTML = `
      <div class="player-card wide">
        <div class="player-head">
          <small class="player-tag">VOCABULARY</small>
          <h2>Key expressions from this lesson</h2>
        </div>
        <div class="vocab-grid" id="vocabGrid"></div>
        <div class="player-controls">
          <button class="lf-start" id="doActsBtn">Start exercises ▶</button>
        </div>
      </div>
    `;
    const grid = document.getElementById("vocabGrid");
    lesson.vocabulary.forEach((v) => {
      const card = el(`
        <div class="vocab-card">
          <div class="vc-top">
            <b class="vc-fr">${v.fr}</b>
            <button class="vc-audio" aria-label="Play audio">🔊</button>
          </div>
          <div class="vc-en">${v.en}</div>
          <small class="vc-note">${v.note}</small>
          <button class="vc-save">+ Save</button>
        </div>
      `);
      card.querySelector(".vc-audio").onclick = () => Speak.say(v.fr);
      card.querySelector(".vc-save").onclick = (e) => {
        Progress.addVocab(v.fr);
        e.target.textContent = "✓ Saved";
        e.target.disabled = true;
      };
      grid.appendChild(card);
    });
    document.getElementById("doActsBtn").onclick = () => runActivities(lesson);
  }

  /* ============================================================
     PHASE 3 — activities
     ============================================================ */
  function runActivities(lesson) {
    const stage = document.getElementById("lessonStage");
    let i = 0;
    function drawAct() {
      const act = lesson.activities[i];
      stage.innerHTML = `
        <div class="player-card wide">
          <div class="player-head">
            <small class="player-tag">EXERCISE ${i+1} / ${lesson.activities.length}</small>
          </div>
          <div id="actContainer"></div>
        </div>
      `;
      const container = document.getElementById("actContainer");
      Activities.render(container, act, () => {
        i++;
        if (i < lesson.activities.length) drawAct();
        else runSpeaking(lesson);
      });
    }
    drawAct();
  }

  /* ============================================================
     PHASE 4 — speaking practice
     ============================================================ */
  function runSpeaking(lesson) {
    const stage = document.getElementById("lessonStage");
    let i = 0;
    function drawSay() {
      const s = lesson.speaking[i];
      stage.innerHTML = `
        <div class="player-card wide">
          <div class="player-head">
            <small class="player-tag">SPEAKING ${i+1} / ${lesson.speaking.length}</small>
            <h2>Say this out loud in French</h2>
          </div>
          <div class="say-card">
            <div class="say-fr">${s.fr}</div>
            <div class="say-en">${s.en}</div>
            <div class="say-actions">
              <button class="icon-round big" id="sayListenBtn">🔊 Listen</button>
              <button class="icon-round big mic" id="sayMicBtn">🎙 Try it</button>
            </div>
            <div class="say-status" id="sayStatus"></div>
            <div class="say-transcript" id="sayTranscript" aria-live="polite"></div>
          </div>
          <div class="player-controls">
            <button class="icon-round" id="saySkipBtn">Skip ▶</button>
            <button class="lf-start" id="sayNextBtn">Next ▶</button>
          </div>
        </div>
      `;
      Speak.say(s.fr);
      document.getElementById("sayListenBtn").onclick = () => Speak.say(s.fr);
      document.getElementById("sayMicBtn").onclick = () => {
        const status = document.getElementById("sayStatus");
        const tr     = document.getElementById("sayTranscript");
        status.textContent = "🎙 Listening — speak now…";
        Speak.listen(
          (r) => {
            const score = Speak.compare(s.fr, r.best);
            tr.innerHTML = `You said: <b>${r.best}</b>`;
            if (score >= 70) { status.innerHTML = `<b style="color:#12a16b">✓ Great! Match ${score}%</b>`; Progress.addXP(15); }
            else             { status.innerHTML = `<b style="color:#d64545">Try again — ${score}% match</b>`; }
          },
          (err) => {
            if (err.code === "unsupported") status.innerHTML = `<span style="color:#d64545">Chrome works best for speech recognition.</span>`;
            else if (err.code === "not-allowed") status.innerHTML = `<span style="color:#d64545">Mic blocked. Allow mic access.</span>`;
            else status.innerHTML = `<span style="color:#d64545">Couldn't catch that — try again.</span>`;
          }
        );
      };
      document.getElementById("saySkipBtn").onclick = () => nextSay();
      document.getElementById("sayNextBtn").onclick = () => nextSay();
    }
    function nextSay() {
      i++;
      if (i < lesson.speaking.length) drawSay();
      else { Progress.setSpeakingDone(lesson.id); showDone(); }
    }
    drawSay();
  }

  /* ============================================================
     PHASE 5 — done
     ============================================================ */
  function showDone() {
    const stage = document.getElementById("lessonStage");
    const s = Progress.load();
    Progress.markCompleted("l1");
    Progress.addXP(50);
    stage.innerHTML = `
      <div class="player-card done-card">
        <div class="burst">🎉</div>
        <h2>Lesson complete!</h2>
        <p>You just finished <b>Lesson 1 · Bonjour !</b></p>
        <div class="done-stats">
          <div><b>${s.xp + 50}</b><small>Total XP</small></div>
          <div><b>${s.vocabLearned.length}</b><small>Words learned</small></div>
          <div><b>${s.streak}</b><small>Day streak</small></div>
        </div>
        <div class="done-actions">
          <button class="icon-round" id="doneClose">Back to dashboard</button>
          <button class="lf-start" id="doneNext">Next lesson → (coming soon)</button>
        </div>
      </div>
    `;
    document.getElementById("doneClose").onclick = () => { close(); location.reload(); };
    document.getElementById("doneNext").onclick  = () => {
      const t = document.getElementById("toast");
      t.textContent = "Lesson 2 coming soon ✨"; t.hidden = false;
      setTimeout(() => t.hidden = true, 2000);
    };
  }

  return { open, close };
})();
