/* voice.js
   - Global voice engine with female preference
   - voiceSpeak(inputKeyOrText, {force=false})
     - If input is "t:KEY" it will use t(KEY) translation (recommended)
     - Prevents immediate repeated speaking of identical text
   - toggleVoice() stores preference in localStorage
   - speak language selection: hi-IN, mr-IN, en-US (favours female voice)
*/

let voiceEnabled = (localStorage.getItem("voiceEnabled") === "false") ? false : true;
let _lastSpoken = { text: null, time: 0 };
let _voices = [];
let _preferredGender = "female"; // user chose female
let _voiceLoadPromise = null;

// Load voices, return promise
function loadVoices() {
  if (_voiceLoadPromise) return _voiceLoadPromise;
  _voiceLoadPromise = new Promise((resolve) => {
    function setVoices() {
      _voices = speechSynthesis.getVoices() || [];
      resolve(_voices);
    }
    setVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = setVoices;
    }
    // fallback timeout
    setTimeout(() => { _voices = speechSynthesis.getVoices() || []; resolve(_voices); }, 800);
  });
  return _voiceLoadPromise;
}

// pick voice by language and female preference; fallback to any match
function pickVoiceForLang(langCode) {
  // ensure voices are loaded
  const voices = _voices || [];
  const langPrefix = (langCode === 'hi') ? 'hi' : (langCode === 'mr') ? 'mr' : 'en';
  // heuristics to match female: name includes 'Female' or 'female' or common female names
  const femaleKeywords = ['female','frau','woman','zira','arya','samantha','zira','kanya','voice']; // broad
  let candidates = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(langPrefix));
  // prefer female-sounding names
  let female = candidates.find(v => femaleKeywords.some(k => v.name.toLowerCase().includes(k)));
  if (female) return female;
  if (candidates.length) return candidates[0];
  // fallback: any voice matching 'en' or first voice
  let fallback = voices.find(v => v.lang && v.lang.startsWith('en')) || voices[0];
  return fallback || null;
}

// voiceSpeak: input may be "t:KEY" or raw text
async function voiceSpeak(input, options = {}) {
  if (!voiceEnabled) return;
  await loadVoices();
  let text = input;
  if (typeof input === 'string' && input.startsWith('t:')) {
    // translation key
    const key = input.slice(2);
    text = (typeof t === 'function') ? t(key) : key;
  } else if (typeof input === 'function') {
    text = input(); // allow lazy builder
  }
  if (!text) return;

  // Debounce: don't repeat same text within 2500ms unless forced
  const now = Date.now();
  if (!options.force && _lastSpoken.text === text && (now - _lastSpoken.time) < 2500) {
    return;
  }

  // cancel previous
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);

  // set utterance voice based on app language and female pref
  const lang = (typeof getAppLanguage === 'function') ? getAppLanguage() : (localStorage.getItem('appLanguage') || 'en');
  const voice = pickVoiceForLang(lang);
  if (voice) {
    utter.voice = voice;
    // set utter.lang to exact voice.lang if available
    utter.lang = voice.lang || (lang === 'hi' ? 'hi-IN' : (lang === 'mr' ? 'mr-IN' : 'en-US'));
  } else {
    utter.lang = (lang === 'hi' ? 'hi-IN' : (lang === 'mr' ? 'mr-IN' : 'en-US'));
  }

  // Natural pitch & rate suitable for senior listeners
  utter.rate = 0.95;
  utter.pitch = 1.0;
  try {
    window.speechSynthesis.speak(utter);
    _lastSpoken = { text, time: now };
  } catch (e) {
    console.warn("TTS speak failed:", e);
  }
}

// toggle voice
function toggleVoice() {
  voiceEnabled = !voiceEnabled;
  localStorage.setItem("voiceEnabled", voiceEnabled ? "true" : "false");
  if (!voiceEnabled) window.speechSynthesis.cancel();
}

// stop voice immediately
function stopVoice() {
  window.speechSynthesis.cancel();
}

// ensure voice stops on navigation
window.addEventListener("beforeunload", () => { stopVoice(); });
