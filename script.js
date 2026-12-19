const employees = [
  { id: 1, name: "Adam", salary: 25000, years: 10, location: "", age: null, department: "", color: "lavender" },
  { id: 2, name: "Bob", salary: 30000, years: 20, location: "", age: null, department: "", color: "mint" },
  { id: 3, name: "Casey", salary: 40000, years: 25, location: "", age: null, department: "", color: "peach" },
  { id: 4, name: "Kushal", salary: 25000, years: 5, location: "", age: null, department: "", color: "blue" }
];

const avatarColors = ["lavender", "mint", "peach", "blue", "rose", "yellow"];
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});
const rows = document.querySelector("#employee-rows");
const searchInput = document.querySelector("#employee-search");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#employee-dialog");
const form = document.querySelector("#employee-form");
const formError = document.querySelector("#form-error");
let salaryDescending = false;

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function renderEmployees() {
  const search = searchInput.value.trim().toLowerCase();
  const visibleEmployees = employees
    .filter((employee) => `${employee.name} ${employee.id} ${employee.years} years ${employee.location} ${employee.age ?? ""} ${employee.department}`.toLowerCase().includes(search))
    .sort((a, b) => salaryDescending ? b.salary - a.salary : a.salary - b.salary);

  rows.innerHTML = visibleEmployees.map((employee) => `
    <tr>
      <td>
        <div class="employee-cell">
          <span class="employee-avatar ${employee.color}">${initials(employee.name)}</span>
          <span class="employee-copy"><strong>${escapeHTML(employee.name)}</strong><small>Team member</small></span>
        </div>
      </td>
      <td class="employee-id">#EMP-${String(employee.id).padStart(3, "0")}</td>
      <td>${escapeHTML(employee.department || "—")}</td>
      <td>${escapeHTML(employee.location || "—")}</td>
      <td>${employee.age ?? "—"}</td>
      <td><span class="service-badge">${employee.years} ${employee.years === 1 ? "year" : "years"}</span></td>
      <td class="salary">${currency.format(employee.salary)}<span class="salary-period"> / mo</span></td>
      <td><span class="row-menu" aria-hidden="true">···</span></td>
    </tr>
  `).join("");

  const total = employees.length;
  const payroll = employees.reduce((sum, employee) => sum + employee.salary, 0);
  const averageTenure = total ? Math.round(employees.reduce((sum, employee) => sum + employee.years, 0) / total) : 0;
  document.querySelector("#team-size").textContent = String(total).padStart(2, "0");
  document.querySelector("#heading-count").textContent = String(total).padStart(2, "0");
  document.querySelector("#table-count").textContent = total;
  document.querySelector("#monthly-payroll").textContent = currency.format(payroll);
  document.querySelector("#average-tenure").innerHTML = `${averageTenure} <span class="value-unit">yrs</span>`;
  document.querySelector("#visible-count").textContent = visibleEmployees.length;
  emptyState.hidden = visibleEmployees.length > 0;
  rows.hidden = visibleEmployees.length === 0;
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

searchInput.addEventListener("input", renderEmployees);

document.querySelector("#sort-button").addEventListener("click", (event) => {
  salaryDescending = !salaryDescending;
  event.currentTarget.setAttribute("aria-pressed", String(salaryDescending));
  event.currentTarget.innerHTML = `<span aria-hidden="true">↕</span> Salary: ${salaryDescending ? "high" : "low"} to ${salaryDescending ? "low" : "high"}`;
  renderEmployees();
});

document.querySelector("#open-add-dialog").addEventListener("click", () => {
  formError.hidden = true;
  dialog.showModal();
  form.elements.name.focus();
});

function closeDialog() {
  dialog.close();
  form.reset();
  formError.hidden = true;
}

document.querySelector("#close-add-dialog").addEventListener("click", closeDialog);
document.querySelector("#cancel-add-dialog").addEventListener("click", closeDialog);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const id = Number(formData.get("id"));
  const name = String(formData.get("name")).trim();
  const location = String(formData.get("location")).trim();
  const age = Number(formData.get("age"));
  const department = String(formData.get("department")).trim();
  const years = Number(formData.get("service"));
  const salary = Number(formData.get("salary"));

  if (employees.some((employee) => employee.id === id)) {
    formError.textContent = "That employee ID is already in use.";
    formError.hidden = false;
    form.elements.id.focus();
    return;
  }

  employees.push({
    id,
    name,
    location,
    age,
    department,
    years,
    salary,
    color: avatarColors[employees.length % avatarColors.length]
  });
  searchInput.value = "";
  salaryDescending = false;
  const sortButton = document.querySelector("#sort-button");
  sortButton.setAttribute("aria-pressed", "false");
  sortButton.innerHTML = '<span aria-hidden="true">↕</span> Salary: low to high';
  renderEmployees();
  closeDialog();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !dialog.open && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderEmployees();
