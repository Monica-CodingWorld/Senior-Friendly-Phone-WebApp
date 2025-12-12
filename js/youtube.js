/* youtube.js
   - Loads playlist
   - Opens player
   - Announces song name + artist
*/

const YT_SONGS = [
    {
        title: "Lag Ja Gale",
        artist: "Lata Mangeshkar",
        videoId: "y2fgw1Oqz28",
        thumbnail: "LagJaGale.png"
    },
    {
        title: "Pal Pal Dil Ke Paas",
        artist: "Kishore Kumar",
        videoId: "AMuRRXCuy-4",
        thumbnail: "PalPal.png"
    },
    {
        title: "Chura Liya Hai Tumne",
        artist: "Asha Bhosle",
        videoId: "XuCp0r3vhPQ",
        thumbnail: "ChuraLiyaHai.png"
    }
];

function initYouTube() {
    voiceSpeak("YouTube is opening.");

    const container = document.getElementById("ytPlaylist");
    container.innerHTML = "";

    YT_SONGS.forEach(song => {
        container.innerHTML += `
            <div class="yt-video" onclick="playSong('${song.videoId}', '${song.title}', '${song.artist}')">
                <img src="assets/thumbnails/${song.thumbnail}">
                <p>${song.title} - ${song.artist}</p>
            </div>
        `;
    });
}

function playSong(videoId, title, artist) {

    announcePlaying(title, artist);

    // USE CORRECT YOUTUBE LINK
    const url = `https://www.youtube.com/watch?v=${videoId}`;

    // Open in new tab
    playVideo(url);
}

window.onload = function () {
    const lang = localStorage.getItem("appLanguage") || "en";
    const t = ytTranslations[lang];

    document.getElementById("yt-title").innerText = t.title;
    document.getElementById("yt-playlist-title").innerText = t.playlist;

    document.getElementById("song1-title").innerText = t.songs[0];
    document.getElementById("song2-title").innerText = t.songs[1];
    document.getElementById("song3-title").innerText = t.songs[2];

    document.getElementById("yt-back-home").innerText = "⬅ " + t.home;
};

// Opens video in YouTube (works 100%)
function playVideo(url) {
    window.open(url, "_blank"); 
}
