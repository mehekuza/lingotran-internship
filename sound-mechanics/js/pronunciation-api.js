/*
 * OPTIONAL – phoneme-level pronunciation scoring (switched OFF)
 * -------------------------------------------------------------
 * The demo does NOT score pronunciation sound-by-sound. The browser's speech
 * recognition only tells us which WORDS it heard (see js/speech.js).
 *
 * Real phoneme scoring needs a paid/keyed cloud service, for example:
 *   • Azure AI Speech – "Pronunciation Assessment" (supports fr-FR)
 *   • Speechace API
 * Those calls must go through a small backend server so the API key is never put
 * in the browser. This file is the single place where such a service would plug in.
 *
 * To add it later:
 *   1. Build a backend endpoint, e.g. POST /api/pronunciation  (audio + reference text)
 *      that calls the provider and returns { accuracy, phonemes:[{ipa, score}] }.
 *   2. Set ENABLED = true and ENDPOINT below.
 *   3. In app.js → startRecording(), after the recording is ready, call
 *      SM_pronunciationApi.assess(blob, word) and show the returned scores,
 *      clearly labelled with the provider's name.
 * Until then nothing in the app shows a pronunciation score.
 */
(function (root) {
  const ENABLED = false;
  const ENDPOINT = '/api/pronunciation';

  async function assess(audioBlob, referenceText) {
    if (!ENABLED) return { available: false, reason: 'Phoneme-level scoring is not connected in this demo.' };
    const form = new FormData();
    form.append('audio', audioBlob);
    form.append('text', referenceText);
    form.append('lang', 'fr-FR');
    const res = await fetch(ENDPOINT, { method: 'POST', body: form });
    if (!res.ok) throw new Error('Pronunciation service error ' + res.status);
    return Object.assign({ available: true }, await res.json());
  }

  root.SM_pronunciationApi = { enabled: ENABLED, assess };
})(window);
