/* app.js - global app controller
   - openApp(path, key, extraText) opens a new page after announcing context
   - goHome() returns to index
   - helpers to announce media playing, messaging, UPI events, etc.
*/

if (typeof voiceSpeak !== 'function') {
  console.warn("voiceSpeak() not loaded. Make sure js/voice.js loads before app.js");
}

// UI helper: short announcement then navigation
function openApp(path, i18nKey, announceExtra) {
  // announce first: use translation key
  const base = 't:' + i18nKey;
  const toSpeak = (announceExtra) ? () => `${t(i18nKey)}. ${announceExtra}` : base;
  voiceSpeak(toSpeak);
  // small delay allows voice to queue but navigation occurs quickly enough for UX
  setTimeout(() => {
    window.location.href = path;
  }, 350);
}

// go home helper
function goHome() {
  stopVoice(); // from voice.js
  window.location.href = 'index.html';
}

// wrapper helpers for common app events (use throughout other app files)
function announceAppOpen(i18nKey) {
  voiceSpeak('t:' + i18nKey);
}

// announce messaging someone
function announceMessaging(nameKeyOrString) {
  // If a translation key is provided as "t:key" or just pass raw string
  let text;
  if (typeof nameKeyOrString === 'string') {
    text = nameKeyOrString;
  } else {
    text = typeof nameKeyOrString === 'function' ? nameKeyOrString() : '';
  }
  // say "Messaging <name>" — use t('messaging') if you add it to translations; default:
  const prefix = t('messaging') || (getAppLanguage() === 'hi' ? 'मैसेजिंग' : (getAppLanguage() === 'mr' ? 'मेसेजिंग' : 'Messaging'));
  voiceSpeak(`${prefix} ${text}`);
}

// announce playing a song with artist
function announcePlaying(songName, artist) {
  // produces: "Playing <song> by <artist>" but localized
  const lang = getAppLanguage();
  const playingText = t('playing') || 'Playing';
  const byText = t('by') || 'by';
  voiceSpeak(`${playingText} ${songName} ${byText} ${artist}`);
}

// announce UPI events (helper)
function announceUPIEvent(eventKey, extraText) {
  // eventKey is translation key like 'paymentSuccess' or 'invalidQR'
  if (extraText) voiceSpeak(() => `${t(eventKey)}. ${extraText}`);
  else voiceSpeak('t:' + eventKey);
}

// ensure initial state show/hide: set voice UI state
document.addEventListener('DOMContentLoaded', () => {
  const vToggle = document.getElementById('voiceToggle');
  if (vToggle) {
    vToggle.style.opacity = (localStorage.getItem('voiceEnabled') === 'false') ? '0.5' : '1';
  }
});

