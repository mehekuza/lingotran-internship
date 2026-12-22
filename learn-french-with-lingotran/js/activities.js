/* ============================================================
   activities.js — interactive learning activities
   Types: match, mcq, fill, order
   Each activity exposes:  render(container, data, onDone)
   ============================================================ */

const Activities = (function () {

  /* ---------- Helpers ---------- */
  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ============================================================
     1. MATCH  — click a French word, then its English meaning
     ============================================================ */
  function renderMatch(container, data, onDone) {
    container.innerHTML = "";
    const wrap = el(`
      <div class="act act-match">
        <h3>${data.title}</h3>
        <p class="act-help">Tap a French word on the left, then its English meaning on the right.</p>
        <div class="match-grid">
          <div class="match-col" data-side="fr"></div>
          <div class="match-col" data-side="en"></div>
        </div>
        <p class="act-feedback" aria-live="polite"></p>
      </div>
    `);
    const frCol  = wrap.querySelector('[data-side="fr"]');
    const enCol  = wrap.querySelector('[data-side="en"]');
    const fb     = wrap.querySelector(".act-feedback");

    const pairs = data.pairs;
    const frOrder = shuffle(pairs.map((p, i) => ({ text: p.fr, i })));
    const enOrder = shuffle(pairs.map((p, i) => ({ text: p.en, i })));

    frOrder.forEach(p => {
      const b = el(`<button class="match-chip" data-i="${p.i}">${p.text}</button>`);
      frCol.appendChild(b);
    });
    enOrder.forEach(p => {
      const b = el(`<button class="match-chip" data-i="${p.i}">${p.text}</button>`);
      enCol.appendChild(b);
    });

    let picked = { fr: null, en: null };
    let solved = 0;

    function check() {
      if (picked.fr === null || picked.en === null) return;

      const frBtn = frCol.querySelector(`[data-i="${picked.fr}"]`);
      const enBtn = enCol.querySelector(`[data-i="${picked.en}"]`);

      if (picked.fr === picked.en) {
        frBtn.classList.add("correct"); enBtn.classList.add("correct");
        frBtn.disabled = true; enBtn.disabled = true;
        fb.textContent = "✓ Correct!"; fb.className = "act-feedback good";
        solved++;
        Progress.addVocab(pairs[picked.fr].fr);
        if (solved === pairs.length) {
          fb.textContent = "🎉 All matched! +25 XP";
          Progress.addXP(25);
          setTimeout(() => onDone && onDone(), 900);
        }
      } else {
        frBtn.classList.add("wrong"); enBtn.classList.add("wrong");
        fb.textContent = "✗ Try again."; fb.className = "act-feedback bad";
        setTimeout(() => {
          frBtn.classList.remove("wrong");
          enBtn.classList.remove("wrong");
          fb.textContent = "";
        }, 700);
      }
      picked = { fr: null, en: null };
    }

    frCol.addEventListener("click", (e) => {
      const b = e.target.closest(".match-chip"); if (!b || b.disabled) return;
      frCol.querySelectorAll(".match-chip").forEach(x => x.classList.remove("picked"));
      b.classList.add("picked");
      picked.fr = +b.dataset.i;
      check();
    });
    enCol.addEventListener("click", (e) => {
      const b = e.target.closest(".match-chip"); if (!b || b.disabled) return;
      enCol.querySelectorAll(".match-chip").forEach(x => x.classList.remove("picked"));
      b.classList.add("picked");
      picked.en = +b.dataset.i;
      check();
    });

    container.appendChild(wrap);
  }

  /* ============================================================
     2. MCQ — multiple choice quiz (several questions)
     ============================================================ */
  function renderMCQ(container, data, onDone) {
    container.innerHTML = "";
    let i = 0, score = 0;

    function drawQ() {
      container.innerHTML = "";
      const q = data.questions[i];
      const wrap = el(`
        <div class="act act-mcq">
          <h3>${data.title}</h3>
          <div class="q-progress">Question <b>${i+1}</b> of ${data.questions.length}</div>
          <p class="q-text">${q.q}</p>
          <div class="opt-list"></div>
          <div class="act-feedback" aria-live="polite"></div>
          <button class="lf-start next-btn" disabled>Next ▶</button>
        </div>
      `);
      const optList = wrap.querySelector(".opt-list");
      const fb      = wrap.querySelector(".act-feedback");
      const nextBtn = wrap.querySelector(".next-btn");

      let picked = -1;
      q.options.forEach((opt, j) => {
        const b = el(`<button class="opt-btn" data-j="${j}">${opt}</button>`);
        b.addEventListener("click", () => {
          if (picked !== -1) return;
          picked = j;
          const right = (j === q.correct);
          b.classList.add(right ? "correct" : "wrong");
          optList.querySelectorAll(".opt-btn").forEach((x, k) => {
            if (k === q.correct) x.classList.add("correct");
            x.disabled = true;
          });
          fb.innerHTML = right
            ? `<b style="color:#12a16b">✓ Correct!</b> ${q.why}`
            : `<b style="color:#d64545">✗ Not quite.</b> ${q.why}`;
          if (right) score++;
          nextBtn.disabled = false;
        });
        optList.appendChild(b);
      });

      nextBtn.addEventListener("click", () => {
        i++;
        if (i < data.questions.length) { drawQ(); }
        else finish();
      });

      container.appendChild(wrap);
    }

    function finish() {
      const pct = Math.round((score / data.questions.length) * 100);
      Progress.addXP(pct);  // XP = percent
      container.innerHTML = "";
      container.appendChild(el(`
        <div class="act act-done">
          <div class="done-icon">🎯</div>
          <h3>Quiz complete!</h3>
          <p>You scored <b>${score}/${data.questions.length}</b> (${pct}%). +${pct} XP</p>
          <button class="lf-start">Continue ▶</button>
        </div>
      `));
      container.querySelector(".lf-start").addEventListener("click", () => onDone && onDone({ score, pct }));
    }

    drawQ();
  }

  /* ============================================================
     3. FILL — type the missing French word
     ============================================================ */
  function renderFill(container, data, onDone) {
    container.innerHTML = "";
    const wrap = el(`
      <div class="act act-fill">
        <h3>${data.title}</h3>
        <p class="act-help">Type the missing French word. Accents are optional.</p>
        <div class="fill-list"></div>
        <button class="lf-start check-btn">Check answers ✓</button>
        <div class="act-feedback" aria-live="polite"></div>
      </div>
    `);
    const list = wrap.querySelector(".fill-list");
    const fb   = wrap.querySelector(".act-feedback");
    const chk  = wrap.querySelector(".check-btn");

    data.items.forEach((it, idx) => {
      const row = el(`
        <div class="fill-row">
          <span class="fill-before">${it.before || ""}</span>
          <input type="text" class="fill-input" data-i="${idx}" placeholder="…" autocomplete="off" aria-label="Fill in the blank">
          <span class="fill-after">${it.after || ""}</span>
          <small class="fill-hint">(hint: ${it.hint})</small>
        </div>
      `);
      list.appendChild(row);
    });

    chk.addEventListener("click", () => {
      let ok = 0;
      data.items.forEach((it, idx) => {
        const input = list.querySelector(`.fill-input[data-i="${idx}"]`);
        const user = (input.value || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const ans  = it.answer.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (user === ans) { input.classList.add("correct"); input.classList.remove("wrong"); ok++; }
        else { input.classList.add("wrong"); input.classList.remove("correct"); }
        input.disabled = true;
      });
      const pct = Math.round((ok / data.items.length) * 100);
      Progress.addXP(pct);
      fb.innerHTML = `Score: <b>${ok}/${data.items.length}</b> — +${pct} XP`;
      fb.className = "act-feedback good";
      chk.textContent = "Continue ▶";
      chk.onclick = () => onDone && onDone({ score: ok, pct });
    });

    container.appendChild(wrap);
  }

  /* ============================================================
     4. ORDER — click words to arrange them in order
     ============================================================ */
  function renderOrder(container, data, onDone) {
    container.innerHTML = "";
    let i = 0, score = 0;

    function drawItem() {
      const it = data.items[i];
      container.innerHTML = "";
      const wrap = el(`
        <div class="act act-order">
          <h3>${data.title}</h3>
          <div class="q-progress">Sentence <b>${i+1}</b> of ${data.items.length}</div>
          <p class="q-text en">${it.en}</p>
          <div class="order-answer" aria-label="Your sentence"></div>
          <div class="order-bank"></div>
          <div class="act-feedback" aria-live="polite"></div>
          <button class="lf-start check-btn" disabled>Check ✓</button>
        </div>
      `);
      const bank   = wrap.querySelector(".order-bank");
      const ans    = wrap.querySelector(".order-answer");
      const fb     = wrap.querySelector(".act-feedback");
      const chk    = wrap.querySelector(".check-btn");

      shuffle(it.words).forEach(w => {
        const b = el(`<button class="order-chip">${w}</button>`);
        b.addEventListener("click", () => moveTo(b, ans, bank));
        bank.appendChild(b);
      });

      function moveTo(btn, from, other) {
        btn.remove();
        if (from.parentElement === wrap && from.classList.contains("order-answer")) {
          // moving a chip back to the bank
          other.appendChild(btn);
          btn.onclick = () => moveTo(btn, other, from);
        } else {
          from.appendChild(btn);
          btn.onclick = () => moveTo(btn, bank, from);
        }
        updateCheck();
      }
      // actually we only move answer <-> bank
      function updateCheck() {
        chk.disabled = ans.children.length !== it.correct.length;
      }

      chk.addEventListener("click", () => {
        const user = Array.from(ans.children).map(x => x.textContent);
        const right = user.join(" ") === it.correct.join(" ");
        ans.classList.add(right ? "correct" : "wrong");
        if (right) {
          score++;
          fb.innerHTML = `<b style="color:#12a16b">✓ Parfait!</b> ${it.correct.join(" ")} = "${it.en}"`;
        } else {
          fb.innerHTML = `<b style="color:#d64545">✗ Almost.</b> Correct: <b>${it.correct.join(" ")}</b>`;
        }
        chk.textContent = i < data.items.length - 1 ? "Next ▶" : "Finish ▶";
        chk.onclick = () => {
          i++;
          if (i < data.items.length) drawItem();
          else {
            const pct = Math.round((score / data.items.length) * 100);
            Progress.addXP(pct);
            onDone && onDone({ score, pct });
          }
        };
      });

      container.appendChild(wrap);
    }

    drawItem();
  }

  /* ---------- Public API ---------- */
  function render(container, data, onDone) {
    switch (data.type) {
      case "match": return renderMatch(container, data, onDone);
      case "mcq":   return renderMCQ(container, data, onDone);
      case "fill":  return renderFill(container, data, onDone);
      case "order": return renderOrder(container, data, onDone);
      default:
        container.innerHTML = `<p>Unknown activity type: ${data.type}</p>`;
        onDone && onDone();
    }
  }

  return { render };
})();
