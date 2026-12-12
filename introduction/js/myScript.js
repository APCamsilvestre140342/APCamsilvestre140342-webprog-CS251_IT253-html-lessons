function myFunction() {
  let demo = document.getElementById("demo");

  if (demo.innerHTML === "Click the button to see a message from me.") {
    demo.innerHTML = "Thank you for visiting my website! Have a nice day :)";
  } else {
    demo.innerHTML = "Click the button to see a message from me.";
  }
}

function showClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();

  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  document.getElementById("clock").innerHTML = hours + ":" + minutes;
}

setInterval(showClock, 1000);

function playPause() {
  let song = document.getElementById("song");
  let playBtn = document.getElementById("playBtn");
  let record = document.getElementById("record");

  if (song.paused) {
    song.play();
    playBtn.innerHTML = "⏸";
    playBtn.title = "Pause";
    record.classList.add("spinning");
  } else {
    song.pause();
    playBtn.innerHTML = "▶";
    playBtn.title = "Play";
    record.classList.remove("spinning");
  }
}

function backSong() {
  let song = document.getElementById("song");
  song.currentTime = song.currentTime - 10;
}

function forwardSong() {
  let song = document.getElementById("song");
  song.currentTime = song.currentTime + 10;
}

function songEnded() {
  document.getElementById("playBtn").innerHTML = "▶";
  document.getElementById("playBtn").title = "Play";
  document.getElementById("record").classList.remove("spinning");
}
