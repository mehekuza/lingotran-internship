// French audio (speech synthesis) and optional speaking check (speech recognition)
window.Audio_FR = {
  voice: null,
  canSpeak: "speechSynthesis" in window,
  canListen: !!(window.SpeechRecognition || window.webkitSpeechRecognition),

  init() {
    if (!this.canSpeak) return;
    const pick = () => {
      const v = speechSynthesis.getVoices();
      this.voice = v.find(x => x.lang === "fr-FR") || v.find(x => x.lang && x.lang.toLowerCase().startsWith("fr")) || null;
    };
    pick();
    speechSynthesis.onvoiceschanged = pick;
  },

  say(text, rate = 0.85) {
    if (!this.canSpeak) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR"; u.rate = rate;
    if (this.voice) u.voice = this.voice;
    speechSynthesis.speak(u);
    return true;
  },

  // Listens once in French; calls done(list of what was heard) or fail(message)
  listen(done, fail) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { fail("Speaking check isn't available in this browser."); return; }
    const r = new SR();
    r.lang = "fr-FR"; r.interimResults = false; r.maxAlternatives = 3;
    let ended = false;
    r.onresult = e => { ended = true; done(Array.from(e.results[0]).map(a => a.transcript)); };
    r.onerror = e => { ended = true; fail(e.error === "not-allowed" ? "The microphone is blocked. Allow it in the browser to use this." : "I couldn't hear that clearly. Try again!"); };
    r.onend = () => { if (!ended) fail("I didn't hear anything. Try again!"); };
    try { r.start(); } catch (e) { fail("Couldn't start the microphone."); }
  },

  // How many of the target words were heard (0–1), ignoring accents and punctuation
  match(heard, target) {
    const clean = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z ]/g, " ").split(/\s+/).filter(Boolean);
    const h = clean(heard), all = clean(target);
    const t = all.filter(w => w.length > 1 || all.length === 1);
    if (!t.length) return 0;
    return t.filter(w => h.includes(w)).length / t.length;
  }
};
