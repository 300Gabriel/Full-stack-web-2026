const form = document.querySelector("form");
const songDisplay = document.querySelector(".song-display");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const playlist = document.querySelector("select");
  const song = playlist.value;
  const url = `files/${song}.txt`;
  //fetch Api
  // (url)

  fetch(url)
    .then(function (res) {
      return res.text();
    })
    .then(function (text) {
      songDisplay.textContent = text;
    });
});
