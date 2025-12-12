let videoStream = null;
let mediaRecorder = null;
let recordedChunks = [];

let firstInteractionDone = false;

// Wait for first click/tap → allows speech
function enableVoiceAfterClick() {
    if (firstInteractionDone) return;
    firstInteractionDone = true;
    voiceSpeak("Camera opened. You can take a photo or record a video.");
}

function initCameraPage() {
    startCamera();

    // Browser requires user interaction before speech
    document.body.addEventListener("click", enableVoiceAfterClick, { once: true });
    document.body.addEventListener("touchstart", enableVoiceAfterClick, { once: true });
}

// Start camera
function startCamera() {
    const video = document.getElementById("cameraView");

    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
            videoStream = stream;
            video.srcObject = stream;

            // Speak after stream becomes active
            setTimeout(() => {
                voiceSpeak("Camera is ready.");
            }, 700);
        })
        .catch(() => {
            alert("Enable camera permission.");
            voiceSpeak("Camera access denied.");
        });
}

// ---------------- PHOTO ---------------- //

function takePhoto() {
    const video = document.getElementById("cameraView");
    const canvas = document.getElementById("cameraOutput");
    const download = document.getElementById("downloadLink");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const photoURL = canvas.toDataURL("image/png");
    download.href = photoURL;
    download.style.display = "inline-block";

    voiceSpeak("Photo captured successfully.");
}

// ---------------- VIDEO ---------------- //

function startRecording() {
    recordedChunks = [];

    mediaRecorder = new MediaRecorder(videoStream);

    mediaRecorder.ondataavailable = function (event) {
        if (event.data.size > 0) recordedChunks.push(event.data);
    };

    mediaRecorder.onstop = saveVideo;

    mediaRecorder.start();
    voiceSpeak("Video recording started.");

    document.getElementById("recordBtn").style.display = "none";
    document.getElementById("stopBtn").style.display = "inline-block";
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
        voiceSpeak("Video recording stopped.");
    }

    document.getElementById("recordBtn").style.display = "inline-block";
    document.getElementById("stopBtn").style.display = "none";
}

function saveVideo() {
    const blob = new Blob(recordedChunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);

    const download = document.getElementById("downloadVideo");
    download.href = url;
    download.style.display = "inline-block";

    voiceSpeak("Video saved successfully.");
}
