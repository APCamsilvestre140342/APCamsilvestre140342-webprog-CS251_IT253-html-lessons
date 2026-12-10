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

function filterPhotos(category, button) {
  let buttons = document.querySelectorAll(".filter");
  buttons.forEach(function (b) {
    b.classList.remove("active");
  });
  button.classList.add("active");

  let photos = document.querySelectorAll(".photo");
  photos.forEach(function (photo) {
    if (category === "all" || photo.getAttribute("data-cat") === category) {
      photo.classList.remove("hide");
    } else {
      photo.classList.add("hide");
    }
  });

  let rows = document.querySelectorAll("#gallery tr");
  rows.forEach(function (row) {
    let shown = row.querySelectorAll(".photo:not(.hide)");
    if (shown.length === 0) {
      row.classList.add("hide");
    } else {
      row.classList.remove("hide");
    }
  });
}
