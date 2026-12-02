const tracks = [
  {
    id: "1b4pDHikv9vOImTp5DgESJ",
    title: "Hablan Mal de Mi",
    artist: "Yandel",
    cover: "assets/hablan_mal_de_mi.jpg"
  },
  {
    id: "45J4avUb9Ni0bnETYaYFVJ",
    title: "Don't Be Dumb",
    artist: "A$AP Rocky",
    cover: "assets/dont_be_dumb.jpg"
  },
  {
    id: "1AXsHbdIYx2OyKmdOcIL5T",
    title: "Luther",
    artist: "Kendrick Lamar",
    cover: "assets/luther.jpg"
  }
];

function selectTrack(index) {
  const track = tracks[index];
  const heading = document.getElementById("now-playing-title");
  const container = document.getElementById("spotify-embed-container");

  if (heading) {
    heading.textContent = `Reproduciendo: ${track.title} - ${track.artist}`;
  }
  if (container) {
    container.innerHTML = `<iframe src="https://open.spotify.com/embed/track/${track.id}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
  }
}

function toggleFav(btn) {
  btn.classList.toggle("fav-active");
  btn.textContent = btn.classList.contains("fav-active") ? "Guardada" : "Favorita";
}

document.addEventListener("DOMContentLoaded", () => {
  selectTrack(0);
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(a => {
    if (a.getAttribute("href") === current) a.classList.add("active");
  });
});
