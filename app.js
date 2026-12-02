const tracks = [
  { title: "Solo Guapo y Cachondo", artist: "Yeyo", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Hablan Mal de Mi", artist: "Yandel", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Don't Be Dumb", artist: "A$AP Rocky", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { title: "Luther", artist: "Kendrick Lamar", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
];

const audio = new Audio();
let currentIdx = 0;

function playTrack(index) {
  currentIdx = index;
  const track = tracks[currentIdx];
  audio.src = track.src;
  audio.play();
  document.getElementById("track-title").textContent = track.title;
  document.getElementById("track-artist").textContent = track.artist;
  document.getElementById("play-pause").textContent = "❚❚";
}

function togglePlay() {
  if (!audio.src) { playTrack(0); return; }
  if (audio.paused) {
    audio.play();
    document.getElementById("play-pause").textContent = "❚❚";
  } else {
    audio.pause();
    document.getElementById("play-pause").textContent = "▶";
  }
}

audio.addEventListener("timeupdate", () => {
  const seek = document.getElementById("seek-bar");
  if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
});

document.addEventListener("DOMContentLoaded", () => {
  const seek = document.getElementById("seek-bar");
  if (seek) {
    seek.addEventListener("input", () => {
      if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
    });
  }
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(a => {
    if (a.getAttribute("href") === current) a.classList.add("active");
  });
});
