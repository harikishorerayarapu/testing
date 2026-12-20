const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const employeeName = new FormData(form).get("employeeName").trim();
  message.textContent = `Thanks, ${employeeName}! Your employee details have been validated.`;
  message.hidden = false;
});

form.addEventListener("input", () => {
  if (!message.hidden) message.hidden = true;
});
