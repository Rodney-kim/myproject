// main.js — small interactions for the portfolio
const messages = [
  "Competent computer science student.",
  "Building simple and engaging web pages.",
  "Learning new ideas every day.",
  "Turning clean code into real projects."
];

const target = document.getElementById('typewriter');
let idx = 0, pos = 0, txt = '', deleting = false;

function tick() {
  const full = messages[idx];
  txt = deleting ? full.slice(0, pos--) : full.slice(0, pos++);
  target.textContent = txt;

  let delay = deleting ? 60 : 120;
  if (!deleting && pos === full.length + 1) { delay = 1500; deleting = true; }
  else if (deleting && pos === 0) { deleting = false; idx = (idx + 1) % messages.length; delay = 500; }

  setTimeout(tick, delay);
}

// Start when DOM content is loaded to ensure element exists
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', tick);
} else {
  tick();
}
