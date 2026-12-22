/*
 * Sound Mechanics – audio playback
 * --------------------------------
 * Model pronunciations come from one of two sources:
 *   1. A recorded file, if the lexicon entry has  audio: '/path/file.mp3'
 *      (this is where real Lingotran recordings, like /Lingotran_Media/Audio/...,
 *      can be plugged in later – no other code changes needed).
 *   2. Otherwise the browser's built-in French text-to-speech voice (Web Speech API).
 * The text spoken is ALWAYS exactly the displayed word, so audio matches the screen.
 */
(function (root) {
  const synth = root.speechSynthesis;
  let frenchVoice = null;
  let voicesLoaded = false;
  let currentAudio = null;
  const listeners = [];

  // Preferred voices, best first. Names differ per browser / operating system.
  const PREFERRED = [/Denise.*Natural/i, /Henri.*Natural/i, /Vivienne.*Natural/i, /Google.*fran/i,
    /Microsoft.*(Denise|Henri|Julie|Paul|Hortense)/i, /Am[ée]lie/i, /Thomas/i, /Audrey/i];

  function pickVoice() {
    if (!synth) return;
    const voices = synth.getVoices();
    if (!voices.length) return;
    voicesLoaded = true;
    const fr = voices.filter((v) => /^fr[-_]FR/i.test(v.lang));
    const anyFr = fr.length ? fr : voices.filter((v) => /^fr/i.test(v.lang));
    frenchVoice = null;
    for (const re of PREFERRED) {
      const v = anyFr.find((x) => re.test(x.name));
      if (v) { frenchVoice = v; break; }
    }
    if (!frenchVoice) frenchVoice = anyFr[0] || null;
    listeners.forEach((fn) => fn(status()));
  }

  if (synth) {
    pickVoice();
    // If the browser reports no voices at all after 3 s, stop saying "loading".
    setTimeout(() => { if (!voicesLoaded) { voicesLoaded = true; listeners.forEach((fn) => fn(status())); } }, 3000);
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', pickVoice);
    else synth.onvoiceschanged = pickVoice;
  }

  function status() {
    return {
      ttsSupported: !!synth,
      voicesLoaded,
      hasFrenchVoice: !!frenchVoice,
      voiceName: frenchVoice ? frenchVoice.name : null
    };
  }

  function stop() {
    if (synth) synth.cancel();
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  }

  /** Speak a French word or phrase. Resolves when playback ends. */
  function speak(text, opts) {
    opts = opts || {};
    const lex = root.SM_LEXICON && root.SM_LEXICON[text];
    stop();
    if (lex && lex.audio) return playUrl(lex.audio, opts.rate || 1);
    return new Promise((resolve, reject) => {
      if (!synth) return reject(new Error('tts-unsupported'));
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'fr-FR';
      if (frenchVoice) u.voice = frenchVoice;
      u.rate = opts.rate || 0.9;
      u.pitch = 1;
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };
      u.onend = finish;
      u.onerror = (e) => { if (e.error === 'interrupted' || e.error === 'canceled') finish(); else { done = true; reject(new Error(e.error || 'tts-error')); } };
      synth.speak(u);
      // Safety net: some browsers never fire onend.
      setTimeout(finish, 1500 + text.length * 220);
    });
  }

  function playUrl(url, rate) {
    stop();
    return new Promise((resolve, reject) => {
      const a = new Audio(url);
      a.playbackRate = rate || 1;
      currentAudio = a;
      a.onended = () => resolve();
      a.onerror = () => reject(new Error('audio-file-error'));
      a.play().catch(reject);
    });
  }

  root.SM_audio = {
    speak, playUrl, stop, status,
    onStatus: (fn) => { listeners.push(fn); fn(status()); }
  };
})(window);
