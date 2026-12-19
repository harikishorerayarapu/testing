const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");
const dateOfBirth = document.querySelector("#date-of-birth");

const today = new Date();
dateOfBirth.max = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const studentId = String(formData.get("studentId")).trim();

  message.textContent = `Thanks, ${name}! Student ID ${studentId} has been registered.`;
  message.hidden = false;
});

form.addEventListener("input", () => {
  if (!message.hidden) message.hidden = true;
});

form.addEventListener("change", () => {
  if (!message.hidden) message.hidden = true;
});
