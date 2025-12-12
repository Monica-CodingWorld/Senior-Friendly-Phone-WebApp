/* language.js
   - Central translations (EN / HI / MR)
   - applyLanguage() updates all [data-i18n] elements on the page
   - t(key) returns translated string for JS templates
   - helpers to set/get appLanguage in localStorage
*/

const translations = {
  en: {
    // Home / global
    call: "Call",
    whatsapp: "WhatsApp",
    youtube: "YouTube",
    camera: "Camera",
    settings: "Settings",
    upi: "UPI Trainer",
    backBtn: "Back",
    next: "Next",
    cancel: "Cancel",

    // Camera
    cameraPageTitle: "Camera",
    photoMode: "Photo",
    videoMode: "Video",
    photoCaptured: "Photo captured",
    recordingStarted: "Recording started",
    recordingStopped: "Recording stopped",

    // Settings
    settingsTitle: "Settings",
    language: "Language",
    theme: "Theme",
    fontSize: "Font Size",
    fontSmall: "Small",
    fontMedium: "Medium",
    fontLarge: "Large",
    brightness: "Brightness",
    wifi: "Wi-Fi",
    bluetooth: "Bluetooth",
    light: "Light",
    dark: "Dark",

    // UPI
    upiTrainer: "UPI Trainer",
    scanPay: "Scan & Pay",
    sendMoney: "Send Money",
    selectContact: "Select Contact",
    enterAmount: "Enter Amount",
    enterPin: "Enter UPI PIN",
    paymentSuccess: "Payment successful",
    paymentFailed: "Payment failed",
    merchant: "Merchant",
    qrAlign: "Align the QR code inside the box",
    qrDetected: "QR detected",
    invalidQR: "Invalid QR code",
    chooseStart: "Choose Scan & Pay or Send Money to begin.",

    // YouTube / media
    playing: "Playing",
    by: "by"
  },

  hi: {
    call: "कॉल",
    whatsapp: "व्हाट्सऐप",
    youtube: "यूट्यूब",
    camera: "कैमरा",
    settings: "सेटिंग्स",
    upi: "यूपीआई ट्रेनर",
    backBtn: "वापस",
    next: "आगे",
    cancel: "रद्द करें",

    cameraPageTitle: "कैमरा",
    photoMode: "फ़ोटो",
    videoMode: "वीडियो",
    photoCaptured: "फोटो ले ली गई",
    recordingStarted: "रिकॉर्डिंग शुरू हुई",
    recordingStopped: "रिकॉर्डिंग बंद और सहेजी गई",

    settingsTitle: "सेटिंग्स",
    language: "भाषा",
    theme: "थीम",
    fontSize: "फ़ॉन्ट आकार",
    fontSmall: "छोटा",
    fontMedium: "मध्यम",
    fontLarge: "बड़ा",
    brightness: "चमक",
    wifi: "वाई-फाई",
    bluetooth: "ब्लूटूथ",
    light: "लाइट",
    dark: "डार्क",

    upiTrainer: "यूपीआई प्रशिक्षण",
    scanPay: "स्कैन करें और भुगतान करें",
    sendMoney: "पैसे भेजें",
    selectContact: "संपर्क चुनें",
    enterAmount: "राशि दर्ज करें",
    enterPin: "यूपीआई पिन दर्ज करें",
    paymentSuccess: "भुगतान सफल",
    paymentFailed: "भुगतान विफल",
    merchant: "व्यापारी",
    qrAlign: "क्यूआर कोड को बॉक्स के अंदर रखें",
    qrDetected: "क्यूआर मिला",
    invalidQR: "अमान्य क्यूआर कोड",
    chooseStart: "शुरू करने के लिए स्कैन करें या पैसे भेजें चुनें।",

    playing: "चल रहा है",
    by: "के द्वारा"
  },

  mr: {
    call: "कॉल",
    whatsapp: "व्हॉट्सअॅप",
    youtube: "यूट्यूब",
    camera: "कॅमेरा",
    settings: "सेटिंग्ज",
    upi: "यूपीआय ट्रेनर",
    backBtn: "मागे",
    next: "पुढे",
    cancel: "रद्द करा",

    cameraPageTitle: "कॅमेरा",
    photoMode: "फोटो",
    videoMode: "व्हिडिओ",
    photoCaptured: "फोटो घेतली",
    recordingStarted: "रेकॉर्डिंग सुरू झाली",
    recordingStopped: "रेकॉर्डिंग थांबवली आणि जतन केली",

    settingsTitle: "सेटिंग्ज",
    language: "भाषा",
    theme: "थीम",
    fontSize: "फॉन्ट आकार",
    fontSmall: "लहान",
    fontMedium: "मध्यम",
    fontLarge: "मोठा",
    brightness: "प्रकाश",
    wifi: "वाय-फाय",
    bluetooth: "ब्लूटूथ",
    light: "लाईट",
    dark: "डार्क",

    upiTrainer: "यूपीआय प्रशिक्षण",
    scanPay: "स्कॅन करा आणि भरा",
    sendMoney: "पैसे पाठवा",
    selectContact: "संपर्क निवडा",
    enterAmount: "रक्कम टाका",
    enterPin: "यूपीआय पिन टाका",
    paymentSuccess: "पेमेंट यशस्वी",
    paymentFailed: "पेमेंट अयशस्वी",
    merchant: "व्यापारी",
    qrAlign: "क्यूआर कोड बॉक्सच्या आत ठेवा",
    qrDetected: "क्यूआर सापडला",
    invalidQR: "अवैध क्यूआर कोड",
    chooseStart: "सुरू करण्यासाठी स्कॅन करा किंवा पैसे पाठवा निवडा.",

    playing: "चालू आहे",
    by: "यांनी"
  }
};

/* get/set language */
function getAppLanguage() {
  return localStorage.getItem("appLanguage") || "en";
}
function setAppLanguage(lang) {
  localStorage.setItem("appLanguage", lang);
  applyLanguage();
}

/* applyLanguage: translates all elements with data-i18n */
function applyLanguage() {
  const lang = getAppLanguage();
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    const text = translations[lang] && translations[lang][key] ? translations[lang][key] : key;
    el.innerText = text;
  });

  // Keep language selects in-sync if present
  const selects = document.querySelectorAll("select[data-sync-language]");
  selects.forEach(s => s.value = lang);
}

/* t(key) — helper for JS templates */
function t(key) {
  const lang = getAppLanguage();
  return translations[lang] && translations[lang][key] ? translations[lang][key] : key;
}

/* apply language on DOM ready */
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage();
});


