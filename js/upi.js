// upi.js
let currentStep = 0;

// Stop voice when switching pages
window.onbeforeunload = () => window.speechSynthesis.cancel();

window.onload = () => {
    const param = new URLSearchParams(window.location.search).get("next");

    if (param === "amount") enterAmount();
    else if (param === "contact") showContactList();
    else showHome();
};

// ---- add this near the top of upi.js ----
/**
 * getText(key) compatibility helper
 * - If you already have t(key) for translation, use that.
 * - Otherwise fall back to translations in local storage or return the key.
 */
function getText(key) {
  // prefer an existing translation function t()
  if (typeof t === "function") return t(key);

  // try translations object (common structure used earlier)
  try {
    const lang = localStorage.getItem("appLanguage") || "en";
    if (typeof translations === "object" && translations[lang]) {
      return translations[lang][key] || key;
    }
  } catch (e) {
    // ignore and fallback
  }

  // fallback: return key (so UI still shows something)
  return key;
}


// Use global voice engine
function speakUPI(keyOrText) {
    voiceSpeak(keyOrText, { force: true });
}

// Repeat voice button
function repeatVoice() {
    if (currentStep === 1) speakUPI("t:chooseStart");
    if (currentStep === 2) speakUPI("t:qrAlign");
    if (currentStep === 3) speakUPI("t:enterAmount");
    if (currentStep === 4) speakUPI("t:enterPin");
    if (currentStep === 99) speakUPI("t:paymentSuccess");
}

/******** HOME ********/
function showHome() {
    currentStep = 1;

    document.getElementById("screenArea").innerHTML = `
        <div class="upi-card">
            <h1>${getText("upiTrainer")}</h1>

            <button class="upi-btn" onclick="scanQR()">${getText("scanPay")}</button>
            <button class="upi-btn" onclick="sendMoney()">${getText("sendMoney")}</button>
        </div>
    `;

    speakUPI("t:chooseStart");
}

function scanQR() {
    window.location.href = "scan.html";
}

function sendMoney() {
    window.location.href = "upi.html?next=contact";
}

/******** CONTACT LIST ********/
function showContactList() {
    currentStep = 10;

    document.getElementById("screenArea").innerHTML = `
        <div class="upi-card">
            <h2>${t("selectContact")}</h2>

            <div class="contact-card" onclick="selectContact('Ramesh')">
                <img src="assets/contact.png" height = 100>
                <p>Ramesh</p>
            </div>

            <div class="contact-card" onclick="selectContact('Sita')">
                <img src="assets/contact.png" height = 100>
                <p>Sita</p>
            </div>

            <div class="contact-card" onclick="selectContact('Rahul')">
                <img src="assets/contact.png" height = 100>
                <p>Rahul</p>
            </div>

            <button class="upi-btn back-btn-small" onclick="showHome()">⬅ ${t("back")}</button>
        </div>
    `;

    speakUPI("t:selectContact");
}

function selectContact(name) {
    localStorage.setItem("upiReceiver", name);
    enterAmount();
}

/******** AMOUNT ********/
function enterAmount() {
    currentStep = 3;

    document.getElementById("screenArea").innerHTML = `
        <div class="upi-card">
            <h2>${t("enterAmount")}</h2>

            <input type="number" id="amountField" class="upi-input">

            <button class="upi-btn" onclick="confirmAmount()">${t("next")}</button>
        </div>
    `;

    speakUPI("t:enterAmount");
}

function confirmAmount() {
    const amount = document.getElementById("amountField").value;

    if (!amount || amount <= 0) {
        speakUPI("Please enter a valid amount.");
        return;
    }

    enterPin();
}

/******** PIN ********/
function enterPin() {
    currentStep = 4;

    document.getElementById("screenArea").innerHTML = `
        <div class="upi-card">
            <h2>${t("enterPin")}</h2>

            <input type="password" id="pinField" maxlength="6" class="upi-input">

            <p id="pinError" class="pin-error"></p>

            <button class="upi-btn" onclick="paymentSuccess()">${t("pay")}</button>
        </div>
    `;

    speakUPI("t:enterPin");
}

function paymentSuccess() {
    const pin = document.getElementById("pinField").value;

    if (pin !== "123456") {
        const card = document.querySelector(".upi-card");
        card.classList.add("shake");
        document.getElementById("pinError").innerText = t("wrongPin");
        speakUPI("Incorrect PIN. Try again.");

        setTimeout(() => card.classList.remove("shake"), 800);
        return;
    }

    showSuccess();
}

/******** SUCCESS ********/
function showSuccess() {
    currentStep = 99;

    document.getElementById("screenArea").innerHTML = `
        <div class="upi-card success">
            <div class="success-tick">✓</div>
            <h1>${t("paymentSuccess")}</h1>

            <button class="upi-btn" onclick="showHome()">${t("home")}</button>
        </div>
    `;

    const audio = new Audio("assets/sounds/success.mp3");
    audio.play();

    speakUPI("t:paymentSuccess");
}
