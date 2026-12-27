
const clock = document.getElementById("clock");
const date = document.getElementById("date");
const year = document.getElementById("year");

function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString("en-GB", {
    timeZone: "Europe/Istanbul"
  });

  date.textContent = now.toLocaleDateString("en-GB", {
    timeZone: "Europe/Istanbul",
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

updateClock();
setInterval(updateClock, 1000);

year.textContent = new Date().getFullYear();

const phrases = [
  "monitoring systems...",
  "analyzing infrastructure...",
  "exploring observability...",
  "building automation..."
];

const typing = document.getElementById("typing");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const current = phrases[phraseIndex];

  typing.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 85);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 40);
  } else {
    deleting = !deleting;

    if (!deleting) {
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(typeEffect, deleting ? 1400 : 350);
  }
}

typeEffect();
