const audio = document.getElementById("audio");
const lyricsContainer = document.getElementById("lyrics");

let lyrics = [];

// Load lyrics
fetch("lyrics.json")
  .then(res => res.json())
  .then(data => {
    lyrics = data;
    renderLyrics();
  });

function renderLyrics() {
  lyricsContainer.innerHTML = "";

  lyrics.forEach((line, lineIndex) => {
    const lineEl = document.createElement("div");
    lineEl.classList.add("line");
    lineEl.dataset.index = lineIndex;

    line.words.forEach(word => {
      const span = document.createElement("span");
      span.classList.add("word");
      span.textContent = word.text;
      span.dataset.time = word.time;
      lineEl.appendChild(span);
    });

    lyricsContainer.appendChild(lineEl);
  });
}

// Sync loop
audio.addEventListener("timeupdate", () => {
  const currentTime = audio.currentTime;

  document.querySelectorAll(".line").forEach((lineEl, i) => {
    const lineData = lyrics[i];

    if (
      currentTime >= lineData.lineTime &&
      (!lyrics[i + 1] || currentTime < lyrics[i + 1].lineTime)
    ) {
      lineEl.classList.add("active");
    } else {
      lineEl.classList.remove("active");
    }

    lineEl.querySelectorAll(".word").forEach(wordEl => {
      const wordTime = parseFloat(wordEl.dataset.time);
      wordEl.classList.toggle("active", currentTime >= wordTime);
    });
  });
});
