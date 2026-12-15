const messages = [
  "Afinando cada detalle...",
  "Forjando una nueva identidad...",
  "Preparando la experiencia...",
  "Resistencia en cada línea...",
];

const progressValues = [68, 72, 76, 81];
const dynamicMessage = document.querySelector("#dynamic-message");
const progressValue = document.querySelector("#progress-value");
const progressBar = document.querySelector(".progress-bar");
const alert = document.querySelector("#construction-alert");
const dismissAlert = document.querySelector("#dismiss-alert");

let messageIndex = 0;

document.querySelector("#year").textContent = new Date().getFullYear();

window.setTimeout(() => {
  alert.classList.add("visible");
}, 700);

dismissAlert.addEventListener("click", () => {
  alert.classList.remove("visible");
});

window.setInterval(() => {
  messageIndex = (messageIndex + 1) % messages.length;
  dynamicMessage.textContent = messages[messageIndex];
  progressValue.textContent = `${progressValues[messageIndex]}%`;
  progressBar.style.width = `${progressValues[messageIndex]}%`;
}, 4200);
