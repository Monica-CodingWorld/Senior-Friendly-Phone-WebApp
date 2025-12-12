
document.addEventListener("DOMContentLoaded", () => {
    voiceSpeak("t:settingsTitle");
});

function changeLanguage() {
    let lang = document.getElementById("languageSelect").value;
    localStorage.setItem("appLanguage", lang);
    applyLanguage();
    voiceSpeak("Language changed"); // auto translated because t(key)
}

function changeTheme() {
    let theme = document.getElementById("themeSelect").value;
    document.body.classList.toggle("dark-theme", theme === "dark");
    localStorage.setItem("theme", theme);
    voiceSpeak(theme === "dark" ? "t:dark" : "t:light");
}

function changeFontSize() {
    const size = document.getElementById("fontSizeSelect").value;

    localStorage.setItem("fontSize", size);
    applyFontSize();

    voiceSpeak("Font size " + size);
}

function applyFontSize() {
    let size = localStorage.getItem("fontSize") || "medium";

    document.body.classList.remove("font-small", "font-medium", "font-large");
    document.body.classList.add("font-" + size);

    // update dropdown UI
    const fs = document.getElementById("fontSizeSelect");
    if (fs) fs.value = size;
}

// Run on page load
document.addEventListener("DOMContentLoaded", applyFontSize);

document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("brightnessSlider");
    const overlay = document.getElementById("brightnessOverlay");

    // Load saved brightness on page load
    const saved = localStorage.getItem("brightness");
    if (saved) {
        slider.value = saved;
        overlay.style.opacity = (100 - saved) / 100;
    }

    // Update brightness live
    slider.addEventListener("input", () => {
        let value = slider.value;
        overlay.style.opacity = (100 - value) / 100;

        localStorage.setItem("brightness", value);

        voiceSpeak("Brightness " + value + " percent");
    });
});


function loadSettings() {
    // Theme
    let savedTheme = localStorage.getItem("theme") || "light";
    document.getElementById("themeSelect").value = savedTheme;
    if (savedTheme === "dark") document.body.classList.add("dark-theme");

    // Font
    let savedFont = localStorage.getItem("fontSize") || "medium";
    document.getElementById("fontSelect").value = savedFont;
    changeFontSize();

    // Brightness
    let savedBrightness = localStorage.getItem("brightness") || 100;
    document.getElementById("brightnessSlider").value = savedBrightness;
    overlay.style.opacity = (100 - savedBrightness) / 100;

    // Language dropdown
    document.getElementById("languageSelect").value =
        localStorage.getItem("appLanguage") || "en";
}

function goBack() {
    window.location.href = "index.html";
}

loadSettings();
