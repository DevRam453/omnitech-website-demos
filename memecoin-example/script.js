const notifyForm = document.querySelector("#notifyForm");
const formMessage = document.querySelector("#formMessage");

notifyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#projectEmail").value.trim();
  formMessage.textContent = `${email} is ready for a memecoin front-end website consultation.`;
  notifyForm.reset();
});
