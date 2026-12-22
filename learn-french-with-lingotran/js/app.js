/* ============================================================
   app.js — dashboard page
   ============================================================ */

(function () {
  const chaptersEl = document.getElementById("chapters");
  const toastEl    = document.getElementById("toast");

  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }

  function showToast(text) {
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toastEl.hidden = true; }, 2200);
  }

  const playSvg     = `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`;
  const lockSvg     = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
  const unlockSvg   = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0"/></svg>`;
  const tickSvg     = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-11"/></svg>`;
  const chevSvg     = `<svg viewBox="0 0 24 24" class="chev"><path d="M6 9l6 6 6-6"/></svg>`;

  /* ---------- Which lessons have real content built ---------- */
  const LESSONS_WITH_CONTENT = ["l1"];   // only Lesson 1 for now

  /* ---------- Flatten all lessons in order (for sequential unlock) ---------- */
  function allLessonsInOrder() {
    const flat = [];
    COURSE.units.forEach(u => u.lessons.forEach(l => flat.push(l)));
    return flat;
  }

  /* ---------- Decide the state of a lesson ---------- */
  /* DEMO MODE — all lessons unlocked so the mentor/team can see the full course.
     Flip DEMO_UNLOCK_ALL to false later to turn sequential locking back on. */
  const DEMO_UNLOCK_ALL = true;

  function lessonState(lesson, completed) {
    const flat = allLessonsInOrder();
    const idx = flat.findIndex(l => l.id === lesson.id);
    const prevCompleted = idx === 0 || completed.includes(flat[idx - 1].id);
    const done     = completed.includes(lesson.id);
    const unlocked = DEMO_UNLOCK_ALL ? true : prevCompleted;
    const hasBody  = LESSONS_WITH_CONTENT.includes(lesson.id);

    if (done)                      return "done";         // completed
    if (!unlocked)                 return "locked";       // can't open yet
    if (unlocked && !hasBody)      return "coming-soon";  // unlocked but no content
    return "available";                                   // ready to start
  }

  /* ---------- Render a unit ---------- */
  function renderUnit(unit, completed) {
    const open = unit.number === 1 ? "open" : "";
    const unitEl = el(`
      <section class="chapter ${open}">
        <button class="ch-head" type="button">
          <div class="num">${unit.number}</div>
          <div class="ch-text">
            <b>${unit.title}</b>
            <small>${unit.summary}</small>
          </div>
          ${chevSvg}
        </button>
        <div class="ch-body"></div>
      </section>
    `);
    const body = unitEl.querySelector(".ch-body");

    unit.lessons.forEach(lesson => {
      const state = lessonState(lesson, completed);

      /* pick icon + button + badge based on state */
      let icon, button, badge = "";
      switch (state) {
        case "done":
          icon   = tickSvg;
          button = `<button class="lf-start" data-start="${lesson.id}">${playSvg} Replay Lesson</button>`;
          badge  = `<span class="status-badge badge-done">✓ Completed</span>`;
          break;
        case "available":
          icon   = playSvg;
          button = `<button class="lf-start" data-start="${lesson.id}">${playSvg} Start Lesson</button>`;
          badge  = `<span class="status-badge badge-ready">▶ Ready to start</span>`;
          break;
        case "coming-soon":
          icon   = unlockSvg;
          button = `<button class="redo-btn" disabled>🔓 Unlocked — content coming soon</button>`;
          badge  = `<span class="status-badge badge-soon">🔓 Unlocked</span>`;
          break;
        case "locked":
        default:
          icon   = lockSvg;
          button = `<button class="redo-btn" disabled>🔒 Finish Lesson ${lesson.number - 1} to unlock</button>`;
          badge  = `<span class="status-badge badge-locked">🔒 Locked</span>`;
          break;
      }

      const row = el(`
        <div class="lesson-row state-${state}">
          <div class="l-icon">${icon}</div>
          <button class="l-head" type="button">
            <div class="l-text">
              <b>Lesson ${lesson.number} · ${lesson.title}</b>
              <small>${lesson.summary} · ${lesson.duration} · ${badge}</small>
            </div>
            ${chevSvg}
          </button>
          <div class="l-actions">${button}</div>
        </div>
      `);

      row.querySelector(".l-head").addEventListener("click", () => {
        if (state === "locked") {
          showToast(`🔒 Finish Lesson ${lesson.number - 1} first to unlock this one.`);
          return;
        }
        if (state === "coming-soon") {
          showToast("This lesson is unlocked, but its content isn't built yet ✨");
          return;
        }
        row.classList.toggle("open");
      });

      const startBtn = row.querySelector("[data-start]");
      if (startBtn) {
        startBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (lesson.id === "l1") {
            LessonPlayer.open(LESSON_1);
          } else {
            showToast("Content for this lesson is coming soon ✨");
          }
        });
      }

      body.appendChild(row);
    });

    unitEl.querySelector(".ch-head").addEventListener("click", () => {
      unitEl.classList.toggle("open");
    });

    chaptersEl.appendChild(unitEl);
  }

  /* ---------- Paint header stats ---------- */
  function paintStats() {
    const s = Progress.load();
    const totalLessons = COURSE.units.reduce((n, u) => n + u.lessons.length, 0);
    const doneCount    = s.completed.length;
    const pct          = Math.round((doneCount / totalLessons) * 100);
    document.getElementById("coursePct").textContent  = pct + "%";
    document.getElementById("coursePct").style.background = pct === 0 ? "#9aa0b0" : "#12a16b";
    document.getElementById("courseFill").style.width = pct + "%";
    document.getElementById("courseCount").textContent = `${doneCount}/${totalLessons} Lessons`;

    const xpEl = document.getElementById("heroXP");       if (xpEl) xpEl.textContent = s.xp;
    const stEl = document.getElementById("heroStreak");   if (stEl) stEl.textContent = s.streak;
    const vcEl = document.getElementById("heroVocab");    if (vcEl) vcEl.textContent = s.vocabLearned.length;
  }

  /* ---------- Init ---------- */
  function init() {
    Progress.touchStreak();
    const s = Progress.load();

    COURSE.units.forEach(u => renderUnit(u, s.completed));
    paintStats();

    document.getElementById("continueBtn").addEventListener("click", () => {
      LessonPlayer.open(LESSON_1);
    });

    document.querySelectorAll("[data-soon]").forEach(a => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Coming soon");
      });
    });

    const openNav  = () => document.body.classList.add("nav-open");
    const closeNav = () => document.body.classList.remove("nav-open");
    document.getElementById("menuBtn")  ?.addEventListener("click", openNav);
    document.getElementById("menuBtn2") ?.addEventListener("click", openNav);
    document.getElementById("scrim")    ?.addEventListener("click", closeNav);

    document.getElementById("closeLessonBtn")?.addEventListener("click", () => {
      LessonPlayer.close();
      // repaint dashboard after lesson close
      chaptersEl.innerHTML = "";
      const fresh = Progress.load();
      COURSE.units.forEach(u => renderUnit(u, fresh.completed));
      paintStats();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
