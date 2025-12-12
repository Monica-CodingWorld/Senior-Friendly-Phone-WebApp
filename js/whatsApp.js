/* whatsapp.js
   - Loads contact list
   - Opens chat
   - Sends message
   - Full voice navigation support
*/

const WA_CONTACTS = [
    { name: "Spouse", dp: "assets/dp/spouse.png" },
    { name: "Daughter/Son", dp: "assets/dp/sister.png" },
    { name: "Mom", dp: "assets/dp/mom.png" },
    { name: "Friend", dp: "assets/dp/friend.png" }
];

let currentWAContact = null;

function initWhatsApp() {
    // announce opening
    voiceSpeak("WhatsApp is opening.");

    const container = document.getElementById("waContactList");
    container.innerHTML = "";

    WA_CONTACTS.forEach(c => {
        container.innerHTML += `
            <div class="wa-contact" onclick="openWAChat('${c.name}', '${c.dp}')">
                <img src="${c.dp}">
                <p>${c.name}</p>
            </div>
        `;
    });
}

function openWAChat(name, dp) {
    currentWAContact = { name, dp };

    voiceSpeak(`Messaging ${name}.`);

    document.getElementById("waContactList").style.display = "none";
    document.getElementById("waChatArea").style.display = "block";

    document.getElementById("waChatImg").src = dp;
    document.getElementById("waChatName").innerText = name;

    document.getElementById("waMessages").innerHTML = "";
}

function sendWA() {
    const msg = document.getElementById("waMsg").value.trim();
    if (!msg) return;

    const box = document.getElementById("waMessages");
    box.innerHTML += `<div class="msg">${msg}</div>`;
    document.getElementById("waMsg").value = "";

    box.scrollTop = box.scrollHeight;

    voiceSpeak("Message sent.");
}

function backToWA() {
    // Return to contact list
    document.getElementById("waContactList").style.display = "grid";
    document.getElementById("waChatArea").style.display = "none";

    voiceSpeak("Back to contacts.");
}

/* -------------------------------
      VOICE TYPING FEATURE
-------------------------------- */
let recognizer = null;

function startVoiceTyping() {
    // Announce
    voiceSpeak("Listening.");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        voiceSpeak("Voice typing is not supported on this device.");
        alert("Voice typing not supported.");
        return;
    }

    recognizer = new SpeechRecognition();
    recognizer.lang = getAppLanguage() === "hi" ? "hi-IN" :
                      getAppLanguage() === "mr" ? "mr-IN" : "en-US";

    recognizer.interimResults = false;
    recognizer.maxAlternatives = 1;

    recognizer.start();

    recognizer.onresult = (e) => {
        const text = e.results[0][0].transcript;
        document.getElementById("waMsg").value = text;
        voiceSpeak("Message recorded.");
    };

    recognizer.onerror = (err) => {
        console.log(err);
        voiceSpeak("I couldn't hear you properly. Please try again.");
    };

    recognizer.onend = () => {
        // Do not speak here (prevents repetition)
    };
}

