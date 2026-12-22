// "Become the Shopkeeper" lesson: intro → customers → completion
window.Shopkeeper = (() => {
  const $ = id => document.getElementById(id);
  const P = id => PRODUCTS.find(p => p.id === id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let ci = 0, basket = {}, picked = null, showEn = false, used = new Set(), onFinish = null;

  const body = () => $("lessonBody");

  function setProgress(done) {
    const n = CUSTOMERS.length;
    $("lessonFill").style.width = (done / n * 100) + "%";
    $("lessonStep").textContent = done >= n ? "All customers served" : `Customer ${Math.min(ci + 1, n)} of ${n}`;
  }

  /* ---------- 1. Intro ---------- */
  function intro() {
    ci = 0; used = new Set(); setProgress(0);
    body().innerHTML = `
      <div class="intro card-pop">
        <div class="intro-art">🏪</div>
        <div class="eyebrow">ACTIVITY</div>
        <h1>Let's help our customers complete their shopping!</h1>
        <p>You are the shopkeeper. A customer will ask for things in <b>French</b>. Listen, tap the right products and check the order.</p>
        <div class="how">
          <div><span class="ic">🎧</span><b>Listen</b><small>to the customer</small></div>
          <div><span class="ic">👆</span><b>Tap</b><small>products to hear the word</small></div>
          <div><span class="ic">🧺</span><b>Check</b><small>your order</small></div>
        </div>
        <div class="art-help">
          <span><b>du</b> masculine</span><span><b>de la</b> feminine</span><span><b>de l'</b> before a vowel</span><span><b>des</b> plural</span>
        </div>
        <button class="cta" id="startShop">Start <span>→</span></button>
      </div>`;
    $("startShop").onclick = () => { ci = 0; customer(); };
  }

  /* ---------- 2. A customer's order ---------- */
  function customer() {
    basket = {}; picked = null; showEn = false;
    setProgress(ci);
    draw(true);
    setTimeout(() => Audio_FR.say(CUSTOMERS[ci].fr), 400);
  }

  function requestHTML(c) {
    let html = esc(c.fr);
    c.parts.forEach(p => { html = html.replace(esc(p), `<mark>${esc(p)}</mark>`); });
    return html;
  }

  function draw(fresh = false) {
    const c = CUSTOMERS[ci];
    const count = Object.values(basket).reduce((a, b) => a + b, 0);
    const pk = picked && P(picked);
    body().innerHTML = `
      <div class="play">
        <div class="col-left">
          <div class="customer ${fresh ? "arrive" : ""}">
            <div class="face">${c.face}</div>
            <div class="bubble">
              <small>${esc(c.name)} says</small>
              <p class="fr">${requestHTML(c)}</p>
              ${showEn ? `<p class="en">🇬🇧 ${esc(c.en)}</p>` : ""}
              <div class="bubble-btns">
                <button class="pill-btn primary" id="playReq">🔊 Listen</button>
                <button class="pill-btn" id="slowReq">🐢 Slower</button>
                <button class="pill-btn" id="enReq">${showEn ? "Hide English" : "🇬🇧 English"}</button>
              </div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head"><b>Tap the products the customer wants</b><small>Each tap adds one to the basket</small></div>
            <div class="shelf">
              ${PRODUCTS.map(p => `
                <button class="item ${picked === p.id ? "sel" : ""}" data-id="${p.id}" aria-label="${esc(p.say)}">
                  ${basket[p.id] ? `<span class="badge">${basket[p.id]}</span>` : ""}
                  <span class="emo">${p.emoji}</span>
                  <b>${esc(p.say)}</b>
                  <small>${esc(p.en)}</small>
                </button>`).join("")}
            </div>
          </div>
        </div>

        <div class="col-right">
          <div class="panel word ${pk ? "on" : ""}">
            ${pk ? `
              <div class="word-emo">${pk.emoji}</div>
              <div class="word-fr">${esc(pk.say)}</div>
              <div class="word-en">${esc(pk.en)}</div>
              <span class="art-tag">${esc(pk.art)} · ${esc(pk.gender)}</span>
              <div class="word-btns">
                <button class="pill-btn primary" id="hearWord">🔊 Hear it again</button>
                ${Audio_FR.canListen ? `<button class="pill-btn mic" id="sayWord">🎤 Say it</button>` : ""}
              </div>
              <p class="repeat">${Audio_FR.canListen ? "Press 🎤 and say the word, or just" : "Now"} repeat it out loud: <b>« ${esc(pk.say)} »</b></p>
              <div id="micFb"></div>`
            : `<div class="word-empty"><span>👆</span><b>Tap a product</b><small>to see and hear its French word</small></div>`}
          </div>

          <div class="panel basket" id="basket">
            <div class="panel-head row"><b>🧺 Basket</b><button class="link" id="clearB" ${count ? "" : "disabled"}>Clear</button></div>
            <div class="b-list">
              ${count ? Object.entries(basket).map(([id, q]) => { const p = P(id); return `
                <div class="b-row">
                  <span class="b-emo">${p.emoji}</span>
                  <div class="b-name"><b>${esc(p.say)}</b><small>${esc(p.en)}</small></div>
                  <div class="qty"><button data-d="-1" data-id="${id}" aria-label="One less">−</button><span>${q}</span><button data-d="1" data-id="${id}" aria-label="One more">+</button></div>
                  <button class="rm" data-rm="${id}" aria-label="Remove">✕</button>
                </div>`; }).join("")
              : `<div class="b-empty">Your basket is empty.<br><small>Tap products to add them.</small></div>`}
            </div>
            <div class="b-total"><span>Total products</span><b>${count}</b></div>
            <button class="cta full" id="checkB" ${count ? "" : "disabled"}>Check My Order ✓</button>
            <div id="orderFb"></div>
          </div>
        </div>
      </div>`;

    $("playReq").onclick = () => Audio_FR.say(c.fr);
    $("slowReq").onclick = () => Audio_FR.say(c.fr, 0.6);
    $("enReq").onclick = () => { showEn = !showEn; draw(); };
    body().querySelectorAll(".item").forEach(b => b.onclick = () => {
      const id = b.dataset.id;
      basket[id] = (basket[id] || 0) + 1;
      picked = id; used.add(id);
      draw();
      Audio_FR.say(P(id).say);
    });
    body().querySelectorAll(".qty button").forEach(b => b.onclick = () => {
      const id = b.dataset.id; basket[id] += +b.dataset.d;
      if (basket[id] <= 0) delete basket[id];
      draw();
    });
    body().querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { delete basket[b.dataset.rm]; draw(); });
    $("clearB").onclick = () => { basket = {}; draw(); };
    $("checkB").onclick = check;
    if (pk) {
      $("hearWord").onclick = () => Audio_FR.say(pk.say);
      const mic = $("sayWord");
      if (mic) mic.onclick = () => {
        mic.textContent = "🎙️ Listening…"; mic.classList.add("live");
        Audio_FR.listen(heard => {
          mic.textContent = "🎤 Say it"; mic.classList.remove("live");
          const best = Math.max(...heard.map(h => Audio_FR.match(h, pk.say)));
          $("micFb").innerHTML = best >= 0.99
            ? `<div class="fb good">✅ Très bien ! I heard « ${esc(heard[0])} ».</div>`
            : best >= 0.5
              ? `<div class="fb ok">👍 Nearly! I heard « ${esc(heard[0])} ». Listen 🔊 and try once more.</div>`
              : `<div class="fb try">🙂 I heard « ${esc(heard[0])} ». Listen 🔊 and try again.</div>`;
        }, msg => { mic.textContent = "🎤 Say it"; mic.classList.remove("live"); $("micFb").innerHTML = `<div class="fb try">${esc(msg)}</div>`; });
      };
    }
  }

  /* ---------- order check ---------- */
  function check() {
    const c = CUSTOMERS[ci], want = c.items, notes = [];
    Object.entries(want).forEach(([id, q]) => {
      const p = P(id), have = basket[id] || 0;
      if (!have) notes.push(`${p.emoji} <b>${esc(p.say)}</b> is missing. ${esc(c.name)} asked for it.`);
      else if (have !== q) notes.push(`${p.emoji} ${esc(c.name)} wants <b>${NUM_FR[q] || q} ${esc(p.say.replace(/^(des|du|de la|de l'|une|un) ?/, ""))}</b> (${q}), but the basket has ${have}.`);
    });
    Object.keys(basket).forEach(id => {
      if (!want[id]) { const p = P(id); notes.push(`${p.emoji} ${esc(c.name)} didn't ask for <b>${esc(p.say)}</b>. Remove it with ✕.`); }
    });
    if (notes.length) {
      $("orderFb").innerHTML = `<div class="fb try"><b>Presque ! Almost there.</b><ul>${notes.map(n => `<li>${n}</li>`).join("")}</ul>Fix the basket and check again. 🔊 Listen to the customer if you need to.</div>`;
      Audio_FR.say("Presque !");
      return;
    }
    served();
  }

  /* ---------- order complete ---------- */
  function served() {
    const c = CUSTOMERS[ci];
    setProgress(ci + 1);
    const last = ci === CUSTOMERS.length - 1;
    body().innerHTML = `
      <div class="done card-pop">
        <div class="burst">🎉</div>
        <h2>Order complete!</h2>
        <div class="thanks"><span class="face">${c.face}</span><div class="bubble small"><small>${esc(c.name)}</small><p class="fr">${esc(c.thanks)}</p>
          <button class="pill-btn primary" id="hearThanks">🔊 Listen</button></div></div>
        <div class="sold"><small>You sold</small>
          ${Object.entries(c.items).map(([id, q]) => { const p = P(id); return `<span>${p.emoji} ${q > 1 ? q + " × " : ""}${esc(p.say)}</span>`; }).join("")}
        </div>
        <button class="cta" id="nextC">${last ? "See what you learned" : "Next customer"} <span>→</span></button>
      </div>`;
    confetti();
    setTimeout(() => Audio_FR.say(c.thanks), 300);
    $("hearThanks").onclick = () => Audio_FR.say(c.thanks);
    $("nextC").onclick = () => { if (last) finish(); else { ci++; customer(); } };
  }

  /* ---------- 3. Completion ---------- */
  function finish() {
    setProgress(CUSTOMERS.length);
    const words = [...new Set(CUSTOMERS.flatMap(c => Object.keys(c.items)))].map(P);
    body().innerHTML = `
      <div class="finish card-pop">
        <div class="trophy">🏆</div>
        <h1>Wow! Excellent work!</h1>
        <p>You completed all ${CUSTOMERS.length} customers' orders. Your shop is a success!</p>
        <div class="vocab">
          <div class="vocab-head"><b>French words you learned</b><small>Tap 🔊 to hear each one again</small></div>
          <div class="vocab-grid">
            ${words.map(p => `<div class="v"><span class="emo">${p.emoji}</span><div><b>${esc(p.say)}</b><small>${esc(p.en)} · ${esc(p.art)}</small></div><button class="pill-btn primary" data-say="${esc(p.say)}" aria-label="Hear ${esc(p.say)}">🔊</button></div>`).join("")}
          </div>
        </div>
        <div class="end-btns">
          <button class="pill-btn big" id="again">↻ Play again</button>
          <button class="cta" id="backLearning">Back to My Learning <span>→</span></button>
        </div>
      </div>`;
    confetti(true);
    body().querySelectorAll("[data-say]").forEach(b => b.onclick = () => Audio_FR.say(b.dataset.say));
    $("again").onclick = intro;
    $("backLearning").onclick = () => onFinish && onFinish(true);
    if (onFinish) onFinish(false);
  }

  /* small confetti burst, no library */
  function confetti(big = false) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.createElement("div"); box.className = "confetti";
    const colors = ["#6d28d9", "#10b981", "#ff6b4a", "#f5b400", "#38bdf8"];
    for (let i = 0; i < (big ? 70 : 36); i++) {
      const s = document.createElement("i");
      s.style.left = Math.random() * 100 + "%";
      s.style.background = colors[i % colors.length];
      s.style.animationDelay = Math.random() * 0.4 + "s";
      s.style.animationDuration = 1.4 + Math.random() * 1.2 + "s";
      box.appendChild(s);
    }
    document.getElementById("lesson").appendChild(box);
    setTimeout(() => box.remove(), 3000);
  }

  return {
    open(cb) { onFinish = cb; intro(); },
    reset() { speechSynthesis && speechSynthesis.cancel(); }
  };
})();
