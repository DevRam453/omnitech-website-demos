const worldCards = [...document.querySelectorAll(".world-card")];
const launchPercent = document.querySelector("#launchPercent");
const waitlistForm = document.querySelector("#waitlistForm");
const waitlistMessage = document.querySelector("#waitlistMessage");

let progress = 68;

worldCards.forEach((card) => {
  card.addEventListener("click", () => {
    worldCards.forEach((item) => item.classList.toggle("active", item === card));
  });
});

setInterval(() => {
  progress = progress >= 97 ? 68 : progress + 1;
  launchPercent.textContent = `${progress}%`;
  document.querySelector(".meter span").style.width = `${progress}%`;
}, 1400);

waitlistForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#playerName").value.trim() || "Player";
  waitlistMessage.textContent = `${name}, your early-access request is ready to connect to a signup system.`;
  waitlistForm.reset();
});
