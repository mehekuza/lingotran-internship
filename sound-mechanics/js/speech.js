/*
 * Sound Mechanics – microphone, recording and speech recognition
 * ---------------------------------------------------------------
 * What this file really does (and does NOT do):
 *   • Records the learner's voice with getUserMedia + MediaRecorder so they can play
 *     it back next to the model audio (works in Chrome, Edge, Firefox, Safari).
 *   • Where the browser supports it (Chrome, Edge), sends the audio to the browser's
 *     speech-to-text service (Web Speech API, language fr-FR) and gets back up to 5
 *     guesses of WHAT WORDS were said.
 *   • Compares those words with the expected word (evaluate() below).
 *
 *   It does NOT measure accent or score individual phonemes. Speech-to-text only says
 *   which words it thinks it heard. Phoneme-level scoring needs a dedicated service –
 *   see js/pronunciation-api.js (optional, switched off).
 */
(function (root) {
  // ------------------------------------------------------------------
  // Pure text-matching logic (also used by tests/run-tests.js in Node)
  // ------------------------------------------------------------------
  const DIGITS = { '1': 'un', '2': 'deux', '3': 'trois', '5': 'cinq', '9': 'neuf', '20': 'vingt', '100': 'cent' };

  function normalize(s) {
    return String(s || '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/[’`´]/g, "'")
      .replace(/[.,!?;:«»"()…]/g, ' ')
      .replace(/\b\d+\b/g, (d) => DIGITS[d] || d)
      .replace(/\s+/g, ' ')
      .trim();
  }
  // Looser form: no accents, apostrophes and hyphens become spaces.
  function loose(s) {
    return normalize(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['\-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function formsOf(word, lexicon) {
    const entry = lexicon[word] || {};
    return [word].concat(entry.homophones || []).map(loose);
  }

  // Does `heardTokens` contain `targetTokens` in order (allowing homophones per token)?
  function tokenMatchCount(targetTokens, heardTokens, lexicon) {
    let j = 0; let matched = 0; const missing = [];
    targetTokens.forEach((t) => {
      const forms = formsOf(t, lexicon);
      let k = j;
      while (k < heardTokens.length && !forms.includes(heardTokens[k])) k++;
      if (k < heardTokens.length) { matched++; j = k + 1; } else missing.push(t);
    });
    return { matched, missing };
  }

  /**
   * Compare recognition results with the expected word.
   * @returns {{status:'match'|'confused'|'partial'|'nomatch'|'silence', heard:string,
   *            matchedAlt?:string, viaHomophone?:boolean, confusedWith?:string, missing?:string[]}}
   */
  function evaluate(target, alternatives, lexicon, confusables) {
    const alts = (alternatives || []).map((a) => String(a || '').trim()).filter(Boolean);
    if (!alts.length) return { status: 'silence', heard: '' };
    const heard = alts[0];
    const targetForms = formsOf(target, lexicon);
    const targetLoose = loose(target);

    // 1. Exact word (or a word that sounds exactly the same) in any of the guesses.
    for (const alt of alts) {
      const l = loose(alt);
      if (targetForms.includes(l)) return { status: 'match', heard, matchedAlt: alt, viaHomophone: l !== targetLoose };
    }
    // 2. Heard a minimal-pair partner (e.g. "son" instead of "sans") in the TOP guess.
    const top = loose(heard);
    for (const c of confusables || []) {
      if (formsOf(c, lexicon).includes(top)) return { status: 'confused', heard, confusedWith: c };
    }
    // 3. Word-by-word: whole target found inside a guess (extra words around it are OK).
    const targetTokens = normalize(target).split(' ');
    let best = { matched: 0, missing: targetTokens, alt: heard };
    for (const alt of alts) {
      const r = tokenMatchCount(targetTokens, loose(alt).split(' '), lexicon);
      if (r.matched > best.matched) best = Object.assign(r, { alt });
    }
    if (best.matched === targetTokens.length) return { status: 'match', heard, matchedAlt: best.alt, viaHomophone: false, extraWords: true };
    if (targetTokens.length > 1 && best.matched / targetTokens.length >= 0.5) return { status: 'partial', heard, matchedAlt: best.alt, missing: best.missing };
    // 4. Confusable anywhere in the guesses.
    for (const alt of alts) {
      for (const c of confusables || []) {
        if (formsOf(c, lexicon).includes(loose(alt))) return { status: 'confused', heard, confusedWith: c };
      }
    }
    return { status: 'nomatch', heard };
  }

  // ------------------------------------------------------------------
  // Browser capabilities
  // ------------------------------------------------------------------
  function capabilities() {
    if (typeof window === 'undefined') return {};
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    return {
      secure: window.isSecureContext,
      mic: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
      recorder: typeof window.MediaRecorder !== 'undefined',
      recognition: !!SR
    };
  }

  // ------------------------------------------------------------------
  // One recording attempt: record audio + (if available) recognise speech
  // ------------------------------------------------------------------
  function createAttempt(opts) {
    const onState = opts.onState || function () {};
    const maxMs = opts.maxMs || 6000;
    const caps = capabilities();
    let stream = null, recorder = null, rec = null, timer = null, stopped = false;
    const chunks = [];
    const alternatives = [];
    let recError = null;
    let forceFinish = null;

    const result = new Promise((resolve) => {
      let recorderDone = !caps.recorder, recognitionDone = true, audioUrl = null;
      const finish = () => {
        if (!(recorderDone && recognitionDone)) return;
        clearTimeout(timer);
        if (stream) stream.getTracks().forEach((t) => t.stop());
        resolve({ audioUrl, alternatives, recError, usedRecognition: caps.recognition && !opts.skipRecognition });
      };
      // Used by stop(): never let a silent browser API leave the learner waiting forever.
      forceFinish = () => { recorderDone = true; recognitionDone = true; finish(); };

      (async () => {
        if (!caps.secure) return resolve({ fatal: 'insecure' });
        if (!caps.mic) return resolve({ fatal: 'nomedia' });
        onState('requesting');
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
        } catch (e) {
          const name = e && e.name;
          if (name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError') return resolve({ fatal: 'denied' });
          if (name === 'NotFoundError' || name === 'OverconstrainedError' || name === 'DevicesNotFoundError') return resolve({ fatal: 'nomic' });
          if (name === 'NotReadableError' || name === 'TrackStartError') return resolve({ fatal: 'busy' });
          return resolve({ fatal: 'unknown', detail: String(e && e.message) });
        }
        if (stopped) { stream.getTracks().forEach((t) => t.stop()); return resolve({ fatal: 'cancelled' }); }

        // --- Recording for playback ---
        if (caps.recorder) {
          try {
            recorder = new MediaRecorder(stream);
            recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size) chunks.push(ev.data); };
            recorder.onstop = () => {
              if (chunks.length) audioUrl = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }));
              recorderDone = true; finish();
            };
            recorder.start();
          } catch (e) { recorderDone = true; }
        }

        // --- Speech recognition (word level) ---
        if (caps.recognition && !opts.skipRecognition) {
          const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
          try {
            rec = new SR();
            rec.lang = 'fr-FR';
            rec.interimResults = false;
            rec.continuous = false;
            rec.maxAlternatives = 5;
            recognitionDone = false;
            rec.onresult = (ev) => {
              for (let i = ev.resultIndex; i < ev.results.length; i++) {
                const r = ev.results[i];
                for (let a = 0; a < r.length; a++) alternatives.push(r[a].transcript);
              }
            };
            rec.onerror = (ev) => { recError = ev.error; };
            rec.onend = () => {
              recognitionDone = true;
              // Recognition decides the end of speech by itself – stop recording too.
              if (recorder && recorder.state === 'recording') recorder.stop(); else finish();
            };
            rec.start();
          } catch (e) { recError = 'start-failed'; recognitionDone = true; }
        }
        onState('recording');
        timer = setTimeout(stop, maxMs);
      })();
    });

    function stop() {
      if (stopped) return;
      stopped = true;
      onState('processing');
      try { if (rec) rec.stop(); } catch (e) { /* already stopped */ }
      try { if (recorder && recorder.state === 'recording') recorder.stop(); } catch (e) { /* ignore */ }
      if (!recorder && !rec && forceFinish) forceFinish();
      setTimeout(() => { if (forceFinish) forceFinish(); }, 5000);
    }

    return { result, stop };
  }

  const API = { normalize, loose, evaluate, capabilities, createAttempt };
  root.SM_speech = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
