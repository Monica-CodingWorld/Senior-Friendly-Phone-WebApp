let dialNumber = "";

function initDialer() {
    voiceSpeak("Dialer opened.");
    applyLanguage();
}

function pressNum(n) {
    dialNumber += n;
    document.getElementById("display").innerText = dialNumber;
    voiceSpeak(n);
}

function makeCall() {
    if (dialNumber.length === 0) {
        voiceSpeak("Please enter a number first.");
        return;
    }
    voiceSpeak("Calling " + dialNumber);
    alert("Calling " + dialNumber);
}

function quickCall(name, number) {
    dialNumber = number;
    document.getElementById("display").innerText = number;
    voiceSpeak("Calling " + name);
    alert("Calling " + name);
}

