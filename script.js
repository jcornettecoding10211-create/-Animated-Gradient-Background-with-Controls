let mode = "rainbow";
let t = 0;
let running = true;
let animationFrame;
let speed = 0.5; // default speed

function animateGradient() {
  if (!running) return; // stop animation loop if paused
  t += speed; // use dynamic speed
  const angle = 135;

  let color1, color2;

  if (mode === "rainbow") {
    color1 = `hsl(${(t % 360)}, 100%, 50%)`;
    color2 = `hsl(${((t + 120) % 360)}, 100%, 50%)`;
  } else if (mode === "sunset") {
    color1 = `hsl(${30 + (t % 40)}, 90%, 60%)`;
    color2 = `hsl(${300 - (t % 50)}, 80%, 50%)`;
  } else if (mode === "cool") {
    color1 = `hsl(${180 + (t % 60)}, 70%, 60%)`;
    color2 = `hsl(${200 + (t % 40)}, 80%, 50%)`;
  }

  document.body.style.background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;

  animationFrame = requestAnimationFrame(animateGradient);
}

function setMode(newMode) {
  mode = newMode;
}

function toggleAnimation() {
  running = !running;
  const btn = document.getElementById("toggleBtn");

  if (running) {
    btn.textContent = "⏸ Pause";
    animateGradient();
  } else {
    btn.textContent = "▶ Play";
    cancelAnimationFrame(animationFrame);
  }
}

document.getElementById("speedSlider").addEventListener("input", (e) => {
  speed = parseFloat(e.target.value);
});

// start the loop
animateGradient();