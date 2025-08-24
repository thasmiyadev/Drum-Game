
//////// output came but chatgpts output  ////////

const soundMap = {
    w: "sounds/crash.mp3",
    a: "sounds/kick-bass.mp3",
    s: "sounds/snare.mp3",
    d: "sounds/tom-1.mp3",
    j: "sounds/tom-2.mp3",
    k: "sounds/tom-3.mp3",
    l: "sounds/tom-4.mp3"
  };

  const drumButtons = document.querySelectorAll(".drum");

  // Button click
  drumButtons.forEach(button => {
    button.addEventListener("click", function () {
      const key = this.innerHTML;
      playSound(key);
      animateButton(key);
    });
  });

  // Keyboard key press
  document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    if (soundMap[key]) {
      playSound(key);
      animateButton(key);
    }
  });

  function playSound(key) {
    const audio = new Audio(soundMap[key]);
    audio.play();
  }

  function animateButton(key) {
    const button = document.querySelector("." + key);
    if (button) {
      button.classList.add("pressed");
      setTimeout(() => {
        button.classList.remove("pressed");
      }, 100);
    }
  }











///////  sirs ooutput   //////
// function playw() {
//   var aud=new Audio("./sounds/crash.mp3");
//   aud.play();
// }

// function playa() {
//   var aud=new Audio("./sounds/kick-bass.mp3");
//   aud.play();
// }

// function plays() {
//   var aud=new Audio("./sounds/snare.mp3");
//   aud.play();
// }

// function playd() {
//   var aud=new Audio("./sounds/tom-1.mp3");
//   aud.play();
// }

// function playj() {
//   var aud=new Audio("./sounds/tom-2.mp3");
//   aud.play();
// }

// function playk() {
//   var aud=new Audio("./sounds/tom-3.mp3");
//   aud.play();
// }

// function playl() {
//   var aud=new Audio("./sounds/tom-4.mp3");
//   aud.play();
// }

// // document.querySelector(".w").classList.add("pressed");

