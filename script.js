const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const location = String(formData.get("location")).trim();
  const destination = String(formData.get("destination"));

  if (!name || !location) {
    message.textContent = "Please enter your name and location.";
    message.hidden = false;
    return;
  }

  message.textContent = `Thanks, ${name}! Your registration from ${location} to ${destination} has been received.`;
  message.hidden = false;
});

form.addEventListener("input", () => {
  if (!message.hidden) message.hidden = true;
});

form.addEventListener("change", () => {
  if (!message.hidden) message.hidden = true;
});
