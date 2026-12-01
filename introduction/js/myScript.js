function myFunction() {
  let demo = document.getElementById("demo");

  if (demo.innerHTML === "Click the button to see a message from me.") {
    demo.innerHTML = "Thank you for visiting my website! Have a nice day :)";
  } else {
    demo.innerHTML = "Click the button to see a message from me.";
  }
}
