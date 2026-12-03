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
