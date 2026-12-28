// Lingotran "My Learning" page: chapters, lesson rows, opening the shop lesson
// + Chapter 17 "Sound Mechanics" lessons (they open sound-mechanics/index.html)
(() => {
  const $ = id => document.getElementById(id);
  const KEY = "lingotran_shopkeeper_done";
  const isDone = () => { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
  const setDone = () => { try { localStorage.setItem(KEY, "1"); } catch (e) {} };
  const openRows = new Set(["16-6"]);

  // ---- Sound Mechanics progress (saved by sound-mechanics/js/progress.js) ----
  const SM_KEY = "lingotran.soundMechanics.v1";
  const SM_GLYPH = { nasal: "ɑ̃", r: "ʁ", silent: "t̶", combos: "eau", connected: "‿", review: "↻" };
  const SM_CORE = ["nasal", "r", "silent", "combos", "connected"];
  function smUnits() {
    try { const s = JSON.parse(localStorage.getItem(SM_KEY) || "{}"); return s.units || {}; } catch (e) { return {}; }
  }
  const smDone = id => !!(smUnits()[id] && smUnits()[id].completed);
  const smStarted = id => !!(smUnits()[id] && smUnits()[id].maxStep > 0);
  const smReviewLocked = () => SM_CORE.filter(smDone).length < 2;

  const ICON_BOOK = `<svg viewBox="0 0 24 24"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg>`;
  const CHECK = `<span class="tick"><svg viewBox="0 0 24 24"><path d="M6 12l4 4 8-8"/></svg></span>`;
  const CHEV = `<svg class="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>`;

  function toast(msg) {
    const t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2600);
  }

  // Open the first unfinished Sound Mechanics lesson row by default
  (() => {
    const ch = COURSE.find(c => c.n === 17);
    if (!ch) return;
    const i = ch.lessons.findIndex(l => !smDone(l[2].slice(3)) && !(l[2] === "sm:review" && smReviewLocked()));
    if (i >= 0) openRows.add(`17-${i + 1}`);
  })();

  function smAction(id) {
    if (id === "review" && smReviewLocked()) return `<button class="redo-btn" data-sm-locked>🔒 Finish 2 Sound Mechanics lessons to unlock</button>`;
    const label = smDone(id) ? "↻ Redo Lesson" : smStarted(id) ? "▶ Resume Lesson" : "▶ Start Lesson";
    return `<button class="start-btn" data-sm="${id}">${label}</button>`;
  }

  function render() {
    const done = isDone();
    const smCount = COURSE.filter(c => c.n === 17).flatMap(c => c.lessons).filter(l => smDone(l[2].slice(3))).length;
    const n = DONE_BEFORE + (done ? 1 : 0) + smCount;
    const pct = Math.floor(n / TOTAL_LESSONS * 100);
    $("coursePct").textContent = pct + "%";
    $("courseFill").style.width = pct + "%";
    $("courseCount").textContent = `${n}/${TOTAL_LESSONS} Lessons`;

    $("chapters").innerHTML = COURSE.map(ch => {
      const lessons = ch.lessons || [];
      return `
      <div class="chapter ${ch.open ? "open" : ""}" data-ch="${ch.n}" id="ch${ch.n}">
        <button class="ch-head" aria-expanded="${!!ch.open}">
          <span class="num">${ch.n}</span>
          <span class="ch-text"><b>${ch.title}</b><small>${ch.sub}</small></span>
          ${CHEV}
        </button>
        <div class="ch-body">
          ${lessons.length ? lessons.map(([t, s, kind], i) => {
            const key = `${ch.n}-${i + 1}`, shop = kind === "shop";
            const sm = kind && kind.startsWith("sm:") ? kind.slice(3) : null;
            const complete = shop ? done : sm ? smDone(sm) : true;
            const isNew = (shop && !done) || (sm && !complete);
            const icon = shop ? `<span class="shop-ic">🛒</span>` : sm ? `<span class="sm-ic" style="font:700 19px 'Segoe UI','Noto Sans',sans-serif;color:#5b21b6">${SM_GLYPH[sm]}</span>` : ICON_BOOK;
            return `
            <div class="lesson-row ${shop || sm ? "shop" : ""} ${openRows.has(key) ? "open" : ""}" data-key="${key}">
              <span class="l-icon ${complete ? "complete" : "todo"}">${icon}${complete ? CHECK : ""}</span>
              <button class="l-head" data-toggle="${key}">
                <span class="l-text"><b>${t}${isNew ? ` <em class="new">NEW</em>` : ""}</b><small>${s}</small></span>${CHEV}
              </button>
              <div class="l-actions">
                ${shop
                  ? `<button class="start-btn" data-open="shop">${done ? `↻ Redo Lesson` : `▶ Start Activity`}</button>`
                  : sm ? smAction(sm)
                  : `<button class="redo-btn" data-other>↻ Redo Lesson</button>`}
              </div>
            </div>`;
          }).join("") : `<div class="muted-row">✓ All lessons completed</div>`}
        </div>
      </div>`;
    }).join("");

    document.querySelectorAll(".ch-head").forEach(h => h.onclick = () => {
      const c = h.parentElement; c.classList.toggle("open");
      h.setAttribute("aria-expanded", c.classList.contains("open"));
    });
    document.querySelectorAll("[data-toggle]").forEach(b => b.onclick = () => {
      const k = b.dataset.toggle; openRows.has(k) ? openRows.delete(k) : openRows.add(k);
      b.parentElement.classList.toggle("open");
    });
    document.querySelectorAll("[data-other]").forEach(b => b.onclick = () => toast("This prototype only includes the Become the Shopkeeper and Sound Mechanics activities."));
    document.querySelectorAll("[data-open='shop']").forEach(b => b.onclick = openLesson);
    document.querySelectorAll("[data-sm]").forEach(b => b.onclick = () => { location.href = `../sound-mechanics/index.html#/play/${b.dataset.sm}`; });
    document.querySelectorAll("[data-sm-locked]").forEach(b => b.onclick = () => toast("Finish any 2 Sound Mechanics lessons first – the review only uses sounds you've learned."));
  }

  function openLesson() {
    $("lesson").hidden = false;
    document.body.classList.add("in-lesson");
    Shopkeeper.open(leave => {
      setDone(); render();
      if (leave) closeLesson();
    });
  }
  function closeLesson() {
    Shopkeeper.reset();
    $("lesson").hidden = true;
    document.body.classList.remove("in-lesson");
    render();
    const row = document.querySelector('[data-key="16-6"]');
    if (row) row.scrollIntoView({ block: "center" });
  }

  // "My Progress" in the side menu opens the Sound Mechanics progress page
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.textContent.trim() === "My Progress") { a.removeAttribute("data-soon"); a.href = "../sound-mechanics/index.html#/progress"; }
  });

  $("closeLesson").onclick = closeLesson;
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("lesson").hidden) closeLesson(); });
  document.querySelectorAll("[data-soon]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toast("Not part of this demo."); }));
  const menu = () => document.body.classList.toggle("nav-open");
  $("menuBtn").onclick = menu; $("menuBtn2").onclick = menu; $("scrim").onclick = menu;

  Audio_FR.init();
  render();
  if (location.hash === "#play") openLesson();
  // Coming back from Sound Mechanics: jump to Chapter 17
  if (location.hash === "#ch17") {
    const c = $("ch17");
    if (c) setTimeout(() => c.scrollIntoView({ block: "start", behavior: "smooth" }), 50);
  }
  // Refresh ✓ marks when returning with the browser's Back button
  window.addEventListener("pageshow", e => { if (e.persisted) render(); });
})();
