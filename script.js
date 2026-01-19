console.log("JavaScript is connected!");

const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");

// Jump when space is pressed
document.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    jump();
  }
});

function jump() {
  if (!dino.classList.contains("jump")) {
    dino.classList.add("jump");

    setTimeout(() => {
      dino.classList.remove("jump");
    }, 500);
  }
}

// Collision detection
let isAlive = setInterval(() => {
  let dinoTop = parseInt(
    window.getComputedStyle(dino).getPropertyValue("bottom")
  );

  let cactusLeft = parseInt(
    window.getComputedStyle(cactus).getPropertyValue("right")
  );

  if (cactusLeft > 540 && cactusLeft < 580 && dinoTop < 40) {
    alert("Game Over!");
    cactus.style.animation = "none";
    cactus.style.display = "none";
    clearInterval(isAlive);
  }
}, 10);
