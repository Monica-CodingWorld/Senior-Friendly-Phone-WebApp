// scan.js

window.onbeforeunload = () => window.speechSynthesis.cancel();

let voiceText = "";

window.onload = () => {
    startCamera();

    voiceText = t("qrAlign");
    voiceSpeak("t:qrAlign", { force: true });

    setTimeout(simulateDetection, 3000);
};

function startCamera() {
    const video = document.getElementById("cameraFeed");

    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => (video.srcObject = stream))
        .catch(() => {
            document.getElementById("scanStatus").innerText = t("cameraDenied");
            voiceSpeak("Camera access denied.", { force: true });
        });
}

function simulateDetection() {
    document.getElementById("scanTitle").innerText = t("qrDetected");
    document.getElementById("scanStatus").innerText =
        `${t("merchant")}: Ganesh Kirana Store`;

    voiceSpeak(`${t("qrDetected")}. ${t("merchant")}: Ganesh Kirana Store. ${t("enterAmount")}.`, { force: true });

    setTimeout(() => {
        window.location.href = "upi.html?next=amount";
    }, 2000);
}

function goBack() {
    window.location.href = "upi.html";
}

function repeatVoice() {
    voiceSpeak(voiceText, { force: true });
}
