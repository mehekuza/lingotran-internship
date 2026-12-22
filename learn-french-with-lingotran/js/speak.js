/* ============================================================
   speak.js — French audio (Text-to-Speech) + listening (Speech recognition)
   Uses the browser's built-in Web Speech API. Free, no key needed.
   ============================================================ */

const Speak = (function () {

  /* ---------- Find the best French voice available ---------- */
  let frenchVoice = null;
  function pickVoice() {
    const voices = speechSynthesis.getVoices();
    // prefer fr-FR, then any French voice
    frenchVoice =
      voices.find(v => v.lang === "fr-FR") ||
      voices.find(v => v.lang && v.lang.startsWith("fr")) ||
      null;
  }
  if (typeof speechSynthesis !== "undefined") {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }

  /* ---------- Say a French sentence out loud ---------- */
  function say(text, opts = {}) {
    if (!("speechSynthesis" in window)) {
      console.warn("Speech synthesis not supported");
      return;
    }
    // stop whatever is playing first
    speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(text);
    u.lang  = "fr-FR";
    u.rate  = opts.rate  ?? 0.72;   // slow for learners (was too fast)
    u.pitch = opts.pitch ?? 1.0;
    if (frenchVoice) u.voice = frenchVoice;
    speechSynthesis.speak(u);
    return u;
  }

  /* ---------- Listen to the user and return what they said ---------- */
  function listen(onResult, onError) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      onError && onError({ code: "unsupported", msg: "Speech recognition not supported in this browser." });
      return null;
    }
    const rec = new SR();
    rec.lang = "fr-FR";
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    rec.continuous = false;

    rec.onresult = (e) => {
      const alts = [];
      for (let i = 0; i < e.results[0].length; i++) {
        alts.push(e.results[0][i].transcript);
      }
      onResult && onResult({ best: alts[0], alternatives: alts });
    };
    rec.onerror = (e) => {
      onError && onError({ code: e.error || "unknown", msg: e.error || "Something went wrong" });
    };

    try { rec.start(); } catch (e) { onError && onError({ code: "start-failed", msg: String(e) }); }
    return rec;
  }

  /* ---------- Compare what the user said to the target ---------- */
  function compare(target, heard) {
    const clean = s => (s || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")  // strip accents
      .replace(/[.,!?'"-]/g, "")
      .trim()
      .replace(/\s+/g, " ");
    const a = clean(target);
    const b = clean(heard);
    if (!a || !b) return 0;
    if (a === b) return 100;

    // simple word-match score
    const aw = a.split(" ");
    const bw = b.split(" ");
    let hits = 0;
    aw.forEach(w => { if (bw.includes(w)) hits++; });
    return Math.round((hits / aw.length) * 100);
  }

  return { say, listen, compare };
})();
